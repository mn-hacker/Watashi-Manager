#!/usr/bin/env python3
"""Render the panel's own users page into the SPA's public/panel.

Same approach as extract_monitoring.py: users_list.html is rendered with
Jinja against demo data in the shapes UserAdmin.render passes (data,
count, page, page_size, num_pages, ws_list_filters, ws_user_expire,
ws_user_links, ws_user_protocols, ws_user_creator). The inline scripts are
pulled out into users-live.js because innerHTML never executes them.
"""
import datetime
import os
import re

from extract_monitoring import OUT, ROUTES, make_env, API_TARGETS, API_TOKEN, wire_api


def demo_rows():
    now = datetime.datetime.now()
    names = ['علی', 'مریم', 'رضا', 'سارا', 'حسین', 'نگار', 'امیر', 'زهرا',
             'بابک', 'الهام', 'سینا', 'پریسا']
    modes = ['monthly', 'no_reset', 'daily', 'weekly']
    rows = []
    for i, name in enumerate(names):
        days = [30, None, 90, 15, 30, 60, 7, None, 30, 90, 3, 30][i]
        start = now - datetime.timedelta(days=[10, 0, 40, 20, 5, 12, 9, 0, 35, 2, 8, 25][i])
        remaining = None if days is None else days - (now - start).days
        seen_min = [1, 5, 0, 90, 15, 3, 800, 0, 40, 12, 60, 2][i]
        rows.append({
            'id': i + 1,
            'uuid': f'0e6c{i:02d}4d2-7a3b-4c9e-9f1a-{i:012d}',
            'name': name,
            'comment': ['همکار', '', 'مهمان', '', '', 'خواهرم', '', '', 'دفتر', '', '', ''][i],
            'enable': i not in (3, 6),
            'is_active': remaining is None or remaining >= 0,
            'mode': modes[i % 4],
            'current_usage': (18 + i * 7) * 1024**3 + i * 999,
            'usage_limit_GB': [50, 0, 100, 20, 80, 200, 10, 0, 60, 150, 5, 90][i],
            'hwid_limit': [2, 0, 3, 1, 2, 5, 1, 0, 2, 4, 1, 3][i],
            'hwid_enforce': i % 3 == 0,
            'package_days': days,
            'start_date': start if days is not None else None,
            'remaining_days': remaining,
            'last_online': (now - datetime.timedelta(minutes=seen_min)) if seen_min < 700 else None,
            'added_by': 1,
            'admin': {'name': 'مدیر اصلی', 'mode': {'name': 'admin'}},
            'classList': [],
        })
    return rows


