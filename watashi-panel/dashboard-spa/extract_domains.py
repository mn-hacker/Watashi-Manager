#!/usr/bin/env python3
"""Render the panel's own domains page into the SPA's public/panel.

Same approach as extract_admins.py: domains_list.html is rendered with Jinja
against demo data in the shapes DomainAdmin.render passes (ws_rows, ws_stats,
ws_modes, ws_forced_ip_modes, ws_resolve_ip_modes, ws_server_ips,
ws_may_write, ws_proxies, ws_csrf). Inline scripts go to domains-live.js
because innerHTML never executes them.
"""
import os
import re
import gettext
from types import SimpleNamespace

from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader

from extract_monitoring import OUT, TPL, make_env, API_TARGETS, API_TOKEN, wire_api


# The panel's header_actions block carries the two buttons of this page; the
# stub layout used by the other pages drops it, so this one keeps it above the
# body inside the page-head row the shell already knows.
LAYOUT = (
    '<div class="page-head animated-item delay-1"><div class="page-actions">'
    '{% block header_actions %}{% endblock %}</div></div>'
    '{% block body %}{% endblock %}'
)

MODES = [
    ('direct', 'Direct mode', 'direct', 'direct', False),
    ('sub_link_only', 'Subscription link only', 'sub', 'sub', False),
    ('cdn', 'CDN', 'cdn', 'cdn', False),
    ('auto_cdn_ip', 'CDN with auto clean IP', 'cdn', 'autocdn', False),
    ('relay', 'Relay', 'helper', 'relay', False),
    ('worker', 'Cloudflare Worker', 'helper', 'relay', False),
    ('fake', 'Fake name', 'helper', 'fake', False),
    ('reality', 'Reality (old)', 'reality', 'oldxtls', True),
    ('special_reality_tcp', 'Reality TCP', 'reality', 'reality', False),
    ('special_reality_xhttp', 'Reality XHTTP', 'reality', 'reality', False),
    ('special_reality_grpc', 'Reality gRPC', 'reality', 'reality', False),
    ('old_xtls_direct', 'XTLS Direct (old)', 'direct', 'oldxtls', True),
]

HINTS = {
    'direct': 'The DNS record of this domain must hold the IP of this server. Use it when the server IP is not blocked.',
    'sub_link_only': 'This domain only serves the subscription link and carries no user traffic.',
    'cdn': 'The domain is proxied by a CDN such as Cloudflare, so its DNS record holds a CDN IP.',
    'auto_cdn_ip': 'Same as CDN, and the panel keeps looking for a clean CDN IP on its own.',
    'relay': 'The domain belongs to a relay server that forwards the traffic to this server.',
    'worker': 'The traffic of this domain arrives through a Cloudflare Worker.',
    'fake': 'A name that exists only inside the configs. It needs no DNS record at all.',
    'reality': 'The old Reality setup. Prefer Reality TCP, XHTTP or gRPC for new domains.',
    'special_reality_tcp': 'Reality over TCP. Here the domain is a foreign website used as a cover.',
    'special_reality_xhttp': 'Reality over XHTTP. Here the domain is a foreign website used as a cover.',
    'special_reality_grpc': 'Reality over gRPC. Here the domain is a foreign website used as a cover.',
    'old_xtls_direct': 'The old XTLS setup, kept only for old client apps.',
}


ALIASES = {
    'fa': ('سرور اصلی', 'لایهٔ کلادفلر', 'لینک اشتراک', 'رله آلمان', 'پوشش ریالیتی', 'آدرس پنل'),
    'en': ('Main server', 'Cloudflare layer', 'Subscription link', 'Relay from Germany', 'Reality cover', 'Panel address'),
    'ru': ('Основной сервер', 'Слой Cloudflare', 'Ссылка подписки', 'Ретранслятор в Германии', 'Прикрытие Reality', 'Адрес панели'),
    'zh': ('主服务器', 'Cloudflare 层', '订阅链接', '德国中转', 'Reality 伪装', '面板地址'),
}


