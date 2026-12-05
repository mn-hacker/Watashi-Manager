#!/usr/bin/env python3
"""Render the panel's own cores page into the SPA's public/panel.

Same approach as extract_backup.py: cores.html is rendered with Jinja against a
stub layout, its inline script moves to a -live.js file, and the addresses it
loads and posts to are rebuilt at runtime from the page it is mounted in.

The rows are written from the shipped registry (common/core_registry.conf), so
every core the manager knows appears — including the ones an older page left
out. What is installed on the machine, which service is running and the six
numbers at the top are painted by the page itself right after it mounts, from
cores/list; the fragment only carries names, repos and the version each core
was tested with.

    python3 extract_cores.py
"""

import json
import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
REPO = '/vercel/sandbox/repo/repo'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import LANGS, OUT, make_env, set_lang, wire_api  # noqa: E402

LAYOUT = (
    '<div class="cr-bar animated-item delay-1">{% block header_actions %}{% endblock %}</div>'
    '{% block body %}{% endblock %}'
)

# the panel draws these two buttons in its own header bar; in the SPA they open
# the page, at the same edge and distance the other pages use
BAR_CSS = """
<style>
    .cr-bar { display: flex; justify-content: flex-start; margin: 0 0 18px; }
    .cr-bar .cr-acts { display: flex; gap: 10px; flex-wrap: wrap; }
</style>
"""

REGISTRY = os.path.join(REPO, 'common', 'core_registry.conf')
PANEL_TOKEN = '__WSPANEL__'


def registry_rows():
    """One row per core in the shipped registry, with nothing guessed about
    this machine: installed and the service state come from the panel."""
    rows = []
    with open(REGISTRY, encoding='utf-8') as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith('#'):
                continue
            parts = line.split('|')
            if len(parts) < 12:
                continue
            name, repo, kind, amd64, arm64, path, unit, version_cmd, \
                tested_min, tested_max, stable_max, channel = parts[:12]
            optional = len(parts) > 12 and parts[12].strip() == 'yes'
            rows.append({
                'name': name,
                'repo': repo,
                'kind': kind,
                'unit': '' if unit in ('-', '') else unit,
                'installed': '',
                'present': False,
                'tested': tested_max or tested_min,
                'stable': stable_max,
                'off_tested': False,
                'pre': False,
                'optional': optional,
                'channel': channel,
                'state': 'none',
                'source': '',
            })
    return rows


def all_rows():
    # watashi v12.3.82dev: amneziawg is a registry row now (kind apt), so the
    # registry is the whole list and no second source is added here.
    return registry_rows()


def _app():
    os.environ.setdefault('WATASHI_CFG_PATH', '/opt/watashi-manager/watashi-panel/app.cfg')
    import logging
    from watashipanel.base import create_app
    logging.getLogger('watashipanel').setLevel(logging.ERROR)
    return create_app(app_mode="web")


def wire_markers(html):
    html = wire_api(html)
    return re.sub(r'(["\'])' + re.escape(PANEL_TOKEN) + r'([^"\']*)\1',
                  lambda m: "wsPanelApi('%s')" % m.group(2), html)


CR_URLS = (
    'var crUrls = {\n'
    '    list: "__WSAPI__cores/list",\n'
    '    change: "__WSAPI__cores/change",\n'
    '    latest: "__WSAPI__cores/latest/NAME"\n'
    '};'
)


def mark_routes(html):
    """The apply form keeps its address in a data attribute because an
    attribute cannot hold the call it needs."""
    return html.replace(
        'action="/demo/admin/actions/apply_configs"',
        'action="#" data-cr-apply')


def build_env():
    from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader
    from extract_monitoring import TPL
    env = make_env()
    env.loader = ChoiceLoader([
        DictLoader({
            'theme_layout.html': LAYOUT,
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ])
    return env


def render_lang(app, lang, rows, counts):
    import flask_babel
    from flask import g
    from watashipanel.models.admin import AdminMode
    with app.test_request_context('/' + lang + '/admin/cores/'):
        g.account = type('DemoAccount', (), {'uuid': 'demo-0000-0000',
                                             'mode': AdminMode.super_admin})()
        g.child_id = None
        g.proxy_path = 'demo'
        g.force_proxy_path = False
        with flask_babel.force_locale(lang):
            return build_env().get_template('cores.html').render(
                cores=rows,
                counts=counts,
                core_error='',
                cr_csrf='',
            )


EXTRA_JS = r"""

/* The core page keeps working when it is mounted in the SPA: the table asks
   for the installed versions and the service states on its own, and the apply
   form gets the mounted panel's address and a fresh csrf token. */
(function () {
    if (typeof window.wsApi !== 'function') {
        return;
    }

    var form = document.getElementById('crApplyForm');
    if (form) {
        form.action = wsApi('actions/apply_configs');
        if (typeof window.wsCsrf === 'function') {
            window.wsCsrf().then(function (token) {
                var field = form.querySelector('input[name="csrf_token"]');
                if (field) { field.value = token; }
            }).catch(function () {});
        }
    }

    if (typeof crRefresh === 'function') {
        crRefresh(false);
    }
})();
"""


def main():
    app = _app()
    app.app_context().push()
    rows = all_rows()
    from watashipanel.panel.admin.CoreAdmin import ws_counts
    counts = ws_counts(rows)
    for lang in LANGS:
        set_lang(lang)
        html = render_lang(app, lang, rows, counts)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_markers(mark_routes(html))
        html = BAR_CSS + html
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'cores%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        script = '\n'.join(scripts)
        script = re.sub(r'var crUrls = \{.*?\};', lambda m: CR_URLS, script,
                        count=1, flags=re.S)
        body = wire_markers(script) + EXTRA_JS
        with open(os.path.join(OUT, 'cores%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('cores[%s] %d bytes, %d rows' % (lang, len(html), len(rows)))


if __name__ == '__main__':
    main()
