#!/usr/bin/env python3
"""Render the panel's own user-page designer into the SPA's public/panel.

Same approach as extract_personalize.py: userpage.html is rendered with Jinja
against a stub layout, its inline script moves to a -live.js file, and the
save button that sits in the panel's header bar gets a bar on the page.

The SPA has no server render, so the fragment carries a sample design and the
live script asks the panel for the signed in admin's own one before the page
draws itself (UserPageAdmin.design); the panel page boots straight away.

    python3 extract_userpage.py
"""

import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import LANGS, OUT, make_env, set_lang, wire_api  # noqa: E402

LAYOUT = (
    '<div class="ud-bar animated-item delay-1">{% block header_actions %}{% endblock %}</div>'
    '{% block body %}{% endblock %}'
)

# the checklist lives on the form now, so nothing covers it and no column is
# reserved for it
NOTE_CSS = """
<style>
    .ud-bar { display: flex; justify-content: flex-start; margin: 0 0 18px; }
    .ud-bar .ud-acts { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
</style>
"""

DEMO_MINE = {
    'fa': {'brand': 'واتاشی', 'support': '@watashi_support', 'bot': '@watashi_bot',
           'hello': 'صبح بخیر', 'sub_hello': 'به داشبورد خودت خوش آمدی',
           'note_title': 'اطلاعیه', 'note': 'پلن‌ها و لینک‌های اشتراکت را از همین‌جا ببین؛ برای هر سوالی به پشتیبانی پیام بده.',
           'foot': 'ساخته شده با عشق برای تو'},
    'en': {'brand': 'Watashi', 'support': '@watashi_support', 'bot': '@watashi_bot',
           'hello': 'Good morning', 'sub_hello': 'Welcome to your own dashboard',
           'note_title': 'Notice', 'note': 'Your plans and links are all here; message support for anything else.',
           'foot': 'Made with care for you'},
    'ru': {'brand': 'Watashi', 'support': '@watashi_support', 'bot': '@watashi_bot',
           'hello': 'Доброе утро', 'sub_hello': 'Добро пожаловать в вашу панель',
           'note_title': 'Объявление', 'note': 'Ваши планы и ссылки здесь; по любому вопросу напишите в поддержку.',
           'foot': 'Сделано с заботой о вас'},
    'zh': {'brand': 'Watashi', 'support': '@watashi_support', 'bot': '@watashi_bot',
           'hello': '早上好', 'sub_hello': '欢迎来到你的面板',
           'note_title': '公告', 'note': '套餐和订阅链接都在这里；有问题请联系客服。',
           'foot': '用心为你打造'},
}

DEMO_ABOVE = {'brand': 'Watashi', 'show': {}}
DEMO_ORIGIN = {'brand': 'Watashi'}


def build_env():
    from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader
    from extract_monitoring import TPL
    from watashipanel.panel.common import WS_PALETTES
    env = make_env()
    env.globals['WS_PALETTES'] = WS_PALETTES
    env.globals['ws_layout_csrf'] = lambda: ''
    env.loader = ChoiceLoader([
        DictLoader({
            'theme_layout.html': LAYOUT,
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ])
    return env


def render_lang(lang):
    ctx = {
        'up_mine': {**DEMO_MINE[lang], 'palette': 'violet', 'skin': 'dark',
                    'lang': lang, 'app_title': 'brand'},
        'up_above': DEMO_ABOVE,
        'up_origin': DEMO_ORIGIN,
        'up_owner': False,
        'up_parent': 'Watashi',
        'up_sample': 'panel/user-demo.html',
        'up_rooms': {},
        'up_logo_room': 90000,
        'up_sections': ('notice', 'stats', 'links', 'guide', 'rhythm', 'short', 'powered'),
    }
    sos = {
        'brand': 60, 'note_title': 60, 'hello': 60, 'sub_hello': 140, 'foot': 200,
        'support': 300, 'bot': 300, 'note': 1500,
    }
    ctx['up_rooms'] = sos
    return build_env().get_template('userpage.html').render(**ctx)


EXTRA_JS = r"""

/* The SPA mounts this page with no server render: ask the panel for this
   admin's own design, put it in the form, then let the page boot. Saves go out
   through wsPost, which already carries a fresh csrf token. */
(function () {
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function each(list, run) { Array.prototype.forEach.call(list, run); }

    function fill(d) {
        var mine = d.mine || {}, above = d.above || {}, origin = d.origin || {};
        var show = mine.show || {}, aboveShow = above.show || {}, words = d.words || {};
        each(document.querySelectorAll('[data-k]'), function (el) {
            var key = el.getAttribute('data-k');
            el.value = mine[key] == null ? '' : mine[key];
            el.setAttribute('placeholder', above[key] == null ? '' : above[key]);
        });
        each(document.querySelectorAll('[data-pick]'), function (el) {
            var key = el.getAttribute('data-pick'), value = el.getAttribute('data-value');
            var on = value === '' ? !mine[key] : mine[key] === value;
            el.setAttribute('aria-checked', on ? 'true' : 'false');
        });
        each(document.querySelectorAll('[data-part]'), function (el) {
            var name = el.getAttribute('data-part');
            el.checked = typeof show[name] === 'boolean' ? show[name] : aboveShow[name] !== false;
        });
        each(document.querySelectorAll('.ud-field[data-field]'), function (f) {
            var key = f.getAttribute('data-field'), from = f.querySelector('.ud-from'), who = origin[key];
            if (!who) { if (from) { from.parentNode.removeChild(from); } return; }
            if (!from) {
                from = document.createElement('span');
                from.className = 'ud-from';
                (f.querySelector('.ud-hint') || f).appendChild(from);
            }
            from.innerHTML = '<i class="fa-solid fa-arrow-turn-down"></i> ' +
                esc((words.from || '').replace('@NAME@', who));
        });
        each(document.querySelectorAll('.ud-seg [data-pick][data-value=""]'), function (el) {
            if (words['default']) { el.textContent = words['default']; }
        });
        each(document.querySelectorAll('.ud-pal[data-value=""] span:last-child'), function (el) {
            if (words['default']) { el.textContent = words['default']; }
        });
        var hero = document.querySelector('.ud-hero p');
        if (hero && words.hero) { hero.textContent = words.hero; }
        var go = document.querySelector('.ud-acts a.ud-ghost');
        if (go) {
            if (d.sample) { go.setAttribute('href', d.sample); } else { go.parentNode.removeChild(go); }
        }
    }

    window.wsUserpageBoot = function (UP, boot) {
        var finish = function (d) {
            if (d && d.ok) {
                UP.mine = d.mine || {};
                UP.above = d.above || {};
                UP.owner = !!d.owner;
                UP.parent = d.parent || '';
                UP.sample = d.sample || '';
                try { fill(d); } catch (err) { /* the page still boots with what it has */ }
            }
            boot();
        };
        try {
            fetch(wsApi('userpage/design'), { credentials: 'same-origin' })
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(finish)
                .catch(function () { finish(null); });
        } catch (err) { finish(null); }
    };
})();
"""


def main():
    for lang in LANGS:
        set_lang(lang)
        html = render_lang(lang)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(html)
        html = NOTE_CSS + html
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'userpage%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts))
        body = body.replace('fetch(UP.save,', 'wsPost(UP.save,')
        body = body + EXTRA_JS
        with open(os.path.join(OUT, 'userpage%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        left = html.count('{{') + html.count('{%')
        print('userpage[%s] %d bytes, %d scripts, %d unresolved jinja' % (lang, len(html), len(scripts), left))


if __name__ == '__main__':
    main()
