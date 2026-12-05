(function () {
    var STATE = {"account": "\u0410\u043b\u0438", "done": 12, "finished": "2026-11-28T18:32:15", "notes": [], "now": "", "rows": [{"engine": "xray", "error": "", "ms": 212, "name": "vless-reality-tcp-443", "ok": true, "proto": "vless", "state": "ok", "transport": "tcp", "via": ""}, {"engine": "xray", "error": "", "ms": 348, "name": "vless-reality-grpc-8443", "ok": true, "proto": "vless", "state": "ok", "transport": "grpc", "via": "singbox"}, {"engine": "singbox", "error": "", "ms": 190, "name": "vmess-ws-tls-2087", "ok": true, "proto": "vmess", "state": "ok", "transport": "ws", "via": ""}, {"engine": "singbox", "error": "", "ms": 402, "name": "trojan-grpc-tls-2053", "ok": true, "proto": "trojan", "state": "ok", "transport": "grpc", "via": ""}, {"engine": "xray", "error": "\u0440\u0443\u043a\u043e\u043f\u043e\u0436\u0430\u0442\u0438\u0435 \u043d\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043b\u043e\u0441\u044c \u0437\u0430 8 \u0441", "ms": null, "name": "vless-xhttp-tls-2083", "ok": false, "proto": "vless", "state": "fail", "transport": "xhttp", "via": ""}, {"engine": "singbox", "error": "", "ms": 165, "name": "shadowsocks-blake3-8388", "ok": true, "proto": "ss", "state": "ok", "transport": "tcp", "via": "xray"}, {"engine": "xray", "error": "", "ms": 233, "name": "vless-ws-tls-2086", "ok": true, "proto": "vless", "state": "ok", "transport": "ws", "via": ""}, {"engine": "singbox", "error": "", "ms": 287, "name": "trojan-tcp-tls-2096", "ok": true, "proto": "trojan", "state": "ok", "transport": "tcp", "via": ""}, {"engine": "xray", "error": "\u0441\u043e\u0435\u0434\u0438\u043d\u0435\u043d\u0438\u0435 \u0441\u0431\u0440\u043e\u0448\u0435\u043d\u043e \u043d\u0430 \u0442\u043e\u0439 \u0441\u0442\u043e\u0440\u043e\u043d\u0435", "ms": null, "name": "vmess-grpc-tls-2082", "ok": false, "proto": "vmess", "state": "fail", "transport": "grpc", "via": ""}, {"engine": "xray", "error": "", "ms": 371, "name": "vless-reality-xhttp-2095", "ok": true, "proto": "vless", "state": "ok", "transport": "xhttp", "via": ""}, {"engine": "singbox", "error": "", "ms": 154, "name": "hysteria2-udp-8443", "ok": true, "proto": "hysteria2", "state": "ok", "transport": "udp", "via": ""}, {"engine": "xray", "error": "\u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0438\u0441\u0442\u0451\u043a \u0434\u0432\u0430 \u0434\u043d\u044f \u043d\u0430\u0437\u0430\u0434", "ms": null, "name": "vless-cdn-ws-2082", "ok": false, "proto": "vless", "state": "fail", "transport": "ws", "via": ""}], "running": false, "started": "2026-11-28T18:30:00", "total": 12, "uuid": "3f8c0000-b21d-4e77-8a06-000000000001"};
    var CSRF = "";
    var STATE_URL = wsApi('config-health/state');
    var START_URL = wsApi('config-health/start');
    var WORDS = {
        running: "\u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 {done} \u0438\u0437 {total}",
        answered: "{good} \u0438\u0437 {tested} \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0439 \u043e\u0442\u0432\u0435\u0442\u0438\u043b\u0438",
        answers: "\u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442",
        noanswer: "\u043d\u0435\u0442 \u043e\u0442\u0432\u0435\u0442\u0430",
        nocore: "\u0437\u0434\u0435\u0441\u044c \u043d\u0435\u0442 \u044f\u0434\u0440\u0430",
        none: "\u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0430 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442.",
        nomatch: "\u042d\u0442\u043e\u043c\u0443 \u0444\u0438\u043b\u044c\u0442\u0440\u0443 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0441\u043e\u043e\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442.",
        busy: "\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0443\u0436\u0435 \u0438\u0434\u0451\u0442. \u0414\u043e\u0436\u0434\u0438\u0442\u0435\u0441\u044c \u043e\u043a\u043e\u043d\u0447\u0430\u043d\u0438\u044f.",
        hint: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0430\u043a\u043a\u0430\u0443\u043d\u0442 \u0438 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u043a\u043d\u043e\u043f\u043a\u0443. \u041a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u044e\u0442\u0441\u044f \u043f\u043e \u043e\u0434\u043d\u043e\u0439, \u043f\u043e\u043b\u043d\u044b\u0439 \u043f\u0440\u043e\u0445\u043e\u0434 \u0437\u0430\u043d\u0438\u043c\u0430\u0435\u0442 \u043f\u0430\u0440\u0443 \u043c\u0438\u043d\u0443\u0442.",
        testing: "\u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442\u0441\u044f \u0441\u0435\u0439\u0447\u0430\u0441",
        viaother: "\u044d\u0442\u043e \u044f\u0434\u0440\u043e \u043e\u0442\u0432\u0435\u0442\u0438\u043b\u043e \u0434\u0440\u0443\u0433\u0438\u043c"
    };
    var pick = 'all';
    var timer = null;

    function esc(value) {
        return String(value === null || value === undefined ? '' : value)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function fill(text, values) {
        return String(text).replace(/\{([a-z]+)\}/g, function (whole, key) {
            return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : whole;
        });
    }

    function stateOf(row) {
        if (row.state === 'ok' || row.state === 'fail' || row.state === 'skipped') { return row.state; }
        return row.ok ? 'ok' : 'fail';
    }

    function verdict(row) {
        var was = stateOf(row);
        if (was === 'ok') { return ['ch-v-ok', WORDS.answers]; }
        if (was === 'skipped') { return ['ch-v-skip', WORDS.nocore]; }
        return ['ch-v-bad', WORDS.noanswer];
    }

    /* watashi v12.2.130cq: the inside of a card, without the card. paint() used
       to throw the whole grid away and write it again on every poll, once every
       1.2 seconds. Every finished card was destroyed and rebuilt, its entry
       animation started over, and the grid relaid itself out - which is the
       flicker. Now a card is built once, and touched again only when its own
       reading changes, which for a finished config is never. */
    function cardInner(row) {
        var was = stateOf(row);
        var chip = verdict(row);
        var core = row.engine === 'singbox' ? 'sing-box' : 'xray';
        var tags = '<span class="ch-tag core-' + esc(row.engine) + '">' + esc(core) + '</span>';
        if (row.proto) { tags = '<span class="ch-tag">' + esc(row.proto) + '</span>' + tags; }
        if (row.transport) { tags = '<span class="ch-tag">' + esc(row.transport) + '</span>' + tags; }
        var ms = row.ms ? (esc(row.ms) + '<small>ms</small>') : '<small>&mdash;</small>';
        var spark = '';
        if (was === 'ok' && row.ms) {
            var width = Math.max(8, Math.min(100, Math.round(100 - (row.ms / 12))));
            spark = '<div class="ch-spark"><i style="width:' + width + '%"></i></div>';
        }
        var why = (was !== 'ok' && row.error) ? '<div class="ch-why">' + esc(row.error) + '</div>' : '';
        if (was === 'ok' && row.via) { why = '<div class="ch-why">' + esc(WORDS.viaother) + '</div>'; }
        return '<div class="ch-top"><span class="ch-dot"></span><div class="ch-name">' + esc(row.name) + '</div></div>'
            + '<div class="ch-tags">' + tags + '</div>'
            + why + spark
            + '<div class="ch-foot"><div class="ch-ms">' + ms + '</div>'
            + '<span class="ch-verdict ' + chip[0] + '">' + esc(chip[1]) + '</span></div>';
    }

    /* what has to change for a card to be worth touching at all */
    function signOf(row) {
        return [stateOf(row), row.ms || '', row.engine || '', row.via || '',
                row.error || ''].join('|~|');
    }

    function keyOf(row) {
        return String(row.name || '');
    }

    var NODES = {};

    function cardFor(row) {
        var key = keyOf(row);
        var was = stateOf(row);
        var node = NODES[key];
        if (!node) {
            node = document.createElement('div');
            node.setAttribute('data-key', key);
            NODES[key] = node;
        }
        var sign = signOf(row);
        if (node.__sign !== sign) {
            node.__sign = sign;
            node.className = 'ch-card is-' + (was === 'skipped' ? 'skip' : was);
            node.setAttribute('data-state', was);
            node.setAttribute('data-name', String(row.name || '').toLowerCase());
            node.innerHTML = cardInner(row);
        }
        return node;
    }

    /* the config the core is busy with, as its own card at the end of the grid,
       so the page has something moving without redrawing what is finished. */
    function liveCard(name) {
        var node = NODES['__live'];
        if (!node) {
            node = document.createElement('div');
            node.setAttribute('data-key', 'live');
            NODES['__live'] = node;
        }
        if (node.__sign !== name) {
            node.__sign = name;
            node.className = 'ch-card is-run';
            node.setAttribute('data-state', 'run');
            node.setAttribute('data-name', String(name || '').toLowerCase());
            node.innerHTML = '<div class="ch-top"><span class="ch-dot"></span><div class="ch-name">'
                + esc(name) + '</div></div>'
                + '<div class="ch-foot"><div class="ch-ms"><small>&mdash;</small></div>'
                + '<span class="ch-verdict ch-v-skip">' + esc(WORDS.testing) + '</span></div>';
        }
        return node;
    }

    function paint() {
        var rows = (STATE.rows || []);
        var good = 0, bad = 0, skipped = 0, sum = 0, counted = 0;
        rows.forEach(function (row) {
            var was = stateOf(row);
            if (was === 'ok') { good += 1; if (row.ms) { sum += row.ms; counted += 1; } }
            else if (was === 'skipped') { skipped += 1; }
            else { bad += 1; }
        });
        var tested = good + bad;

        document.getElementById('ch-n-ok').textContent = good;
        document.getElementById('ch-n-bad').textContent = bad;
        document.getElementById('ch-n-skip').textContent = skipped;
        document.getElementById('ch-n-ms').textContent = counted ? (Math.round(sum / counted) + ' ms') : '-';

        var ring = document.getElementById('ch-ring');
        var share = rows.length ? Math.round(good * 100 / rows.length) : 0;
        var shareBad = rows.length ? Math.round(bad * 100 / rows.length) : 0;
        ring.style.setProperty('--ch-good', share);
        ring.style.setProperty('--ch-bad', shareBad);
        document.getElementById('ch-ring-n').textContent = tested ? (good + '/' + tested) : '-';

        var total = STATE.total || rows.length;
        document.getElementById('ch-bar').style.width = total ? Math.round(rows.length * 100 / total) + '%' : '0';
        if (STATE.running) {
            document.getElementById('ch-now').textContent = fill(WORDS.running, { done: rows.length, total: total });
        } else if (rows.length) {
            document.getElementById('ch-now').textContent = fill(WORDS.answered, { good: good, tested: tested });
        } else {
            document.getElementById('ch-now').textContent = '';
        }
        document.getElementById('ch-who').textContent = STATE.account || WORDS.none;
        document.getElementById('ch-hero').classList.toggle('busy', !!STATE.running);
        ring.classList.toggle('busy', !!STATE.running);

        var find = document.getElementById('ch-find').value.trim().toLowerCase();
        var shown = rows.filter(function (row) {
            if (pick !== 'all' && stateOf(row) !== pick) { return false; }
            if (find && String(row.name || '').toLowerCase().indexOf(find) < 0) { return false; }
            return true;
        });
        /* watashi v12.2.130cq: put the cards where they belong, and move only
           what is in the wrong place. A grid that is already right is not
           touched at all, so nothing animates and nothing reflows. */
        var grid = document.getElementById('ch-grid');
        var want = [];
        /* the card for the config being tested goes first, where it is seen
           without scrolling past everything that is already finished - and
           where a result landing below it moves nothing. */
        if (STATE.running && STATE.now) {
            var alive = true;
            for (var w = 0; w < shown.length; w++) {
                if (keyOf(shown[w]) === STATE.now) { alive = false; break; }
            }
            if (alive && pick === 'all'
                && (!find || STATE.now.toLowerCase().indexOf(find) >= 0)) {
                want.push(liveCard(STATE.now));
            }
        }
        want = want.concat(shown.map(cardFor));
        /* and when it is no longer wanted it leaves first, so its going does
           not push every card below it into a new place. */
        var live = NODES['__live'];
        if (live && live.parentNode === grid && want.indexOf(live) < 0) {
            grid.removeChild(live);
        }
        for (var i = 0; i < want.length; i++) {
            if (grid.children[i] !== want[i]) {
                grid.insertBefore(want[i], grid.children[i] || null);
            }
        }
        while (grid.children.length > want.length) {
            grid.removeChild(grid.lastChild);
        }
        var empty = document.getElementById('ch-none');
        empty.textContent = rows.length ? WORDS.nomatch : WORDS.none;
        empty.style.display = want.length ? 'none' : 'block';
        document.getElementById('ch-start').disabled = !!STATE.running;
    }

    function poll() {
        fetch(STATE_URL, { headers: { 'X-Requested-With': 'fetch' } })
            .then(function (answer) { return answer.json(); })
            .then(function (body) {
                if (body && body.state) { STATE = body.state; paint(); }
                if (!STATE.running && timer) { clearInterval(timer); timer = null; }
            })
            .catch(function () { });
    }

    function watch() {
        if (timer) { return; }
        timer = setInterval(poll, 1200);
    }

    /* the token is baked in when the panel renders the page; inside the shell
       it is minted per session, so the first press fetches one. */
    function tokenNow() {
        if (CSRF) { return Promise.resolve(CSRF); }
        if (window.wsCsrf) {
            return window.wsCsrf().then(function (one) { CSRF = one; return one; });
        }
        return Promise.resolve('');
    }

    document.getElementById('ch-start').addEventListener('click', function () {
        var account = document.getElementById('ch-account');
        var body = {
            uuid: account ? account.value : '',
            only: document.getElementById('ch-only').value
        };
        this.disabled = true;
        tokenNow().then(function (token) {
            body.csrf_token = token;
            return fetch(START_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': token },
                body: JSON.stringify(body)
            });
        }).then(function (answer) { return answer.json(); })
            .then(function (out) {
                if (!out || !out.ok) {
                    window.wsToast((out && out.error) || WORDS.busy, 'error');
                    document.getElementById('ch-start').disabled = false;
                    return;
                }
                STATE = out.state;
                paint();
                watch();
            })
            .catch(function (problem) {
                window.wsToast(String(problem), 'error');
                document.getElementById('ch-start').disabled = false;
            });
    });

    document.getElementById('ch-find').addEventListener('input', paint);
    Array.prototype.forEach.call(document.querySelectorAll('.ch-chip'), function (chip) {
        chip.addEventListener('click', function () {
            Array.prototype.forEach.call(document.querySelectorAll('.ch-chip'), function (other) {
                other.classList.remove('on');
            });
            chip.classList.add('on');
            pick = chip.getAttribute('data-pick');
            paint();
        });
    });

    paint();
    if (STATE.running) { watch(); }
})();
