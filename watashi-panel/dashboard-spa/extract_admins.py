#!/usr/bin/env python3
"""Render the panel's own admins page into the SPA's public/panel.

Same approach as extract_users.py: admins_list.html is rendered with Jinja
against demo data in the shapes AdminstratorAdmin.render passes (data, count,
page, page_size, num_pages, ws_list_filters, ws_admin_row, ws_admin_stats,
ws_admin_modes, ws_perm_catalog, admin_view, delete_form, g, request).
Inline scripts go to admins-live.js because innerHTML never executes them.
"""
import os
import re
from types import SimpleNamespace

from extract_monitoring import OUT, make_env, API_TARGETS, API_TOKEN, wire_api


PERM_GROUPS = [
    ('overview', 'Overview', ['dashboard', 'monitoring', 'usage']),
    ('access', 'Access', ['users', 'admins', 'account']),
    ('network', 'Network', ['domains', 'proxies', 'tunnel', 'outbounds', 'routing']),
    ('system', 'System', ['settings', 'actions', 'backup', 'nodes']),
    ('user_actions', 'What may be done to users',
     ['user_add', 'user_edit', 'user_delete', 'user_reset']),
    ('admin_actions', 'What may be done to admins',
     ['admin_add', 'admin_edit', 'admin_delete']),
]
CAP_LABELS = {
    'dashboard': 'Dashboard', 'monitoring': 'Monitoring', 'usage': 'Usage',
    'users': 'Users', 'admins': 'Admins', 'account': 'My Account',
    'domains': 'Domains', 'proxies': 'Proxies', 'tunnel': 'Tunnel',
    'outbounds': 'Outbounds', 'routing': 'Routing',
    'settings': 'Settings', 'actions': 'Actions', 'backup': 'Backup',
    'nodes': 'Nodes', 'user_add': 'Create user', 'user_edit': 'Edit user',
    'user_delete': 'Delete user', 'user_reset': 'Reset user usage',
    'admin_add': 'Create admin', 'admin_edit': 'Edit admin',
    'admin_delete': 'Delete admin',
}


def demo_rows(labels):
    names = ['مدیر اصلی', 'علی رضایی', 'مریم احمدی', 'نمایندگی شمال',
             'حسین کریمی', 'سارا موسوی', 'نمایندگی جنوب', 'امیر تهرانی',
             'نگار شریفی', 'بابک صادقی', 'الهام نوری', 'سینا مرادی']
    modes = ['super_admin', 'admin', 'agent', 'custom']
    rows = []
    for i, name in enumerate(names):
        mode = modes[0] if i == 0 else modes[1 + i % 3]
        limit_gb = [0, 500, 200, 0, 100, 1000, 0, 300, 150, 0, 800, 250][i]
        used_gb = [38.4, 310.2, 165.0, 4.1, 96.5, 742.8, 12.9, 88.0, 149.4, 0.0, 210.7, 55.3][i]
        users = [184, 42, 12, 3, 27, 96, 5, 18, 9, 0, 61, 22][i]
        max_users = [0, 100, 30, 10, 50, 200, 15, 40, 20, 0, 120, 60][i]
        data_unlimited = limit_gb == 0
        users_unlimited = max_users == 0
        pct = 0.0 if data_unlimited else round(used_gb * 100.0 / limit_gb, 1)
        upct = 0.0 if users_unlimited else round(users * 100.0 / max_users, 1)
        rows.append({
            'id': i + 1,
            'name': name,
            'uuid': f'3f8c{i:04d}-b21d-4e77-8a06-{i:012d}',
            'mode': mode,
            'mode_label': labels[mode],
            'can_add_admin': mode == 'super_admin' or i % 3 == 1,
            'can_add_locked': mode == 'super_admin',
            'perms': '',
            'comment': ['', 'مدیر پشتیبانی', '', 'شعبهٔ شمال تهران', '',
                        'حساب اصلی', '', '', 'پشتیبان شب', '', '', 'فروش'][i],
            'parent': '' if i in (0, 1, 2) else 'مدیر اصلی',
            'is_you': i == 0,
            'sub_admins': [3, 2, 0, 0, 1, 2, 0, 0, 0, 0, 1, 0][i],
            'used': int(used_gb * 1024**3),
            'used_gb': used_gb,
            'limit': int(limit_gb * 1024**3),
            'limit_gb': float(limit_gb),
            'data_unlimited': data_unlimited,
            'data_pct': pct,
            'data_left_gb': None if data_unlimited else max(0.0, round(limit_gb - used_gb, 2)),
            'data_full': (not data_unlimited) and pct >= 100,
            'users': users,
            'max_users': 0 if users_unlimited else max_users,
            'users_unlimited': users_unlimited,
            'users_pct': upct,
            'online': [12, 4, 1, 0, 3, 9, 0, 2, 1, 0, 6, 2][i],
            'avatar': (sum(ord(c) for c in name) % 12),
            'initial': name[:1].upper(),
            'link': '',
            'links': [
                {'domain': 'panel.watashi.example', 'label': 'panel.watashi.example',
                 'link': 'https://panel.watashi.example/#' + name, 'kind': 'direct',
                 'current': True},
                {'domain': 'cdn.watashi.example', 'label': 'cdn.watashi.example',
                 'link': 'https://cdn.watashi.example/#' + name, 'kind': 'cdn',
                 'current': False},
            ],
            'created': f'2026-0{1 + i % 9}-1{i % 9} 09:{10 + i}:44',
            'created_ts': 0,
            'active_users': max(0, users - (i % 4)),
            'disabled_users': i % 4,
            'last_activity': f'2026-11-2{1 + i % 7} 1{i % 9}:2{i % 6}:00',
            'last_activity_ts': 0,
        })
    return rows


