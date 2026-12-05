#!/usr/bin/env python3
"""Render the panel's own login page into the SPA's public/panel.

Unlike the ported pages this one is a whole document, not a fragment: nobody is
signed in yet, so there is no shell around it. It is rendered from the panel's
real template (common_bp/templates/login.html) with the demo words of each
language, so the preview shows the entrance the panel actually serves.

The form posts to "#" here: the preview has no panel behind it. The real page
keeps its own action and CSRF token.
"""
import os
import shutil
from types import SimpleNamespace

from jinja2 import ChoiceLoader, FileSystemLoader

from extract_monitoring import LANGS, OUT, SRC, STATIC, make_env, set_lang, tr

COMMON = os.path.join(SRC, 'panel/common_bp/templates')
NEXT = {'fa': 'en', 'en': 'ru', 'ru': 'zh', 'zh': 'fa'}
DIRS = {'fa': 'rtl', 'en': 'ltr', 'ru': 'ltr', 'zh': 'ltr'}
NAME = {'fa': 'login.html', 'en': 'login-en.html', 'ru': 'login-ru.html', 'zh': 'login-zh.html'}

WORD_KEYS = {
    'waiting': 'login.kind.waiting',
    'name': 'login.kind.username',
    'uuid': 'login.kind.uuid',
    'hintId': 'login.identity.hint',
    'hintPw': 'login.password.hint',
    'show': 'login.password.show',
    'hide': 'login.password.hide',
    'wait': 'login.button.busy',
    'needId': 'login.need.identity',
    'needPass': 'login.need.password',
    'open': 'login.door.open',
    'skin': 'login.tool.theme',
    'lang': 'login.tool.language',
}


def entrance_words():
    return {key: tr(msgid) for key, msgid in WORD_KEYS.items()}


def demo_context(lang):
    return {
        'lg_lang': lang,
        'lg_dir': DIRS[lang],
        'lg_skin': 'dark',
        'lg_title': 'Watashi Manager',
        'lg_brand_a': 'Watashi',
        'lg_brand_b': 'Manager',
        'lg_sign': tr('login.gate.sign'),
        'lg_lang_next': NEXT[lang],
        'lg_lang_url': NAME[NEXT[lang]],
        'lg_post_url': '#',
        'lg_identity': '',
        'lg_locked': False,
        'lg_wait': 0,
        'lg_words': entrance_words(),
        'form': SimpleNamespace(csrf_token='<input type="hidden" name="csrf_token" value="preview">'),
    }


def make_login_env():
    env = make_env()
    env.loader = ChoiceLoader([FileSystemLoader(COMMON), env.loader])
    env.globals['ws_asset'] = lambda path: './' + path
    env.globals['get_flashed_messages'] = lambda **kwargs: []
    return env


def copy_fonts():
    """vazirmatn.css and its files, so the preview sets the same face as the panel."""
    src_css = os.path.join(STATIC, 'css/vazirmatn.css')
    dst_css = os.path.join(OUT, 'css/vazirmatn.css')
    if os.path.isfile(src_css):
        shutil.copyfile(src_css, dst_css)
    src_fonts = os.path.join(STATIC, 'fonts/vazirmatn')
    dst_fonts = os.path.join(OUT, 'fonts/vazirmatn')
    if os.path.isdir(src_fonts):
        shutil.copytree(src_fonts, dst_fonts, dirs_exist_ok=True)


def main():
    env = make_login_env()
    template = env.get_template('login.html')
    for lang in LANGS:
        set_lang(lang)
        page = template.render(**demo_context(lang))
        path = os.path.join(OUT, NAME[lang])
        with open(path, 'w', encoding='utf-8') as fh:
            fh.write(page)
        print('wrote', path)
    copy_fonts()


if __name__ == '__main__':
    main()
