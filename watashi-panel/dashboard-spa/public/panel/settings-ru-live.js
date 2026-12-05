(function () {
        var T = {"chanBody": "This panel would move from @WAS@ to @NOW@. The moment you save, it fetches and installs the newest build of the new channel on its own, the panel services restart, and the page is unreachable for a few minutes. Your settings, admins and users are kept.", "chanGo": "Save and update now", "chanStay": "Leave the channel alone", "chanStayed": "Nothing was saved. The update channel is unchanged.", "chanTitle": "Change the update channel?", "copied": "\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u043e", "copyFail": "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c. \u0412\u044b\u0434\u0435\u043b\u0438\u0442\u0435 \u0442\u0435\u043a\u0441\u0442 \u0438 \u0441\u043a\u043e\u043f\u0438\u0440\u0443\u0439\u0442\u0435 \u0432\u0440\u0443\u0447\u043d\u0443\u044e.", "madeNew": "\u0421\u0432\u0435\u0436\u0435\u0435 \u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435 \u043f\u043e\u0441\u0442\u0440\u043e\u0435\u043d\u043e. \u041d\u0435 \u0437\u0430\u0431\u0443\u0434\u044c\u0442\u0435 \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c.", "nothingToCopy": "\u042d\u0442\u043e \u043f\u043e\u043b\u0435 \u043f\u0443\u0441\u0442\u043e, \u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043d\u0435\u0447\u0435\u0433\u043e.", "off": "\u0412\u044b\u043a\u043b", "on": "\u0412\u043a\u043b", "oneChange": "1 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0430 \u0438 \u0436\u0434\u0451\u0442 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u044f", "oneFound": "1 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u0441\u043e\u043e\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u043f\u043e\u0438\u0441\u043a\u0443", "saving": "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435...", "someChanges": "\u0418\u0437\u043c\u0435\u043d\u0435\u043d\u043e \u043d\u0430\u0441\u0442\u0440\u043e\u0435\u043a: @N@, \u043e\u0436\u0438\u0434\u0430\u044e\u0442 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u044f", "someFound": "\u041d\u0430\u0441\u0442\u0440\u043e\u0435\u043a \u043f\u043e \u0437\u0430\u043f\u0440\u043e\u0441\u0443: @N@", "undone": "\u0412\u0430\u0448\u0438 \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f \u043e\u0442\u043c\u0435\u043d\u0435\u043d\u044b."};
        var form = document.getElementById('stForm');
        var bar = document.getElementById('stBar');
        var barTx = document.getElementById('stBarTx');
        var saving = false;

        var stSide = document.querySelector('.sidebar');
        function stPlaceBar() {
            if (!bar) return;
            var w = window.innerWidth || 0;
            if (!stSide) { bar.style.left = '0px'; bar.style.right = '0px'; return; }
            var r = stSide.getBoundingClientRect();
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
        stPlaceBar();
        window.addEventListener('resize', stPlaceBar);
        window.addEventListener('load', stPlaceBar);
        if (stSide) {
            stSide.addEventListener('transitionend', stPlaceBar);
            try {
                if (window.ResizeObserver) { new ResizeObserver(stPlaceBar).observe(stSide); }
                if (window.MutationObserver) {
                    new MutationObserver(stPlaceBar).observe(stSide, { attributes: true, attributeFilter: ['class', 'style'] });
                }
            } catch (e) { }
        }
        document.addEventListener('click', function () { setTimeout(stPlaceBar, 480); });

        function rowOf(el) { return el.closest ? el.closest('.st-row') : null; }
        function paneOf(el) { return el.closest ? el.closest('.st-pane') : null; }

        /* ---------- tabs ---------- */
        window.stTab = function (id, quiet) {
            document.querySelectorAll('.st-pane').forEach(function (p) { p.classList.toggle('st-on', p.id === 'pane-' + id); });
            document.querySelectorAll('.st-tab').forEach(function (t) { t.classList.toggle('st-on', t.id === 'tab-' + id); });
            try { localStorage.setItem('watashi-settings-tab', id); } catch (e) { }
            if (!quiet) {
                var sc = document.querySelector('.main-content') || document.scrollingElement;
                if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        /* ---------- cards ---------- */
        window.stCard = function (head) {
            var card = head.parentElement;
            var open = card.classList.toggle('st-open');
            clearTimeout(card._settle);
            if (open) {
                card._settle = setTimeout(function () { card.classList.add('st-settled'); }, 400);
            } else {
                card.classList.remove('st-settled');
            }
        };

        /* ---------- the many boxes field ---------- */
        window.stBox = function (lb) {
            setTimeout(function () {
                var cb = lb.querySelector('input');
                lb.classList.toggle('st-picked', cb.checked);
                mark();
            }, 0);
        };

        /* ---------- small helpers on a field ---------- */
        function boxOf(btn) { return btn.parentElement.querySelector('input, textarea'); }

        window.stCopy = function (btn) {
            var el = boxOf(btn);
            if (!el || !el.value) { wsToast(T.nothingToCopy, 'info'); return; }
            var done = function () { wsToast(T.copied, 'success'); };
            var fail = function () { wsToast(T.copyFail, 'error'); };
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(el.value).then(done).catch(function () { legacy(el.value) ? done() : fail(); });
            } else { legacy(el.value) ? done() : fail(); }
        };

        function legacy(text) {
            try {
                var ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                var ok = document.execCommand('copy');
                document.body.removeChild(ta);
                return ok;
            } catch (e) { return false; }
        }

        function rnd(n, pool) {
            var s = '';
            var bytes = new Uint32Array(n);
            (window.crypto || window.msCrypto).getRandomValues(bytes);
            for (var i = 0; i < n; i++) s += pool[bytes[i] % pool.length];
            return s;
        }

        window.stNewUuid = function (btn) {
            var el = boxOf(btn);
            var u = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
                : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                    var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
                    return v.toString(16);
                });
            el.value = u;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            wsToast(T.madeNew, 'success');
        };

        window.stNewPath = function (btn) {
            var el = boxOf(btn);
            el.value = rnd(10, 'abcdefghijklmnopqrstuvwxyz0123456789');
            el.dispatchEvent(new Event('input', { bubbles: true }));
            wsToast(T.madeNew, 'success');
        };

        window.stNewPort = function (btn) {
            var el = boxOf(btn);
            var used = {};
            document.querySelectorAll('.st-row[data-kind="port"] input, .st-row input').forEach(function (i) {
                (i.value || '').split(',').forEach(function (p) { p = p.trim(); if (p) used[p] = 1; });
            });
            var p = 0, guard = 0;
            do { p = 20000 + Math.floor(Math.random() * 40000); guard++; } while (used[String(p)] && guard < 60);
            el.value = String(p);
            el.dispatchEvent(new Event('input', { bubbles: true }));
            wsToast(T.madeNew, 'success');
        };

        /* watashi v12.3.53dev: the hysteria port hopper rolls a band, not one
           port - a single port would pass the old form but would mean no
           hopping at all. The band keeps the panel's own 1000-port width and
           never overlaps the ports already written elsewhere in the settings. */
        window.stNewPortHop = function (btn) {
            var el = boxOf(btn);
            var used = {};
            document.querySelectorAll('.st-row input').forEach(function (i) {
                String(i.value || '').split(/[,\s]+/).forEach(function (p) { p = p.trim(); if (/^\d+$/.test(p)) used[p] = 1; });
            });
            var lo = 0, hi = 0, guard = 0;
            do {
                lo = 1024 + Math.floor(Math.random() * (65535 - 1024 - 999));
                hi = lo + 999;
                guard++;
            } while (guard < 60 && Object.keys(used).some(function (p) { return p >= lo && p <= hi; }));
            el.value = lo + '-' + hi;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            wsToast(T.madeNew, 'success');
        };

        /* ---------- watching for changes ---------- */
        function isDirty(el) {
            var was = el.getAttribute('data-was');
            if (was === null) return false;
            if (el.type === 'checkbox') return (el.checked ? '1' : '0') !== was;
            return String(el.value) !== was;
        }

        function mark() {
            var n = 0;
            var perPane = {};
            document.querySelectorAll('#stForm [data-was]').forEach(function (el) {
                var dirty = isDirty(el);
                var row = rowOf(el);
                if (row) {
                    var any = dirty;
                    if (!any) {
                        any = Array.prototype.some.call(row.querySelectorAll('[data-was]'), isDirty);
                    }
                    row.classList.toggle('st-changed', any);
                }
                if (dirty) {
                    n++;
                    var pane = paneOf(el);
                    if (pane) perPane[pane.id.replace('pane-', '')] = 1;
                }
                if (el.type === 'checkbox' && el.closest('.st-sw')) {
                    var tx = el.closest('.st-row').querySelector('.st-swtx');
                    if (tx) {
                        tx.textContent = el.checked ? T.on : T.off;
                        tx.classList.toggle('st-yes', el.checked);
                    }
                }
            });
            document.querySelectorAll('.st-tab').forEach(function (t) {
                t.classList.toggle('st-dirty', !!perPane[t.id.replace('tab-', '')]);
            });
            if (n > 0) {
                barTx.textContent = (n === 1 ? T.oneChange : T.someChanges.replace('@N@', n));
                bar.classList.add('st-show');
            } else {
                bar.classList.remove('st-show');
            }
            return n;
        }

        form.addEventListener('input', mark);
        form.addEventListener('change', mark);

        window.stUndoAll = function () {
            document.querySelectorAll('#stForm [data-was]').forEach(function (el) {
                var was = el.getAttribute('data-was');
                if (el.type === 'checkbox') {
                    el.checked = was === '1';
                    var lb = el.closest('.st-box');
                    if (lb) lb.classList.toggle('st-picked', el.checked);
                } else if (el.tagName === 'SELECT') {
                    el.value = was;
                } else {
                    el.value = was;
                }
            });
            mark();
            wsToast(T.undone, 'info');
        };

        /* ---------- searching ---------- */
        var searchBoxes = Array.prototype.slice.call(document.querySelectorAll('.st-search-in'));
        var clearBtns = Array.prototype.slice.call(document.querySelectorAll('.st-search-x'));
        var foundBar = document.getElementById('stFound');
        var foundTx = document.getElementById('stFoundTx');
        var noneBox = document.getElementById('stNone');
        var layout = document.getElementById('stLayout');

        function runSearch(q) {
            q = (q || '').trim().toLowerCase();
            if (!q) {
                document.querySelectorAll('.st-row').forEach(function (r) { r.classList.remove('st-hide', 'st-hit'); });
                document.querySelectorAll('.st-card').forEach(function (c) { c.classList.remove('st-hide'); });
                document.querySelectorAll('.st-pane').forEach(function (p) { p.classList.remove('st-on'); });
                var last = 'general';
                try { last = localStorage.getItem('watashi-settings-tab') || 'general'; } catch (e) { }
                if (!document.getElementById('pane-' + last)) last = 'general';
                stTab(last, true);
                foundBar.classList.add('st-hide');
                noneBox.classList.add('st-hide');
                clearBtns.forEach(function (b) { b.classList.add('st-hide'); });
                document.querySelector('.st-nav').classList.remove('st-hide');
                if (layout) layout.classList.remove('st-searching');  /* watashi v12.2.84 */
                return;
            }
            clearBtns.forEach(function (b) { b.classList.remove('st-hide'); });
            document.querySelector('.st-nav').classList.add('st-hide');
            if (layout) layout.classList.add('st-searching');  /* watashi v12.2.84 */
            var hits = 0;
            document.querySelectorAll('.st-row').forEach(function (r) {
                var hay = r.getAttribute('data-find') || '';
                var ok = hay.indexOf(q) !== -1;
                r.classList.toggle('st-hide', !ok);
                r.classList.toggle('st-hit', ok);
                if (ok) hits++;
            });
            document.querySelectorAll('.st-card').forEach(function (c) {
                var any = c.querySelector('.st-row:not(.st-hide)');
                c.classList.toggle('st-hide', !any);
                if (any) c.classList.add('st-open');
            });
            document.querySelectorAll('.st-pane').forEach(function (p) {
                p.classList.add('st-on');
                var any = p.querySelector('.st-card:not(.st-hide)');
                if (!any) p.classList.remove('st-on');
            });
            foundBar.classList.remove('st-hide');
            foundTx.innerHTML = '';
            foundTx.textContent = (hits === 1 ? T.oneFound : T.someFound.replace('@N@', hits));
            noneBox.classList.toggle('st-hide', hits > 0);
        }

        var timer = null;
        searchBoxes.forEach(function (box) {
            box.addEventListener('input', function () {
                clearTimeout(timer);
                var v = this.value;
                var self = this;
                searchBoxes.forEach(function (other) { if (other !== self) other.value = v; });
                timer = setTimeout(function () { runSearch(v); }, 160);
            });
            box.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') { searchBoxes.forEach(function (b) { b.value = ''; }); runSearch(''); this.blur(); }
            });
        });

        window.stClearSearch = function () {
            searchBoxes.forEach(function (b) { b.value = ''; });
            runSearch('');
        };

        /* ---------- leaving the page ---------- */
        window.addEventListener('beforeunload', function (e) {
            if (saving) return;
            var n = 0;
            document.querySelectorAll('#stForm [data-was]').forEach(function (el) { if (isDirty(el)) n++; });
            if (!n) return;
            e.preventDefault();
            e.returnValue = '';
        });

        /* ---------- the update channel ---------- */
        /* watashi v12.2.94: this row looks like any other dropdown, but
           saving it hands the panel over to a fresh build of the other
           channel: the panel updates itself, the services restart, and
           going from beta back to release is a step down, not up. it now
           says so, naming both channels, and it waits for a deliberate
           yes. every other setting saves exactly as it did before. */
        function stLock() {
            saving = true;
            var b = document.getElementById('stSave');
            if (!b) { return; }
            b.disabled = true;
            var tx = b.querySelector('span');
            var ic = b.querySelector('i');
            if (tx) { tx.textContent = T.saving; }
            if (ic) { ic.className = 'fa-solid fa-circle-notch fa-spin'; }
        }

        /* watashi v12.2.94: the save button carries name="submit", and that
           name shadows form.submit on the form object, so calling it would
           throw instead of sending anything. clicking the real button sends
           the form exactly the way the user does, submitter and all. */
        function stSend() {
            var b = document.getElementById('stSave');
            if (b && !b.disabled) { b.click(); return; }
            if (form.requestSubmit) { form.requestSubmit(); return; }
            stLock();
            HTMLFormElement.prototype.submit.call(form);
        }

        var stChanOk = false;

        function stChanName(sel, val) {
            var out = val;
            Array.prototype.forEach.call(sel.options, function (op) {
                if (op.value === val) { out = (op.textContent || val).trim(); }
            });
            return out;
        }

        function stChanAsk(e) {
            if (stChanOk) { return true; }
            var sel = form.querySelector('select[name="package_mode"]');
            if (!sel) { return true; }
            var was = sel.getAttribute('data-was');
            if (was === null || String(sel.value) === was) { return true; }
            e.preventDefault();
            if (typeof window.wsConfirm !== 'function') {
                stChanOk = true;
                stSend();
                return false;
            }
            window.wsConfirm({
                title: T.chanTitle || 'Change the update channel?',
                message: (T.chanBody || '').replace('@WAS@', stChanName(sel, was)).replace('@NOW@', stChanName(sel, sel.value)),
                confirmText: T.chanGo || 'Save and update now',
                cancelText: T.chanStay || 'Cancel',
                danger: true
            }).then(function (yes) {
                if (!yes) {
                    if (typeof wsToast === 'function') { wsToast(T.chanStayed || '', 'info'); }
                    return;
                }
                stChanOk = true;
                stSend();
            });
            return false;
        }

        form.addEventListener('submit', function (e) {
            if (!stChanAsk(e)) { return; }
            stLock();
        });

        /* ---------- first paint ---------- */
        (function start() {
            var bad = document.querySelector('.st-row.st-bad');
            if (bad) {
                var pane = paneOf(bad);
                if (pane) stTab(pane.id.replace('pane-', ''), true);
                var card = bad.closest('.st-card');
                if (card) card.classList.add('st-open');
                setTimeout(function () { bad.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 260);
            } else {
                var last = 'general';
                try { last = localStorage.getItem('watashi-settings-tab') || 'general'; } catch (e) { }
                if (document.getElementById('pane-' + last)) stTab(last, true);
            }
            document.querySelectorAll('.st-pane').forEach(function (p) {
                var first = p.querySelector('.st-card');
                if (first && !p.querySelector('.st-card.st-open')) first.classList.add('st-open');
            });
            mark();
        })();
    })();

