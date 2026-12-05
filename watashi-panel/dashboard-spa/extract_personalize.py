#!/usr/bin/env python3
"""Render the panel's own personalization page into the SPA's public/panel.

Same approach as extract_cores.py: personalize.html is rendered with Jinja
against a stub layout, its inline script moves to a -live.js file, and the one
link out of the page is rebuilt at runtime from the page it is mounted in.

The tiles carry the panel's real choices (WS_PALETTES, the cursor, scrollbar and
motion lists), and the look the page opens with is the default one: an admin who
picks a look saves it on their own row, and watashi-ui.js paints it on load.

    python3 extract_personalize.py
"""

import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import LANGS, OUT, make_env, set_lang, wire_api  # noqa: E402

LAYOUT = (
    '<div class="ps-bar animated-item delay-1">{% block header_actions %}{% endblock %}</div>'
    '{% block body %}{% endblock %}'
)

# the panel draws the "saved" chip and the reset button in its own header bar;
# in the SPA they open the page, at the same edge and distance the other pages use
BAR_CSS = """
<style>
    .ps-bar { display: flex; justify-content: flex-start; margin: 0 0 18px; }
    .ps-bar .ps-acts { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
</style>
"""

DEMO_PREFS = {'mode': '', 'cursor': 'system', 'scrollbar': 'auto', 'motion': 'system',
              'palette': 'violet', 'direction': 'auto'}


def mark_links(html):
    """The user page is not ported yet, so its address is filled in at runtime."""
    return html.replace('class="ps-go" href="#"', 'class="ps-go" href="#" data-ps-userpage')


def build_env():
    from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader
    from extract_monitoring import TPL
    from watashipanel.panel.common import WS_PALETTES
    env = make_env()
    env.globals['WS_PALETTES'] = WS_PALETTES
    env.loader = ChoiceLoader([
        DictLoader({
            'theme_layout.html': LAYOUT,
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ])
    return env


def render_lang():
    from watashipanel.panel.common import ws_ui_clean
    return build_env().get_template('personalize.html').render(
        ws_ui=ws_ui_clean(DEMO_PREFS),
    )


EXTRA_JS = r"""

/* The user page has no route of its own in the SPA yet: the one link out of
   this page opens the panel's own page at the address it is mounted under.
   Saves go out through wsPost, which already carries a fresh csrf token. */
(function () {
    var go = document.querySelector('[data-ps-userpage]');
    if (!go) { return; }
    if (typeof window.wsApi === 'function') {
        go.setAttribute('href', window.wsApi('userpage/'));
    } else {
        go.setAttribute('href', './userpage/');
    }
})();
"""


def main():
    for lang in LANGS:
        set_lang(lang)
        html = render_lang()
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(mark_links(html))
        html = BAR_CSS + html
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'personalize%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts)) + EXTRA_JS
        with open(os.path.join(OUT, 'personalize%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('personalize[%s] %d bytes' % (lang, len(html)))


if __name__ == '__main__':
    main()
