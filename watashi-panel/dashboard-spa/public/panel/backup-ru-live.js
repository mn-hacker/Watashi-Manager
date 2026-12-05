(function () {
        'use strict';

        var BK = {"download": wsApi('backup/backupfile'), "home": "#dashboard", "index": "#backup", "log": wsPanelApi('api/v2/admin/log/'), "logs": "#actions", "restore": wsApi('backup/ws_restore')};
        var TXT = {"allDone": "\u0412\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043d\u043e.", "badJson": "\u042d\u0442\u043e \u043d\u0435 \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 json-\u0444\u0430\u0439\u043b.", "domains": "\u0414\u043e\u043c\u0435\u043d\u044b", "doneTtl": "\u0412\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043d\u043e", "doneTx": "\u041f\u0430\u043d\u0435\u043b\u044c \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0430 \u0437\u0430\u043d\u043e\u0432\u043e \u0441 \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043d\u044b\u043c\u0438 \u0434\u0430\u043d\u043d\u044b\u043c\u0438. \u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u043f\u0430\u043d\u0435\u043b\u044c \u0438 \u0432\u043e\u0439\u0434\u0438\u0442\u0435.", "failTtl": "\u0412\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 \u043d\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043b\u043e\u0441\u044c", "failTx": "\u041f\u043e\u0441\u0435\u0440\u0435\u0434\u0438\u043d\u0435 \u0447\u0442\u043e-\u0442\u043e \u043f\u043e\u0448\u043b\u043e \u043d\u0435 \u0442\u0430\u043a. \u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0432\u0435\u0441\u044c \u0436\u0443\u0440\u043d\u0430\u043b, \u0447\u0442\u043e\u0431\u044b \u0443\u0432\u0438\u0434\u0435\u0442\u044c \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u0441\u0442\u0440\u043e\u043a\u0438.", "fileOk": "\u0424\u0430\u0439\u043b \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u043d. \u041f\u043e\u0445\u043e\u0436\u0435 \u043d\u0430 \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u0443\u044e \u043a\u043e\u043f\u0438\u044e \u043f\u0430\u043d\u0435\u043b\u0438.", "firstLines": "\u0416\u0434\u0451\u043c \u043f\u0435\u0440\u0432\u044b\u0445 \u0441\u0442\u0440\u043e\u043a...", "getStarted": "\u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430 \u043d\u0430\u0447\u0430\u043b\u0430\u0441\u044c.", "netFail": "\u041f\u0430\u043d\u0435\u043b\u044c \u043d\u0435 \u043e\u0442\u0432\u0435\u0442\u0438\u043b\u0430.", "noFile": "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0444\u0430\u0439\u043b \u043a\u043e\u043f\u0438\u0438.", "noRoute": "\u042d\u0442\u043e\u0442 \u0430\u0434\u0440\u0435\u0441 \u043d\u0435 \u043e\u0442\u043a\u0440\u044b\u0442 \u043d\u0430 \u044d\u0442\u043e\u0439 \u043f\u0430\u043d\u0435\u043b\u0438.", "notBackup": "\u0424\u0430\u0439\u043b \u043d\u0435 \u043f\u043e\u0445\u043e\u0436 \u043d\u0430 \u0440\u0435\u0437\u0435\u0440\u0432\u043d\u0443\u044e \u043a\u043e\u043f\u0438\u044e \u043f\u0430\u043d\u0435\u043b\u0438.", "notJson": "\u0412\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u043c\u043e\u0436\u043d\u043e \u0442\u043e\u043b\u044c\u043a\u043e json-\u0444\u0430\u0439\u043b.", "nothingPicked": "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043e\u0442\u044f \u0431\u044b \u043e\u0434\u043d\u0443 \u0432\u0435\u0449\u044c \u0434\u043b\u044f \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f.", "panelBusy": "\u041f\u0430\u043d\u0435\u043b\u044c \u0437\u0430\u043d\u044f\u0442\u0430 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u043e\u0439 \u0438 \u0432\u0440\u0435\u043c\u0435\u043d\u043d\u043e \u043d\u0435 \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442.", "pickDom": "\u0412\u0435\u0440\u043d\u0443\u0442\u044c \u0434\u043e\u043c\u0435\u043d\u044b", "pickRoot": "\u0417\u0430\u043c\u0435\u043d\u0438\u0442\u044c \u0433\u043b\u0430\u0432\u043d\u043e\u0433\u043e \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0430", "pickSet": "\u0412\u0435\u0440\u043d\u0443\u0442\u044c \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438", "pickUsr": "\u0412\u0435\u0440\u043d\u0443\u0442\u044c \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439", "readFail": "\u0424\u0430\u0439\u043b \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u0442\u044c.", "settings": "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438", "staysAsIs": "\u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u043a\u0430\u043a \u0435\u0441\u0442\u044c", "tooBig": "\u042d\u0442\u043e\u0442 \u0444\u0430\u0439\u043b \u0441\u043b\u0438\u0448\u043a\u043e\u043c \u0432\u0435\u043b\u0438\u043a \u0434\u043b\u044f \u043a\u043e\u043f\u0438\u0438 \u043f\u0430\u043d\u0435\u043b\u0438.", "users": "\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438", "wentWrong": "\u0427\u0442\u043e-\u0442\u043e \u043d\u0435 \u043f\u0440\u043e\u0448\u043b\u043e.", "willCome": "\u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044f", "working": "\u0420\u0430\u0431\u043e\u0442\u0430\u044e..."};
        var KEY = '';
        var CSRF = '';
        var LOGFILE = "0-install.log";
        var STORE = 'watashi-last-backup';

        var chosen = null;
        var inside = null;
        var running = false;
        var timer = null;
        var misses = 0;
        var pct = 0;
        var ended = false;
        /* watashi v12.2.130q: the address the restore hands back, if it hands one. */
        var newDoor = '';

        /* watashi v12.2.130ah: the restore may hand back a whole address or, from an
           older panel, only a path. A path is still joined to this origin; an
           address is taken as it stands, because after a restore the domain
           this page was opened on is usually the one that stops working. */
        function bkDoorUrl(door) {
            if (!door) return '';
            return /^https?:\/\//i.test(door) ? door : (window.location.origin + door);
        }

        function el(id) { return document.getElementById(id); }

        function say(message, kind) {
            if (window.wsToast) { window.wsToast(message, kind || 'info'); return; }
            if (kind === 'error') { window.alert(message); }
        }

        function shape(n) {
            if (!n && n !== 0) return '';
            if (n < 1024) return n + ' B';
            if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
            return (n / (1024 * 1024)).toFixed(1) + ' MB';
        }

        var pop = { on: null };

        function open(ov) {
            if (!ov) return;
            if (ov.parentNode !== document.body) document.body.appendChild(ov);
            pop.on = ov;
            window.requestAnimationFrame(function () { ov.classList.add('bk-show'); });
        }

        function shut(ov) {
            if (!ov) return;
            ov.classList.remove('bk-show');
            if (pop.on === ov) pop.on = null;
        }

        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape' || !pop.on) return;
            if (pop.on === el('bkRunOv') && running) return;
            shut(pop.on);
        }, true);

        ['bkAskOv', 'bkRunOv'].forEach(function (id) {
            var ov = el(id);
            if (!ov) return;
            ov.addEventListener('click', function (e) {
                if (e.target !== ov) return;
                if (id === 'bkRunOv' && running) return;
                shut(ov);
            });
        });

        function marks() {
            return {
                settings: !!(el('bkSet') && el('bkSet').checked),
                users: !!(el('bkUsr') && el('bkUsr').checked),
                domains: !!(el('bkDom') && el('bkDom').checked),
                admins: !!(el('bkAdm') && el('bkAdm').checked),
                root: !!(el('bkRoot') && el('bkRoot').checked)
            };
        }

        function clear() {
            chosen = null;
            inside = null;
            var f = el('bkFile');
            if (f) f.value = '';
            if (el('bkBox')) el('bkBox').classList.add('bk-hide');
            if (el('bkDrop')) el('bkDrop').classList.remove('bk-hide');
        }

        function count(bag, name) {
            var list = bag && bag[name];
            return Array.isArray(list) ? list.length : 0;
        }

        function took(file, bag) {
            chosen = file;
            inside = {
                users: count(bag, 'users'),
                admins: count(bag, 'admin_users'),
                domains: count(bag, 'domains'),
                settings: count(bag, 'hconfigs')
            };
            if (el('bkName')) el('bkName').textContent = file.name;
            if (el('bkSize')) {
                el('bkSize').textContent = shape(file.size) + ' \u2022 '
                    + TXT.users + ': ' + inside.users + ' \u2022 '
                    + TXT.domains + ': ' + inside.domains + ' \u2022 '
                    + TXT.settings + ': ' + inside.settings;
            }
            if (el('bkBox')) el('bkBox').classList.remove('bk-hide');
            if (el('bkDrop')) el('bkDrop').classList.add('bk-hide');
            say(TXT.fileOk, 'success');
        }

        function read(file) {
            if (!file) return;
            var name = (file.name || '').toLowerCase();
            if (name.slice(-5) !== '.json') { clear(); say(TXT.notJson, 'error'); return; }
            if (file.size > 64 * 1024 * 1024) { clear(); say(TXT.tooBig, 'error'); return; }
            var reader = new FileReader();
            reader.onerror = function () { clear(); say(TXT.readFail, 'error'); };
            reader.onload = function () {
                var bag;
                try { bag = JSON.parse(String(reader.result)); } catch (err) { clear(); say(TXT.badJson, 'error'); return; }
                if (!bag || typeof bag !== 'object' || Array.isArray(bag)) { clear(); say(TXT.badJson, 'error'); return; }
                var known = ['users', 'domains', 'hconfigs', 'admin_users', 'proxies', 'childs'];
                var hits = known.filter(function (k) { return Array.isArray(bag[k]); });
                if (!hits.length) { clear(); say(TXT.notBackup, 'error'); return; }
                took(file, bag);
            };
            reader.readAsText(file);
        }

        var drop = el('bkDrop');
        var input = el('bkFile');

        if (drop && input) {
            drop.addEventListener('click', function () { input.click(); });
            drop.addEventListener('keydown', function (e) {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                input.click();
            });
            ['dragenter', 'dragover'].forEach(function (name) {
                drop.addEventListener(name, function (e) { e.preventDefault(); drop.classList.add('bk-on'); });
            });
            ['dragleave', 'dragend'].forEach(function (name) {
                drop.addEventListener(name, function () { drop.classList.remove('bk-on'); });
            });
            drop.addEventListener('drop', function (e) {
                e.preventDefault();
                drop.classList.remove('bk-on');
                var files = e.dataTransfer && e.dataTransfer.files;
                if (files && files.length) read(files[0]);
            });
            input.addEventListener('change', function () {
                if (input.files && input.files.length) read(input.files[0]);
            });
        }

        window.bkClear = function () { clear(); };

        window.bkMark = function () {
            try { window.localStorage.setItem(STORE, new Date().toISOString()); } catch (err) { }
            window.setTimeout(paintLast, 400);
            say(TXT.getStarted, 'success');
        };

        function paintLast() {
            var box = el('bkLast');
            if (!box) return;
            var when = null;
            try { when = window.localStorage.getItem(STORE); } catch (err) { }
            if (!when) return;
            var stamp = new Date(when);
            if (isNaN(stamp.getTime())) return;
            box.textContent = stamp.toLocaleString();
        }

        function row(on, label, danger) {
            var kind = on ? (danger ? 'bk-bad' : 'bk-yes') : 'bk-no';
            var mark = on ? (danger ? 'fa-triangle-exclamation' : 'fa-circle-check') : 'fa-circle-minus';
            var line = document.createElement('div');
            line.className = 'bk-picked-row ' + kind;
            var ic = document.createElement('i');
            ic.className = 'fa-solid ' + mark;
            var tx = document.createElement('span');
            tx.textContent = label + ' \u2014 ' + (on ? TXT.willCome : TXT.staysAsIs);
            line.appendChild(ic);
            line.appendChild(tx);
            return line;
        }

        window.bkAsk = function () {
            if (!chosen) { say(TXT.noFile, 'error'); return; }
            var m = marks();
            if (!m.settings && !m.users && !m.domains) { say(TXT.nothingPicked, 'error'); return; }
            var box = el('bkPicked');
            if (box) {
                box.textContent = '';
                box.appendChild(row(m.settings, TXT.pickSet, false));
                box.appendChild(row(m.users, TXT.pickUsr, false));
                box.appendChild(row(m.domains, TXT.pickDom, false));
                if (m.root) box.appendChild(row(true, TXT.pickRoot, true));
            }
            open(el('bkAskOv'));
        };

        window.bkAskClose = function () { shut(el('bkAskOv')); };

        window.bkRunClose = function () {
            if (running) return;
            shut(el('bkRunOv'));
        };

        function paintPct(value, step) {
            if (value > pct) pct = value;
            if (el('bkBar')) el('bkBar').style.width = Math.max(4, Math.min(100, pct)) + '%';
            if (el('bkPct')) el('bkPct').textContent = Math.max(0, Math.min(100, pct)) + '%';
            if (step && el('bkStep')) el('bkStep').textContent = step;
        }

        function finish(good, title, note) {
            running = false;
            ended = true;
            if (timer) { window.clearInterval(timer); timer = null; }
            if (el('bkRunX')) el('bkRunX').disabled = false;
            if (el('bkHome')) {
                /* watashi v12.2.130q: the dead address is never the one offered. */
                if (newDoor) el('bkHome').href = bkDoorUrl(newDoor);
                el('bkHome').classList.remove('bk-hide');
            }
            if (el('bkRunTtl')) el('bkRunTtl').textContent = title;
            if (el('bkRunTx')) el('bkRunTx').textContent = note;
            var ic = el('bkRunIc');
            if (ic) {
                ic.className = 'bk-mt-ic' + (good ? ' bk-mt-run' : '');
                ic.textContent = '';
                var i = document.createElement('i');
                i.className = good ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation';
                ic.appendChild(i);
            }
            if (good) { paintPct(100, TXT.allDone); }
            say(good ? TXT.allDone : TXT.wentWrong, good ? 'success' : 'error');
        }

        function readLog(text) {
            var lines = text.split('\n');
            var seen = null;
            var clean = [];
            var i;
            for (i = 0; i < lines.length; i++) {
                var line = lines[i];
                var hit = /####(\d+)####([^#]*)####([^#]*)####/.exec(line);
                if (hit) {
                    seen = { pct: parseInt(hit[1], 10) || 0, step: (hit[2] || '').trim(), note: (hit[3] || '').trim() };
                    clean.push(seen.step + ': ' + seen.note);
                } else if (line.trim()) {
                    clean.push(line);
                }
            }
            return { last: seen, body: clean.slice(-160).join('\n') };
        }

        function pull() {
            if (ended) return;
            var body = new FormData();
            body.append('file', LOGFILE);
            window.fetch(BK.log + '?random=' + Math.random(), {
                method: 'POST',
                headers: { 'Watashi-API-Key': KEY },
                body: body,
                credentials: 'same-origin'
            }).then(function (res) {
                if (!res.ok) throw new Error('http ' + res.status);
                return res.text();
            }).then(function (html) {
                misses = 0;
                var holder = document.createElement('div');
                holder.innerHTML = html;
                var text = holder.textContent || '';
                var found = readLog(text);
                /* watashi v12.2.130q: read while the old path still answers. */
                var door = /watashi-home:\s*(https?:\/\/[^\s#]+|\/[^\s#]+)/.exec(text);
                if (door && door[1]) {
                    newDoor = door[1];
                    if (el('bkHome')) el('bkHome').href = bkDoorUrl(newDoor);
                }
                if (el('bkLog') && found.body) el('bkLog').textContent = found.body;
                if (el('bkLog')) el('bkLog').scrollTop = el('bkLog').scrollHeight;
                if (/CRITICAL ERROR|Error during restore|Import Error|Traceback/i.test(text)) {
                    finish(false, TXT.failTtl, TXT.failTx);
                    return;
                }
                if (found.last) {
                    paintPct(found.last.pct, found.last.step || TXT.working);
                    if (found.last.pct >= 100) { finish(true, TXT.doneTtl, TXT.doneTx); return; }
                }
                /* watashi v12.2.130p: a manager on disk that is older than this
                   panel ends its install with the finish line and no number,
                   which used to leave the bar at 95 until the polls ran out. */
                if (/-+Finished!-+|Nothing to update/.test(text)) {
                    finish(true, TXT.doneTtl, TXT.doneTx);
                }
            }).catch(function () {
                misses = misses + 1;
                if (el('bkStep')) el('bkStep').textContent = TXT.panelBusy;
                if (misses >= 40) finish(true, TXT.doneTtl, TXT.doneTx);
            });
        }

        window.bkStart = function () {
            if (!chosen || running) return;
            var m = marks();
            var btn = el('bkAskGo');
            if (btn) btn.disabled = true;
            var body = new FormData();
            body.append('restore_file', chosen, chosen.name);
            body.append('csrf_token', CSRF);
            if (m.settings) body.append('enable_config_restore', 'y');
            if (m.users) body.append('enable_user_restore', 'y');
            if (m.domains) body.append('enable_domain_restore', 'y');
            if (m.admins || m.root) body.append('enable_admin_restore', 'y');
            if (m.root) body.append('override_root_admin', 'y');

            window.fetch(BK.restore, {
                method: 'POST',
                headers: { 'X-CSRFToken': CSRF, 'X-Requested-With': 'XMLHttpRequest' },
                body: body,
                credentials: 'same-origin'
            }).then(function (res) {
                if (res.status === 404) throw new Error('route');
                return res.json().catch(function () { throw new Error('shape'); });
            }).then(function (out) {
                if (btn) btn.disabled = false;
                if (!out || out.success !== true) {
                    say((out && out.message) || TXT.wentWrong, 'error');
                    return;
                }
                shut(el('bkAskOv'));
                running = true;
                ended = false;
                misses = 0;
                pct = 0;
                if (el('bkRunX')) el('bkRunX').disabled = true;
                if (el('bkHome')) el('bkHome').classList.add('bk-hide');
                if (el('bkLog')) el('bkLog').textContent = TXT.firstLines;
                /* watashi v12.2.130o: the panel's own log reader, not the bare api. */
                if (el('bkFull') && (BK.logs || BK.log)) {
                    el('bkFull').href = BK.logs ? (BK.logs + '#ac-logs')
                        : (BK.log + '?file=' + window.encodeURIComponent(LOGFILE));
                    el('bkFull').classList.remove('bk-hide');
                }
                paintPct(4, TXT.working);
                open(el('bkRunOv'));
                pull();
                timer = window.setInterval(pull, 3000);
            }).catch(function (err) {
                if (btn) btn.disabled = false;
                say(String(err && err.message) === 'route' ? TXT.noRoute : TXT.netFail, 'error');
            });
        };

        window.addEventListener('beforeunload', function (e) {
            if (!running) return;
            e.preventDefault();
            e.returnValue = '';
        });

        paintLast();
    })();


