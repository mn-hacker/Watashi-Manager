#!/usr/bin/env python3
"""Render the panel's quick setup wizard into the SPA's public/panel.

Same approach as extract_personalize.py: quick_setup.html is rendered with Jinja
against a stub layout, its inline script moves to a -live.js file, and the page's
own form is sent by the SPA, so the wizard runs inside the shell like every other
page instead of dropping back to the old layout.

Only the first step is drawn into the saved fragment: on a real panel the SPA
asks the panel for the page and gets whichever step the admin is on, so these
files are what a build without a panel behind it shows.

    python3 extract_quicksetup.py
"""

import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import LANGS, OUT, make_env, set_lang, tr, wire_api  # noqa: E402


class Field:
    """The handful of WTForms attributes quick_setup.html reads off a field."""

    def __init__(self, kind, name, label='', data='', description='', choices=(), render_kw=None):
        self.type = kind
        self.name = name
        self.id = 'qs-' + name
        self.label = type('Label', (), {'text': label})()
        self.data = data
        self.description = description
        self.choices = list(choices)
        self.render_kw = render_kw or {}
        self.errors = []
        self.short_name = name


class LangForm(list):
    """The panel's first step (get_lang_form) with its real choices and labels."""

    def __init__(self):
        self.step = Field('HiddenField', 'step', data='1')
        super().__init__([
            self.step,
            Field('SelectField', 'admin_lang', tr('config.admin_lang.label'), data='fa',
                  description=tr('config.admin_lang.description'),
                  choices=[('en', tr('lang.en')), ('fa', tr('lang.fa')),
                           ('ru', tr('lang.ru')), ('zh', tr('lang.zh'))]),
            Field('SelectField', 'country', tr('config.country.label'), data='ir',
                  description=tr('config.country.description'),
                  choices=[('ir', tr('Iran')), ('zh', tr('China')),
                           ('ru', tr('Russia')), ('other', 'Others')]),
            Field('SubmitField', 'lang_submit', tr('Submit'), data=tr('Submit')),
        ])

    def hidden_tag(self):
        return ''


def main():
    for lang in LANGS:
        set_lang(lang)
        html = make_env().get_template('quick_setup.html').render(form=LangForm())
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script id="watashi-quicksetup">(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'quicksetup%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        with open(os.path.join(OUT, 'quicksetup%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(wire_api('\n'.join(scripts)).strip() + '\n')
        print('quicksetup[%s] %d bytes' % (lang, len(html)))


if __name__ == '__main__':
    main()
