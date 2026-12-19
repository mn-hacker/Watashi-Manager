#!/usr/bin/env python3
"""Extract the real panel dashboard (markup, CSS, JS) into the SPA's public/panel.

The result is a verbatim copy of the panel's own assets with the Jinja
expressions resolved to demo values, so the SPA renders the same page the
panel serves.
"""
import re, os, shutil, glob

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src/watashipanel'
OUT = '/vercel/sandbox/repo/repo/watashi-panel/dashboard-spa/public/panel'

# ---------- fa translations from the panel's own catalog ----------
def load_po(path):
    pairs, msgid, msgstr = {}, None, None
    def flush():
        nonlocal msgid, msgstr
        if msgid is not None and msgstr:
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

FA = load_po(os.path.join(SRC, 'translations/fa/LC_MESSAGES/messages.po'))

def tr(s):
    from extract_monitoring import dic_for, CUR_LANG
    return dic_for(CUR_LANG[0]).get(s, s)

ROUTES = {
    'admin.Dashboard:index': '#dashboard',
    'admin.MonitoringAdmin:index': '#monitoring',
    'admin.UsageAdmin:index': '#usage',
    'flask.user.index_view': '#users',
    'flask.adminuser.index_view': '#admins',
    'admin.AccountAdmin:index': '#account',
    'admin.SettingAdmin:index': '#settings',
    'admin.Actions:index': '#actions',
    'admin.Backup:index': '#backup',
    'admin.CoreAdmin:index': '#cores',
    'admin.ApiAdmin:index': '#api',
    'admin.PersonalizeAdmin:index': '#personalize',
    'admin.UserPageAdmin:index': '#userpage',
    'admin.BotAdmin:index': '#bot',
    'admin.ProxyAdmin:index': '#proxies',
    'admin.ConfigHealthAdmin:index': '#health',
    'admin.TunnelAdmin:index': '#tunnel',
    'admin.NodesAdmin:index': '#nodes',
    'flask.domain.index_view': '#domains',
    'admin.InboundAdmin:index': '#inbounds',
    'admin.OutboundAdmin:index': '#outbounds',
    'admin.RoutingAdmin:index': '#routing',
}

def strip_comments(text):
    return re.sub(r'\{#.*?#\}', '', text, flags=re.S)

def strip_set(text):
    return re.sub(r'^[ \t]*\{% set .*?%\}[ \t]*\n', '', text, flags=re.M)

def strip_blocks(text):
    return re.sub(r'\{%\s*block [^%]*?%\}(.*?)\{%\s*endblock\s*%\}', r'\1', text, flags=re.S)

def translate_exprs(text):
    def sub(m):
        inner = m.group(1).strip()
        if re.match(r"""_\s*\(""", inner):
            mm = re.match(r"""_\s*\(\s*['"](.*?)['"](?:\s*,.*)?\)\s*$""", inner, flags=re.S)
            if mm:
                s = mm.group(1)
                if '%(n)s' in s:
                    return tr(s).replace('%(n)s', '8')
                return tr(s)
        return m.group(0)
    return re.sub(r'\{\{(.*?)\}\}', sub, text, flags=re.S)

def eval_cond(cond, pairs):
    for key, val in pairs:
        if key in cond:
            m = re.search(re.escape(key) + r"\s*(==|!=)\s*'([^']*)'", cond)
            if m:
                op, lit = m.group(1), m.group(2)
                return (val == lit) if op == '==' else (val != lit)
            return bool(val)
    return None

def resolve_ifs(text, pairs):
    """Resolve if/elif/else/endif chains with no nested if inside."""
    chain = re.compile(r'\{%\s*if (?!.*?\{%\s*if )(.*?)%\}(.*?)\{%\s*endif\s*%\}', re.S)
    def sub(m):
        cond0, rest = m.group(1).strip(), m.group(2)
        parts = re.split(r'\{%\s*(elif .*?|else)\s*%\}', rest, flags=re.S)
        branches = [(cond0, parts[0])]
        i = 1
        while i < len(parts):
            tag = parts[i].strip()
            if tag == 'else':
                branches.append((None, parts[i + 1]))
            else:
                branches.append((tag[4:].strip(), parts[i + 1]))
            i += 2
        for cond, body in branches:
            if cond is None:
                return body
            r = eval_cond(cond, pairs)
            if r:
                return body
            if r is None:
                return ''
        return ''
    prev = None
    while prev != text:
        prev = text
        text = chain.sub(sub, text)
    return text

