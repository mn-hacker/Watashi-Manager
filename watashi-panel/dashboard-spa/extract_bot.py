#!/usr/bin/env python3
"""Render the panel's own Telegram bot page into the SPA's public/panel.

Same approach as extract_personalize.py: bot.html is rendered with Jinja
against a stub layout and its inline script moves to a -live.js file. The page
talks to the panel's own bot/ endpoints at run time; in the static preview the
SPA answers those from its demo.

    python3 extract_bot.py
"""

import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import LANGS, OUT, make_env, set_lang, wire_api  # noqa: E402

LAYOUT = '<div>{% block header_actions %}{% endblock %}</div>{% block body %}{% endblock %}'


def build_env():
    from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader
    from extract_monitoring import TPL
    env = make_env()
    env.globals['ws_layout_csrf'] = lambda: ''
    env.loader = ChoiceLoader([
        DictLoader({
            'theme_layout.html': LAYOUT,
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ])
    return env


def main():
    for lang in LANGS:
        set_lang(lang)
        html = build_env().get_template('bot.html').render()
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'bot%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts))
        with open(os.path.join(OUT, 'bot%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('bot[%s] %d bytes' % (lang, len(html)))


if __name__ == '__main__':
    main()
