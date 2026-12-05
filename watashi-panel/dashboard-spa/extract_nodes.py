#!/usr/bin/env python3
"""Render the panel's own nodes page into the SPA's public/panel.

Same approach as extract_health.py: nodes.html is rendered with Jinja against
demo data in the shapes NodesAdmin.index passes (node, node_error, nd_presets,
nd_presets_sites, nd_presets_covers, nd_cover_ids, nd_cover_rules,
nd_countries, nd_wg_nodes, nd_csrf). The demo constants mirror the WS_* ones in
NodesAdmin.py; the rendered page talks to the real panel endpoints through
wsApi(), so on a real install the same fragment reads the live state.
Inline scripts go to nodes-live.js because innerHTML never executes them.
"""
import json
import os
import re

from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader

from extract_monitoring import (API_TARGETS, OUT, TPL, make_env, set_lang,
                                wire_api)

API_TARGETS.update({
    'admin.NodesAdmin:state': 'nodes/state',
    'admin.NodesAdmin:change': 'nodes/change',
    'admin.NodesAdmin:wg_nodes': 'nodes/wg-nodes',
    'admin.NodesAdmin:wg_node_save': 'nodes/wg-node/save',
    'admin.NodesAdmin:wg_node_toggle': 'nodes/wg-node/toggle',
    'admin.NodesAdmin:wg_node_delete': 'nodes/wg-node/delete',
    'admin.NodesAdmin:wg_node_test': 'nodes/wg-node/test',
    'admin.NodesAdmin:wg_node_routing': 'nodes/wg-node/routing',
    'admin.NodesAdmin:wg_node_speed': 'nodes/wg-node/speed',
    'admin.NodesAdmin:wg_node_settings_save': 'nodes/wg-node/settings',
    'admin.NodesAdmin:wg_node_configs': 'nodes/wg-node/configs',
    'admin.NodesAdmin:wg_node_types': 'nodes/wg-node/types',
    'admin.NodesAdmin:wg_node_config_save': 'nodes/wg-node/config/save',
    'admin.NodesAdmin:wg_node_config_delete': 'nodes/wg-node/config/delete',
    'admin.NodesAdmin:warp_speed': 'nodes/warp-speed',
    'admin.NodesAdmin:warp_log': 'nodes/warp-log',
    'admin.NodesAdmin:wg_node_log': 'nodes/wg-node/log',
    'admin.NodesAdmin:wg_node_geo': 'nodes/wg-node/geo',
    'admin.Actions:apply_configs': 'actions/apply_configs',
})

# The stub layout the other pages use drops the header actions block; the nodes
# page keeps its add-node button above the body, the same way the domains page
# keeps its own two buttons.
LAYOUT = (
    '<div class="page-head animated-item delay-1"><div class="page-actions">'
    '{% block header_actions %}{% endblock %}</div></div>'
    '{% block body %}{% endblock %}'
)

# mirrors NodesAdmin.WS_PRESETS / WS_PRESET_SITES / WS_PRESET_COVERS /
# WS_COVER_IDS / WS_COVER_RULES / WS_COUNTRIES
PRESETS = ('ir', 'google', 'ai', 'streaming', 'social', 'dev', 'tools')

PRESET_SITES = {
    'google':    {'geo': ['google'], 'dom': []},
    'ai':        {'geo': ['openai'], 'dom': ['openai.com', 'ai.com']},
    'streaming': {'geo': ['netflix', 'spotify', 'tiktok', 'bytedance'],
                  'dom': ['lookmovie2.to', '9anime.me', 'livechart.me', 'myanimelist.net', 'tunetank.com', 'kmplayer.com']},
    'social':    {'geo': ['reddit'], 'dom': ['snapchat.com', 'clubhouse.com', 'omegle.com', 'behance.net']},
    'dev':       {'geo': ['nvidia', 'unity'], 'dom': ['developer.mozilla.org', 'flutter.dev', 'xda-developers.com', 'gamebanana.com']},
    'tools':     {'geo': ['speedtest'], 'dom': ['ip.gs', 'ipinfo.io', 'freepik.com', 'flaticon.com', 'adobe.com']},
}

