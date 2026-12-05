#!/usr/bin/env python3
"""Render the panel's own actions page into the SPA's public/panel.

Same approach as extract_settings.py: actions.html is rendered with Jinja
against a stub layout, its inline script moves to a -live.js file, and every
job url goes through the SPA's own api helpers so the fragment runs the real
panel jobs on a real install.

The job list, its wording and its grouping are not rebuilt here -- the panel's
own ac_page_data() builds them, and the extractor calls the same function so
the SPA can never drift from the panel. Only the numbers that describe one
machine (uptime, disk, log files) are replaced with demo values, because this
runs on a build box with no panel behind it.

    python3 extract_actions.py
"""

import json
import os
import re
import sys

SRC = '/vercel/sandbox/repo/repo/watashi-panel/src'
sys.path.insert(0, SRC)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from extract_monitoring import (LANGS, OUT, make_env, set_lang,  # noqa: E402
                                wire_api)

# the page's one header button belongs inside the fragment: the SPA shell has
# no page header of its own
LAYOUT = (
    '<div class="page-head animated-item delay-1"><div class="page-actions">'
    '{% block header_actions %}{% endblock %}</div></div>'
    '{% block body %}{% endblock %}'
)

# values a screenshot can show; the real page reads them off the machine
DEMO_FACTS = ['72d 4h', '72d 4h', '72d 3h', '184', '37', '48.6 GB']
DEMO_LOGS = ['0-install.log', 'update.log', 'status.log', 'restart.log']

JOB_PATH = re.compile(r'/admin/actions/([a-z_]+)')


def _app():
    os.environ.setdefault('WATASHI_CFG_PATH', '/opt/watashi-manager/watashi-panel/app.cfg')
    import logging
    from watashipanel.base import create_app
    logging.getLogger('watashipanel').setLevel(logging.ERROR)
    return create_app(app_mode="web")


def demo_data(data):
    """Fill the machine-specific parts with values a screenshot can show."""
    state = data['ac_state']
    state['newest'] = ''
    state['fresh_ready'] = False
    facts = state.get('facts') or []
    for i, fact in enumerate(facts):
        if i < len(DEMO_FACTS):
            fact['v'] = DEMO_FACTS[i]
    if not facts:
        state['facts'] = []
    if not data.get('ac_log_files'):
        data['ac_log_files'] = list(DEMO_LOGS)
        data['ac_first_log'] = DEMO_LOGS[0]
    if not data.get('ac_tgbot'):
        data['ac_tgbot'] = {
            'username': 'watashi_manager_bot',
            'deep': 'https://t.me/watashi_manager_bot?start=demo',
            'web': 'https://t.me/watashi_manager_bot?start=demo',
            'domain': 'panel.example.com',
        }
    return data


def job_endpoints(data):
    """key -> endpoint name, so the SPA can rebuild a job url at runtime."""
    out = {}
    for key, job in data['ac_jobs'].items():
        found = JOB_PATH.search(job.get('url') or '')
        if found:
            out[key] = found.group(1)
        job['url'] = ''
    return out


def mark_jobs(html):
    """Give every hidden post form its job key instead of a baked url."""
    return re.sub(r'action="[^"]*/admin/actions/([a-z_]+)"',
                  lambda m: 'action="#" data-ws-job="%s"' % m.group(1), html)


def extra_js(endpoints, words):
    """The SPA side of the page: no navigation, and no api key in the file."""
    return (EXTRA_JS
            .replace('__WS_JOBS__', json.dumps(endpoints, sort_keys=True))
            .replace('__WS_WORDS__', json.dumps(words, ensure_ascii=False)))


