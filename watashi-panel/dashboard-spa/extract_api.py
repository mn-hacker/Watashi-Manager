#!/usr/bin/env python3
"""Render the panel's own API page into the SPA's public/panel.

Same approach as extract_backup.py: api_guide.html is rendered with Jinja
against a stub layout, its inline script moves to a -live.js file, and the two
things that cannot sit in a static file — the panel address and the key of the
reader — are carried as placeholders that the live script replaces with the
answer of admin/api-guide/facts/.

    python3 extract_api.py
"""

import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import (LANGS, OUT, TPL, make_env,  # noqa: E402
                                set_lang, wire_api)

# the header buttons (copy the key, raw OpenAPI) come out of their own block so
# the fragment can carry them above the cards
SPLIT = '<!--WSSPLIT-->'
LAYOUT = ('{% block header_actions %}{% endblock %}' + SPLIT +
          '{% block body %}{% endblock %}')

# what the static file shows until the panel answers: an address a reader can
# recognise as unfinished, and no key at all
ROOT = 'https://YOUR-PANEL-HOST/proxy-path'
KEY_PLACE = '{YOUR-API-KEY}'

PANEL_TOKEN = '__WSPANEL__'

# the one link the fragment carries to another panel page; resolved at run time
DOCS_ATTR = ('href=wsPanelApi(\'api/docs\')', 'href="#" data-ws-href="api/docs"')


def _app():
    os.environ.setdefault('WATASHI_CFG_PATH', '/opt/watashi-manager/watashi-panel/app.cfg')
    import logging
    from watashipanel.base import create_app
    logging.getLogger('watashipanel').setLevel(logging.ERROR)
    return create_app(app_mode="web")


def build_env():
    from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader
    env = make_env()
    env.loader = ChoiceLoader([
        DictLoader({
            'theme_layout.html': LAYOUT,
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ])
    return env


def wire_markers(html):
    """__WSPANEL__ goes to the panel root, __WSAPI__ through the admin area."""
    html = wire_api(html)
    return re.sub(r'(["\'])' + re.escape(PANEL_TOKEN) + r'([^"\']*)\1',
                  lambda m: "wsPanelApi('%s')" % m.group(2), html)


def facts_stub():
    return {
        'root': ROOT,
        'admin_base': ROOT + '/',
        'user_base': ROOT + '/{USER-UUID}/',
        'key': '',
        'mode': 'super_admin',
        'mode_word': '',
    }


def render_lang(app, lang):
    import flask_babel
    from watashipanel.panel.admin import ws_api_book
    facts = facts_stub()
    real_facts = ws_api_book.api_facts
    ws_api_book.api_facts = lambda: dict(facts)
    try:
        with app.test_request_context('/demo/admin/api-guide/'):
            groups = ws_api_book.api_groups()
            with flask_babel.force_locale(lang):
                facts['mode_word'] = ws_api_book.word(
                    ws_api_book.MODE_WORDS.get('super_admin', 'Admin'))
                from watashipanel.models.adv_api_key import WS_ADV_KEY_MAX_DAYS, WS_ADV_KEY_SCOPES
                html = build_env().get_template('api_guide.html').render(
                    ap_facts=facts,
                    ap_groups=groups,
                    ap_fields=ws_api_book.field_groups(),
                    ap_faults=ws_api_book.fault_rows(),
                    ap_total=sum(one['n'] for one in groups),
                    ap_mine=sum(1 for one in groups for row in one['rows'] if row['mine']),
                    ap_bot=False,
                    can_advkeys=True,
                    adv_scopes=WS_ADV_KEY_SCOPES,
                    adv_max_days=WS_ADV_KEY_MAX_DAYS,
                    ap_docs=PANEL_TOKEN + 'api/docs',
                )
                return html
    finally:
        ws_api_book.api_facts = real_facts


def with_mode_word(app):
    """The mode name in the key card, translated like the rest of the page."""
    from watashipanel.panel.admin import ws_api_book
    return ws_api_book.word(ws_api_book.MODE_WORDS.get('super_admin', 'Admin'))


def extra_js():
    return """
/* spa only: the fragment is one static file for every panel, so the address
   and the key it was drawn with are placeholders. The panel answers the real
   ones; until it does, the page shows them as unfinished. */
(function () {
	var ROOT = %(root)r;
	var PLACE = %(key)r;
	function paint(f) {
		var root = String(f.root || '').replace(/\\/+$/, '');
		var key = String(f.key || '');
		var base = document.getElementById('ab-base');
		var ubase = document.getElementById('ab-ubase');
		var keyel = document.getElementById('ab-key');
		var mode = document.getElementById('ab-mode');
		if (base && f.admin_base) base.textContent = f.admin_base;
		if (ubase && f.user_base) ubase.textContent = f.user_base;
		if (keyel && key) keyel.setAttribute('data-real', key);
		if (mode && f.mode_word) mode.textContent = f.mode_word;
		document.querySelectorAll('[data-ws-href]').forEach(function (a) {
			if (typeof wsPanelApi === 'function') {
				a.setAttribute('href', wsPanelApi(a.getAttribute('data-ws-href')));
			}
		});
		document.querySelectorAll('.ab-pre').forEach(function (pre) {
			var text = pre.textContent;
			if (root) text = text.split(ROOT).join(root);
			if (key) text = text.split(PLACE).join(key);
			if (text !== pre.textContent) pre.textContent = text;
		});
		if (f.mine && f.total) {
			var mine = {};
			f.mine.forEach(function (one) { mine[one] = 1; });
			document.querySelectorAll('.ab-row[data-key]').forEach(function (row) {
				row.setAttribute('data-mine', mine[row.getAttribute('data-key')] ? '1' : '0');
			});
			var count = document.getElementById('ab-mine-n');
			if (count) count.textContent = '(' + f.mine.length + '/' + f.total + ')';
		}
	}
	function ask() {
		if (typeof wsApi !== 'function') return;
		fetch(wsApi('api-guide/facts/'), { credentials: 'same-origin',
			headers: { 'Accept': 'application/json' } })
			.then(function (res) { return res.ok ? res.json() : null; })
			.then(function (f) { if (f) paint(f); })
			.catch(function () {});
	}
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', ask);
	} else {
		ask();
	}
})();
""" % {'root': ROOT, 'key': KEY_PLACE}


def main():
    app = _app()
    app.app_context().push()
    for lang in LANGS:
        set_lang(lang)
        html = render_lang(app, lang)
        head, _, body = html.partition(SPLIT)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        body = re.sub(r'<script>(.*?)</script>', grab, body, flags=re.S)
        body = wire_markers(body)
        head = wire_markers(head).replace(*DOCS_ATTR)
        out = ('<style>.ab-top{margin-block-end:18px;}</style>\n'
               '<div class="ab-top">%s</div>\n%s' % (head.strip(), body.strip()))
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'api%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(out.strip() + '\n')
        live = wire_markers('\n'.join(scripts)) + extra_js()
        with open(os.path.join(OUT, 'api%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(live.strip() + '\n')
        print('api[%s] %d bytes, %d scripts' % (lang, len(out), len(scripts)))


if __name__ == '__main__':
    main()
