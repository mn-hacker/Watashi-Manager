#!/usr/bin/env python3
"""Render the panel's own config health page into the SPA's public/panel.

Same approach as extract_domains.py: config_health.html is rendered with Jinja
against demo data in the panel's real shapes (accounts, the run snapshot, the
two cores), so the preview shows exactly the page the panel serves. The page's
inline script is pulled out into config-health-live.js because innerHTML never
executes it.
"""
import json
import os
import re

from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader

from extract_monitoring import (API_TARGETS, API_TOKEN, OUT, TPL, make_env,
                                set_lang, wire_api)

API_TARGETS.update({
    'admin.ConfigHealthAdmin:state': 'config-health/state',
    'admin.ConfigHealthAdmin:start': 'config-health/start',
})

# The panel's header_actions block carries the account picker, the core picker
# and the start button; the stub layout the other pages use drops it, so this
# one keeps it above the body inside the page-head row the shell knows.
LAYOUT = (
    '<div class="page-head animated-item delay-1"><div class="page-actions">'
    '{% block header_actions %}{% endblock %}</div></div>'
    '{% block body %}{% endblock %}'
)

ACCOUNTS = {
    'fa': ['علی', 'مریم', 'رضا'],
    'en': ['Ali', 'Maryam', 'Reza'],
    'ru': ['Али', 'Марьям', 'Реза'],
    'zh': ['阿里', '玛丽亚姆', '礼萨'],
}

# name, engine, proto, transport, state, ms, via, error key
ROWS = [
    ('vless-reality-tcp-443', 'xray', 'vless', 'tcp', 'ok', 212, '', ''),
    ('vless-reality-grpc-8443', 'xray', 'vless', 'grpc', 'ok', 348, 'singbox', ''),
    ('vmess-ws-tls-2087', 'singbox', 'vmess', 'ws', 'ok', 190, '', ''),
    ('trojan-grpc-tls-2053', 'singbox', 'trojan', 'grpc', 'ok', 402, '', ''),
    ('vless-xhttp-tls-2083', 'xray', 'vless', 'xhttp', 'fail', None, '', 'timeout'),
    ('shadowsocks-blake3-8388', 'singbox', 'ss', 'tcp', 'ok', 165, 'xray', ''),
    ('vless-ws-tls-2086', 'xray', 'vless', 'ws', 'ok', 233, '', ''),
    ('trojan-tcp-tls-2096', 'singbox', 'trojan', 'tcp', 'ok', 287, '', ''),
    ('vmess-grpc-tls-2082', 'xray', 'vmess', 'grpc', 'fail', None, '', 'reset'),
    ('vless-reality-xhttp-2095', 'xray', 'vless', 'xhttp', 'ok', 371, '', ''),
    ('hysteria2-udp-8443', 'singbox', 'hysteria2', 'udp', 'ok', 154, '', ''),
    ('vless-cdn-ws-2082', 'xray', 'vless', 'ws', 'fail', None, '', 'cert'),
]

ERRORS = {
    'fa': {
        'timeout': 'دست‌دادن در ۸ ثانیه تمام نشد',
        'reset': 'طرف مقابل اتصال را ریست کرد',
        'cert': 'گواهی دو روز پیش منقضی شده بود',
    },
    'en': {
        'timeout': 'the handshake did not finish within 8s',
        'reset': 'connection reset by the far end',
        'cert': 'the certificate had expired two days ago',
    },
    'ru': {
        'timeout': 'рукопожатие не завершилось за 8 с',
        'reset': 'соединение сброшено на той стороне',
        'cert': 'сертификат истёк два дня назад',
    },
    'zh': {
        'timeout': '8 秒内未完成握手',
        'reset': '对端重置了连接',
        'cert': '证书两天前已过期',
    },
}


def demo_context(lang):
    accounts = []
    for index, name in enumerate(ACCOUNTS[lang]):
        accounts.append({'uuid': '3f8c0000-b21d-4e77-8a06-%012d' % (index + 1),
                         'name': name, 'active': index == 0})
    rows = []
    for name, engine, proto, transport, state, ms, via, error in ROWS:
        rows.append({'name': name, 'engine': engine, 'proto': proto,
                     'transport': transport, 'ok': state == 'ok', 'state': state,
                     'ms': ms, 'via': via, 'error': ERRORS[lang].get(error, '') if error else ''})
    state = {
        'running': False,
        'account': accounts[0]['name'],
        'uuid': accounts[0]['uuid'],
        'total': len(rows),
        'done': len(rows),
        'now': '',
        'rows': rows,
        'notes': [],
        'started': '2026-11-28T18:30:00',
        'finished': '2026-11-28T18:32:15',
    }
    engines = {
        'xray': {'ready': True, 'path': '/usr/local/bin/xray'},
        'singbox': {'ready': True, 'path': '/usr/local/bin/sing-box'},
    }
    return {
        'ch_accounts': accounts,
        'ch_state': state,
        'ch_engines': engines,
        'ch_csrf': '',
        'ch_state_url': API_TOKEN + 'config-health/state',
        'ch_start_url': API_TOKEN + 'config-health/start',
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


EXTRA_CSS = """
<style>
.page-head { display: flex; align-items: center; justify-content: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 24px; position: relative; z-index: 60; }
.page-actions { display: flex; gap: 10px; align-items: center; flex-wrap: nowrap; }
.ch-acts { display: flex; gap: 10px; align-items: center; flex-wrap: nowrap; }
.ch-acts .ws-select { width: 190px; flex: 0 0 auto; }
.ch-acts .ch-go { flex: 0 0 auto; white-space: nowrap; }
@media (max-width: 768px) {
    .page-head { margin-bottom: 18px; }
    .page-actions, .ch-acts { width: 100%; flex-wrap: wrap; gap: 8px; }
    .ch-acts .ws-select { flex: 1 1 0; width: auto; min-width: 0; }
    .ch-acts .ch-go { flex: 1 0 100%; justify-content: center; }
}
</style>
"""


def main():
    for lang in ('fa', 'en', 'ru', 'zh'):
        set_lang(lang)
        env = build_env()
        html = env.get_template('config_health.html').render(**demo_context(lang))
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        html += EXTRA_CSS
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'config-health{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts))
        with open(os.path.join(OUT, f'config-health{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('config-health[%s] %d bytes, %d scripts' % (lang, len(html), len(scripts)))
        if lang == 'fa':
            demo = {'ok': True, 'state': demo_context('fa')['ch_state']}
            with open(os.path.join(OUT, 'config-health-demo.json'), 'w', encoding='utf-8') as fh:
                json.dump(demo, fh, ensure_ascii=False)


if __name__ == '__main__':
    main()