def value_subs(text):
    reps = {
        '{{ version }}': '12.3.57dev',
        '{{ stats.system.cpu_percent | default(0, true) }}': '12.4',
        '{{ (stats.system.ram_percent | default(0, true)) or ((stats.system.ram_used | default(0, true)) / (stats.system.ram_total | default(1, true)) * 100) }}': '46.3',
        '{{ (stats.system.num_cpus | default(0, true)) }}': '8',
        '{{ (stats.system.load_avg_1min | default(0, true)) | round(2) }}': '0.24',
        '{{ (stats.system.load_avg_5min | default(0, true)) | round(2) }}': '0.51',
        '{{ (stats.system.load_avg_15min | default(0, true)) | round(2) }}': '0.42',
        '{{ (stats.system.cpu_percent | default(0, true)) | round(1) }}': '12.4',
        '{{ ((stats.system.ram_percent | default(0, true)) or ((stats.system.ram_used | default(0, true)) / (stats.system.ram_total | default(1, true)) * 100)) | round(1) }}': '46.3',
        '{{ ((stats.system.net_recv_rate | default(0, true)) / 1048576) | round(2) }}': '3.27',
        '{{ ((stats.system.net_sent_rate | default(0, true)) / 1048576) | round(2) }}': '1.85',
        '{{ (stats.system.ram_used | default(0, true)) | round(2) }}': '7.38',
        '{{ (stats.system.ram_total | default(0, true)) | round(2) }}': '15.63',
        '{{ (stats.system.swap_used | default(0, true)) | round(0) | int }}': '512',
        '{{ (stats.system.swap_total | default(0, true)) | round(0) | int }}': '2048',
        '{{ (stats.system.disk_used | default(0, true)) | round(2) }}': '38.21',
        '{{ (stats.system.disk_total | default(0, true)) | round(2) }}': '78.40',
        '{{ (stats.system.total_connections | default(0, true)) }}': '148',
        '{{ ((stats.system.panel_ram | default(0, true)) * 1024) | round(1) }}': '215.0',
        '{{ (stats.system.panel_ram_share | default(0, true)) | round(1) }}': '5.2',
        '{{ (stats.system.net_total_cumulative_GB | default(0, true)) | round(2) }}': '1284.52',
        '{{ (stats.system.net_recv_cumulative_GB | default(0, true)) | round(2) }}': '903.11',
        '{{ (stats.system.net_sent_cumulative_GB | default(0, true)) | round(2) }}': '381.41',
        '{{ usage_history.total.users if usage_history and usage_history.total else 0 }}': '128',
        '{{ (usage_history.total.usage if usage_history and usage_history.total else 0) | filesizeformat(True) }}': '2.31 GB',
        "{{ g.account.name if g and g.account else \"Admin\" }}": 'Owner',
        '{{ g.account.username if g and g.account and g.account.username else "" }}': 'owner',
        '{{ ws_avatar_index() }}': '3',
        '{{ ws_avatar_letter() }}': 'O',
        "{{ hurl_for('admin.CoreAdmin:index') }}": '#',
        "{{ hurl_for('admin.PersonalizeAdmin:save') | tojson }}": "wsApi('personalize/save')",
        "{{ ws_layout_csrf() | tojson }}": '""',
        "{{ hurl_for('admin.bell_feed') | tojson }}": "wsApi('bell/feed/')",
        "{{ hurl_for('api_admin.AdminServerStatusApi', admin_id=request.args.get('admin_id')) }}": "wsPanelApi('api/v2/admin/server_status/')",
        "{{ hurl_for('admin.CoreAdmin:list_cores') }}": "wsApi('cores/list')",
        "{{ ws_ui_dir(_ui) }}": 'rtl',
        "{{ ws_lang_dir() }}": 'rtl',
        "{{ _ui.palette }}": 'aqua',
        "{{ _ui.direction }}": 'rtl',
        "{{ _ui.mode }}": '',
        "{{ _ui.cursor }}": 'default',
        "{{ _ui.scrollbar }}": 'default',
        "{{ _ui.motion }}": 'full',
        "{{ ws_palette_bg(_ui.palette) }}": '#0b1020',
        "{{ ws_palette_bg(_ui.palette) | tojson }}": '"#0b1020"',
        "{{ 'fa-sliders' if _wm.advanced else 'fa-wand-magic-sparkles' }}": 'fa-wand-magic-sparkles',
        "{{ 'simple' if _wm.advanced else 'advanced' }}": 'advanced',
        "{{ 'advanced' if _wm.advanced else 'simple' }}": 'simple',
        "{{ _('Advanced') if _wm.advanced else _('Simple') }}": '__SIMPLE__',
        "{{ _pt.get(active_page|default(''), _('Dashboard')) }}": '__DASH__',
    }
    for k, v in reps.items():
        text = text.replace(k, v)
    return text