EXTRA_JS = r"""

/* Under the SPA the page must not navigate: a job's post form goes out through
   the panel api and the page stays where it is. The panel page itself keeps
   its own submit, this only runs when the api helpers are on the page. */
(function () {
    if (typeof window.wsApi !== 'function') {
        return;
    }
    var jobs = __WS_JOBS__;
    var words = __WS_WORDS__;

    window.wsJobUrl = function (key) {
        return jobs[key] ? wsApi('actions/' + jobs[key]) : '';
    };
    if (typeof window.wsPanelApi === 'function') {
        window.wsLogUrl = wsPanelApi('api/v2/admin/log/');
    }

    /* the answer belongs on the page, not in a floating toast that covers
       the cards: it is written into the panel's own result dialog */
    function saySaid(text) {
        var over = document.getElementById('ac-res');
        var body = document.getElementById('ac-res-b');
        if (!over || !body) return false;
        body.innerHTML = '';
        var box = document.createElement('div');
        box.className = 'ac-busy';
        box.textContent = text;
        body.appendChild(box);
        var wrap = document.querySelector('.ac-wrap');
        if (wrap) {
            wrap.setAttribute('inert', '');
            wrap.setAttribute('aria-hidden', 'true');
        }
        over.classList.add('ac-show');
        return true;
    }

    /* the hidden form carries the endpoint name itself
       (data-ws-job="apply_configs"), so it can be posted straight */
    document.addEventListener('submit', function (event) {
        var form = event.target;
        if (!form || !form.getAttribute || !form.getAttribute('data-ws-job')) {
            return;
        }
        event.preventDefault();
        var url = wsApi('actions/' + form.getAttribute('data-ws-job'));
        wsPost(url, { method: 'POST', body: new FormData(form) }).then(function (res) {
            if (!res.ok) {
                throw new Error('HTTP ' + res.status);
            }
            return res.text();
        }).then(function (body) {
            var said = '';
            try {
                said = JSON.parse(body).log || '';
            } catch (err) {
                said = '';
            }
            var ask = document.getElementById('ac-ask');
            if (ask) {
                ask.classList.remove('ac-show');
            }
            saySaid(said || words.done);
        }).catch(function () {
            var ask = document.getElementById('ac-ask');
            if (ask) {
                ask.classList.remove('ac-show');
            }
            saySaid(words.failed);
        });
    });

    /* The panel mints the log api key per session and puts it in the page; a
       static fragment cannot carry a secret, so it is asked for once here. */
    fetch(wsApi('actions/log_key'), {
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
    }).then(function (res) {
        if (!res.ok) {
            throw new Error('HTTP ' + res.status);
        }
        return res.json();
    }).then(function (body) {
        window.wsLogKey = body && body.api_key ? body.api_key : '';
        /* the page booted before this file ran, so its first read() had no
           address and no key; ask it to read the picked file again */
        if (typeof window.acReload === 'function') {
            window.acReload();
        }
    }).catch(function () {
        window.wsLogKey = '';
    });
})();
"""


def build_env():
    from jinja2 import ChoiceLoader, DictLoader, FileSystemLoader
    from extract_monitoring import TPL
    env = make_env()
    env.loader = ChoiceLoader([
        DictLoader({
            'theme_layout.html': LAYOUT,
            'admin/lib.html': '{% macro render_menu(menu) %}{% endmacro %}',
        }),
        FileSystemLoader(TPL),
    ])
    return env


def render_lang(app, lang):
    import flask_babel
    from flask import g
    from watashipanel.models.admin import AdminMode
    from watashipanel.panel.admin.Actions import ac_page_data
    with app.test_request_context('/' + lang + '/admin/actions/'):
        g.account = type('DemoAccount', (), {'uuid': 'demo-0000-0000',
                                             'mode': AdminMode.super_admin})()
        g.child_id = None
        g.proxy_path = 'demo'
        g.force_proxy_path = False
        setattr(g, '__child_id', 0)
        with flask_babel.force_locale(lang):
            data = demo_data(ac_page_data())
            endpoints = job_endpoints(data)
            env = build_env()
            html = env.get_template('actions.html').render(
                ac_state=data['ac_state'],
                ac_groups=data['ac_groups'],
                ac_jobs=data['ac_jobs'],
                ac_text=data['ac_text'],
                ac_tgbot=data['ac_tgbot'],
                ac_words=data['ac_words'],
                ac_log_files=data['ac_log_files'],
                ac_first_log=data['ac_first_log'],
                ac_log={'url': '', 'key': '', 'first': data['ac_first_log']},
            )
            words = {
                'start': flask_babel.gettext('Starting...'),
                'done': flask_babel.gettext('Done.'),
                'failed': flask_babel.gettext('That did not work. Try again.'),
            }
            return html, len(data['ac_groups']), endpoints, words


def main():
    app = _app()
    app.app_context().push()
    for lang in LANGS:
        set_lang(lang)
        html, groups, endpoints, words = render_lang(app, lang)
        scripts = []

        def grab(m):
            if m.group(1).strip():
                scripts.append(m.group(1))
            return ''

        html = re.sub(r'<script>(.*?)</script>', grab, html, flags=re.S)
        html = wire_api(mark_jobs(html))
        suffix = '' if lang == 'fa' else '-' + lang
        with open(os.path.join(OUT, 'actions%s.html' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(html.strip() + '\n')
        body = wire_api('\n'.join(scripts)) + extra_js(endpoints, words)
        with open(os.path.join(OUT, 'actions%s-live.js' % suffix), 'w', encoding='utf-8') as fh:
            fh.write(body.strip() + '\n')
        print('actions[%s] %d bytes, %d scripts, %d groups'
              % (lang, len(html), len(scripts), groups))


if __name__ == '__main__':
    main()
