#!/usr/bin/env python3
"""Render the panel's own settings page into the SPA's public/panel.

Same approach as extract_health.py: config.html is rendered with Jinja against
a stub layout, its inline scripts move to a -live.js file, and every endpoint
goes through wire_api so the fragment reads the live panel on a real install.

The cards, their grouping and the per-setting metadata are not rebuilt here --
SettingAdmin.ws_settings_context() builds them for the panel itself, and the
extractor calls the same function so the SPA can never drift from the panel.

    python3 extract_settings.py
"""

import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import LANGS, OUT, make_env, set_lang, wire_api  # noqa: E402


def _app():
    """A real app context: the setting labels are flask_babel lazy strings."""
    os.environ.setdefault('WATASHI_CFG_PATH', '/opt/watashi-manager/watashi-panel/app.cfg')
    from watashipanel.base import create_app
    import logging
    logging.getLogger('watashipanel').setLevel(logging.ERROR)
    return create_app(app_mode="web")


def render_lang(app, lang):
    """Render config.html for one language.

    Everything happens inside one request context: the card names and setting
    labels are flask_babel lazy strings that only resolve while a locale is
    in force, so resolving them after the context closes would raise."""
    import flask_babel
    from flask import g
    from watashipanel.models.admin import AdminMode
    from watashipanel.panel.admin.SettingAdmin import (get_config_form,
                                                       ws_settings_context)
    with app.test_request_context('/' + lang + '/admin/setting-admin/'):
        # the form hides a few fields from everyone but the owner, so the demo
        # context is built as the owner would see the page
        g.account = type('DemoAccount', (), {'mode': AdminMode.super_admin})()
        g.child_id = None
        g.proxy_path = 'demo'
        g.force_proxy_path = False
        setattr(g, '__child_id', 0)
        with flask_babel.force_locale(lang):
            ctx = ws_settings_context(get_config_form())
            env = make_env()
            html = env.get_template('config.html').render(**ctx)
            return html, len(ctx['st_groups'])


EXTRA_JS = r"""
/* The panel's own settings form posts back to its page; under the SPA the page
   is a static fragment, so the action is pointed at the real endpoint and a
   fresh form token is fetched before the post (the one baked into the demo
   fragment is stale by design). */
(function () {
    var form = document.getElementById('stForm');
    if (!form || !window.wsApi) return;
    form.setAttribute('action', window.wsApi('setting-admin/'));
    form.addEventListener('submit', function (ev) {
        var token = form.querySelector('input[name="csrf_token"]');
        if (!token || !window.wsCsrf) return;
        ev.preventDefault();
        window.wsCsrf(true).then(function (fresh) {
            token.value = fresh;
            form.submit();
        }).catch(function () { form.submit(); });
    });
})();

/* Links the page carries to another panel screen (reality keys, reinstall and
   similar) were baked with the demo proxy path, which is a dead end here. They
   are marked by the extractor instead, and run against the live panel; under
   the static preview there is no panel to answer, so the click explains itself
   rather than landing on a 404. */
(function () {
    document.addEventListener('click', function (ev) {
        var node = ev.target;
        while (node && node.nodeType === 1 && !node.hasAttribute('data-ws-action')) {
            node = node.parentElement;
        }
        if (!node || !node.hasAttribute || !node.hasAttribute('data-ws-action')) return;
        ev.preventDefault();
        if (!window.wsPost || !window.wsApi) return;
        var url = window.wsApi(node.getAttribute('data-ws-action'));
        window.wsPost(url, { method: 'POST' }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            window.location.reload();
        }).catch(function () {
            if (window.wsToast) {
                window.wsToast('This action runs on the panel; the preview has no panel behind it.', 'info');
            }
        });
    });
})();
"""


PANEL_LINK = re.compile(r"""href=(['"])/demo/admin/([^'"]+)\1""")


def mark_panel_links(html):
    """Turn links to other panel screens into live actions (see EXTRA_JS).

    hurl_for() bakes the demo proxy path into them at render time; kept as they
    are, a click would land on /demo/admin/... which nothing serves."""
    return PANEL_LINK.sub(lambda m: 'href="#" data-ws-action="%s"' % m.group(2), html)


def main():
    app = _app()
    app.app_context().push()
    for lang in LANGS:
        set_lang(lang)
        html, cards = render_lang(app, lang)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = mark_panel_links(html)
        html = wire_api(html)
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'settings%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts)) + EXTRA_JS
        with open(os.path.join(OUT, 'settings%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('settings[%s] %d bytes, %d scripts, %d cards'
              % (lang, len(html), len(scripts), cards))


if __name__ == '__main__':
    main()
