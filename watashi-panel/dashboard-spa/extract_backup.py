#!/usr/bin/env python3
"""Render the panel's own backup page into the SPA's public/panel.

Same approach as extract_actions.py: backup.html is rendered with Jinja against
a stub layout, its inline script moves to a -live.js file, and the addresses it
loads and posts to are rebuilt at runtime from the page it is mounted in.

The wording, the two cards, the drop zone and both dialogs are the panel's own.
Two things cannot travel in a static file: the per-session csrf token and the
log api key, so the extractor drops them and the live script asks the panel for
them when the page needs them.

    python3 extract_backup.py
"""

import json
import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import LANGS, OUT, make_env, set_lang, wire_api  # noqa: E402

# the page's download button lives in the card, so the header action the panel
# template also defines is dropped: the fragment starts with the cards
LAYOUT = '{% block body %}{% endblock %}'

# the fragment is a static file, so it carries zeroes; the page asks for the
# five real counts when it opens
DEMO_STATS = {'users': 0, 'admins': 0, 'domains': 0, 'proxies': 0, 'settings': 0}

PANEL_TOKEN = '__WSPANEL__'

# the addresses the page uses, relative to the admin blueprint; #-links stay
# inside the SPA
BK_URLS = {
    'index': '#backup',
    'home': '#dashboard',
    'logs': '#actions',
    'download': 'backup/backupfile',
    'restore': 'backup/ws_restore',
    'log': 'api/v2/admin/log/',
}


def _app():
    os.environ.setdefault('WATASHI_CFG_PATH', '/opt/watashi-manager/watashi-panel/app.cfg')
    import logging
    from watashipanel.base import create_app
    logging.getLogger('watashipanel').setLevel(logging.ERROR)
    return create_app(app_mode="web")


def wire_markers(html):
    """__WSAPI__ goes through the admin blueprint, __WSPANEL__ skips it."""
    html = wire_api(html)
    return re.sub(r'(["\'])' + re.escape(PANEL_TOKEN) + r'([^"\']*)\1',
                  lambda m: "wsPanelApi('%s')" % m.group(2), html)


def urls_marked():
    out = {}
    for key, path in BK_URLS.items():
        if path.startswith('#'):
            out[key] = path
        elif key == 'log':
            out[key] = PANEL_TOKEN + path
        else:
            out[key] = '__WSAPI__' + path
    return json.dumps(out, sort_keys=True)


def mark_downloads(html):
    """Both download buttons get their address at runtime, not at build time."""
    return re.sub(r'<a([^>]*?)href="(?:__WSAPI__)?backup/backupfile"',
                  lambda m: '<a%s href="#" data-bk-download' % m.group(1), html)


def extra_js():
    return EXTRA_JS


EXTRA_JS = r"""

/* The backup page runs on the panel's own api helpers when it is mounted in the
   SPA. The csrf token and the log api key are per session, so the file keeps
   neither: they are asked for at the moment the page needs them. */
(function () {
    if (typeof window.wsApi !== 'function') {
        return;
    }

    var links = document.querySelectorAll('a[data-bk-download]');
    for (var i = 0; i < links.length; i++) {
        links[i].href = wsApi('backup/backupfile');
    }

    // the five counts describe this machine, so they are read here and not
    // written into the file
    var facts = document.querySelectorAll('.bk-fact .bk-fv');
    if (facts.length) {
        window.fetch(wsApi('backup/stats'), {
            credentials: 'same-origin',
            headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
        }).then(function (res) {
            return res.ok ? res.json() : null;
        }).then(function (stats) {
            if (!stats) { return; }
            ['users', 'admins', 'domains', 'proxies', 'settings'].forEach(function (key, at) {
                if (facts[at] && stats[key] !== undefined && stats[key] !== null) {
                    facts[at].textContent = stats[key];
                }
            });
        }).catch(function () {});
    }

    var raw = window.fetch;
    var keyPending = null;

    function logKey() {
        if (window.wsLogKey) {
            return Promise.resolve(window.wsLogKey);
        }
        if (keyPending) {
            return keyPending;
        }
        keyPending = raw.call(window, wsApi('actions/log_key'), {
            credentials: 'same-origin',
            headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
        }).then(function (res) {
            if (!res.ok) {
                throw new Error('HTTP ' + res.status);
            }
            return res.json();
        }).then(function (body) {
            window.wsLogKey = body && body.api_key ? body.api_key : '';
            keyPending = null;
            return window.wsLogKey;
        }).catch(function () {
            keyPending = null;
            return '';
        });
        return keyPending;
    }

    function withHeader(init, name, value) {
        var headers = {};
        var given = init.headers || {};
        Object.keys(given).forEach(function (key) { headers[key] = given[key]; });
        headers[name] = value;
        init.headers = headers;
        return init;
    }

    window.fetch = function (url, init) {
        var address = String(url || '');
        if (address.indexOf('backup/ws_restore') !== -1 && init && init.body &&
                window.FormData && init.body instanceof window.FormData) {
            return wsCsrf().then(function (token) {
                init.body.set('csrf_token', token);
                withHeader(init, 'X-CSRFToken', token);
                return raw.call(window, url, init);
            });
        }
        if (address.indexOf('api/v2/admin/log/') !== -1 && init && init.method === 'POST') {
            return logKey().then(function (key) {
                if (key) {
                    withHeader(init, 'Watashi-API-Key', key);
                }
                return raw.call(window, url, init);
            });
        }
        return raw.apply(window, arguments);
    };
})();
"""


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


def render_lang(app, lang):
    import flask_babel
    from flask import g
    from watashipanel.models.admin import AdminMode
    from watashipanel.panel.admin.Backup import get_restore_form, ws_backup_text
    with app.test_request_context('/' + lang + '/admin/backup/'):
        g.account = type('DemoAccount', (), {'uuid': 'demo-0000-0000',
                                             'mode': AdminMode.super_admin})()
        g.child_id = None
        g.proxy_path = 'demo'
        g.force_proxy_path = False
        setattr(g, '__child_id', 0)
        with flask_babel.force_locale(lang):
            env = build_env()
            html = env.get_template('backup.html').render(
                restore_form=get_restore_form(empty=True),
                stats=DEMO_STATS,
                bk_urls=BK_URLS,
                bk_text=ws_backup_text(),
                bk_key='',
                bk_csrf='',
                bk_log_file='0-install.log',
            )
            return html


def main():
    app = _app()
    app.app_context().push()
    for lang in LANGS:
        set_lang(lang)
        html = render_lang(app, lang)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(
            r'var BK = \{.*?\};',
            lambda m: 'var BK = %s;' % urls_marked(),
            html, count=1, flags=re.S)
        html = re.sub(r'var CSRF = .*?;', "var CSRF = '';", html, count=1)
        html = re.sub(r'var KEY = .*?;', "var KEY = '';", html, count=1)
        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_markers(mark_downloads(html))
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'backup%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_markers('\n'.join(scripts)) + extra_js()
        with open(os.path.join(OUT, 'backup%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('backup[%s] %d bytes, %d scripts' % (lang, len(html), len(scripts)))


if __name__ == '__main__':
    main()