def demo_context():
    rows = demo_rows()

    def ws_user_expire(user):
        days = user['package_days']
        if days is None:
            return {'main': 'نامحدود', 'sub': '', 'state': 'none'}
        if not user['start_date']:
            return {'main': 'شروع نشده', 'sub': f'بستهٔ {days} روزه', 'state': 'idle'}
        expire = user['start_date'] + datetime.timedelta(days=days)
        remaining = user['remaining_days']
        if remaining < 0:
            sub, state = f'{abs(remaining)} روز پیش منقضی شد', 'over'
        elif remaining == 0:
            sub, state = 'امروز منقضی می‌شود', 'soon'
        elif remaining <= 7:
            sub, state = f'{remaining} روز باقی مانده', 'soon'
        else:
            sub, state = f'{remaining} روز باقی مانده', 'ok'
        return {'main': expire.strftime('%Y-%m-%d'), 'sub': sub, 'state': state}

    def ws_user_links(user):
        name = user['name']
        return [
            {'url': f'https://sub.watashi.example/s/{user["uuid"]}', 'label': 'دامنهٔ اصلی'},
            {'url': f'https://bak.watashi.example/s/{user["uuid"]}', 'label': 'دامنهٔ پشتیبان'},
        ]

    def ws_user_protocols(user):
        return [{'name': 'vless', 'enabled': True}, {'name': 'vmess', 'enabled': user['id'] % 2 == 0},
                {'name': 'trojan', 'enabled': user['id'] % 3 != 0}]

    def ws_user_creator(user):
        return {'name': 'مدیر اصلی', 'role': 'مدیر کل', 'is_you': True, 'known': True}

    page_size = 20
    return {
        'data': rows,
        # the advanced-tools card reads the same defaults the panel form shows
        'ws_user_defaults': {'volume': 0.0, 'days': 30, 'hwid': 0, 'bulk_prefix': '',
                             'bulk_name_mode': 'random_alnum', 'bulk_count': 10,
                             'bulk_volume': 0.0, 'bulk_days': 30, 'bulk_hwid': 0},
        'ws_tools_counts': {
            'total': len(rows),
            'active': sum(1 for r in rows if (r['remaining_days'] or 0) > 0),
            'expired': sum(1 for r in rows if (r['remaining_days'] or 0) <= 0),
            'cleanup': sum(1 for r in rows if (r['remaining_days'] or 0) <= -30),
        },
        'count': len(rows),
        'page': 0,
        'page_size': page_size,
        'num_pages': 1,
        'page_size_url': lambda s: f'#users?page_size={s}',
        'pager_url': lambda p: f'#users?page={p + 1}',
        'return_url': '#users',
        'ws_can': lambda cond: True,
        'can_set_page_size': True,
        'ws_list_filters': {'count': 0, 'status': 'all', 'sort': '', 'dir': 'asc'},
        'get_pk_value': lambda row: row['id'],
        'get_url': lambda target: (API_TOKEN + API_TARGETS['admin.UserAdmin:save_note']) if target == '.save_note' else ((API_TOKEN + API_TARGETS['admin.UserAdmin:save_protocols']) if target == '.save_protocols' else '#users'),
        'static_url_for': lambda filename: './' + filename,
        'ws_user_expire': ws_user_expire,
        'ws_user_links': ws_user_links,
        'ws_user_protocols': ws_user_protocols,
        'ws_user_creator': ws_user_creator,
    }


_MODAL_BOX_OLD = """        .modal-box { background-color: var(--bg-modal); width: 90%; max-width: 600px; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); transform: scale(0.95) translateY(20px); opacity: 0; transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease; max-height: 90vh; display: flex; flex-direction: column; }
        .modal-overlay.show .modal-box { transform: scale(1) translateY(0); opacity: 1; }"""

_MODAL_BOX_NEW = """        /* watashi v12.3.84dev: the open jank on phones came from animating the
           whole box (transform + opacity over every form control, repainted
           each frame) while the blurred backdrop also recomposited. The modal
           now fades in as a pre-composited layer (opacity only) and the box
           gets its own GPU layer up front, so no mid-animation relayout. */
        .modal-box { background-color: var(--bg-modal); width: 90%; max-width: 600px; border-radius: 16px; border: 1px solid var(--border-color); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); opacity: 0; transition: opacity 0.28s ease; will-change: opacity; transform: translateZ(0); backface-visibility: hidden; max-height: 90vh; display: flex; flex-direction: column; }
        .modal-overlay.show .modal-box { opacity: 1; }"""

_PHONE_MODAL_OLD = """            .modal-box { max-height: 90vh; max-height: 88dvh; }
            .modal-body { min-height: 0; }"""

_PHONE_MODAL_NEW = """            .modal-box { max-height: 90vh; max-height: 88dvh; }
            /* phones need the full width for the two-column form to breathe */
            .modal-overlay .modal-box { width: calc(100% - 16px); }
            .modal-body { min-height: 0; }"""