def demo_context(labels, catalog):
    rows = demo_rows(labels)

    def ws_admin_stats():
        by_mode = {'super_admin': 0, 'admin': 0, 'agent': 0, 'custom': 0}
        for r in rows:
            by_mode[r['mode']] = by_mode.get(r['mode'], 0) + 1
        return {
            'total': len(rows),
            'by_mode': by_mode,
            'users': 480,
            'max_users': 645,
            'users_pct': 74.4,
            'users_left': 165,
            'users_unlimited': False,
            'online': 40,
            'used_gb': round(sum(r['used_gb'] for r in rows), 2),
        }

    def pager_url(p):
        return f'#admins?page={p + 1}'

    return {
        'data': rows,
        'count': len(rows),
        'page': 0,
        'page_size': 20,
        'num_pages': 1,
        'page_size_url': lambda s: f'#admins?page_size={s}',
        'pager_url': pager_url,
        'return_url': '#admins',
        'can_set_page_size': True,
        'ws_list_filters': {'count': 0, 'mode': 'all', 'can_add': 'all',
                            'quota': 'all', 'note': 'all', 'online': False,
                            'sort': '', 'dir': 'asc'},
        'get_pk_value': lambda row: row['id'],
        'get_url': lambda target: (API_TOKEN + {
            '.ws_save_admin': API_TARGETS['admin.AdminstratorAdmin:ws_save_admin'],
            '.save_note': API_TARGETS['admin.AdminstratorAdmin:save_note'],
        }[target]) if target in ('.ws_save_admin', '.save_note') else '#admins',
        'static_url_for': lambda filename: './' + filename,
        'ws_admin_row': lambda row: row,
        'ws_admin_stats': ws_admin_stats,
        'ws_admin_modes': labels,
        'ws_perm_catalog': catalog,
        'admin_view': SimpleNamespace(can_create=True),
        'delete_form': None,
        'csrf_token': lambda: 'demo-csrf-token',
        'g': SimpleNamespace(account=SimpleNamespace(
            id=1, mode=SimpleNamespace(name='super_admin'))),
        'request': SimpleNamespace(
            args=SimpleNamespace(get=lambda key, default='': default)),
    }


def main():
    import gettext
    from extract_monitoring import LANGS, set_lang
    translations = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'src', 'watashipanel', 'translations'))
    for lang in LANGS:
        set_lang(lang)
        tr = gettext.translation('messages', translations, languages=[lang], fallback=True)
        labels = {'super_admin': tr.gettext('Owner'), 'admin': tr.gettext('Admin'),
                  'agent': tr.gettext('Agent'), 'custom': tr.gettext('Custom')}
        catalog = [
            {'key': key, 'label': tr.gettext(label),
             'caps': [{'key': cap, 'label': tr.gettext(CAP_LABELS[cap])} for cap in caps]}
            for key, label, caps in PERM_GROUPS
        ]
        html = make_env().get_template('admins_list.html').render(**demo_context(labels, catalog))
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'admins{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        with open(os.path.join(OUT, f'admins{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(wire_api('\n'.join(scripts)) + '\n')
        left = html.count('{{') + html.count('{%')
        print(f'admins[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved jinja')


if __name__ == '__main__':
    main()