/* The panel's own settings form posts back to its page; under the SPA the page
   is a static fragment, so the action is pointed at the real endpoint and a
   fresh form token is fetched before the post (the one baked into the demo
   fragment is stale by design). */
(function () {
    var form = document.getElementById('stForm');
    if (!form || !window.wsApi) return;
    form.setAttribute('action', window.wsApi('setting-admin/'));
    form.addEventListener('submit', function (ev) {
        var token = form.querySelector('input[name="csrf_token"]');
        if (!token || !window.wsCsrf) return;
        ev.preventDefault();
        window.wsCsrf(true).then(function (fresh) {
            token.value = fresh;
            form.submit();
        }).catch(function () { form.submit(); });
    });
})();

/* Links the page carries to another panel screen (reality keys, reinstall and
   similar) were baked with the demo proxy path, which is a dead end here. They
   are marked by the extractor instead, and run against the live panel; under
   the static preview there is no panel to answer, so the click explains itself
   rather than landing on a 404. */
(function () {
    document.addEventListener('click', function (ev) {
        var node = ev.target;
        while (node && node.nodeType === 1 && !node.hasAttribute('data-ws-action')) {
            node = node.parentElement;
        }
        if (!node || !node.hasAttribute || !node.hasAttribute('data-ws-action')) return;
        ev.preventDefault();
        if (!window.wsPost || !window.wsApi) return;
        var url = window.wsApi(node.getAttribute('data-ws-action'));
        window.wsPost(url, { method: 'POST' }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            window.location.reload();
        }).catch(function () {
            if (window.wsToast) {
                window.wsToast('This action runs on the panel; the preview has no panel behind it.', 'info');
            }
        });
    });
})();
