#!/usr/bin/env python3
"""Render the panel's own monitoring page into the SPA's public/panel.

The template is rendered with Jinja against demo data in the panel's real
shapes (users, stats, os_distribution, device_trend, trend_spike,
app_distribution, operator_distribution), so the preview shows exactly the
page the panel serves. The page's inline scripts are pulled out into
monitoring-live.js because innerHTML never executes them.
"""
import datetime
import json
import os
import re
import shutil

from jinja2 import ChoiceLoader, DictLoader, Environment, FileSystemLoader

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src/watashipanel'
OUT = '/vercel/sandbox/repo/repo/watashi-panel/dashboard-spa/public/panel'
TPL = os.path.join(SRC, 'panel/admin/templates')
STATIC = os.path.join(SRC, 'static')
# PO path is per-language now: see PO_DIR/LANGS

ROUTES = {
    'admin.Dashboard:index': '#dashboard',
    'admin.MonitoringAdmin:index': '#monitoring',
    'admin.SettingAdmin:index': '#settings',
    'admin.UsageAdmin:index': '#usage',
}


def load_po(path):
    pairs, msgid, msgstr = {}, None, None

    def flush():
        nonlocal msgid, msgstr
        if msgid and msgstr:
            pairs[msgid] = msgstr
        msgid, msgstr = None, None

    with open(path, encoding='utf-8') as fh:
        for line in fh:
            line = line.strip()
            if line.startswith('msgid "'):
                flush()
                msgid = line[7:-1]
            elif line.startswith('msgstr "') and msgid is not None:
                msgstr = line[8:-1]
            elif line.startswith('"') and msgid is not None:
                if msgstr is not None:
                    msgstr += line[1:-1]
                else:
                    msgid += line[1:-1]
            elif not line:
                flush()
    flush()
    return pairs


PO_DIR = os.path.join(SRC, 'translations')
LANGS = ('fa', 'en', 'ru', 'zh')
CUR_LANG = ['fa']

_PO_CACHE = {}


def dic_for(lang):
    if lang not in _PO_CACHE:
        _PO_CACHE[lang] = load_po(os.path.join(PO_DIR, lang, 'LC_MESSAGES/messages.po'))
    return _PO_CACHE[lang]


def tr(s):
    return dic_for(CUR_LANG[0]).get(s, s)


def set_lang(lang):
    """Point tr() and the env at one language's dictionary."""
    CUR_LANG[0] = lang


def _device(hwid, model, os_name, app, operator, online, seen):
    return {
        'hwid': hwid,
        'model': model,
        'os': os_name,
        'name': f'{os_name} {model}'.strip(),
        'online': online,
        'last_seen': seen,
        'created_at': seen,
        'app': app,
        'operator': operator,
    }


RAW_USERS = [
    ('OwnerbbUUAaUD', 'علی', 2, True, 1, [
        ('A1', 'Pixel 7', 'Android 14', 'v2rayNG', 'MCI'),
        ('A2', 'iPhone 15', 'iOS 17', 'Streisand', 'Irancell'),
        ('A3', 'Galaxy A54', 'Android 13', 'v2rayNG', 'MCI')]),
    ('u2', 'مریم', 3, False, 3, [
        ('B1', 'iPhone 13', 'iOS 17', 'Happ', 'Irancell'),
        ('B2', 'Redmi Note 12', 'Android 13', 'Happ', 'MCI')]),
    ('u3', 'رضا', 1, True, 0, [('C1', 'M311', 'Android 12', 'v2rayNG', 'Rightel')]),
    ('u4', 'سارا', 2, False, 12, [
        ('D1', 'MacBook Pro', 'macOS 14', 'Hiddify', 'Irancell'),
        ('D2', 'iPad Air', 'iOS 17', 'Hiddify', 'Irancell')]),
    ('u5', 'حسین', 5, False, 45, [
        ('E1', 'Windows 11', 'Windows 11', 'v2rayN', 'MCI'),
        ('E2', 'Pixel 6a', 'Android 14', 'v2rayNG', 'MCI'),
        ('E3', 'Pixel 6a', 'Android 14', 'v2rayNG', 'MCI'),
        ('E4', 'Nokia 5', 'Android 9', 'NapsternetV', 'Shatel')]),
    ('u6', 'نگار', 2, True, 8, [
        ('F1', 'iPhone 12', 'iOS 16', 'Sing-box', 'Irancell'),
        ('F2', 'iPhone 12', 'iOS 16', 'Sing-box', 'Irancell')]),
    ('u7', 'امیر', 3, False, 120, [('G1', 'Galaxy S21', 'Android 14', 'v2rayNG', 'MCI')]),
    ('u8', 'زهرا', 1, False, 240, [
        ('H1', 'Redmi 10', 'Android 13', 'Happ', 'Irancell'),
        ('H2', 'Redmi 10', 'Android 13', 'Happ', 'Irancell')]),
    ('u9', 'بابک', 4, True, 20, [
        ('I1', 'Windows 10', 'Windows 10', 'v2rayN', 'MCI'),
        ('I2', 'Pixel 5', 'Android 13', 'v2rayNG', 'MCI'),
        ('I3', 'iPad 9', 'iOS 16', 'Streisand', 'Irancell')]),
    ('u10', 'الهام', 2, False, 300, [('J1', 'Galaxy A53', 'Android 14', 'Happ', 'Rightel')]),
    ('u11', 'سینا', 1, False, 15, [('K1', 'Nova 9', 'Android 12', 'v2rayNG', 'MCI')]),
    ('u12', 'پریسا', 3, True, 2, [
        ('L1', 'iPhone 14', 'iOS 17', 'Happ', 'Irancell'),
        ('L2', 'MacBook Air', 'macOS 15', 'Hiddify', 'Irancell')]),
]