_DETAIL_OLD = """            .detail-container { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; padding: 15px; }
            .detail-item:where(:root:not([dir="rtl"]), :root:not([dir="rtl"]) *) { border-right: none !important; padding-right: 0 !important; } .detail-item:where(:root[dir="rtl"], :root[dir="rtl"] *) { border-left: none !important; padding-left: 0 !important; }
            .detail-container > .detail-item:nth-child(1) { grid-column: 1 / 2; grid-row: 1; } .detail-container:where(:root:not([dir="rtl"]), :root:not([dir="rtl"]) *) > .detail-item:nth-child(1) { border-right: 1px dashed var(--border-color) !important; padding-right: 15px !important; } .detail-container:where(:root[dir="rtl"], :root[dir="rtl"] *) > .detail-item:nth-child(1) { border-left: 1px dashed var(--border-color) !important; padding-left: 15px !important; }
            .detail-container > .detail-item:nth-child(3) { grid-column: 2 / 3; grid-row: 1; } .detail-container:where(:root:not([dir="rtl"]), :root:not([dir="rtl"]) *) > .detail-item:nth-child(3) { padding-left: 5px; } .detail-container:where(:root[dir="rtl"], :root[dir="rtl"] *) > .detail-item:nth-child(3) { padding-right: 5px; }
            .detail-container > .detail-item:nth-child(2) { grid-column: 1 / -1; grid-row: 2; border-top: 1px dashed var(--border-color); padding-top: 15px; }
            .detail-container > .detail-item:nth-child(4) { grid-column: 1 / -1; grid-row: 3; border-top: 1px dashed var(--border-color); padding-top: 15px;}"""

_DETAIL_NEW = """            /* watashi v12.3.82dev: the row detail sheet keeps the desktop
               4-column layout on phones; the sheet is 900px wide and its
               parent scrolls sideways, exactly like the desktop look */
            .detail-container { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; padding: 20px; width: 900px; max-width: none; }
            .detail-container > .detail-item { grid-column: auto !important; grid-row: auto !important; border-top: 0 !important; padding-top: 0 !important; }
            .detail-container > .detail-item:nth-child(1) { border-right: 1px dashed var(--border-color) !important; padding-right: 15px !important; }
            .detail-item { border-left: none !important; padding-left: 0 !important; }
            /* the edit-user modal keeps the desktop two-column layout on
               phones (the user asked for an identical design), so only the
               field chrome gets tighter here, not the grid */
            .modal-body .form-grid { grid-template-columns: 1fr 1fr !important; }
            .modal-body .form-grid .full-width { grid-column: span 2 !important; }
            .modal-body .form-grid { gap: 12px; }
            .modal-body .form-label { white-space: normal; line-height: 1.5; }
            .modal-body .form-label i { display: none; }
            .modal-body .toggle-wrapper { padding: 10px; }
            .modal-body .toggle-label { font-size: 12px; }"""

_FORM_GRID_MEDIA_OLD = """        @media (max-width: 768px) {

            .modal-body .form-grid { grid-template-columns: 1fr !important; }
            .modal-body .form-grid .full-width { grid-column: span 1 !important; }
}"""

SPA_STYLE_PATCHES = [
    (_MODAL_BOX_OLD, _MODAL_BOX_NEW),
    (_PHONE_MODAL_OLD, _PHONE_MODAL_NEW),
    (_DETAIL_OLD, _DETAIL_NEW),
    (_FORM_GRID_MEDIA_OLD, ''),
]


def patch_spa_look(html):
    """Apply the SPA-only styling decisions that the server template must keep
    as-is (the plain panel renders the unpatched markup)."""
    for old, new in SPA_STYLE_PATCHES:
        html = html.replace(old, new)
    return html


def main():
    from extract_monitoring import LANGS, set_lang
    for lang in LANGS:
        set_lang(lang)
        html = make_env().get_template('users_list.html').render(**demo_context())
        html = patch_spa_look(html)
        html = re.sub(r'<script src="[^"]*chart\.umd\.min\.js"[^>]*></script>', '', html)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'users{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        with open(os.path.join(OUT, f'users{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(wire_api('\n'.join(scripts)) + '\n')
        left = html.count('{{') + html.count('{%')
        print(f'users[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved jinja')


if __name__ == '__main__':
    main()
