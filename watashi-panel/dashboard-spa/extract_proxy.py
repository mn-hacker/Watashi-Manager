#!/usr/bin/env python3
"""Render the panel's own proxies page into the SPA's public/panel.

The other ported pages are drawn from hand written demo data. This one cannot
be: every switch on it is a row of the panel's config table, and the two lower
cards list the real proxies of the current child. So the script boots the panel
app itself (the same app.cfg the server runs, so the same database), builds the
two config forms once per language and renders proxy.html with the SPA's env.

Run it on the machine that holds the panel's database:

    python3 extract_proxy.py
"""

import os
import re
import sys

SPA = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(os.path.dirname(SPA), 'src')
sys.path.insert(0, SPA)
sys.path.insert(0, SRC)
os.environ.setdefault('WATASHI_CFG_PATH', '/opt/watashi-manager/watashi-panel/app.cfg')

from extract_monitoring import LANGS, OUT, set_lang, make_env, wire_api  # noqa: E402

from watashipanel import create_app  # noqa: E402
from watashipanel.panel.admin.ProxyAdmin import (  # noqa: E402
    WS_SWITCH_META,
    WS_CDN_META,
    WS_PROTO_META,
    get_global_config_form,
    get_all_proxy_form,
    ws_group_titles,
)

APP = create_app()


def panel_context(lang):
    """The two forms and the group titles, built in one locale."""
    from flask_babel import force_locale

    with APP.test_request_context('/_-/admin/proxy-admin/'):
        with force_locale(lang):
            return (
                get_global_config_form(),
                get_all_proxy_form(),
                ws_group_titles(),
            )


def render(lang):
    global_form, detail_form, groups = panel_context(lang)
    set_lang(lang)
    env = make_env()
    return env.get_template('proxy.html').render(
        global_config_form=global_form,
        detailed_config_form=detail_form,
        ws_meta=WS_SWITCH_META,
        ws_groups=groups,
        ws_cdn_meta=WS_CDN_META,
        ws_proto_meta=WS_PROTO_META,
        ws_save_url='__WSAPI__proxy-admin/ws_save',
        ws_links={'names': '', 'reset': ''},
        ws_proxy_url='__WSAPI__proxy-admin/ws_proxy',
        ws_reset_url='__WSAPI__proxy-admin/ws_reset',
    )


def main():
    for lang in LANGS:
        html = render(lang)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        body = wire_api('\n'.join(scripts))
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'proxy{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        with open(os.path.join(OUT, f'proxy{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(body + '\n')
        left = html.count('{{') + html.count('{%')
        print(f'proxy[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved jinja')


if __name__ == '__main__':
    main()