def leftover_report(text, label):
    left = [l for l in text.splitlines() if '{{' in l or '{%' in l]
    if left:
        print(f'--- leftover {label} ({len(left)}) ---')
        for l in left[:20]:
            print('   ', l.strip()[:160])
    else:
        print(f'clean: {label}')

# ---------- 1. copy static assets ----------
for sub in ('css', 'js', 'fonts', 'webfonts'):
    os.makedirs(os.path.join(OUT, sub), exist_ok=True)
for f in ('font-awesome.css', 'watashi-palettes.css', 'watashi-shell.css', 'watashi-ui.css'):
    shutil.copy2(os.path.join(SRC, 'static/css', f), os.path.join(OUT, 'css', f))
shutil.copy2(os.path.join(SRC, 'static/js/watashi-shell.js'), os.path.join(OUT, 'js/watashi-shell.js'))
shutil.copy2(os.path.join(SRC, 'static/js/watashi-ui.js'), os.path.join(OUT, 'js/watashi-ui.js'))
for f in glob.glob(os.path.join(SRC, 'static/fonts/Vazir*')):
    shutil.copy2(f, os.path.join(OUT, 'fonts', os.path.basename(f)))
for f in glob.glob(os.path.join(SRC, 'static/webfonts/fa-*')):
    shutil.copy2(f, os.path.join(OUT, 'webfonts', os.path.basename(f)))
print('assets copied')

# ---------- 2. shell (overlay + sidebar + header) ----------
layout = open(os.path.join(SRC, 'templates/theme_layout.html'), encoding='utf-8').read()
start = layout.index('<div class="overlay"')
end = layout.index('<main class="main-content">')
h_start = layout.index('<div class="sidebar-toggle"')
h_end = layout.index('{% block body %}{% endblock %}')
shell = layout[start:end] + '\n' + layout[h_start:h_end]
shell = ("<script>var WS_PROF_ON = " + __import__('json').dumps(tr('on')) +
         "; var WS_PROF_OFF = " + __import__('json').dumps(tr('off')) + ";</script>\n") + shell
shell = strip_comments(shell)
# resolve the profile avatar up front: keep the no-photo (letter) branch
shell = re.sub(r'\{% if _ws_photo %\}.*?\{% else %\}(.*?)\{% endif %\}', r'\1', shell, flags=re.S)
# resolve the simple-mode pill up front, before the if-chain can touch it
shell = re.sub(
    r'\{% if _wm %\}<button type="button" class="ws-mode-pill.*?</button>\{% endif %\}',
    '<button type="button" class="ws-mode-pill" id="wsModePill" onclick="wsModeAsk(\'advanced\')"'
    ' title="__PILLTITLE__"><i class="fa-solid fa-wand-magic-sparkles"></i> <span>__PILL__</span></button>',
    shell, flags=re.S)