/* The backup page runs on the panel's own api helpers when it is mounted in the
   SPA. The csrf token and the log api key are per session, so the file keeps
   neither: they are asked for at the moment the page needs them. */
(function () {
    if (typeof window.wsApi !== 'function') {
        return;
    }

    var links = document.querySelectorAll('a[data-bk-download]');
    for (var i = 0; i < links.length; i++) {
        links[i].href = wsApi('backup/backupfile');
    }

    // the five counts describe this machine, so they are read here and not
    // written into the file
    var facts = document.querySelectorAll('.bk-fact .bk-fv');
    if (facts.length) {
        window.fetch(wsApi('backup/stats'), {
            credentials: 'same-origin',
            headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
        }).then(function (res) {
            return res.ok ? res.json() : null;
        }).then(function (stats) {
            if (!stats) { return; }
            ['users', 'admins', 'domains', 'proxies', 'settings'].forEach(function (key, at) {
                if (facts[at] && stats[key] !== undefined && stats[key] !== null) {
                    facts[at].textContent = stats[key];
                }
            });
        }).catch(function () {});
    }

    var raw = window.fetch;
    var keyPending = null;

    function logKey() {
        if (window.wsLogKey) {
            return Promise.resolve(window.wsLogKey);
        }
        if (keyPending) {
            return keyPending;
        }
        keyPending = raw.call(window, wsApi('actions/log_key'), {
            credentials: 'same-origin',
            headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
        }).then(function (res) {
            if (!res.ok) {
                throw new Error('HTTP ' + res.status);
            }
            return res.json();
        }).then(function (body) {
            window.wsLogKey = body && body.api_key ? body.api_key : '';
            keyPending = null;
            return window.wsLogKey;
        }).catch(function () {
            keyPending = null;
            return '';
        });
        return keyPending;
    }

    function withHeader(init, name, value) {
        var headers = {};
        var given = init.headers || {};
        Object.keys(given).forEach(function (key) { headers[key] = given[key]; });
        headers[name] = value;
        init.headers = headers;
        return init;
    }

    window.fetch = function (url, init) {
        var address = String(url || '');
        if (address.indexOf('backup/ws_restore') !== -1 && init && init.body &&
                window.FormData && init.body instanceof window.FormData) {
            return wsCsrf().then(function (token) {
                init.body.set('csrf_token', token);
                withHeader(init, 'X-CSRFToken', token);
                return raw.call(window, url, init);
            });
        }
        if (address.indexOf('api/v2/admin/log/') !== -1 && init && init.method === 'POST') {
            return logKey().then(function (key) {
                if (key) {
                    withHeader(init, 'Watashi-API-Key', key);
                }
                return raw.call(window, url, init);
            });
        }
        return raw.apply(window, arguments);
    };
})();