def demo_rows(tr, lang):
    label = {name: tr.gettext(text) for name, text, _f, _t, _o in MODES}
    tone = {name: t for name, _l, _f, t, _o in MODES}
    family = {name: f for name, _l, f, _t, _o in MODES}
    old = {name: o for name, _l, _f, _t, o in MODES}

    aliases = ALIASES[lang]

    def row(rid, domain, mode, alias, enable=True, cdn_ips=None, resolve=False,
            sub_only=False, shown=None, allowed=None, ssl=True, health=None):
        return {
            'id': rid,
            'domain': domain,
            'alias': alias,
            'mode': mode,
            'mode_label': label[mode],
            'family': family[mode],
            'old_mode': old[mode],
            'cdn_ips': cdn_ips or [],
            'servernames': '',
            'grpc': False,
            'sub_only': sub_only,
            'resolve_ip': resolve,
            'enable': enable,
            'tone': tone[mode],
            'hint': tr.gettext(HINTS[mode]),
            'health': health,
            'download': '',
            'download_id': '',
            'shown': shown or [],
            'shown_ids': [],
            'allowed': allowed or [],
            'allowed_all': not allowed,
            'order': rid,
            'edit_url': API_TOKEN + 'domain/edit/',
            'visit_url': 'https://' + domain,
            'ssl': ssl,
            'ssl_busy': False,
        }

    healthy = {
        'state': 'ok',
        'title': tr.gettext('The domain points at this server'),
        'notes': [],
        'note_tones': [],
        'ips': ['185.10.20.30'],
        'server_ips': ['185.10.20.30'],
        'ip_state': 'match',
        'behind_cdn': False,
        'cert': {'days': 74, 'issuer': "Let's Encrypt", 'self_signed': False,
                 'trusted': True, 'where': ''},
        'checked_at': 0, 'age': 120, 'kept': True,
    }
    behind = {
        'state': 'warn',
        'title': tr.gettext('The domain is served through Cloudflare'),
        'notes': [tr.gettext('The address of this domain belongs neither to this server nor to Cloudflare, which is allowed when another CDN sits in front.')],
        'note_tones': ['warn'],
        'ips': ['104.21.32.18', '172.67.8.9'],
        'server_ips': ['185.10.20.30'],
        'ip_state': 'cdn',
        'behind_cdn': True,
        'cert': {'days': 51, 'issuer': 'Cloudflare Inc ECC CA-3',
                 'self_signed': False, 'trusted': True, 'where': 'cloudflare'},
        'checked_at': 0, 'age': 400, 'kept': True,
    }

    rows = [
        row(1, 'de1.myserver.ir', 'direct', aliases[0], health=healthy,
            shown=['cdn1.myserver.ir', 'sub.myserver.ir']),
        row(2, 'cdn1.myserver.ir', 'cdn', aliases[1],
            cdn_ips=['104.21.32.18', '172.67.8.9', '188.114.96.7'], health=behind),
        row(3, 'sub.myserver.ir', 'sub_link_only', aliases[2],
            sub_only=True, ssl=False),
        row(4, 'relay.de2.myserver.ir', 'relay', aliases[3],
            allowed=['vless-tcp']),
        row(5, 'cover.example.com', 'special_reality_tcp', aliases[4],
            ssl=False),
        row(6, 'panel.myserver.ir', 'direct', aliases[5], enable=False,
            health=None, ssl=False),
    ]
    return rows


def demo_context(tr, lang):
    rows = demo_rows(tr, lang)
    counts = {}
    for r in rows:
        counts[r['mode']] = counts.get(r['mode'], 0) + 1
    first = {}
    for r in rows:
        first.setdefault(r['mode'], r)
    chips = [{'mode': name, 'label': first[name]['mode_label'], 'tone': tn,
              'count': counts[name]}
             for name, _text, _fam, tn, _old in MODES if name in counts]
    stats = {
        'total': len(rows),
        'chips': chips,
        'off': sum(1 for r in rows if not r['enable']),
        'old': sum(1 for r in rows if r['old_mode']),
    }
    modes = [{
        'value': name,
        'label': tr.gettext(text),
        'family': fam,
        'tone': tn,
        'old': o,
        'forced_ip': name in ('cdn', 'auto_cdn_ip', 'worker', 'relay', 'fake'),
        'hint': tr.gettext(HINTS[name]),
    } for name, text, fam, tn, o in MODES]
    proxies = [SimpleNamespace(name=n) for n in
               ('vless-tcp', 'vless-ws', 'vmess-ws', 'trojan-tcp', 'shadowsocks')]

    def page_url(target, **kw):
        key = 'admin.DomainAdmin:' + target.lstrip('.')
        if target == '.delete_view':
            return 'domain/delete/'
        if target == '.index_view':
            return 'domain/'
        return API_TOKEN + API_TARGETS[key]

    return {
        'ws_rows': rows,
        'ws_stats': stats,
        'ws_modes': modes,
        'ws_forced_ip_modes': 'cdn auto_cdn_ip worker relay fake',
        'ws_resolve_ip_modes': 'direct cdn auto_cdn_ip relay worker sub_link_only',
        'ws_server_ips': ['185.10.20.30'],
        'ws_may_write': True,
        'ws_proxies': proxies,
        'ws_csrf': '',
        'get_url': page_url,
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
    translations = os.path.abspath(os.path.join(
        os.path.dirname(__file__), '..', 'src', 'watashipanel', 'translations'))
    for lang in ('fa', 'en', 'ru', 'zh'):
        from extract_monitoring import set_lang
        set_lang(lang)
        tr = gettext.translation('messages', translations, languages=[lang], fallback=True)
        ctx = demo_context(tr, lang)
        env = build_env()
        env.globals['get_url'] = ctx.pop('get_url')
        html = env.get_template('domains_list.html').render(**ctx)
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
.dm-summary .dm-chip { color: var(--text-main); }
.dm-summary .dm-chip.dm-quiet { opacity: 1; color: var(--text-muted); }
.dm-badge.dm-badge { color: var(--text-main); }
.dm-badge.dm-badge.reality { background: rgb(var(--ws-b-500) / 0.18); border-color: rgb(var(--ws-b-500) / 0.5); }
@media (max-width: 768px) { .page-head { margin-bottom: 18px; } }
</style>
"""
        suffix = '' if lang == 'fa' else f'-{lang}'
        with open(os.path.join(OUT, f'domains{suffix}.html'), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts))
        # The delete and save forms are posted by the browser, so their token is
        # minted per session and filled in here instead of being baked in.
        body += """
(function () {
    if (!window.wsCsrf) { return; }
    window.wsCsrf().then(function (token) {
        Array.prototype.forEach.call(
            document.querySelectorAll('#dmDeleteForm input[name="csrf_token"], #dmForm input[name="csrf_token"], #dmFormModal input[name="csrf_token"]'),
            function (input) { input.value = token; });
    }).catch(function () {});
})();
"""
        with open(os.path.join(OUT, f'domains{suffix}-live.js'), 'w', encoding='utf-8') as fh:
            fh.write(body + '\n')
        left = html.count('{{') + html.count('{%')
        print(f'domains[{lang}] {len(html)} bytes, {len(scripts)} scripts, {left} unresolved jinja')


if __name__ == '__main__':
    main()
