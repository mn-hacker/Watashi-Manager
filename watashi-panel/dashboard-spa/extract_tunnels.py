#!/usr/bin/env python3
"""Render the panel's own tunnel page into the SPA's public/panel.

Same approach as extract_health.py: tunnel_management.html is rendered with
Jinja against demo data, then the CSRF-free endpoints of the page are pointed
at wsApi() so the page talks to the panel it is served from.

    python3 extract_tunnels.py
"""

import os
import re

from jinja2 import ChoiceLoader, DictLoader, Environment, FileSystemLoader

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src/watashipanel'
OUT = '/vercel/sandbox/repo/repo/watashi-panel/dashboard-spa/public/panel'
TPL = os.path.join(SRC, 'panel/admin/templates')
PO_DIR = os.path.join(SRC, 'translations')

LANGS = ('fa', 'en', 'ru', 'zh')
CUR_LANG = 'fa'

# The marker wire_api() turns into wsApi('<path>'); wsApi adds the admin prefix
# and the child-account id, exactly as it does for every other ported page.
API_TOKEN = '__WSAPI__'

def route_base(view):
    """The path the panel registers a view on, read from the panel itself."""
    path = os.path.join(SRC, 'panel/admin/__init__.py')
    try:
        with open(path, encoding='utf-8') as fh:
            src = fh.read()
    except OSError:
        return 'tunnel/'
    m = re.search(r'%s\.register\([^)]*route_base=[\'"]([^\'"]+)' % view, src)
    return m.group(1).strip('/') + '/' if m else 'tunnel/'


BASE = route_base('TunnelAdmin')

URLS = {
    'index': '#tunnel',
    'list': API_TOKEN + BASE + 'api/tunnels',
    'install': API_TOKEN + BASE + 'install-core',
    'uninstall': API_TOKEN + BASE + 'uninstall-core',
    'iran': API_TOKEN + BASE + 'create/iran',
    'kharej': API_TOKEN + BASE + 'create/kharej',
    'master': API_TOKEN + BASE + 'master-toggle',
    'toggle': API_TOKEN + BASE + 'toggle/__ID__',
    'restart': API_TOKEN + BASE + 'restart/__ID__',
    'delete': API_TOKEN + BASE + 'delete/__ID__',
    'edit': API_TOKEN + BASE + 'edit/__ID__',
    'get': API_TOKEN + BASE + 'get/__ID__',
    'logs': API_TOKEN + BASE + 'logs/__ID__',
    'status': API_TOKEN + BASE + 'status/__ID__',
}

DEMO_TUNNELS = [
    {
        'id': 'iran8443', 'type': 'iran', 'tunnel_port': '8443',
        'config_ports': ['443', '2087'], 'token': 'musixal-7Hq2Lm',
        'transport': 'tcp', 'nodelay': True, 'heartbeat': True,
        'ipv6': False, 'config_path': '/etc/rathole/iran8443.toml',
        'remote_addr': '', 'status': 'active', 'boot': 'enabled',
    },
    {
        'id': 'kharej8443', 'type': 'kharej', 'tunnel_port': '8443',
        'config_ports': ['443', '2087'], 'token': 'musixal-7Hq2Lm',
        'transport': 'tcp', 'nodelay': True, 'heartbeat': True,
        'ipv6': False, 'config_path': '/etc/rathole/kharej8443.toml',
        'remote_addr': 'iran.example.net:8443', 'status': 'active',
        'boot': 'enabled',
    },
    {
        'id': 'kharej9000', 'type': 'kharej', 'tunnel_port': '9000',
        'config_ports': ['2096'], 'token': 'musixal-7Hq2Lm',
        'transport': 'tcp', 'nodelay': True, 'heartbeat': False,
        'ipv6': False, 'config_path': '/etc/rathole/kharej9000.toml',
        'remote_addr': 'iran.example.net:9000', 'status': 'stopped',
        'boot': 'disabled',
    },
]

DEMO_STATS = {
    'total_tunnels': 3,
    'active_tunnels': 2,
    'iran_tunnels': 1,
    'kharej_tunnels': 2,
    'core_installed': True,
    'service_enabled': True,
}