PRESET_COVERS = {
    'google': ['جستجو', 'یوتیوب', 'جمینی (Gemini)', 'Gmail', 'Google Drive', 'Google Play',
               'Google Maps', 'Google Photos', 'Google Cloud', 'Android / Firebase', 'Blogger'],
    'openai': ['ChatGPT', 'API OpenAI', 'Sora', 'Auth OpenAI'],
    'netflix': ['Netflix وب و اپ'],
    'spotify': ['Spotify وب و اپ'],
    'tiktok': ['TikTok وب'],
    'bytedance': ['CapCut', 'سرویس‌های ByteDance'],
    'reddit': ['Reddit وب و اپ'],
    'nvidia': ['NVIDIA (GeForce، درایور، CUDA)'],
    'unity': ['Unity (asset store، مجوزها)'],
    'speedtest': ['Speedtest (Ookla)'],
}

COVER_IDS = {
    'google': ['search', 'youtube', 'gemini', 'gmail', 'drive', 'play', 'maps', 'photos', 'cloud', 'android', 'blogger'],
    'openai': ['chatgpt', 'api', 'sora', 'auth'],
    'netflix': ['app'],
    'spotify': ['app'],
    'tiktok': ['app'],
    'bytedance': ['capcut', 'services'],
    'reddit': ['app'],
    'nvidia': ['app'],
    'unity': ['app'],
    'speedtest': ['app'],
}

COVER_RULES = {
    'google': {
        'youtube': {'geo': 'youtube'},
        'gemini': {'geo': 'google-gemini'},
        'gmail': {'dom': ['mail.google.com', 'gmail.com', 'googlemail.com']},
        'drive': {'dom': ['drive.google.com', 'docs.google.com']},
        'play': {'dom': ['play.google.com']},
        'maps': {'dom': ['maps.google.com', 'googleusercontent.com']},
        'photos': {'dom': ['photos.google.com']},
        'cloud': {'dom': ['cloud.google.com', 'console.cloud.google.com']},
        'android': {'geo': 'firebase'},
        'blogger': {'dom': ['blogger.com', 'blogspot.com']},
    },
    'openai': {
        'chatgpt': {'geo': 'openai'},
        'api': {'dom': ['api.openai.com']},
        'sora': {'dom': ['sora.com', 'sora.chatgpt.com']},
        'auth': {'dom': ['auth.openai.com', 'auth0.com']},
    },
}

COUNTRIES = ('AT', 'AU', 'BE', 'BG', 'CA', 'CH', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI',
             'FR', 'GB', 'HR', 'HU', 'IE', 'IN', 'IT', 'JP', 'LV', 'NL', 'NO', 'PL',
             'PT', 'RO', 'RS', 'SE', 'SG', 'SK', 'US')

# the shape ws_state() answers with, filled the way a running WARP+ node looks
DEMO_NODE = {
    'name': 'warp',
    'engine': 'warp-plus 1.2.24',
    'installed': True,
    'state': 'running',
    'enabled': True,
    'warp': 'plus',
    'ip': '104.28.219.74',
    'colo': 'FRA',
    'loc': 'DE',
    'org': 'Cloudflare, Inc.',
    'city': 'Frankfurt',
    'job': '',
    # watashi: the preview must not print a job line nobody started; the state
    # poll hides it when this is empty, exactly as a real untouched node does.
    'job_log': '',
    'settings': {
        'MODE': 'warp', 'COUNTRY': 'DE', 'IPV': 'auto',
        'SCAN': '1', 'DNS': '1.1.1.1', 'TEST_URL': 'http://1.1.1.1',
    },
    'server_ip': '185.212.44.18',
    'panel_mode': 'custom',
    'on': True,
    'all': False,
    'working': True,
    'plus': True,
    'presets': ['ir', 'google', 'ai', 'streaming', 'tools'],
    'sites': '',
    'excluded': ['netflix', 'youtube'],
    'cover_excluded': ['google:youtube'],
    'has_key': True,
    'busy': False,
}

# the shape ws_node_rows() answers with; the conf is a sample, not a real key
SAMPLE_CONF = (
    '[Interface]\n'
    'PrivateKey = 0EXAMPLEn0tAr3alk3y0EXAMPLEn0tAr3alk3y=\n'
    'Address = 10.66.66.2/32\n'
    'DNS = 1.1.1.1, 1.0.0.1\n'
    'MTU = 1420\n\n'
    '[Peer]\n'
    'PublicKey = 0EXAMPLEn0tAr3alk3y0EXAMPLEn0tAr3alk3y=\n'
    'PresharedKey = 0EXAMPLEn0tAr3alk3y0EXAMPLEn0tAr3alk3y=\n'
    'Endpoint = 198.51.100.7:51820\n'
    'AllowedIPs = 0.0.0.0/0, ::/0\n'
    'PersistentKeepalive = 25\n'
)