def demo_users():
    now = datetime.datetime.now()

    def stamp(mins):
        return (now - datetime.timedelta(minutes=mins)).strftime('%Y-%m-%d %H:%M')

    users = []
    for i, (uuid, name, limit, enforced, seen, devices) in enumerate(RAW_USERS):
        devs = [_device(hw, mo, osn, app, op, idx == 0, stamp(seen + idx * 7))
                for idx, (hw, mo, osn, app, op) in enumerate(devices)]
        total = (18 + i * 7) * 1073741824 + i * 1234567
        shares = [(0.58, 0.27, 0.1, 0.05)[k] if k < 4 else 0.02 for k in range(len(devs))]
        for d, w in zip(devs, shares):
            d['usage'] = int(total * w / (sum(shares) or 1))
        users.append({
            'uuid': uuid,
            'name': name,
            'is_active': True,
            'enabled': True,
            'limit': limit,
            'device_count': len(devs),
            'over_limit': len(devs) > limit,
            'enforced': enforced,
            'total_usage': total,
            'online': seen <= 2,
            'last_online': stamp(seen),
            'devices': devs,
        })
    users.sort(key=lambda u: (not u['over_limit'], -u['device_count']))
    return users


def demo_context():
    users = demo_users()
    today = datetime.date.today()
    trend = []
    for i in range(30):
        day = today - datetime.timedelta(days=29 - i)
        trend.append({'date': day.strftime('%m/%d'), 'count': 2 + (i * 5 + 3) % 9 - (3 if i > 24 else 0)})
    stats = {
        'users_with_devices': len(users),
        'total_devices': sum(u['device_count'] for u in users),
        'total_users': 128,
        'users_over_limit': sum(1 for u in users if u['over_limit']),
        'limit_enabled': True,
        'forced': True,
    }
    return {
        'users': users,
        'stats': stats,
        'os_distribution': [
            {'label': 'Android', 'count': 104}, {'label': 'iOS', 'count': 61},
            {'label': 'Windows', 'count': 22}, {'label': 'macOS', 'count': 9},
            {'label': 'Linux', 'count': 4},
        ],
        'device_trend': trend,
        'trend_spike': None,
        'app_distribution': [
            {'label': 'v2rayNG', 'count': 71}, {'label': 'Happ', 'count': 58},
            {'label': 'Streisand', 'count': 24}, {'label': 'Hiddify', 'count': 19},
            {'label': 'v2rayN', 'count': 15}, {'label': 'Sing-box', 'count': 13},
        ],
        'operator_distribution': [
            {'label': 'MCI', 'count': 82}, {'label': 'Irancell', 'count': 64},
            {'label': 'Rightel', 'count': 31}, {'label': 'Shatel', 'count': 23},
        ],
    }