TEXT_KEYS = {
    'copied': 'It was copied.',
    'copyFail': 'The copy failed.',
    'netFail': 'The panel did not answer.',
    'noRoute': 'The address of this part could not be built.',
    'reading': 'Reading...',
    'wrong': 'Something went wrong.',
    'done': 'Done.',
    'working': 'Working...',
    'yes': 'Yes',
    'editTtl': 'Edit the tunnel @ID@',
    'newIran': 'A new Iran-side tunnel',
    'newKharej': 'A new Kharej-side tunnel',
    'editHint': 'Change what you need; the file is written again and the tunnel restarted.',
    'iranHint': 'This server is the Iran side: it waits for the Kharej server to connect.',
    'kharejHint': 'This server is the Kharej side: it connects to the Iran server.',
    'save': 'Save',
    'build': 'Build',
    'needIp': 'The address of the Iran server is needed.',
    'needPort': 'A port is needed.',
    'badPort': 'The port must be a number between 1 and 65535.',
    'needPorts': 'At least one config port is needed.',
    'isOn': 'On',
    'isOff': 'Off',
    'running': 'Running',
    'stopped': 'Stopped',
    'restartTtl': 'Restart the tunnel @ID@',
    'restartTx': 'The tunnel stops for a moment and starts again. Open connections drop.',
    'restartGo': 'Restart',
    'dropTtl': 'Delete the tunnel @ID@',
    'dropTx': 'The config is deleted and the tunnel stops for good. This cannot be undone.',
    'dropGo': 'Delete',
    'logTtl': 'The log of @ID@',
    'logEmpty': 'The log is empty.',
    'installGo': 'Install the core',
    'uninstTtl': 'Remove the Rathole core',
    'uninstTx': 'Every tunnel on this server stops and the core is removed.',
    'uninstGo': 'Remove',
    'allOnTtl': 'Turn every tunnel on',
    'allOffTtl': 'Turn every tunnel off',
    'allOnTx': 'Every tunnel on this server starts.',
    'allOffTx': 'Every tunnel on this server stops.',
    'goOn': 'Turn on',
    'goOff': 'Turn off',
    'noneYet': 'Nothing to do: no tunnel has been built yet.',
}


def dic_for(lang):
    """The .po catalogue of one language, as {msgid: msgstr}."""
    path = os.path.join(PO_DIR, lang, 'LC_MESSAGES', 'messages.po')
    out = {}
    if not os.path.exists(path):
        return out

    def field(block, key):
        m = re.search(r'^%s ((?:"[^"]*"\s*)+)' % key, block, re.M)
        return ''.join(re.findall(r'"([^"]*)"', m.group(1))) if m else ''

    with open(path, encoding='utf-8') as fh:
        src = fh.read()
    for block in re.split(r'\n\s*\n', src):
        if 'msgid' not in block or 'msgstr' not in block:
            continue
        key, val = field(block, 'msgid'), field(block, 'msgstr')
        if key and val:
            out[key] = val
    return out


CATALOG = {lang: dic_for(lang) for lang in LANGS}


def tr(text):
    return CATALOG[CUR_LANG].get(text) or text


def set_lang(lang):
    global CUR_LANG
    CUR_LANG = lang


def tn_text():
    return {key: tr(text) for key, text in TEXT_KEYS.items()}


def tn_urls():
    return dict(URLS)


LAYOUT = """{% block header_actions %}<div class="page-head animated-item delay-1">{{ header_actions|safe }}</div>{% endblock %}
{% block body %}{{ body|safe }}{% endblock %}
"""

EXTRA_CSS = """
<style>
    .tn-acts { margin-bottom: 26px; }
    @media (max-width: 768px) {
        .tn-acts { margin-bottom: 20px; width: 100%; }
        .tn-pickr { flex: 1 1 0; min-width: 0; }
        .tn-trig { width: 100%; justify-content: center; }
    }
</style>
"""


def make_env():
    env = Environment(loader=ChoiceLoader([
        DictLoader({'theme_layout.html': LAYOUT}),
        FileSystemLoader(TPL),
    ]), autoescape=False)
    env.filters['tojson'] = lambda value, **kw: __import__('json').dumps(value)
    return env


def render(lang, out_name):
    set_lang(lang)
    env = make_env()
    tpl = env.get_template('tunnel_management.html')
    ctx = {
        'title': tr('Tunnel') + ' - Watashi Manager',
        'tunnels': DEMO_TUNNELS,
        'stats': DEMO_STATS,
        'tn_urls': tn_urls(),
        'tn_text': tn_text(),
        '_': tr,
        'get_flashed_messages': lambda *a, **k: [],
        'url_for': lambda *a, **k: '#',
        'hurl_for': lambda *a, **k: '#',
        'ws_can': lambda *a, **k: True,
        'request': type('R', (), {'args': {}, 'path': '/'})(),
        'session': {},
        'config': {},
    }
    html = tpl.render(**ctx)
    scripts = []

    def grab(m):
        if m.group(1).strip():
            scripts.append(m.group(1))
        return ''

    # innerHTML never runs a <script>, so the page's own script is handed to
    # the SPA's page runner as tunnels-live.js
    html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
    html = wire_api(html)
    html += EXTRA_CSS
    with open(os.path.join(OUT, out_name), 'w', encoding='utf-8') as fh:
        fh.write(html.strip() + '\n')
    live_name = out_name.replace('.html', '-live.js')
    body = wire_api('\n'.join(scripts))
    with open(os.path.join(OUT, live_name), 'w', encoding='utf-8') as fh:
        fh.write(body.strip() + '\n')
    print('wrote', out_name, len(html), 'bytes and', live_name, len(body), 'bytes')


def wire_api(html):
    """Point every marked address at wsApi() so the page uses the panel it is served from."""
    return re.sub(r'"' + API_TOKEN + r'([^"]*)"', lambda m: "wsApi('%s')" % m.group(1), html)


def main():
    os.makedirs(OUT, exist_ok=True)
    for lang in LANGS:
        out_name = 'tunnels.html' if lang == 'fa' else 'tunnels-%s.html' % lang
        render(lang, out_name)


if __name__ == '__main__':
    main()
