
    (function () {
        'use strict';

        var PX = {
            url: wsApi('proxy-admin/ws_save'),
            reset: wsApi('proxy-admin/ws_reset'),
            one: wsApi('proxy-admin/ws_proxy'),
            now: 0,
            row: null,
            mode: 'all',
            hotG: {},
            hotP: {},
            busy: false
        };
        var TXT = {"allOff": "\u0422\u0435\u043f\u0435\u0440\u044c \u0432\u044b\u043a\u043b\u044e\u0447\u0435\u043d\u044b \u0432\u0441\u0435 \u043f\u0440\u043e\u043a\u0441\u0438.", "allOn": "\u0422\u0435\u043f\u0435\u0440\u044c \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u044b \u0432\u0441\u0435 \u043f\u0440\u043e\u043a\u0441\u0438.", "badJson": "\u0417\u0434\u0435\u0441\u044c \u0434\u043e\u043b\u0436\u0435\u043d \u0431\u044b\u0442\u044c \u043a\u043e\u0440\u0440\u0435\u043a\u0442\u043d\u044b\u0439 JSON.", "bring": "\u0412\u0435\u0440\u043d\u0443\u0442\u044c", "editFail": "\u041f\u0440\u043e\u043a\u0441\u0438 \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c.", "editSaved": "\u041f\u0440\u043e\u043a\u0441\u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d.", "failed": "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435.", "family": "\u0421\u0435\u043c\u0435\u0439\u0441\u0442\u0432\u043e", "gone": "\u042d\u0442\u043e\u0433\u043e \u043f\u0440\u043e\u043a\u0441\u0438 \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435\u0442. \u041e\u0431\u043d\u043e\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443.", "layer": "\u0423\u0440\u043e\u0432\u0435\u043d\u044c", "left": "\u0421\u043e\u0445\u0440\u0430\u043d\u044f\u0442\u044c \u0431\u044b\u043b\u043e \u043d\u0435\u0447\u0435\u0433\u043e.", "nOn": "\u0412\u043a\u043b\u044e\u0447\u0435\u043d\u043e: @N@", "noName": "\u0418\u043c\u044f \u043d\u0435 \u043c\u043e\u0436\u0435\u0442 \u0431\u044b\u0442\u044c \u043f\u0443\u0441\u0442\u044b\u043c.", "nothing": "\u041f\u043e\u043a\u0430 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u043e.", "onOf": "\u0412\u043a\u043b\u044e\u0447\u0435\u043d\u043e @DONE@ \u0438\u0437 @ALL@", "proto": "\u041f\u0440\u043e\u0442\u043e\u043a\u043e\u043b", "reading": "\u0427\u0442\u0435\u043d\u0438\u0435 \u043f\u0440\u043e\u043a\u0441\u0438...", "reset": "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u043f\u0440\u043e\u043a\u0441\u0438", "save": "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c", "saved": "\u2705 \u041a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 \u0443\u0441\u043f\u0435\u0448\u043d\u043e \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u044b", "saving": "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435...", "transport": "\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442", "waiting": "\u041e\u0436\u0438\u0434\u0430\u044e\u0442 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u044f: @N@"};

        function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
        function boxes(kind) { return all('#pxFormG input[data-kind], #pxFormD input[data-kind]').filter(function (b) { return !kind || b.getAttribute('data-kind') === kind; }); }
        function say(msg, kind, ms, extra) { if (window.wsToast && msg) { return window.wsToast(msg, kind || 'info', ms === undefined ? 3200 : ms, extra || {}); } return null; }

        
        function stick(ask) {
            if (!ask || !ask.url) return;
            say(ask.text || '', 'warning', 0, {
                sticky: true,
                action: { url: ask.url, label: ask.label || '', busy: ask.busy || '', method: 'post' }
            });
        }

        
        var pxSide = document.querySelector('.sidebar');
        function placeBar() {
            var bar = document.getElementById('pxBar');
            if (!bar) return;
            var w = window.innerWidth || 0;
            if (!pxSide) { bar.style.left = '0px'; bar.style.right = '0px'; return; }
            var r = pxSide.getBoundingClientRect();
            var mid = w / 2;
            if (!r.width || r.width >= w - 4) { bar.style.left = '0px'; bar.style.right = '0px'; return; }
            if (r.left < mid) {
                bar.style.left = Math.max(0, Math.min(r.right, mid)) + 'px';
                bar.style.right = '0px';
            } else {
                bar.style.left = '0px';
                bar.style.right = Math.max(0, Math.min(w - r.left, mid)) + 'px';
            }
        }
        placeBar();
        window.addEventListener('resize', placeBar);
        window.addEventListener('load', placeBar);
        document.addEventListener('click', function () { setTimeout(placeBar, 480); });
        if (pxSide) {
            pxSide.addEventListener('transitionend', placeBar);
            try {
                if (window.ResizeObserver) { new ResizeObserver(placeBar).observe(pxSide); }
                if (window.MutationObserver) {
                    new MutationObserver(placeBar).observe(pxSide, { attributes: true, attributeFilter: ['class', 'style'] });
                }
            } catch (e) { }
        }

        function rowOf(box) { return box.closest ? box.closest('.px-row') : null; }

        function fits(row) {
            var word = (document.getElementById('pxFind').value || '').trim().toLowerCase();
            if (word && (row.getAttribute('data-find') || '').indexOf(word) < 0) return false;
            if (PX.mode === 'on' && !row.classList.contains('px-on')) return false;
            if (PX.mode === 'off' && row.classList.contains('px-on')) return false;
            return true;
        }

        
        function paint() {
            var seen = 0;
            all('.px-row').forEach(function (row) {
                var ok = fits(row);
                row.classList.toggle('px-gone', !ok);
                if (ok) seen += 1;
            });

            all('[data-sub]').forEach(function (sub) {
                var grid = sub.nextElementSibling;
                var rows = grid ? all('.px-row', grid) : [];
                var live = rows.filter(function (r) { return !r.classList.contains('px-gone'); });
                var on = rows.filter(function (r) { return r.classList.contains('px-on'); }).length;
                var tag = sub.querySelector('[data-subnum]');
                if (tag) tag.textContent = TXT.onOf.replace('@DONE@', on).replace('@ALL@', rows.length);
                sub.style.display = live.length ? '' : 'none';
                if (grid) grid.style.display = live.length ? '' : 'none';
            });

            all('[data-sec]').forEach(function (sec) {
                var rows = all('.px-row', sec);
                var live = rows.filter(function (r) { return !r.classList.contains('px-gone'); });
                var on = rows.filter(function (r) { return r.classList.contains('px-on'); }).length;
                var tag = sec.querySelector('[data-num]');
                if (tag) tag.textContent = TXT.onOf.replace('@DONE@', on).replace('@ALL@', rows.length);
                sec.classList.toggle('px-gone', live.length === 0);
            });

            var empty = document.getElementById('pxEmpty');
            if (empty) empty.style.display = seen ? 'none' : 'block';

            var gOn = boxes('g').filter(function (b) { return b.checked; }).length;
            var pAll = boxes('p');
            var pOn = pAll.filter(function (b) { return b.checked; }).length;
            var waiting = Object.keys(PX.hotG).length + Object.keys(PX.hotP).length;

            var n1 = document.getElementById('pxSwOn'); if (n1) n1.textContent = gOn;
            var n2 = document.getElementById('pxPxOn'); if (n2) n2.textContent = pOn;
            var n3 = document.getElementById('pxWait'); if (n3) n3.textContent = waiting;

            var pill = document.getElementById('pxPill');
            if (pill) {
                pill.classList.remove('px-pill-on', 'px-pill-off', 'px-pill-mix');
                if (pOn === 0) { pill.classList.add('px-pill-off'); pill.textContent = TXT.nOn.replace('@N@', 0); }
                else if (pOn === pAll.length) { pill.classList.add('px-pill-on'); pill.textContent = TXT.nOn.replace('@N@', pOn); }
                else { pill.classList.add('px-pill-mix'); pill.textContent = TXT.onOf.replace('@DONE@', pOn).replace('@ALL@', pAll.length); }
            }

            var master = document.getElementById('pxMaster');
            if (master) {
                master.checked = pAll.length > 0 && pOn === pAll.length;
                master.indeterminate = pOn > 0 && pOn < pAll.length;
            }

            var btn = document.getElementById('pxSaveBtn');
            if (btn) {
                btn.disabled = PX.busy || waiting === 0;
                btn.title = waiting ? TXT.waiting.replace('@N@', waiting) : TXT.nothing;
            }

            
            var bar = document.getElementById('pxBar');
            var barTx = document.getElementById('pxBarTx');
            if (barTx) { barTx.textContent = waiting ? TXT.waiting.replace('@N@', waiting) : ''; }
            if (bar) { bar.classList.toggle('st-show', waiting > 0); }
            placeBar();
        }

        
        function touch(box) {
            var was = box.getAttribute('data-was') === '1';
            var key = box.getAttribute('data-key');
            var bag = box.getAttribute('data-kind') === 'p' ? PX.hotP : PX.hotG;
            var row = rowOf(box);
            if (row) {
                row.classList.toggle('px-on', box.checked);
                row.classList.toggle('px-edit', box.checked !== was);
            }
            if (box.checked === was) { delete bag[key]; } else { bag[key] = box.checked; }
            paint();
        }

        
        function undoAll() {
            var moved = 0;
            boxes().forEach(function (b) {
                var was = b.getAttribute('data-was') === '1';
                if (b.checked === was) return;
                b.checked = was;
                touch(b);
                moved += 1;
            });
            if (!moved) { say(TXT.nothing, 'info'); }
        }

        function save() {
            var waiting = Object.keys(PX.hotG).length + Object.keys(PX.hotP).length;
            if (!waiting) { say(TXT.nothing, 'info'); return; }
            if (PX.busy) return;
            if (!PX.url) { document.getElementById('pxFormG').submit(); return; }
            PX.busy = true;
            paint();
            say(TXT.saving, 'info', 1600);
            window.fetch(PX.url, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ globals: PX.hotG, proxies: PX.hotP })
            }).then(function (answer) {
                return answer.json().then(function (data) {
                    return { code: answer.status, data: data || {} };
                }).catch(function () { return { code: answer.status, data: {} }; });
            }).then(function (out) {
                PX.busy = false;
                if (!out.data.ok) {
                    say(out.data.msg || TXT.failed, 'error', 5000);
                    paint();
                    return;
                }
                boxes().forEach(function (b) {
                    b.setAttribute('data-was', b.checked ? '1' : '0');
                    var row = rowOf(b);
                    if (row) row.classList.remove('px-edit');
                });
                PX.hotG = {};
                PX.hotP = {};
                say(out.data.saved ? TXT.saved : (out.data.msg || TXT.left), 'success');
                paint();
                if (out.data.apply) { window.setTimeout(function () { stick(out.data.apply); }, 900); }
            }).catch(function () {
                PX.busy = false;
                say(TXT.failed, 'error', 5000);
                paint();
            });
        }

        
        
        function bulk(on) {
            var moved = 0;
            boxes('g').forEach(function (b) {
                var row = rowOf(b);
                if (row && row.classList.contains('px-gone')) return;
                if (b.checked === on) return;
                b.checked = on;
                touch(b);
                moved += 1;
            });
            if (!moved) { say(TXT.nothing, 'info'); }
        }

        
        function master(box) {
            var list = boxes('p').filter(function (b) {
                var row = rowOf(b);
                return !(row && row.classList.contains('px-gone'));
            });
            if (!list.length) {
                say(TXT.nothing, 'info');
                if (box) box.checked = false;
                return;
            }
            var everyOn = list.every(function (b) { return b.checked; });
            var wants = !everyOn;
            list.forEach(function (b) {
                if (b.checked === wants) return;
                b.checked = wants;
                touch(b);
            });
            if (box) box.checked = wants;
            say(wants ? TXT.allOn : TXT.allOff, 'info', 2200);
        }

        function ask(title, text) {
            if (window.wsConfirm) {
                return window.wsConfirm({ title: title, text: text, message: text, body: text, danger: true });
            }
            return Promise.resolve(window.confirm(title));
        }

        window.pxTouch = touch;
        window.pxSave = save;
        window.pxUndoAll = undoAll;
        window.pxBulk = bulk;
        window.pxMaster = master;
        window.pxPaint = paint;
        window.pxSec = function (head) { var sec = head.parentElement; if (sec) sec.classList.toggle('px-open'); };
        window.pxFold = function (open) { all('[data-sec]').forEach(function (s) { s.classList.toggle('px-open', !!open); }); };
        window.pxMode = function (chip) {
            all('.px-chip[data-mode]').forEach(function (c) { c.classList.remove('px-pick'); });
            chip.classList.add('px-pick');
            PX.mode = chip.getAttribute('data-mode') || 'all';
            paint();
        };
        
        function ovShow(id, on) {
            var ov = document.getElementById(id);
            if (!ov) return;
            ov.classList.toggle('px-show', !!on);
            document.body.style.overflow = on ? 'hidden' : '';
        }

        function chip(label, value) {
            if (!value) return null;
            var box = document.createElement('span');
            box.className = 'px-tag px-ltr';
            box.textContent = label + ': ' + value;
            return box;
        }

        
        var PICK = { open: null, levels: [] };
        function pickPop(box) { return box ? document.getElementById(box.getAttribute('data-pop')) : null; }
        function pickClose() {
            var box = PICK.open;
            if (!box) return;
            var pop = pickPop(box);
            box.classList.remove('px-open');
            var trig = box.querySelector('.px-trig');
            if (trig) trig.setAttribute('aria-expanded', 'false');
            if (pop) pop.classList.remove('px-show');
            PICK.open = null;
        }
        function pickPlace(box, pop) {
            var trig = box.querySelector('.px-trig');
            if (!trig) return;
            pop.classList.remove('px-up');
            pop.style.maxHeight = '';
            var seat = trig.getBoundingClientRect();
            var wide = Math.max(seat.width, box.classList.contains('px-tools') ? 250 : 0);
            pop.style.minWidth = wide + 'px';
            var tall = pop.offsetHeight;
            var below = window.innerHeight - seat.bottom - 14;
            var above = seat.top - 14;
            var up = tall > below && above > below;
            var room = Math.max(120, up ? above : below);
            if (tall > room) { pop.style.maxHeight = room + 'px'; tall = room; }
            if (up) pop.classList.add('px-up');
            pop.style.top = (up ? seat.top - tall - 8 : seat.bottom + 8) + 'px';
            var side = seat.left;
            if (wide > seat.width) {
                var rtl = window.getComputedStyle(trig).direction === 'rtl';
                side = rtl ? seat.right - wide : seat.left;
            }
            pop.style.left = Math.max(8, Math.min(side, window.innerWidth - wide - 8)) + 'px';
        }
        function pickOpen(box) {
            if (!box) return;
            if (PICK.open === box) { pickClose(); return; }
            pickClose();
            var pop = pickPop(box);
            if (!pop) return;
            pickPlace(box, pop);
            box.classList.add('px-open');
            var trig = box.querySelector('.px-trig');
            if (trig) trig.setAttribute('aria-expanded', 'true');
            pop.classList.add('px-show');
            PICK.open = box;
            var opts = Array.prototype.slice.call(pop.querySelectorAll('.px-opt'));
            opts.forEach(function (one) { one.classList.remove('px-hot'); });
            var first = pop.querySelector('.px-opt.px-taken') || opts[0];
            if (first) {
                first.classList.add('px-hot');
                if (first.scrollIntoView) first.scrollIntoView({ block: 'nearest' });
            }
        }
        window.pxPick = function (el) { pickOpen(el.closest('.px-pickr')); };
        window.pxTool = function (what) {
            pickClose();
            if (what === 'on') bulk(true);
            else if (what === 'off') bulk(false);
            else if (what === 'reset' && window.pxReset) window.pxReset();
        };
        
        function l3Draw(items, now) {
            var pop = document.getElementById('pxL3Pop');
            var says = document.getElementById('pxL3Txt');
            var pick = document.getElementById('pxEditL3');
            var list = (items || []).slice();
            if (now && list.indexOf(now) < 0) list.unshift(now);
            PICK.levels = list;
            var taken = now || list[0] || '';
            if (pick) pick.value = taken;
            if (says) says.textContent = taken || '\u2014';
            if (!pop) return;
            pop.innerHTML = '';
            list.forEach(function (lv) {
                var one = document.createElement('div');
                one.className = 'px-opt px-ltr' + (lv === taken ? ' px-taken' : '');
                one.setAttribute('role', 'option');
                var word = document.createElement('span');
                word.className = 'px-opt-txt';
                word.textContent = lv;
                one.appendChild(word);
                if (lv === taken) {
                    var tick = document.createElement('i');
                    tick.className = 'fa-solid fa-check';
                    one.appendChild(tick);
                }
                one.onclick = function () { pickClose(); l3Draw(PICK.levels, lv); };
                pop.appendChild(one);
            });
        }
        document.addEventListener('click', function (ev) {
            if (!PICK.open) return;
            var pop = pickPop(PICK.open);
            if (PICK.open.contains(ev.target)) return;
            if (pop && pop.contains(ev.target)) return;
            pickClose();
        });
        document.addEventListener('keydown', function (ev) {
            if (!PICK.open) return;
            var pop = pickPop(PICK.open);
            if (!pop) return;
            var opts = Array.prototype.slice.call(pop.querySelectorAll('.px-opt'));
            if (!opts.length) return;
            var at = -1;
            opts.forEach(function (one, i) { if (one.classList.contains('px-hot')) at = i; });
            if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
                ev.preventDefault();
                var to = ev.key === 'ArrowDown' ? at + 1 : at - 1;
                if (to < 0) to = opts.length - 1;
                if (to >= opts.length) to = 0;
                opts.forEach(function (one) { one.classList.remove('px-hot'); });
                opts[to].classList.add('px-hot');
                if (opts[to].scrollIntoView) opts[to].scrollIntoView({ block: 'nearest' });
            } else if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                if (at >= 0) opts[at].click();
            }
        });
        window.addEventListener('resize', pickClose);
        document.addEventListener('scroll', function (ev) {
            if (!PICK.open) return;
            var pop = pickPop(PICK.open);
            if (pop && ev.target && pop.contains && ev.target.nodeType === 1 && pop.contains(ev.target)) return;
            pickClose();
        }, true);

        function editFill(data, levels) {
            var name = document.getElementById('pxEditName');
            var pick = document.getElementById('pxEditL3');
            var on = document.getElementById('pxEditOn');
            var par = document.getElementById('pxEditParams');
            var chips = document.getElementById('pxEditChips');
            if (name) name.value = data.name || '';
            if (on) on.checked = !!data.enable;
            if (par) par.value = data.params || '';
            if (pick) {
                pick.innerHTML = '';
                (levels || []).forEach(function (lv) {
                    var opt = document.createElement('option');
                    opt.value = lv;
                    opt.textContent = lv;
                    if (lv === data.l3) opt.selected = true;
                    pick.appendChild(opt);
                });
            }
            pickClose();
            l3Draw(levels || [], data.l3 || '');
            if (chips) {
                chips.innerHTML = '';
                [[TXT.proto, data.proto], [TXT.transport, data.transport], [TXT.family, data.cdn]].forEach(function (pair) {
                    var one = chip(pair[0], pair[1]);
                    if (one) chips.appendChild(one);
                });
            }
        }

        function editAsk(body) {
            return fetch(PX.one, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            }).then(function (res) { return res.json().catch(function () { return null; }); });
        }

        window.pxEdit = function (btn) {
            var id = btn ? btn.getAttribute('data-id') : '';
            if (!id || !PX.one) return;
            PX.now = id;
            PX.row = btn.closest ? btn.closest('.px-row') : null;
            say(TXT.reading, 'info', 1200);
            editAsk({ id: id, read: true }).then(function (data) {
                if (!data || !data.ok) { say((data && data.msg) || TXT.gone, 'error'); return; }
                editFill(data.proxy || {}, data.levels || []);
                ovShow('pxEditOv', true);
                var name = document.getElementById('pxEditName');
                if (name) setTimeout(function () { name.focus(); }, 60);
            }).catch(function () { say(TXT.editFail, 'error'); });
        };

        window.pxEditClose = function () { ovShow('pxEditOv', false); };
        window.pxEditBack = function (ev) { if (ev && ev.target && ev.target.id === 'pxEditOv') ovShow('pxEditOv', false); };

        window.pxEditSave = function () {
            var btn = document.getElementById('pxEditSaveBtn');
            var name = document.getElementById('pxEditName');
            var pick = document.getElementById('pxEditL3');
            var on = document.getElementById('pxEditOn');
            var par = document.getElementById('pxEditParams');
            if (!PX.now || !PX.one) return;
            
            var title = name ? name.value.replace(/[\t\r\n]/g, ' ') : '';
            var text = par ? par.value.trim() : '';
            if (text) {
                try { JSON.parse(text); } catch (err) { say(TXT.badJson, 'error'); if (par) par.focus(); return; }
            }
            if (btn) { btn.disabled = true; btn.textContent = TXT.saving; }
            editAsk({ id: PX.now, name: title, enable: on ? on.checked : false, l3: pick ? pick.value : '', params: text }).then(function (data) {
                if (btn) { btn.disabled = false; btn.textContent = TXT.save; }
                if (!data || !data.ok) { say((data && data.msg) || TXT.editFail, 'error'); return; }
                var fresh = data.proxy || {};
                if (PX.row) {
                    var label = PX.row.querySelector('.px-nm');
                    if (label) {
                        label.textContent = fresh.name || title;
                        label.setAttribute('title', fresh.name || title);
                    }
                    var box = PX.row.querySelector('input[data-kind="p"]');
                    if (box && !PX.hotP[box.getAttribute('data-key')]) {
                        box.checked = !!fresh.enable;
                        box.setAttribute('data-was', fresh.enable ? '1' : '0');
                    }
                    var tags = PX.row.querySelector('.px-tags');
                    if (tags) {
                        tags.innerHTML = '';
                        var two = [chip(TXT.layer, fresh.l3), chip(TXT.transport, fresh.transport)];
                        two.forEach(function (one) { if (one) tags.appendChild(one); });
                    }
                }
                paint();
                ovShow('pxEditOv', false);
                say(data.msg || TXT.editSaved, data.saved ? 'success' : 'info');
                stick(data.apply);
            }).catch(function () {
                if (btn) { btn.disabled = false; btn.textContent = TXT.save; }
                say(TXT.editFail, 'error');
            });
        };

        
        window.pxReset = function () { if (PX.reset) ovShow('pxResetOv', true); };
        window.pxResetClose = function () { ovShow('pxResetOv', false); };
        window.pxResetBack = function (ev) { if (ev && ev.target && ev.target.id === 'pxResetOv') ovShow('pxResetOv', false); };

        window.pxResetGo = function () {
            var btn = document.getElementById('pxResetGoBtn');
            if (!PX.reset) return;
            if (btn) { btn.disabled = true; btn.textContent = TXT.saving; }
            fetch(PX.reset, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}'
            }).then(function (res) { return res.json().catch(function () { return null; }); }).then(function (data) {
                if (btn) { btn.disabled = false; btn.textContent = TXT.bring; }
                ovShow('pxResetOv', false);
                if (!data || !data.ok) { say((data && data.msg) || TXT.failed, 'error'); return; }
                say(data.msg || '', data.added ? 'success' : 'info');
                stick(data.apply);
            }).catch(function () {
                if (btn) { btn.disabled = false; btn.textContent = TXT.bring; }
                say(TXT.failed, 'error');
            });
        };

        document.addEventListener('keydown', function (ev) {
            if (ev.key !== 'Escape') return;
            if (PICK.open) { pickClose(); return; }
            ovShow('pxEditOv', false);
            ovShow('pxResetOv', false);
        });

        window.addEventListener('beforeunload', function (ev) {
            if (Object.keys(PX.hotG).length + Object.keys(PX.hotP).length === 0) return;
            ev.preventDefault();
            ev.returnValue = '';
        });

        document.addEventListener('keydown', function (ev) {
            if ((ev.ctrlKey || ev.metaKey) && (ev.key === 's' || ev.key === 'S')) { ev.preventDefault(); save(); }
        });

        
        all('.px-pop').forEach(function (pop) {
            if (pop.parentNode !== document.body) document.body.appendChild(pop);
        });
        paint();
    })();