# Real panel endpoints the ported pages call, relative to the admin blueprint's
# prefix — wsApi() adds /<proxy_path>/admin/ at runtime. Taken from the panel's
# own url_map, so a write can never fall back to '#'.
API_TARGETS = {
    'admin.UserAdmin:save_note': 'user/save_note',
    'admin.UserAdmin:save_protocols': 'user/save_protocols',
    'admin.AdminstratorAdmin:save_note': 'adminuser/save_note',
    'admin.AdminstratorAdmin:ws_save_admin': 'adminuser/ws_save_admin',
    'admin.MonitoringAdmin:api_online_status': 'monitoring-admin/api/online-status',
    'admin.AccountAdmin:save_profile': 'account-admin/save_profile',
    'admin.AccountAdmin:change_password': 'account-admin/change_password',
    'admin.AccountAdmin:rotate_link': 'account-admin/rotate_link',
    'admin.AccountAdmin:upload_photo': 'account-admin/upload_photo',
    'admin.AccountAdmin:remove_photo': 'account-admin/remove_photo',
    'admin.CoreAdmin:list_cores': 'cores/list',
    'admin.DomainAdmin:ws_health': 'domain/ws_health/',
    'admin.DomainAdmin:ws_usage': 'domain/ws_usage/',
    'admin.DomainAdmin:ws_allowed': 'domain/ws_allowed/',
    'admin.DomainAdmin:ws_toggle': 'domain/ws_toggle/',
    'admin.DomainAdmin:ws_order': 'domain/ws_order/',
    'admin.DomainAdmin:ws_forget': 'domain/ws_forget/',
    'admin.DomainAdmin:ws_cert_force': 'domain/ws_cert_force/',
    'admin.DomainAdmin:ws_cert_status': 'domain/ws_cert_status/',
    'admin.DomainAdmin:create_view': 'domain/new/',
    'admin.DomainAdmin:index_view': 'domain/',
    'admin.bell_feed': 'bell/feed/',
    'admin.PersonalizeAdmin:save': 'personalize/save',
    'admin.UserPageAdmin:save': 'userpage/save',
    'admin.UserPageAdmin:design': 'userpage/design',
    'admin.AdvKeysAdmin:list_keys': 'advkeys/list',
    'admin.AdvKeysAdmin:create': 'advkeys/create',
    'admin.AdvKeysAdmin:revoke': 'advkeys/revoke',
    'admin.AdvKeysAdmin:toggle': 'advkeys/toggle',
    'admin.AdvancedModeAdmin:state': 'advmode/state',
    'admin.AdvancedModeAdmin:set_mode': 'advmode/set',
    'admin.InboundAdmin:index': 'inbounds/',
    'admin.InboundAdmin:state': 'inbounds/state',
    'admin.InboundAdmin:keys': 'inbounds/keys',
    'admin.InboundAdmin:port': 'inbounds/port',
    'admin.InboundAdmin:check': 'inbounds/check',
    'admin.InboundAdmin:save': 'inbounds/save',
    'admin.InboundAdmin:toggle': 'inbounds/toggle',
    'admin.InboundAdmin:delete': 'inbounds/delete',
    'admin.InboundAdmin:apply': 'inbounds/apply',
    'admin.InboundAdmin:mode': 'inbounds/mode',
    'admin.OutboundAdmin:index': 'outbounds/',
    'admin.OutboundAdmin:save': 'outbounds/save',
    'admin.OutboundAdmin:delete': 'outbounds/delete',
    'admin.OutboundAdmin:toggle': 'outbounds/toggle',
    'admin.OutboundAdmin:test': 'outbounds/test',
    'admin.OutboundAdmin:rows': 'outbounds/rows',
    'admin.OutboundAdmin:connect': 'outbounds/connect',
    'admin.OutboundAdmin:fallbacks': 'outbounds/fallbacks',
    'admin.RoutingAdmin:index': 'routing/',
    'admin.RoutingAdmin:save': 'routing/save',
    'admin.RoutingAdmin:delete': 'routing/delete',
    'admin.RoutingAdmin:toggle': 'routing/toggle',
    'admin.RoutingAdmin:move': 'routing/move',
    'admin.RoutingAdmin:test': 'routing/test',
    'admin.BotAdmin:state': 'bot/state',
    'admin.BotAdmin:save': 'bot/save',
    'admin.BotAdmin:disconnect': 'bot/disconnect',
    'admin.BotAdmin:test': 'bot/test',
    'admin.BotAdmin:status': 'bot/status',
    'admin.BotAdmin:panels': 'bot/panels',
    'admin.BotAdmin:users': 'bot/users',
    'admin.BotAdmin:send': 'bot/send',
    'admin.BotAdmin:action': 'bot/action',
    'admin.BotAdmin:install_status': 'bot/install-status',
    'admin.BotAdmin:install': 'bot/install',
    'admin.BotAdmin:uninstall': 'bot/uninstall',
}
API_TOKEN = '__WSAPI__'


