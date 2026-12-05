(function () {
        'use strict';

        
        var TN = {"index": "#tunnel", "list": wsApi('tunnel/api/tunnels'), "install": wsApi('tunnel/install-core'), "uninstall": wsApi('tunnel/uninstall-core'), "iran": wsApi('tunnel/create/iran'), "kharej": wsApi('tunnel/create/kharej'), "master": wsApi('tunnel/master-toggle'), "toggle": wsApi('tunnel/toggle/__ID__'), "restart": wsApi('tunnel/restart/__ID__'), "delete": wsApi('tunnel/delete/__ID__'), "edit": wsApi('tunnel/edit/__ID__'), "get": wsApi('tunnel/get/__ID__'), "logs": wsApi('tunnel/logs/__ID__'), "status": wsApi('tunnel/status/__ID__')};
        var TXT = {"copied": "\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u043e.", "copyFail": "\u041a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435 \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c.", "netFail": "\u041f\u0430\u043d\u0435\u043b\u044c \u043d\u0435 \u043e\u0442\u0432\u0435\u0442\u0438\u043b\u0430.", "noRoute": "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043f\u043e\u0441\u0442\u0440\u043e\u0438\u0442\u044c \u0430\u0434\u0440\u0435\u0441 \u044d\u0442\u043e\u0433\u043e \u0440\u0430\u0437\u0434\u0435\u043b\u0430.", "reading": "\u0427\u0442\u0435\u043d\u0438\u0435...", "wrong": "\u0427\u0442\u043e-\u0442\u043e \u043f\u043e\u0448\u043b\u043e \u043d\u0435 \u0442\u0430\u043a.", "done": "\u0413\u043e\u0442\u043e\u0432\u043e.", "working": "\u0420\u0430\u0431\u043e\u0442\u0430\u044e...", "yes": "\u0414\u0430", "editTtl": "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u0442\u0443\u043d\u043d\u0435\u043b\u044c @ID@", "newIran": "\u041d\u043e\u0432\u044b\u0439 \u0442\u0443\u043d\u043d\u0435\u043b\u044c \u0441\u043e \u0441\u0442\u043e\u0440\u043e\u043d\u044b \u0418\u0440\u0430\u043d\u0430", "newKharej": "\u041d\u043e\u0432\u044b\u0439 \u0442\u0443\u043d\u043d\u0435\u043b\u044c \u0441\u043e \u0441\u0442\u043e\u0440\u043e\u043d\u044b \u0437\u0430\u0440\u0443\u0431\u0435\u0436\u043d\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430", "editHint": "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u0435 \u043d\u0443\u0436\u043d\u043e\u0435; \u0444\u0430\u0439\u043b \u0431\u0443\u0434\u0435\u0442 \u0437\u0430\u043f\u0438\u0441\u0430\u043d \u0437\u0430\u043d\u043e\u0432\u043e, \u0430 \u0442\u0443\u043d\u043d\u0435\u043b\u044c \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0449\u0435\u043d.", "iranHint": "\u042d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440 \u2014 \u0438\u0440\u0430\u043d\u0441\u043a\u0430\u044f \u0441\u0442\u043e\u0440\u043e\u043d\u0430: \u043e\u043d \u0436\u0434\u0451\u0442 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f \u0437\u0430\u0440\u0443\u0431\u0435\u0436\u043d\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430.", "kharejHint": "\u042d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440 \u2014 \u0437\u0430\u0440\u0443\u0431\u0435\u0436\u043d\u0430\u044f \u0441\u0442\u043e\u0440\u043e\u043d\u0430: \u043e\u043d \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0430\u0435\u0442\u0441\u044f \u043a \u0438\u0440\u0430\u043d\u0441\u043a\u043e\u043c\u0443 \u0441\u0435\u0440\u0432\u0435\u0440\u0443.", "save": "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c", "build": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c", "needIp": "\u041d\u0443\u0436\u0435\u043d \u0430\u0434\u0440\u0435\u0441 \u0438\u0440\u0430\u043d\u0441\u043a\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430.", "needPort": "\u041d\u0443\u0436\u0435\u043d \u043f\u043e\u0440\u0442.", "badPort": "\u041f\u043e\u0440\u0442 \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u0447\u0438\u0441\u043b\u043e\u043c \u043e\u0442 1 \u0434\u043e 65535.", "needPorts": "\u041d\u0443\u0436\u0435\u043d \u0445\u043e\u0442\u044f \u0431\u044b \u043e\u0434\u0438\u043d \u043f\u043e\u0440\u0442 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438.", "isOn": "\u0412\u043a\u043b", "isOff": "\u0412\u044b\u043a\u043b", "running": "\u0420\u0430\u0431\u043e\u0442\u0430\u0435\u0442", "stopped": "\u041e\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d", "restartTtl": "\u041f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u0442\u0443\u043d\u043d\u0435\u043b\u044c @ID@", "restartTx": "\u0422\u0443\u043d\u043d\u0435\u043b\u044c \u043d\u0430 \u043c\u0433\u043d\u043e\u0432\u0435\u043d\u0438\u0435 \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u0441\u043d\u043e\u0432\u0430 \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f. \u041e\u0442\u043a\u0440\u044b\u0442\u044b\u0435 \u0441\u043e\u0435\u0434\u0438\u043d\u0435\u043d\u0438\u044f \u043e\u0431\u0440\u044b\u0432\u0430\u044e\u0442\u0441\u044f.", "restartGo": "\u041f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c", "dropTtl": "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u0442\u0443\u043d\u043d\u0435\u043b\u044c @ID@", "dropTx": "\u041a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044f \u0443\u0434\u0430\u043b\u044f\u0435\u0442\u0441\u044f, \u0442\u0443\u043d\u043d\u0435\u043b\u044c \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u043d\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u041e\u0442\u043c\u0435\u043d\u0438\u0442\u044c \u044d\u0442\u043e \u043d\u0435\u043b\u044c\u0437\u044f.", "dropGo": "\u0423\u0434\u0430\u043b\u0438\u0442\u044c", "logTtl": "\u0416\u0443\u0440\u043d\u0430\u043b @ID@", "logEmpty": "\u0416\u0443\u0440\u043d\u0430\u043b \u043f\u0443\u0441\u0442.", "installGo": "\u0423\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u044f\u0434\u0440\u043e", "uninstTtl": "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044f\u0434\u0440\u043e Rathole", "uninstTx": "\u0412\u0441\u0435 \u0442\u0443\u043d\u043d\u0435\u043b\u0438 \u043d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u044e\u0442\u0441\u044f, \u044f\u0434\u0440\u043e \u0443\u0434\u0430\u043b\u044f\u0435\u0442\u0441\u044f.", "uninstGo": "\u0423\u0434\u0430\u043b\u0438\u0442\u044c", "allOnTtl": "\u0412\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u0432\u0441\u0435 \u0442\u0443\u043d\u043d\u0435\u043b\u0438", "allOffTtl": "\u0412\u044b\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u0432\u0441\u0435 \u0442\u0443\u043d\u043d\u0435\u043b\u0438", "allOnTx": "\u0412\u0441\u0435 \u0442\u0443\u043d\u043d\u0435\u043b\u0438 \u043d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u044e\u0442\u0441\u044f.", "allOffTx": "\u0412\u0441\u0435 \u0442\u0443\u043d\u043d\u0435\u043b\u0438 \u043d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u044e\u0442\u0441\u044f.", "goOn": "\u0412\u043a\u043b\u044e\u0447\u0438\u0442\u044c", "goOff": "\u0412\u044b\u043a\u043b\u044e\u0447\u0438\u0442\u044c", "noneYet": "\u041d\u0435\u0447\u0435\u0433\u043e \u0434\u0435\u043b\u0430\u0442\u044c: \u0442\u0443\u043d\u043d\u0435\u043b\u0438 \u0435\u0449\u0451 \u043d\u0435 \u0441\u043e\u0437\u0434\u0430\u043d\u044b."};
        var BUSY = false;
        var PICK = { open: null };
        var FORM = { mode: 'iran', id: '' };
        var LOG = { id: '' };
        var ASK = { go: null };

        function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
        function one(id) { return document.getElementById(id); }
        function say(msg, kind) { if (window.wsToast) { window.wsToast(msg, kind || 'info'); } }

        
        function pickPop(box) { return box ? one(box.getAttribute('data-pop')) : null; }

        function pickShut() {
            var box = PICK.open;
            PICK.open = null;
            if (!box) { return; }
            var pop = pickPop(box);
            box.classList.remove('tn-op');
            var trig = box.querySelector('.tn-trig');
            if (trig) { trig.setAttribute('aria-expanded', 'false'); }
            if (pop) { pop.classList.remove('tn-show', 'tn-up'); }
        }

        function pickPlace(box, pop) {
            var trig = box.querySelector('.tn-trig');
            if (!trig) { return; }
            var box2 = trig.getBoundingClientRect();
            pop.style.maxHeight = '';
            pop.style.minWidth = Math.max(box2.width, 210) + 'px';
            var tall = pop.offsetHeight;
            var below = window.innerHeight - box2.bottom - 12;
            var above = box2.top - 12;
            var up = tall > below && above > below;
            var room = up ? above : below;
            if (tall > room) { pop.style.maxHeight = Math.max(room, 140) + 'px'; tall = pop.offsetHeight; }
            pop.classList.toggle('tn-up', up);
            pop.style.top = (up ? Math.max(box2.top - tall - 6, 8) : box2.bottom + 6) + 'px';
            var wide = pop.offsetWidth;
            var rtl = getComputedStyle(trig).direction === 'rtl';
            var side = rtl ? box2.right - wide : box2.left;
            side = Math.min(Math.max(side, 8), Math.max(window.innerWidth - wide - 8, 8));
            pop.style.left = side + 'px';
        }

        function pickOpen(box) {
            if (!box) { return; }
            if (PICK.open === box) { pickShut(); return; }
            pickShut();
            var pop = pickPop(box);
            if (!pop) { return; }
            PICK.open = box;
            box.classList.add('tn-op');
            var trig = box.querySelector('.tn-trig');
            if (trig) { trig.setAttribute('aria-expanded', 'true'); }
            pop.classList.add('tn-show');
            pickPlace(box, pop);
            var opts = all('.tn-opt', pop);
            var first = pop.querySelector('.tn-opt.tn-taken') || opts[0];
            opts.forEach(function (o) { o.classList.remove('tn-hot'); });
            if (first) { first.classList.add('tn-hot'); }
        }

        window.tnPick = function (el) { pickOpen(el.closest('.tn-pickr')); };

        function trDraw() {
            var box = one('tnTr');
            var pop = one('tnTrPop');
            if (!box || !pop) { return; }
            pop.innerHTML = '';
            all('option', box).forEach(function (op) {
                var row = document.createElement('div');
                row.className = 'tn-opt tn-ltr' + (op.value === box.value ? ' tn-taken' : '');
                row.setAttribute('role', 'option');
                var word = document.createElement('span');
                word.className = 'tn-opt-txt';
                word.textContent = op.textContent;
                row.appendChild(word);
                if (op.value === box.value) {
                    var tick = document.createElement('i');
                    tick.className = 'fa-solid fa-check';
                    row.appendChild(tick);
                }
                row.onclick = function () {
                    box.value = op.value;
                    one('tnTrTxt').textContent = op.textContent;
                    pickShut();
                    trDraw();
                };
                pop.appendChild(row);
            });
            var txt = one('tnTrTxt');
            var kept = box.options[box.selectedIndex];
            if (txt && kept) { txt.textContent = kept.textContent; }
        }

        
        window.tnFold = function (head) { head.closest('.tn-sec').classList.toggle('tn-open'); };

        window.tnTok = function (btn) {
            var hold = btn.parentElement.querySelector('.tn-tok');
            var icon = btn.querySelector('i');
            if (!hold) { return; }
            var open = hold.getAttribute('data-open') === '1';
            if (open) {
                hold.textContent = '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022';
                hold.setAttribute('data-open', '0');
                icon.className = 'fa-solid fa-eye';
            } else {
                hold.textContent = hold.getAttribute('data-tok') || '';
                hold.setAttribute('data-open', '1');
                icon.className = 'fa-solid fa-eye-slash';
            }
        };

        window.tnCopy = function (btn) {
            var from = btn.getAttribute('data-from');
            var text = from ? (one(from) ? one(from).textContent : '') : (btn.getAttribute('data-copy') || '');
            var tip = btn.querySelector('.tn-tip');
            var told = function (word) {
                if (tip) { tip.textContent = word; }
                btn.classList.add('tn-said');
                setTimeout(function () { btn.classList.remove('tn-said'); }, 1600);
            };
            var byHand = function () {
                var box = document.createElement('textarea');
                box.value = text;
                box.setAttribute('readonly', '');
                box.style.position = 'fixed';
                box.style.opacity = '0';
                document.body.appendChild(box);
                box.select();
                var won = false;
                try { won = document.execCommand('copy'); } catch (e) { won = false; }
                document.body.removeChild(box);
                told(won ? TXT.copied : TXT.copyFail);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () { told(TXT.copied); }, byHand);
            } else {
                byHand();
            }
        };

        
        function post(url, body) {
            return fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
                body: JSON.stringify(body || {})
            }).then(function (r) { return r.json(); });
        }

        function get(url) {
            return fetch(url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } }).then(function (r) { return r.json(); });
        }

        function withId(key, id) {
            var base = TN[key] || '';
            if (!base) { return ''; }
            return base.replace('__ID__', encodeURIComponent(id));
        }

        function boom(err) {
            say(TXT.netFail, 'error');
            if (window.console) { console.error(err); }
        }

        function reloadSoon() { setTimeout(function () { window.location.reload(); }, 700); }

        
        function askShow(opts) {
            one('tnAskTitle').textContent = opts.title || '';
            one('tnAskTx').textContent = opts.text || '';
            var go = one('tnAskGo');
            go.textContent = opts.go || TXT.yes;
            go.className = 'btn ' + (opts.soft ? 'btn-green' : 'btn-danger');
            one('tnAskIc').innerHTML = '<i class="fa-solid ' + (opts.soft ? 'fa-circle-question' : 'fa-triangle-exclamation') + '"></i>';
            ASK.go = opts.then || null;
            one('tnAskOv').classList.add('tn-show');
            setTimeout(function () { go.focus(); }, 60);
        }

        window.tnAskClose = function () { one('tnAskOv').classList.remove('tn-show'); ASK.go = null; };
        window.tnAskBack = function (ev) { if (ev.target === one('tnAskOv')) { window.tnAskClose(); } };
        one('tnAskGo').onclick = function () {
            var go = ASK.go;
            window.tnAskClose();
            if (go) { go(); }
        };

        
        function formFill(kind, data) {
            var edit = !!data;
            FORM.mode = kind;
            FORM.id = edit ? (data.id || '') : '';
            one('tnIpG').classList.toggle('tn-hide', kind !== 'kharej');
            one('tnV6G').classList.toggle('tn-hide', kind !== 'iran' || edit);
            one('tnUpG').classList.toggle('tn-hide', !edit);
            one('tnFormTitle').textContent = edit ? TXT.editTtl : (kind === 'iran' ? TXT.newIran : TXT.newKharej);
            one('tnFormHint').textContent = edit ? TXT.editHint : (kind === 'iran' ? TXT.iranHint : TXT.kharejHint);
            one('tnFormIc').innerHTML = '<i class="fa-solid ' + (edit ? 'fa-pen' : (kind === 'iran' ? 'fa-server' : 'fa-globe')) + '"></i>';
            one('tnFormGo').innerHTML = '<i class="fa-solid fa-check"></i> ' + (edit ? TXT.save : TXT.build);
            one('tnIp').value = edit ? ((data.remote_addr || '').split(':')[0] || '') : '';
            one('tnPort').value = edit ? (data.tunnel_port || '') : '';
            one('tnPorts').value = edit ? (data.config_ports || []).join(', ') : '';
            one('tnToken').value = edit ? (data.token || '') : '';
            one('tnTr').value = (edit && data.transport) ? data.transport : 'tcp';
            one('tnNod').checked = edit ? (data.nodelay !== false) : true;
            one('tnHb').checked = edit ? (data.heartbeat !== false) : true;
            one('tnV6').checked = edit ? !!data.ipv6 : false;
            one('tnUp').checked = true;
            pickShut();
            trDraw();
            one('tnFormOv').classList.add('tn-show');
            setTimeout(function () { one(kind === 'kharej' && !edit ? 'tnIp' : 'tnPort').focus(); }, 80);
        }

        window.tnNew = function (kind) { pickShut(); formFill(kind, null); };

        window.tnEdit = function (btn) {
            pickShut();
            var card = btn.closest('.tn-card');
            var id = card.getAttribute('data-id');
            var kind = card.getAttribute('data-kind');
            var url = withId('get', id);
            if (!url) { say(TXT.noRoute, 'error'); return; }
            btn.disabled = true;
            say(TXT.reading, 'info');
            get(url).then(function (data) {
                btn.disabled = false;
                if (data && data.success && data.tunnel) {
                    var t = data.tunnel;
                    t.id = id;
                    formFill(t.type || kind, t);
                } else {
                    say((data && data.message) || TXT.wrong, 'error');
                }
            }).catch(function (e) { btn.disabled = false; boom(e); });
        };

        window.tnFormClose = function () { pickShut(); one('tnFormOv').classList.remove('tn-show'); };
        window.tnFormBack = function (ev) { if (ev.target === one('tnFormOv')) { window.tnFormClose(); } };

        window.tnFormSave = function () {
            if (BUSY) { return; }
            var kind = FORM.mode;
            var edit = !!FORM.id;
            var ip = one('tnIp').value.trim();
            var port = one('tnPort').value.trim();
            var ports = one('tnPorts').value.trim();
            if (kind === 'kharej' && !ip) { say(TXT.needIp, 'error'); one('tnIp').focus(); return; }
            if (!port) { say(TXT.needPort, 'error'); one('tnPort').focus(); return; }
            var n = parseInt(port, 10);
            if (!n || n < 1024 || n > 65535) { say(TXT.badPort, 'error'); one('tnPort').focus(); return; }
            if (!ports) { say(TXT.needPorts, 'error'); one('tnPorts').focus(); return; }

            var body = {
                tunnel_port: port,
                config_ports: ports,
                token: one('tnToken').value.trim() || 'musixal',
                transport: one('tnTr').value,
                nodelay: one('tnNod').checked ? 'true' : 'false',
                heartbeat: one('tnHb').checked ? 'true' : 'false',
                ipv6: one('tnV6').checked ? 'true' : 'false'
            };
            if (kind === 'kharej') { body.server_ip = ip; }
            if (edit) { body.enabled = one('tnUp').checked ? 'true' : 'false'; }

            var url = edit ? withId('edit', FORM.id) : (kind === 'iran' ? TN.iran : TN.kharej);
            if (!url) { say(TXT.noRoute, 'error'); return; }

            var go = one('tnFormGo');
            var kept = go.innerHTML;
            BUSY = true;
            go.disabled = true;
            go.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + TXT.working;
            post(url, body).then(function (data) {
                BUSY = false;
                if (data && data.success) {
                    say(data.message || TXT.done, 'success');
                    window.tnFormClose();
                    reloadSoon();
                } else {
                    go.disabled = false;
                    go.innerHTML = kept;
                    say((data && data.message) || TXT.wrong, 'error');
                }
            }).catch(function (e) {
                BUSY = false;
                go.disabled = false;
                go.innerHTML = kept;
                boom(e);
            });
        };

        
        window.tnToggle = function (input) {
            var card = input.closest('.tn-card');
            var id = card.getAttribute('data-id');
            var url = withId('toggle', id);
            var want = input.checked;
            if (!url) { input.checked = !want; say(TXT.noRoute, 'error'); return; }
            input.disabled = true;
            paintPill(card, 'wait');
            post(url, {}).then(function (data) {
                input.disabled = false;
                if (data && data.success) {
                    var on = !!data.enabled;
                    input.checked = on;
                    paintPill(card, on ? 'on' : 'off');
                    card.classList.toggle('tn-live', on);
                    say(data.message || (on ? TXT.isOn : TXT.isOff), 'success');
                    countOn();
                } else {
                    input.checked = !want;
                    paintPill(card, want ? 'off' : 'on');
                    say((data && data.message) || TXT.wrong, 'error');
                }
            }).catch(function (e) {
                input.disabled = false;
                input.checked = !want;
                paintPill(card, want ? 'off' : 'on');
                boom(e);
            });
        };

        function paintPill(card, how) {
            var pill = card.querySelector('[data-pill]');
            var word = card.querySelector('[data-pilltx]');
            if (!pill || !word) { return; }
            pill.classList.remove('tn-pill-on', 'tn-pill-off', 'tn-pill-wait');
            if (how === 'on') { pill.classList.add('tn-pill-on'); word.textContent = TXT.running; }
            else if (how === 'wait') { pill.classList.add('tn-pill-wait'); word.textContent = TXT.working; }
            else { pill.classList.add('tn-pill-off'); word.textContent = TXT.stopped; }
        }

        function countOn() {
            var on = all('.tn-card').filter(function (c) { return c.classList.contains('tn-live'); }).length;
            var box = one('tnNOn');
            if (box) { box.textContent = on; }
        }

        
        window.tnRestart = function (btn) {
            var card = btn.closest('.tn-card');
            var id = card.getAttribute('data-id');
            askShow({
                title: TXT.restartTtl,
                text: TXT.restartTx,
                go: TXT.restartGo,
                soft: true,
                then: function () {
                    var url = withId('restart', id);
                    if (!url) { say(TXT.noRoute, 'error'); return; }
                    btn.disabled = true;
                    paintPill(card, 'wait');
                    post(url, {}).then(function (data) {
                        btn.disabled = false;
                        if (data && data.success) {
                            say(data.message || TXT.done, 'success');
                            paintPill(card, 'on');
                            card.classList.add('tn-live');
                            countOn();
                        } else {
                            paintPill(card, 'off');
                            say((data && data.message) || TXT.wrong, 'error');
                        }
                    }).catch(function (e) { btn.disabled = false; paintPill(card, 'off'); boom(e); });
                }
            });
        };

        window.tnDrop = function (btn) {
            var card = btn.closest('.tn-card');
            var id = card.getAttribute('data-id');
            askShow({
                title: TXT.dropTtl,
                text: TXT.dropTx,
                go: TXT.dropGo,
                then: function () {
                    var url = withId('delete', id);
                    if (!url) { say(TXT.noRoute, 'error'); return; }
                    btn.disabled = true;
                    post(url, {}).then(function (data) {
                        if (data && data.success) {
                            say(data.message || TXT.done, 'success');
                            card.style.opacity = '0.4';
                            reloadSoon();
                        } else {
                            btn.disabled = false;
                            say((data && data.message) || TXT.wrong, 'error');
                        }
                    }).catch(function (e) { btn.disabled = false; boom(e); });
                }
            });
        };

        function logDraw(id) {
            var url = withId('logs', id);
            if (!url) { say(TXT.noRoute, 'error'); return; }
            var box = one('tnLogTx');
            box.textContent = TXT.reading;
            get(url + '?lines=200').then(function (data) {
                if (data && data.success) {
                    box.textContent = (data.logs || '').trim() || TXT.logEmpty;
                    box.scrollTop = box.scrollHeight;
                } else {
                    box.textContent = (data && data.message) || TXT.wrong;
                }
            }).catch(function (e) { box.textContent = TXT.netFail; boom(e); });
        }

        window.tnLog = function (btn) {
            var card = btn.closest('.tn-card');
            LOG.id = card.getAttribute('data-id');
            one('tnLogTitle').textContent = TXT.logTtl.replace('@ID@', LOG.id);
            one('tnLogOv').classList.add('tn-show');
            logDraw(LOG.id);
        };

        window.tnLogAgain = function () { if (LOG.id) { logDraw(LOG.id); } };
        window.tnLogClose = function () { one('tnLogOv').classList.remove('tn-show'); };
        window.tnLogBack = function (ev) { if (ev.target === one('tnLogOv')) { window.tnLogClose(); } };

                
        window.tnCore = function (what) {
            pickShut();
            var run = function () {
                var url = what === 'install' ? TN.install : TN.uninstall;
                if (!url) { say(TXT.noRoute, 'error'); return; }
                var btn = one('tnCoreBtn');
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ' + TXT.working;
                }
                say(TXT.working, 'info');
                BUSY = true;
                post(url, {}).then(function (data) {
                    BUSY = false;
                    if (data && data.success) {
                        say(data.message || TXT.done, 'success');
                        reloadSoon();
                    } else {
                        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-download"></i> ' + TXT.installGo; }
                        say((data && data.message) || TXT.wrong, 'error');
                    }
                }).catch(function (e) {
                    BUSY = false;
                    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-download"></i> ' + TXT.installGo; }
                    boom(e);
                });
            };
            if (what === 'install') { run(); return; }
            askShow({ title: TXT.uninstTtl, text: TXT.uninstTx, go: TXT.uninstGo, then: run });
        };

        window.tnAll = function (want) {
            pickShut();
            var on = want === 'on';
            if (!all('.tn-card').length) { say(TXT.noneYet, 'info'); return; }
            askShow({
                title: on ? TXT.allOnTtl : TXT.allOffTtl,
                text: on ? TXT.allOnTx : TXT.allOffTx,
                go: on ? TXT.goOn : TXT.goOff,
                soft: on,
                then: function () {
                    var url = TN.master;
                    if (!url) { say(TXT.noRoute, 'error'); return; }
                    say(TXT.working, 'info');
                    BUSY = true;
                    post(url, { want: want }).then(function (data) {
                        BUSY = false;
                        if (data && data.success) {
                            say(data.message || TXT.done, 'success');
                            reloadSoon();
                        } else {
                            say((data && data.message) || TXT.wrong, 'error');
                        }
                    }).catch(function (e) { BUSY = false; boom(e); });
                }
            });
        };

        window.tnFresh = function () { pickShut(); window.location.reload(); };

        
        function pollOnce() {
            if (BUSY || PICK.open) { return; }
            if (one('tnFormOv').classList.contains('tn-show')) { return; }
            if (one('tnAskOv').classList.contains('tn-show')) { return; }
            all('.tn-card').forEach(function (card) {
                var url = withId('status', card.getAttribute('data-id'));
                if (!url) { return; }
                get(url).then(function (data) {
                    if (!data || !data.success) { return; }
                    var on = !!data.active;
                    var box = card.querySelector('.tn-sw input');
                    if (box && box.disabled) { return; }
                    if (box) { box.checked = on; }
                    card.classList.toggle('tn-live', on);
                    paintPill(card, on ? 'on' : 'off');
                    countOn();
                }).catch(function () { });
            });
        }

        
        document.addEventListener('click', function (ev) {
            if (!PICK.open) { return; }
            if (ev.target.closest('.tn-pickr') || ev.target.closest('.tn-pop')) { return; }
            pickShut();
        });

        document.addEventListener('keydown', function (ev) {
            if (PICK.open && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp' || ev.key === 'Enter' || ev.key === ' ')) {
                var pop = pickPop(PICK.open);
                if (!pop) { return; }
                var opts = all('.tn-opt', pop);
                if (!opts.length) { return; }
                var at = opts.findIndex(function (o) { return o.classList.contains('tn-hot'); });
                if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    if (at >= 0) { opts[at].click(); }
                    return;
                }
                ev.preventDefault();
                var next = ev.key === 'ArrowDown' ? (at + 1) % opts.length : (at <= 0 ? opts.length - 1 : at - 1);
                opts.forEach(function (o) { o.classList.remove('tn-hot'); });
                opts[next].classList.add('tn-hot');
                opts[next].scrollIntoView({ block: 'nearest' });
                return;
            }
            if (ev.key !== 'Escape') { return; }
            if (PICK.open) { pickShut(); return; }
            if (one('tnAskOv').classList.contains('tn-show')) { window.tnAskClose(); return; }
            if (one('tnLogOv').classList.contains('tn-show')) { window.tnLogClose(); return; }
            if (one('tnFormOv').classList.contains('tn-show')) { window.tnFormClose(); }
        });

        window.addEventListener('resize', pickShut);
        
        window.addEventListener('scroll', function (ev) {
            if (!PICK.open) { return; }
            var t = ev.target;
            if (t && t.nodeType === 1 && t.closest && t.closest('.tn-pop')) { return; }
            pickShut();
        }, true);

        
        all('.tn-pop').forEach(function (pop) { document.body.appendChild(pop); });
        trDraw();
        setInterval(pollOnce, 20000);
    })();
