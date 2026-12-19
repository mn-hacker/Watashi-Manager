#!/usr/bin/env python3
"""Render the advanced mode pages into the SPA's public/panel.

The three pages (inbounds, outbounds and routing) are
rendered with demo data in the panel's real shapes so the static preview shows
the same page the panel serves. Their inline scripts are pulled out into
<page>-live.js because innerHTML never executes scripts.
"""
import json
import os
import re

from extract_monitoring import API_TOKEN, API_TARGETS, LANGS, OUT, set_lang, wire_api

PAGES = {
    'inbounds': 'inbounds.html',
    'outbounds': 'outbounds.html',
    'routing': 'routing.html',
}


def demo_rows(table):
    return []


def inbounds_ctx():
    options = {
        'protocols': ['vless', 'vmess', 'trojan', 'shadowsocks', 'hysteria2', 'tuic', 'anytls', 'naive',
                      'shadowtls', 'ss2022', 'snell'],
        'sb_protocols': ['hysteria2', 'tuic', 'anytls', 'naive', 'shadowtls', 'ss2022', 'snell'],
        'vmess_securities': ['auto', 'aes-128-gcm', 'chacha20-poly1305', 'none'],
        'tls_versions': ['1.2', '1.3'],
        'stls_versions': [1, 2, 3],
        'snell_versions': [4, 5, 6],
        'ss2022_methods': ['2022-blake3-aes-128-gcm', '2022-blake3-aes-256-gcm'],
        'tuic_ccs': ['cubic', 'new_reno', 'bbr'],
        'networks': ['tcp', 'ws', 'grpc', 'httpupgrade', 'xhttp'],
        'securities': ['none', 'tls', 'reality'],
        'xhttp_modes': ['auto', 'packet-up', 'stream-up', 'stream-one'],
        'ss_methods': ['aes-128-gcm', 'aes-256-gcm', 'chacha20-ietf-poly1305'],
        'fingerprints': ['', 'chrome', 'firefox', 'safari', 'random', 'randomized'],
        'alpns': ['h2,http/1.1', 'h2', 'http/1.1'],
        'outbounds': ['default', 'direct', 'warp'],
        'tls_domains': [],
        'address': '',
        'warp_on': False,
        'max_rows': 50,
    }
    state = {
        'rows': [], 'rev': 'demo', 'running': True,
        'status': {'state': 'ok', 'rejected': [], 'held': [], 'lines': []},
        'log': '', 'applied': True,
        'mode': {'advanced': True, 'keep': True, 'on': True},
    }
    return {
        'ib_state': state, 'ib_options': options, 'ib_csrf': 'demo',
        'ib_sample': '00000000-0000-0000-0000-000000000000',
    }


def outbounds_ctx():
    rows = [{
        'id': 1, 'tag_name': 'custom-out-demo', 'remark': 'Demo exit',
        'protocol': 'vless', 'address': '203.0.113.10', 'port': 443,
        'enable': True, 'status': 'ok', 'message': '', 'routing_sites': [],
        'groups': [], 'opts': {}, 'node_name': '',
    }]
    return {
        'rows': rows,
        'xray_protocols': ['vless', 'vmess', 'trojan', 'shadowsocks', 'socks', 'http', 'wireguard'],
        'singbox_protocols': ['vless', 'vmess', 'trojan', 'shadowsocks', 'hysteria2', 'tuic', 'anytls'],
        'reserved_tags': ['default', 'direct', 'block', 'warp'],
    }


def routing_ctx():
    rows = [{
        'id': 1, 'order': 1, 'enable': True, 'remark': 'Google via demo exit',
        'target': 'custom-out-demo', 'domains': ['geosite:google'],
        'ips': [], 'ports': '', 'protocol': '', 'network': 'both',
        'inbound_tags': [], 'core': 'both',
    }]
    return {
        'rows': rows,
        'targets': [
            {'value': 'default', 'label': 'Default'},
            {'value': 'direct', 'label': 'Direct'},
            {'value': 'block', 'label': 'Block'},
            {'value': 'custom-out-demo', 'label': 'Demo exit'},
        ],
        'cores': ['both', 'xray', 'singbox'],
        'networks': ['both', 'tcp', 'udp'],
        'protocols': ['', 'tcp', 'udp', 'icmp'],
    }


CONTEXTS = {
    'inbounds': inbounds_ctx,
    'outbounds': outbounds_ctx,
    'routing': routing_ctx,
}


# the stub layout keeps the header_actions block of the pages (their New and
# header buttons) above the body, with the same row layout the panel's own
# theme_layout.html gives the ws_spa answer
LAYOUT = (
    '<style id="watashi-spa-page-head">.page-head { margin-bottom: 24px; } '
    '@media (max-width: 768px) { .page-head { margin-bottom: 18px; } }</style>'
    '<div class="page-head" style="display: flex; align-items: center; flex-wrap: wrap; gap: 10px;">'
    '<div class="page-actions" style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">'
    '{% block header_actions %}{% endblock %}</div></div>'
    '{% block body %}{% endblock %}'
)


def make_env():
    from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader
    from extract_monitoring import TPL
    from extract_monitoring import make_env as base_env
    env = base_env()
    env.loader = ChoiceLoader([
        DictLoader({'theme_layout.html': LAYOUT}),
        FileSystemLoader(TPL),
    ])
    env.globals['ws_can'] = lambda *a, **k: True
    env.globals['ws_can_advanced'] = lambda *a, **k: True
    env.globals['ws_panel_mode'] = lambda *a, **k: {'advanced': True, 'on': True}
    env.globals['ws_panel_advanced'] = lambda *a, **k: True
    return env


def main():
    for lang in LANGS:
        set_lang(lang)
        env = make_env()
        for key, tpl in PAGES.items():
            ctx = CONTEXTS[key]()
            html = env.get_template(tpl).render(**ctx)
            scripts = []

            def grab(m):
                body = m.group(1)
                if body.strip():
                    scripts.append(body)
                return ''

            html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
            body = '\n'.join(scripts)
            body = body.replace(
                "const OB_API = location.pathname;",
                "const OB_API = wsApi('outbounds/');")
            body = body.replace(
                "const OB_API = location.pathname + '/';",
                "const OB_API = wsApi('outbounds/');")
            body = body.replace(
                "const RT_API = location.pathname;",
                "const RT_API = wsApi('routing/');")
            body = body.replace(
                "const RT_API = location.pathname + '/';",
                "const RT_API = wsApi('routing/');")
            html = wire_api(html)
            body = wire_api(body)
            suffix = '' if lang == 'fa' else f'-{lang}'
            name = key
            with open(os.path.join(OUT, f'{name}{suffix}.html'), 'w', encoding='utf-8') as fh:
                fh.write(html.strip() + '\n')
            with open(os.path.join(OUT, f'{name}{suffix}-live.js'), 'w', encoding='utf-8') as fh:
                fh.write(body + '\n')
            left = html.count('{{') + html.count('{%')
            print(f'{name}[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved')


if __name__ == '__main__':
    main()