def wire_api(text):
    """Turn rendered __WSAPI__<path> markers into runtime wsApi() calls.

    The templates put these inside JS string literals, so the quoted form is
    what gets replaced; anything else is left untouched."""
    text = re.sub(r'(["\'])' + re.escape(API_TOKEN) + r'([^"\']*)\1',
                  lambda m: "wsApi('%s')" % m.group(2), text)
    # templates that keep the quotes around the expression (fetch("{{ ... }}"))
    return re.sub(r'["\']((?:wsApi|wsPanelApi)\(.*?\))["\']', r'\1', text)


def make_env():
    env = Environment(loader=ChoiceLoader([
        DictLoader({
            'theme_layout.html': '{% block body %}{% endblock %}',
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ]), autoescape=False)
    env.globals.update(
        _=lambda s, **kw: (dic_for(CUR_LANG[0]).get(s, s) % kw if kw else dic_for(CUR_LANG[0]).get(s, s)),
        gettext=lambda s, **kw: (dic_for(CUR_LANG[0]).get(s, s) % kw if kw else dic_for(CUR_LANG[0]).get(s, s)),
        hurl_for=lambda endpoint, **kw: (API_TOKEN + API_TARGETS[endpoint]) if endpoint in API_TARGETS else ROUTES.get(endpoint, '#'),
        url_for=lambda endpoint, **kw: './' + kw.get('filename', ''),
        ws_layout_csrf=lambda: '',
    )
    for name in ('u', 'n'):
        env.filters[name] = lambda v, *a, **k: v
    return env


def main():
    from extract_monitoring import LANGS, set_lang
    for lang in LANGS:
        set_lang(lang)
        ctx = demo_context()
        env = make_env()
        html = env.get_template('monitoring.html').render(**ctx)

        # the chart library is loaded before the page's own script; the fragment is
        # injected after load, so the caller loads it by URL instead
        html = re.sub(r'<script src="[^"]*chart\.umd\.min\.js"[^>]*></script>', '', html)

        scripts = []

        def grab(m):
            body = m.group(1)
            if body.strip():
                scripts.append(body)
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)

        # the page paints its big numbers in the accent colours, which are too light
        # on a white card; light theme gets darker shades so they stay readable
        html += """
<style>
html[data-theme="light"] .stat-card.green .stat-value { color: #047857 !important; }
html[data-theme="light"] .stat-card.orange .stat-value { color: #b45309 !important; }
html[data-theme="light"] .stat-card.blue .stat-value { color: #1d4ed8 !important; }
html[data-theme="light"] .live-indicator { color: #065f46 !important; }
</style>
"""

        os.makedirs(OUT, exist_ok=True)
        suffix = '' if lang == 'fa' else f'-{lang}'
        html = wire_api(html)
        body = wire_api('\n'.join(scripts))
        # the panel page is served from .../monitoring-admin/, so its relative base
        # works there; inside the SPA the base has to be the panel's own path
        body = body.replace(
            "var API_BASE = location.pathname.replace(/\\/+$/, '') + '/';",
            "var API_BASE = wsApi('monitoring-admin/');")
        with open(os.path.join(OUT, f'monitoring{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        with open(os.path.join(OUT, f'monitoring{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(body + '\n')
        if lang == 'fa':
            # the page polls api/devices; the preview answers that poll with this file
            with open(os.path.join(OUT, 'monitoring-demo.json'), 'w', encoding='utf-8') as fh:
                json.dump({'users': ctx['users'], 'stats': ctx['stats']}, fh, ensure_ascii=False)
        left = html.count('{{') + html.count('{%')
        print(f'monitoring[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved jinja')

    chart = os.path.join(STATIC, 'js/chart.umd.min.js')
    if os.path.exists(chart):
        os.makedirs(os.path.join(OUT, 'js'), exist_ok=True)
        shutil.copy2(chart, os.path.join(OUT, 'js/chart.umd.min.js'))

    write_entry()
    left = html.count('{{') + html.count('{%')
    print(f'monitoring.html {len(html)} bytes, {len(scripts)} inline scripts, {left} unresolved jinja')


def write_entry():
    """monitoring.html is index.html with its own title and page marker."""
    root = os.path.dirname(os.path.dirname(OUT))
    src = os.path.join(root, 'index.html')
    dst = os.path.join(root, 'monitoring.html')
    with open(src, encoding='utf-8') as fh:
        page = fh.read()
    page = page.replace('<title>واتاشی — داشبورد</title>', '<title>واتاشی — مانیتورینگ</title>')
    page = page.replace('<body>', '<body data-page="monitoring">', 1)
    with open(dst, 'w', encoding='utf-8') as fh:
        fh.write(page)
    print('monitoring.html entry written from index.html')


if __name__ == '__main__':
    main()