shell = strip_set(shell)
shell = re.sub(r'\{% set .*?%\}', '', shell, flags=re.S)
# inner tags first: active page is the dashboard, so open/active marks resolve to it
shell = re.sub(r'\{% if _ap in _overview %\}(.*?)\{% endif %\}', r'\1', shell, flags=re.S)
shell = re.sub(r'\{% if _ap in (_access|_network|_system|_advanced) %\}(.*?)\{% endif %\}', '', shell, flags=re.S)
shell = re.sub(r"\{% if _ap == 'dashboard' %\}(.*?)\{% endif %\}", r'\1', shell, flags=re.S)
shell = re.sub(r"\{% if _ap == '[a-z_]+' %\}(.*?)\{% endif %\}", '', shell, flags=re.S)
shell = re.sub(r'\{% if _wm\.advanced %\}(.*?)\{% endif %\}', '', shell, flags=re.S)
# the advanced menu group exists only for an admin granted an advanced page;
# the SPA hides it again when the account has no such capability
shell = re.sub(r'\{% if ws_can_advanced\(\) %\}(.*?)\{% endif %\}', r'\1', shell, flags=re.S)
# a full admin: every capability door stays (no nested tags left above)
shell = re.sub(r"\{% if ws_can\('[^']+'\)\s*%\}(.*?)\{% endif %\}", r'\1', shell, flags=re.S)
# now the advanced-mode doors have no nested tags: drop them for the simple mode
shell = re.sub(r'\{% if _wm and \(.*?%\}.*?\{% endif %\}', '', shell, flags=re.S)
shell = resolve_ifs(shell, [
    ('_can_over', True), ('_can_access', True), ('_can_net', True), ('_can_sys', True),
    ('_wm', True),
])
shell = re.sub(r"\{\{ hurl_for\('([^']+)'[^)]*\)\s*\}\}", lambda m: ROUTES.get(m.group(1), '#'), shell)
# the SPA signs out through the API, so the sign-out link carries a hook
shell = shell.replace('class="ws-prof-item danger" href="#"', 'class="ws-prof-item danger" href="#" data-ws-logout')
# avatar: keep the no-photo (letter) branch
shell = re.sub(r'\{% if _ws_photo %\}.*?\{% else %\}(.*?)\{% endif %\}', r'\1', shell, flags=re.S)
shell = strip_blocks(shell)
shell = translate_exprs(shell)
shell = value_subs(shell)
shell = shell.replace('__SIMPLE__', tr('Simple'))
shell = shell.replace('__DASH__', tr('Dashboard'))
shell = shell.replace('__PILL__', tr('Simple'))
shell = shell.replace('__PILLTITLE__', tr('Simple or advanced mode'))
shell = re.sub(r'\n{3,}', '\n\n', shell)
leftover_report(shell, 'shell')
open(os.path.join(OUT, 'shell.html'), 'w', encoding='utf-8').write(shell)
print('shell.html written,', len(shell), 'bytes')

# ---------- 3. dashboard body ----------
idx = open(os.path.join(SRC, 'panel/admin/templates/index.html'), encoding='utf-8').read()

style = idx[idx.index('<style>') + len('<style>'):]
style = style[:style.index('</style>')]

body_start = idx.index('<div class="page-title-section')
body_end = idx.index('<!-- watashi v12.2.91: apexcharts')
body = idx[body_start:body_end]

from extract_monitoring import LANGS, set_lang

for lang in LANGS:
    set_lang(lang)
    for chunk_name, chunk in (('style', style), ('body', body)):
        c = strip_comments(chunk)
        c = strip_set(c)
        c = resolve_ifs(c, [('hutils.utils.is_panel_outdated()', False), ('_ws_ch', 'develop')])
        c = translate_exprs(c)
        c = value_subs(c)
        c = re.sub(r'\n{3,}', '\n\n', c)
        leftover_report(c, f'dashboard {chunk_name}')
        suffix = '' if lang == 'fa' else f'-{lang}'
        if chunk_name == 'style':
            open(os.path.join(OUT, f'dashboard{suffix}.css'), 'w', encoding='utf-8').write(c)
        else:
            open(os.path.join(OUT, f'dashboard{suffix}.html'), 'w', encoding='utf-8').write(c)
    print(f'dashboard[{lang}].css / dashboard[{lang}].html written')

# ---------- 4. live script ----------
s_start = idx.index('<script>', idx.index('<!-- watashi v12.2.91: apexcharts'))
script = idx[s_start:]
script_end = script.index('</script>') + len('</script>')
script = script[:script_end]
inner = script[script.index('>') + 1:script.rindex('</')]
from extract_monitoring import LANGS, set_lang

for lang in LANGS:
    set_lang(lang)
    inner = strip_comments(inner)
    inner = strip_set(inner)
    inner = translate_exprs(inner)
    inner = value_subs(inner)
    # endpoints: the template keeps its quotes around the expression, so the
    # runtime wsApi()/wsPanelApi() call must drop them
    inner = re.sub(r'["\']((?:wsApi|wsPanelApi)\(.*?\))["\']', r'\1', inner)
    # demo fallback: the SPA preview has no panel backend, so a failed stats poll
    # feeds a small simulated stream instead of leaving the cards still
    inner = inner.replace(
        '.catch(error => console.log("Error fetching stats:", error))',
        '.catch(() => update_from_json(window.wsDemoTick && window.wsDemoTick()))'
    )
    leftover_report(inner, 'script')
    suffix = '' if lang == 'fa' else f'-{lang}'
    open(os.path.join(OUT, f'dashboard{suffix}-live.js'), 'w', encoding='utf-8').write(inner)
    print(f'dashboard[{lang}]-live.js written,', len(inner), 'bytes')
