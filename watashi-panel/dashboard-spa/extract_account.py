#!/usr/bin/env python3
"""Render the panel's own account page into the SPA's public/panel.

Same approach as extract_users.py: account.html is rendered with Jinja against
demo data in the shapes AccountAdmin.index passes (ws_account, ws_links,
ws_lang_labels, ws_mode_labels, ws_perm_catalog, ws_csrf). The inline scripts
are pulled out into account-live.js because innerHTML never executes them.
"""
import os
import re

from extract_monitoring import LANGS, OUT, make_env, set_lang, wire_api


def demo_account():
    return {
        'id': 1,
        'name': 'مدیر اصلی',
        'username': 'owner',
        'uuid': '3f8c0000-b21d-4e77-8a06-000000000000',
        'telegram_id': '123456789',
        'comment': 'حساب اصلی پنل',
        'mode': 'super_admin',
        'mode_label': 'مالک',
        'lang': 'fa',
        'avatar': 0,
        'initial': 'م',
        'created': '2025-03-14',
        'parent': '',
        'used': 38 * 1024**4,
        'used_gb': '38.4',
        'limit_gb': '∞',
        'data_unlimited': True,
        'data_pct': 0,
        'data_left_gb': '0',
        'users': 184,
        'users_active': 147,
        'users_disabled': 37,
        'users_online': 12,
        'max_users': 0,
        'users_unlimited': True,
        'users_pct': 0,
        'sub_admins': 3,
        'last_activity': '۲ دقیقه پیش',
        'can_add_admin': True,
        'perms': [],
    }


def demo_links():
    return [
        {'domain': 'panel.watashi.example', 'link': 'https://panel.watashi.example/3f8c0000b21d', 'kind': 'direct', 'current': True},
        {'domain': 'panel2.watashi.example', 'link': 'https://panel2.watashi.example/3f8c0000b21d', 'kind': 'cdn', 'current': False},
    ]


LANG_LABELS = {'fa': 'فارسی', 'en': 'English', 'ru': 'Русский', 'zh': '中文'}
MODE_LABELS = {'super_admin': 'مالک', 'admin': 'مدیر', 'agent': 'نماینده', 'custom': 'شخصی‌سازی‌شده'}


def demo_context():
    return {
        'ws_account': demo_account(),
        'ws_links': demo_links(),
        'ws_lang_labels': LANG_LABELS,
        'ws_mode_labels': MODE_LABELS,
        'ws_perm_catalog': [],
        'ws_csrf': '',
    }


def main():
    for lang in LANGS:
        set_lang(lang)
        env = make_env()
        env.globals['ws_avatar_url'] = lambda: ''
        env.globals['static_url_for'] = lambda **kw: './' + (kw.get('filename') or '')
        html = env.get_template('account.html').render(**demo_context())
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        body = wire_api('\n'.join(scripts))
        # every account write is a form POST that the panel guards with a form
        # token, so it goes through wsPost() instead of a bare fetch()
        body = body.replace('fetch(wsApi(', 'wsPost(wsApi(')
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'account{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        with open(os.path.join(OUT, f'account{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(body + '\n')
        left = html.count('{{') + html.count('{%')
        print(f'account[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved jinja')


if __name__ == '__main__':
    main()