DEMO_WG = [
    {'tag_name': 'wg-node-frankfurt', 'address': '198.51.100.7', 'port': 51820,
     'enable': True, 'conf': SAMPLE_CONF, 'core': 'xray',
     'loc': 'DE', 'org': 'Hetzner Online GmbH',
     'probe': {'ok': True, 'at': 0},
     'opts': {'local_ips': ['10.66.66.2/32'],
              'wg_route': {'mode': 'custom', 'presets': ['google', 'ai'],
                           'excluded': [], 'sites': 'chat.example.org'}}},
    {'tag_name': 'wg-node-amsterdam', 'address': '203.0.113.24', 'port': 51820,
     'enable': True, 'conf': SAMPLE_CONF, 'core': 'xray',
     'loc': 'NL', 'org': 'DigitalOcean, LLC',
     'probe': {'ok': False, 'at': 0},
     'opts': {'local_ips': ['10.66.66.6/32'], 'wg_route': {'mode': 'custom', 'presets': [],
                                                          'excluded': [], 'sites': ''}}},
]

EXTRA_CSS = """
<style>
/* the apply bar keeps its form but the strip never eats the page width */
.nd-apply form { margin: 0; }
.nd-wrap .nd-ltr { direction: ltr; unicode-bidi: isolate; }
@media (max-width: 768px) {
    .nd-apply { flex-direction: column; align-items: flex-start; }
    .nd-apply form { width: 100%; }
    .nd-apply .btn { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
    .nd-wrap *, .nd-wrap *::before, .nd-wrap *::after { animation: none !important; transition: none !important; }
}
</style>
"""

# the SPA has no server-rendered CSRF token and no full page reload, so the
# apply form posts through wsPost() and the token comes from wsCsrf()
EXTRA_JS = """
(function () {
    var form = document.getElementById('ndApplyForm');
    if (!form || !window.wsPost) { return; }
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        var btn = document.getElementById('ndApplyBtn');
        if (btn) { btn.disabled = true; }
        window.wsPost(window.wsApi('actions/apply_configs'), {
            method: 'POST',
            body: new FormData(form)
        }).then(function () {
            var bar = document.getElementById('ndApply');
            if (bar) { bar.classList.remove('nd-show'); }
        }).catch(function () {
            var say = document.querySelector('.nd-apply-say span');
            if (say) { say.textContent = 'The panel did not answer.'; }
        }).then(function () { if (btn) { btn.disabled = false; } });
    });
    if (window.wsCsrf) {
        window.wsCsrf().then(function (token) {
            var box = form.querySelector('input[name="csrf_token"]');
            if (box && token) { box.value = token; }
        }).catch(function () {});
    }
})();
"""


def demo_context(lang):
    node = dict(DEMO_NODE)
    if lang != 'fa':
        node['job_log'] = DEMO_NODE['job_log']
    return {
        'node': node,
        'node_error': '',
        'nd_presets': PRESETS,
        'nd_presets_sites': PRESET_SITES,
        'nd_presets_covers': PRESET_COVERS,
        'nd_cover_ids': COVER_IDS,
        'nd_cover_rules': COVER_RULES,
        'nd_countries': COUNTRIES,
        'nd_wg_nodes': DEMO_WG,
        'nd_csrf': 'preview',
        'ws_may_write': True,
    }


def build_env():
    env = make_env()
    env.loader = ChoiceLoader([
        DictLoader({
            'theme_layout.html': LAYOUT,
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ])
    return env


def main():
    for lang in ('fa', 'en', 'ru', 'zh'):
        set_lang(lang)
        env = build_env()
        html = env.get_template('nodes.html').render(**demo_context(lang))
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        html += """
<style>
.page-head { display: flex; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 10px; }
.page-actions { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.page-actions .btn { padding: 10px 18px; font-weight: 600; }
@media (max-width: 768px) { .page-head { margin-bottom: 18px; } }
</style>
"""
        html += EXTRA_CSS
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'nodes{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts)) + EXTRA_JS
        with open(os.path.join(OUT, f'nodes{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('nodes[%s] %d bytes, %d scripts' % (lang, len(html), len(scripts)))
        if lang == 'fa':
            demo = {'ok': True, 'node': demo_context('fa')['node'], 'error': '',
                    'rows': DEMO_WG}
            with open(os.path.join(OUT, 'nodes-demo.json'), 'w', encoding='utf-8') as fh:
                json.dump(demo, fh, ensure_ascii=False)


if __name__ == '__main__':
    main()
