
    /* watashi v12.2.130ac: the page number, the search and the sorting of the list
       ride along with every save so the panel can send the admin back to
       the same view instead of to page one. A form submitted by script's
       own submit() call fires no submit event, so the fields are filled on
       load as well. */
    (function wsKeepListPlace() {
        function fill(root) {
            var here = window.__wsPageSearch || window.location.search || '';
            var boxes = (root || document).querySelectorAll('input.ws-return');
            Array.prototype.forEach.call(boxes, function (box) { box.value = here; });
        }
        fill(document);
        document.addEventListener('submit', function () { fill(document); }, true);
        document.addEventListener('click', function () { fill(document); }, true);
    })();


        // Edit modal populate + open
        function openEditModal(btn) {
            var gv = function(k){ return btn.getAttribute('data-' + k) || ''; };
            var f = document.getElementById('editUserForm');
            document.getElementById('editUserId').value = gv('id');
            f.querySelector('[name=name]').value = gv('name');
            f.querySelector('[name=comment]').value = gv('comment');
            f.querySelector('[name=usage_limit_GB]').value = gv('usage');
            f.querySelector('[name=hwid_limit]').value = gv('hwid');
            var wsEnf = f.querySelector('[name=hwid_enforce]');  // watashi v12.2.71
            if (wsEnf) wsEnf.checked = gv('enforce') === '1';
            var wsDis = f.querySelector('[name=hwid_disabled]');  // watashi v12.3.85dev
            if (wsDis) wsDis.checked = gv('disabled') === '1';
            f.querySelector('[name=package_days]').value = gv('days');
            document.getElementById('editUuidInput').value = gv('uuid');
            var en = f.querySelector('[name=enable]');
            if (en) en.checked = (gv('enable') === '1');
            var ru = f.querySelector('[name=reset_usage]');
            if (ru) ru.checked = false;
            var rd = f.querySelector('[name=reset_days]');
            if (rd) rd.checked = false;
            var mode = gv('mode') || 'no_reset';
            var cont = document.getElementById('editModeDropdown');
            if (cont) {
                var hidden = cont.querySelector('input[name=mode]');
                if (hidden) hidden.value = mode;
                var trig = cont.querySelector('.dropdown-trigger span');
                cont.querySelectorAll('.dropdown-option').forEach(function(o){
                    if (o.getAttribute('data-value') === mode) {
                        o.classList.add('selected');
                        if (trig) trig.textContent = o.textContent;
                    } else {
                        o.classList.remove('selected');
                    }
                });
            }
            openModal('editUserModal');
        }

        // ===== Inline note editing with auto-save =====
        (function noteAutoSave() {
            var SAVE_URL = wsApi('user/save_note');
            /* watashi v12.3.55dev: the monitoring heartbeat endpoint */
            var ONLINE_URL = wsApi('monitoring-admin/api/online-status');
            var DEBOUNCE = 700;
            var timers = new WeakMap();

            function isNote(el) {
                return !!(el && el.matches && el.matches('[data-note-input]'));
            }

            function setStatus(box, text, cls) {
                var item = box.closest('.detail-item');
                var el = item ? item.querySelector('[data-note-status]') : null;
                if (!el) return;
                el.textContent = text || '';
                el.className = 'note-status' + (text ? ' on' : '') + (cls ? ' ' + cls : '');
            }

            // Keep the collapsed row summary and the edit modal in sync.
            function syncRow(box, value) {
                var detailRow = box.closest('tr');
                var userRow = detailRow ? detailRow.previousElementSibling : null;
                if (!userRow) return;
                var summary = userRow.querySelector('.u-email');
                if (summary) summary.textContent = value || "\u0628\u062f\u0648\u0646 \u06cc\u0627\u062f\u062f\u0627\u0634\u062a";
                var editBtn = userRow.querySelector('.act-btn.edit');
                if (editBtn) editBtn.setAttribute('data-comment', value || '');
            }

            function save(box) {
                var value = box.value;
                if (value === (box.getAttribute('data-saved') || '')) {
                    setStatus(box, '', '');
                    return;
                }
                setStatus(box, "\u062f\u0631 \u062d\u0627\u0644 \u0630\u062e\u06cc\u0631\u0647", '');
                var body = new URLSearchParams();
                body.append('user_id', box.getAttribute('data-uid') || '');
                body.append('comment', value);
                fetch(SAVE_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: body.toString(),
                    credentials: 'same-origin'
                }).then(function (r) {
                    return r.json().catch(function () {
                        return { ok: r.ok };
                    });
                }).then(function (d) {
                    if (!d || !d.ok) throw new Error((d && d.error) || "\u0630\u062e\u06cc\u0631\u0647 \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062f");
                    box.setAttribute('data-saved', value);
                    syncRow(box, value);
                    setStatus(box, "\u0630\u062e\u06cc\u0631\u0647 \u0634\u062f", 'saved');
                    if (window.wsToast) window.wsToast("\u06cc\u0627\u062f\u062f\u0627\u0634\u062a \u0630\u062e\u06cc\u0631\u0647 \u0634\u062f", 'success');
                    setTimeout(function () {
                        setStatus(box, '', '');
                    }, 1800);
                }).catch(function (err) {
                    setStatus(box, "\u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f", 'failed');
                    if (window.wsToast) window.wsToast("\u06cc\u0627\u062f\u062f\u0627\u0634\u062a \u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f:" + ' ' + err.message, 'error');
                });
            }

            document.addEventListener('input', function (e) {
                if (!isNote(e.target)) return;
                var box = e.target;
                setStatus(box, 'Editing', '');
                clearTimeout(timers.get(box));
                timers.set(box, setTimeout(function () {
                    save(box);
                }, DEBOUNCE));
            }, true);

            // Save right away when focus leaves the box or the row is collapsed.
            document.addEventListener('blur', function (e) {
                if (!isNote(e.target)) return;
                var box = e.target;
                clearTimeout(timers.get(box));
                save(box);
            }, true);

            document.addEventListener('keydown', function (e) {
                if (!isNote(e.target)) return;
                var box = e.target;
                if (e.key === 'Escape') {
                    box.value = box.getAttribute('data-saved') || '';
                    setStatus(box, '', '');
                    clearTimeout(timers.get(box));
                    box.blur();
                } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    clearTimeout(timers.get(box));
                    save(box);
                    e.preventDefault();
                }
            }, true);
        })();

        // ===== Human friendly "Last Connection" labels =====
        // The timestamp is an absolute epoch produced on the server, so the
        // relative label is correct no matter which timezone the browser is in.
        (function lastSeenLabels() {
            var ONLINE_WINDOW = 120; // seconds - matches the panel's own Online badge
            /* watashi v12.3.62dev: the heartbeat used to reach for ONLINE_URL
               from the noteAutoSave IIFE above - a different closure, so the
               very first pull threw ReferenceError and every later tick died
               with it: labels froze at their render-time value and only a
               manual reload refreshed them. The URL now lives in this scope. */
            var ONLINE_URL = wsApi('monitoring-admin/api/online-status');

            function humanize(sec) {
                if (sec < 60) return "\u0686\u0646\u062f \u0644\u062d\u0638\u0647 \u067e\u06cc\u0634";
                var m = Math.floor(sec / 60);
                if (m < 60) return m + (m === 1 ? " \u062f\u0642\u06cc\u0642\u0647 \u067e\u06cc\u0634" : " \u062f\u0642\u06cc\u0642\u0647 \u067e\u06cc\u0634");
                var h = Math.floor(m / 60);
                if (h < 24) return h + (h === 1 ? " \u0633\u0627\u0639\u062a \u067e\u06cc\u0634" : " \u0633\u0627\u0639\u062a \u067e\u06cc\u0634");
                var d = Math.floor(h / 24);
                if (d < 30) return d + (d === 1 ? " \u0631\u0648\u0632 \u067e\u06cc\u0634" : " \u0631\u0648\u0632 \u067e\u06cc\u0634");
                var mo = Math.floor(d / 30);
                if (mo < 12) return mo + (mo === 1 ? " \u0645\u0627\u0647 \u067e\u06cc\u0634" : " \u0645\u0627\u0647 \u067e\u06cc\u0634");
                var y = Math.floor(d / 365);
                return y + (y === 1 ? " \u0633\u0627\u0644 \u067e\u06cc\u0634" : " \u0633\u0627\u0644 \u067e\u06cc\u0634");
            }

            function refresh() {
                document.querySelectorAll('[data-lastseen]').forEach(function (el) {
                    var ts = parseInt(el.getAttribute('data-lastseen'), 10);
                    if (!ts) return;
                    var holder = el.parentElement;
                    var rel = holder ? holder.querySelector('.last-seen-rel') : null;
                    if (!rel) return;
                    var diff = Math.floor(Date.now() / 1000) - ts;
                    if (diff < 0) diff = 0;
                    var live = diff <= ONLINE_WINDOW;
                    rel.textContent = live ? "\u0647\u0645\u200c\u0627\u06a9\u0646\u0648\u0646 \u0622\u0646\u0644\u0627\u06cc\u0646" : humanize(diff);
                    rel.className = live ? 'last-seen-rel is-online' : 'last-seen-rel';
                    /* watashi v12.2.130ci: the row chip is painted from the same clock,
                       so the drawer and the row can never disagree. */
                    var chip = holder.classList && holder.classList.contains('row-seen') ? holder : null;
                    if (chip) {
                        chip.classList.toggle('is-online', live);
                        /* watashi v12.2.130co: amber for seen today, plain for older, so
                           the dot alone answers the question on a phone. */
                        chip.classList.toggle('is-today', !live && diff <= 86400);
                        /* the sentence a tap should say, kept next to the dot that says it */
                        var seen = chip.getAttribute('title') || '';
                        chip.setAttribute('data-say', live ? "\u0647\u0645\u200c\u0627\u06a9\u0646\u0648\u0646 \u0622\u0646\u0644\u0627\u06cc\u0646" : rel.textContent + (seen ? ' \u2014 ' + seen : ''));
                        chip.setAttribute('aria-label', chip.getAttribute('data-say'));
                    }
                });
            }

            /* watashi v12.2.130co: a phone cannot hover, so the chip is tapped
               instead. The listener has to sit on the chip itself: the action
               column stops every click from travelling any further, so a
               listener on the document would never hear this one. */
            function seenSay(ev) {
                var chip = ev.currentTarget;
                var text = chip.getAttribute('data-say') || chip.getAttribute('title') || '';
                if (!text) return;
                ev.stopPropagation();
                if (window.wsToast) window.wsToast(text, 'info', 3200);
            }

            function seenWire() {
                var all = document.querySelectorAll('.row-seen');
                for (var i = 0; i < all.length; i++) {
                    var chip = all[i];
                    if (chip.getAttribute('data-wired')) continue;
                    chip.setAttribute('data-wired', '1');
                    chip.setAttribute('role', 'button');
                    chip.setAttribute('tabindex', '0');
                    chip.addEventListener('click', seenSay);
                    chip.addEventListener('keydown', function (ev) {
                        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); seenSay(ev); }
                    });
                }
            }

            refresh();
            seenWire();
            /* watashi v12.3.55dev: fetch fresh last_online stamps from the
               monitoring heartbeat so a user who connects while the admin is
               sitting on this page flips to "Online now" without a reload.
               The old timer only re-humanized the stamp the page was
               rendered with, so ten open minutes meant a ten-minute-old lie.
               watashi v12.3.62dev: the pull works on the .row-seen chips and
               finds the uuid on the nearest [data-uuid] host, so a chip the
               server rendered as "Never" is pulled too (a user who connects
               while this page is open) and any host element works, not just
               a <tr>. A silent fetch failure used to leave every label
               frozen at its render-time value until a manual reload. */
            function chipHost(chip) {
                var host = chip.closest('[data-uuid]');
                return host ? (host.getAttribute('data-uuid') || '') : '';
            }

            function pullOnline() {
                var chips = document.querySelectorAll('.row-seen');
                if (!chips.length) return;
                var chipByUuid = new Map();
                chips.forEach(function (chip) {
                    var uuid = chipHost(chip);
                    if (uuid && !chipByUuid.has(uuid)) chipByUuid.set(uuid, chip);
                });
                if (!chipByUuid.size) return;
                fetch(ONLINE_URL + '?uuids=' + encodeURIComponent(Array.from(chipByUuid.keys()).join(',')), { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
                    .then(function (r) { return r.json(); })
                    .then(function (res) {
                        if (!res || !res.success || !res.users) return;
                        var nowSec = Math.floor(Date.now() / 1000);
                        chipByUuid.forEach(function (chip, uuid) {
                            var u = res.users[uuid];
                            if (!u || u.seconds == null) return;
                            /* a "Never" chip has no stamp span yet: give it the
                               same anatomy the server renders for known stamps */
                            if (chip.classList.contains('is-never')) {
                                chip.classList.remove('is-never');
                                chip.title = "\u0622\u062e\u0631\u06cc\u0646 \u0627\u062a\u0635\u0627\u0644";
                                var tsEl = document.createElement('span');
                                tsEl.className = 'row-seen-ts';
                                chip.insertBefore(tsEl, chip.firstChild.nextSibling || null);
                            }
                            var tsEl = chip.querySelector('.row-seen-ts');
                            if (!tsEl) return;
                            tsEl.setAttribute('data-lastseen', nowSec - u.seconds);
                        });
                        refresh();
                    })
                    .catch(function () { });
            }

            setInterval(function () { refresh(); seenWire(); pullOnline(); }, 30000);
            /* the timer is registered before the first pull can ever throw,
               so one bad tick cannot kill the heartbeat for the session */
            try { pullOnline(); } catch (e) { }
        })();

        // Smooth Expandable Rows Logic
        function setExpanded(row, open) {
            const btn = row.querySelector('.act-btn.details');
            if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        function toggleDetails(row) {
            if (!row) return;
            const detailRow = row.nextElementSibling;
            const wrapper = detailRow ? detailRow.querySelector('.detail-wrapper') : null;
            if (!wrapper) return;
            
            if (row.classList.contains('active-row')) {
                row.classList.remove('active-row');
                wrapper.classList.remove('open');
                setExpanded(row, false);
                setTimeout(() => {
                    if (!row.classList.contains('active-row')) {
                        detailRow.style.display = 'none';
                    }
                }, 350); 
            } else {
                document.querySelectorAll('.user-row.active-row').forEach(el => {
                    el.classList.remove('active-row');
                    setExpanded(el, false);
                    const otherDetail = el.nextElementSibling;
                    const otherWrapper = otherDetail ? otherDetail.querySelector('.detail-wrapper') : null;
                    if (!otherWrapper) return;
                    otherWrapper.classList.remove('open');
                    setTimeout(() => {
                        if (!el.classList.contains('active-row')) {
                            otherDetail.style.display = 'none';
                        }
                    }, 350);
                });
                
                detailRow.style.display = 'table-row';
                void detailRow.offsetWidth; 
                
                row.classList.add('active-row');
                wrapper.classList.add('open');
                setExpanded(row, true);
            }
        }

        // ===== Subscription links + QR codes =====
        (function subLinks() {
            var QR_SIZE = 190; // big enough to scan, small enough to fit the modal

            function toast(msg, type) {
                if (window.wsToast) window.wsToast(msg, type);
            }

            // Clipboard with a fallback for non secure contexts (plain http / IP)
            function copyText(text) {
                if (navigator.clipboard && window.isSecureContext) {
                    return navigator.clipboard.writeText(text);
                }
                return new Promise(function (resolve, reject) {
                    try {
                        var ta = document.createElement('textarea');
                        ta.value = text;
                        ta.setAttribute('readonly', '');
                        ta.style.position = 'fixed';
                        ta.style.top = '-1000px';
                        ta.style.opacity = '0';
                        document.body.appendChild(ta);
                        ta.select();
                        var ok = document.execCommand('copy');
                        document.body.removeChild(ta);
                        if (ok) resolve();
                        else reject(new Error('copy rejected'));
                    } catch (err) {
                        reject(err);
                    }
                });
            }
            window.wsCopyText = copyText;

            function canvasToClipboard(canvas) {
                if (!navigator.clipboard || !window.ClipboardItem || !canvas.toBlob) {
                    toast("\u0627\u06cc\u0646 \u0645\u0631\u0648\u0631\u06af\u0631 \u0627\u0645\u06a9\u0627\u0646 \u06a9\u067e\u06cc \u062a\u0635\u0648\u06cc\u0631 \u0646\u062f\u0627\u0631\u062f", 'warning');
                    return;
                }
                canvas.toBlob(function (blob) {
                    if (!blob) {
                        toast("\u0633\u0627\u062e\u062a \u062a\u0635\u0648\u06cc\u0631 \u0628\u0627\u0631\u06a9\u062f \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062f", 'error');
                        return;
                    }
                    var item = new ClipboardItem({ 'image/png': blob });
                    navigator.clipboard.write([item]).then(function () {
                        toast("\u062a\u0635\u0648\u06cc\u0631 \u0628\u0627\u0631\u06a9\u062f \u06a9\u067e\u06cc \u0634\u062f", 'success');
                    }).catch(function () {
                        toast("\u062a\u0635\u0648\u06cc\u0631 \u0628\u0627\u0631\u06a9\u062f \u06a9\u067e\u06cc \u0646\u0634\u062f", 'error');
                    });
                }, 'image/png');
            }

            function copyQrImage() {
                var box = document.getElementById('subQrBox');
                var canvas = box.querySelector('canvas');
                if (canvas) {
                    canvasToClipboard(canvas);
                    return;
                }
                var img = box.querySelector('img');
                if (!img) {
                    toast("\u0628\u0627\u0631\u06a9\u062f\u06cc \u0628\u0631\u0627\u06cc \u06a9\u067e\u06cc \u0648\u062c\u0648\u062f \u0646\u062f\u0627\u0631\u062f", 'warning');
                    return;
                }
                var c = document.createElement('canvas');
                c.width = img.naturalWidth || QR_SIZE;
                c.height = img.naturalHeight || QR_SIZE;
                c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                canvasToClipboard(c);
            }

            function showQr(item, btn) {
                var panel = document.getElementById('subQrPanel');
                var box = document.getElementById('subQrBox');
                var wasActive = btn.classList.contains('active');

                document.querySelectorAll('.sub-link-qr.active').forEach(function (el) {
                    el.classList.remove('active');
                });

                if (wasActive) {
                    panel.classList.remove('open');
                    box.innerHTML = '';
                    return;
                }

                if (typeof QRCode === 'undefined') {
                    toast("\u0633\u0627\u0632\u0646\u062f\u0647\u0654 \u0628\u0627\u0631\u06a9\u062f \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u0646\u0634\u062f", 'error');
                    return;
                }

                btn.classList.add('active');
                document.getElementById('subQrLabel').textContent = item.label || '';
                box.innerHTML = '';
                new QRCode(box, {
                    text: item.link,
                    width: QR_SIZE,
                    height: QR_SIZE,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.M
                });
                panel.classList.add('open');
            }

            function render(name, links) {
                var list = document.getElementById('subLinksList');
                var panel = document.getElementById('subQrPanel');

                document.getElementById('subLinksUser').textContent = name || '';
                panel.classList.remove('open');
                document.getElementById('subQrBox').innerHTML = '';
                list.innerHTML = '';

                if (!links || !links.length) {
                    var empty = document.createElement('div');
                    empty.className = 'sub-links-empty';
                    empty.textContent = "\u0647\u0646\u0648\u0632 \u0647\u06cc\u0686 \u062f\u0627\u0645\u0646\u0647\u200c\u0627\u06cc \u062f\u0631 \u067e\u0646\u0644 \u062a\u0646\u0638\u06cc\u0645 \u0646\u0634\u062f\u0647 \u0627\u0633\u062a.";
                    list.appendChild(empty);
                    return;
                }

                links.forEach(function (item) {
                    var row = document.createElement('div');
                    row.className = 'sub-link-row';

                    var btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'sub-link-btn';
                    btn.title = item.link;

                    var icon = document.createElement('i');
                    icon.className = item.kind === 'cdn' ? 'fa-solid fa-bolt' : 'fa-solid fa-share-nodes';

                    var label = document.createElement('span');
                    label.className = 'sub-link-name';
                    label.textContent = item.label || item.domain || '';

                    var badge = document.createElement('span');
                    
                    badge.className = 'sub-link-badge ' + (item.tone || item.kind || 'direct');
                    badge.textContent = item.badge || (item.kind === 'cdn' ? 'CDN' : "\u2796 \u0645\u0633\u062a\u0642\u06cc\u0645");

                    btn.appendChild(icon);
                    btn.appendChild(label);
                    btn.appendChild(badge);
                    if (item.current) {
                        var cur = document.createElement('span');
                        cur.className = 'sub-link-badge current';
                        cur.textContent = "\u0641\u0639\u0644\u06cc";
                        btn.appendChild(cur);
                    }
                    btn.addEventListener('click', function () {
                        copyText(item.link).then(function () {
                            toast("\u0644\u06cc\u0646\u06a9 \u0627\u0634\u062a\u0631\u0627\u06a9 \u06a9\u067e\u06cc \u0634\u062f", 'success');
                        }).catch(function () {
                            toast("\u0644\u06cc\u0646\u06a9 \u06a9\u067e\u06cc \u0646\u0634\u062f", 'error');
                        });
                    });

                    // watashi v12.2.130ab: the admin links modal has always had this
                    // arrow and the user one did not, so a subscription link
                    // could only be copied and pasted by hand.
                    var open = document.createElement('a');
                    open.className = 'sub-link-open';
                    open.href = item.link;
                    open.target = '_blank';
                    open.rel = 'noopener';
                    open.title = "\u0628\u0627\u0632\u06a9\u0631\u062f\u0646 \u062f\u0631 \u0628\u0631\u06af\u0647\u0654 \u062a\u0627\u0632\u0647";
                    open.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i>';

                    var qrBtn = document.createElement('button');
                    qrBtn.type = 'button';
                    qrBtn.className = 'sub-link-qr';
                    qrBtn.title = "\u0646\u0645\u0627\u06cc\u0634 \u0628\u0627\u0631\u06a9\u062f";
                    qrBtn.innerHTML = '<i class="fa-solid fa-qrcode"></i>';
                    qrBtn.addEventListener('click', function () {
                        showQr(item, qrBtn);
                    });

                    row.appendChild(btn);
                    row.appendChild(open);
                    row.appendChild(qrBtn);
                    list.appendChild(row);
                });
            }

            window.openSubLinks = function (trigger) {
                var links = [];
                try {
                    links = JSON.parse(trigger.getAttribute('data-links') || '[]');
                } catch (err) {
                    links = [];
                }
                render(trigger.getAttribute('data-name') || '', links);
                openModal('subLinksModal');
            };

            var qrBox = document.getElementById('subQrBox');
            if (qrBox) qrBox.addEventListener('click', copyQrImage);
        })();

        // ===== Per-user protocol switches =====
        (function protoSwitches() {
            var SAVE_URL = wsApi('user/save_protocols');
            var DEBOUNCE = 700;
            var timers = new WeakMap();

            function tagsOf(box) {
                return Array.prototype.slice.call(box.querySelectorAll('[data-proto]'));
            }

            function setStatus(box, text, cls) {
                var el = box.querySelector('[data-proto-status]');
                if (!el) return;
                el.textContent = text || '';
                el.className = 'proto-status' + (cls ? ' ' + cls : '');
            }

            function refresh(box) {
                var tags = tagsOf(box);
                var on = tags.filter(function (t) {
                    return t.classList.contains('on');
                });
                var countEl = box.querySelector('[data-proto-count]');
                if (countEl) countEl.textContent = on.length + ' / ' + tags.length + ' active';
                var all = box.querySelector('[data-proto-all]');
                if (all) {
                    var everyOn = tags.length > 0 && on.length === tags.length;
                    all.classList.toggle('off', !everyOn);
                }
            }

            function save(box) {
                var off = tagsOf(box).filter(function (t) {
                    return !t.classList.contains('on');
                }).map(function (t) {
                    return t.getAttribute('data-proto');
                });
                var body = new URLSearchParams();
                body.append('user_id', box.getAttribute('data-uid') || '');
                body.append('disabled', off.join(','));
                setStatus(box, "\u062f\u0631 \u062d\u0627\u0644 \u0630\u062e\u06cc\u0631\u0647", 'on');
                fetch(SAVE_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: body.toString(),
                    credentials: 'same-origin'
                }).then(function (r) {
                    return r.json();
                }).then(function (data) {
                    if (data && data.ok) {
                        setStatus(box, "\u0630\u062e\u06cc\u0631\u0647 \u0634\u062f", 'saved');
                        setTimeout(function () {
                            setStatus(box, '', '');
                        }, 1800);
                    } else {
                        setStatus(box, "\u0646\u0627\u0645\u0648\u0641\u0642", 'failed');
                        if (window.wsToast) window.wsToast((data && data.error) || "\u067e\u0631\u0648\u062a\u06a9\u0644\u200c\u0647\u0627 \u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f\u0646\u062f", 'error');
                    }
                }).catch(function () {
                    setStatus(box, "\u0646\u0627\u0645\u0648\u0641\u0642", 'failed');
                    if (window.wsToast) window.wsToast("\u067e\u0631\u0648\u062a\u06a9\u0644\u200c\u0647\u0627 \u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f\u0646\u062f", 'error');
                });
            }

            function queueSave(box) {
                var pending = timers.get(box);
                if (pending) clearTimeout(pending);
                timers.set(box, setTimeout(function () {
                    save(box);
                }, DEBOUNCE));
            }

            // The protocol box deliberately stops click propagation so that
            // clicking inside it can never collapse the details row. A
            // delegated listener on document would therefore never receive the
            // event at all, which is why the buttons appeared dead. The handler
            // is bound to each box directly instead: several listeners on the
            // same element all run, because stopPropagation only blocks the
            // journey to ancestors, not siblings on the same node.
            function onProtoClick(e) {
                if (!e.target || !e.target.closest) return;
                var tag = e.target.closest('[data-proto], [data-proto-all]');
                if (!tag) return;
                var box = tag.closest('[data-proto-box]');
                if (!box) return;
                e.preventDefault();
                e.stopPropagation();

                if (tag.hasAttribute('data-proto-all')) {
                    var tags = tagsOf(box);
                    var everyOn = tags.length > 0 && tags.every(function (t) {
                        return t.classList.contains('on');
                    });
                    tags.forEach(function (t) {
                        t.classList.toggle('on', !everyOn);
                        t.classList.toggle('off', everyOn);
                    });
                } else {
                    var isOn = tag.classList.contains('on');
                    tag.classList.toggle('on', !isOn);
                    tag.classList.toggle('off', isOn);
                }
                refresh(box);
                queueSave(box);
            }

            document.querySelectorAll('[data-proto-box]').forEach(function (box) {
                box.addEventListener('click', onProtoClick);
                refresh(box);
            });
        })();

        // ===== UUID copy buttons =====
        (function uuidCopy() {
            var RESET = 1400;

            // Prefers the resilient helper from the subscription links feature,
            // which falls back to execCommand when clipboard API is blocked.
            function copyValue(text) {
                if (window.wsCopyText) return window.wsCopyText(text);
                if (navigator.clipboard && window.isSecureContext) {
                    return navigator.clipboard.writeText(text);
                }
                return Promise.reject(new Error('clipboard unavailable'));
            }

            function flash(el) {
                if (!el) return;
                el.classList.add('copied');
                el.classList.remove('fa-regular', 'fa-copy');
                el.classList.add('fa-solid', 'fa-check');
                setTimeout(function () {
                    el.classList.remove('copied', 'fa-solid', 'fa-check');
                    el.classList.add('fa-regular', 'fa-copy');
                }, RESET);
            }

            function ok(label) {
                if (window.wsToast) window.wsToast(label + ' ' + "\u06a9\u067e\u06cc \u0634\u062f", 'success');
            }

            function failed(label) {
                if (window.wsToast) window.wsToast(label + ' ' + "\u06a9\u067e\u06cc \u0646\u0634\u062f", 'error');
            }

            window.copyUuidValue = function (el, ev) {
                if (ev) {
                    ev.preventDefault();
                    ev.stopPropagation();
                }
                var value = (el && el.getAttribute('data-uuid')) || '';
                if (!value) {
                    failed('UUID');
                    return;
                }
                copyValue(value).then(function () {
                    flash(el);
                    ok('UUID');
                }).catch(function () {
                    failed('UUID');
                });
            };

            window.copyInputValue = function (id, label) {
                var name = label || 'UUID';
                var input = document.getElementById(id);
                var value = input ? (input.value || '') : '';
                if (!value) {
                    failed(name);
                    return;
                }
                copyValue(value).then(function () {
                    ok(name);
                }).catch(function () {
                    failed(name);
                });
            };
        })();

        // Modal Logic
        window.WS_CONFIRM_WORDS = Object.assign({}, window.WS_CONFIRM_WORDS, {
            remove: "\u062d\u0630\u0641",
            cancel: "\u0644\u063a\u0648",
            confirm: "\u062a\u0623\u06cc\u06cc\u062f",
            title: "\u0644\u0637\u0641\u0627\u064b \u062a\u0623\u06cc\u06cc\u062f \u06a9\u0646\u06cc\u062f"
        });

        function openModal(modalId) {
            document.getElementById(modalId).classList.add('show');
            wsApplyDefaults(modalId);  /* watashi v12.3.65dev: start from the saved defaults */
            if (modalId === 'createUserModal') {
                const u = document.getElementById('createUuidInput');
                if (u && window.crypto && crypto.randomUUID) u.value = crypto.randomUUID();
            }
        }
        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('show');
        }

        // watashi v12.3.65dev: Advanced Tools — one modal with three tabs.
        window.WS_USER_DEFAULTS = {"bulk_count": 10, "bulk_days": 30, "bulk_hwid": 0, "bulk_name_mode": "random_alnum", "bulk_prefix": "", "bulk_volume": 0.0, "days": 30, "hwid": 0, "volume": 0.0};
        function wsApplyDefaults(modalId) {
            var d = window.WS_USER_DEFAULTS || {};
            var modal = document.getElementById(modalId);
            if (!modal) return;
            function set(name, value) {
                if (value === undefined || value === null || value === '') return;
                var input = modal.querySelector('[name="' + name + '"]');
                if (input) input.value = value;
            }
            if (modalId === 'createUserModal') {
                set('usage_limit_GB', d.volume);
                set('package_days', d.days);
                set('hwid_limit', d.hwid);
            } else if (modalId === 'bulkCreateModal') {
                set('count', d.bulk_count);
                set('name_prefix', d.bulk_prefix || 'User');
                set('usage_limit_GB', d.bulk_volume);
                set('package_days', d.bulk_days);
                set('hwid_limit', d.bulk_hwid);
            }
        }
        function wsToolsTab(name) {
            document.querySelectorAll('#wsToolsModal .ws-tab').forEach(function (tab) {
                tab.classList.toggle('active', tab.dataset.wsTab === name);
            });
            document.querySelectorAll('#wsToolsModal .ws-pane').forEach(function (pane) {
                pane.classList.toggle('active', pane.dataset.wsPane === name);
            });
            if (name === 'cleanup') wsCleanupPreview();
        }
        function wsOpenTools() {
            openModal('wsToolsModal');
            wsToolsTab('defaults');
        }
        function wsCleanupPreview() {
            var el = document.getElementById('wsCleanupPreview');
            if (!el) return;
            var input = document.querySelector('#wsToolsModal input[name="cleanup_days"]');
            var days = Math.max(0, parseInt((input && input.value) || 0, 10) || 0);
            fetch('tools_preview?days=' + days, { credentials: 'same-origin' })
                .then(function (r) { return r.json(); })
                .then(function (d) {
                    if (!d || !d.ok) return;
                    el.textContent = (el.dataset.template || '%s').replace('%s', d.cleanup).replace('{}', d.cleanup);
                })
                .catch(function () {});
        }
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                e.target.classList.remove('show');
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            const open = document.querySelectorAll('.modal-overlay.show');
            if (!open.length) return;
            open[open.length - 1].classList.remove('show');
            e.stopPropagation();
        });

        // Custom Dropdown Logic
        document.querySelectorAll('.dropdown-container').forEach(container => {
            const trigger = container.querySelector('.dropdown-trigger');
            const triggerText = trigger.querySelector('span');
            const options = container.querySelectorAll('.dropdown-option');

            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                document.querySelectorAll('.dropdown-container.open').forEach(other => {
                    if (other !== container) other.classList.remove('open');
                });
                if (!container.classList.contains('open')) {
                    const menu = container.querySelector('.dropdown-menu');
                    const clip = container.closest('.modal-body') || document.documentElement;
                    const tRect = trigger.getBoundingClientRect();
                    const cRect = clip.getBoundingClientRect();
                    const menuH = menu.scrollHeight || menu.offsetHeight || 200;
                    const spaceBelow = cRect.bottom - tRect.bottom;
                    const spaceAbove = tRect.top - cRect.top;
                    if (spaceBelow < menuH + 16 && spaceAbove > spaceBelow) {
                        container.classList.add('dropup');
                    } else {
                        container.classList.remove('dropup');
                    }
                }
                container.classList.toggle('open');
            });

            options.forEach(option => {
                option.addEventListener('click', (e) => {
                    e.stopPropagation();
                    options.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');
                    triggerText.textContent = option.textContent;
                    container.classList.remove('open');
                    const _val = option.getAttribute('data-value');
                    if (_val !== null) {
                        const _h = container.querySelector('input[type="hidden"]');
                        if (_h) _h.value = _val;
                        if (container.classList.contains('status-filter')) applyStatusFilter(_val);
                    }
                });
            });
        });

        window.addEventListener('click', () => {
            document.querySelectorAll('.dropdown-container.open').forEach(container => {
                container.classList.remove('open');
            });
        });
    
        // --- Bulk Actions Logic ---
        const selectAllCheckbox = document.getElementById('selectAllCheckbox');
        const bulkBtn = document.getElementById('bulkBtn');
        const selectedCountSpan = document.getElementById('selectedCount');
        const bulkMenu = document.getElementById('bulkMenu');

        function updateBulkCounter() {
            const checkedCount = document.querySelectorAll('.user-checkbox:checked').length;
            selectedCountSpan.textContent = checkedCount;
            
            if (checkedCount > 0) {
                bulkBtn.classList.add('active');
            } else {
                bulkBtn.classList.remove('active');
                bulkMenu.classList.remove('show');
            }
            
            // Handle master checkbox state
            const visibleRows = Array.from(document.querySelectorAll('.user-row')).filter(r => r.style.display !== 'none');
            const checkedVisibleRows = visibleRows.filter(r => r.querySelector('.user-checkbox').checked).length;
            if(selectAllCheckbox) {
                selectAllCheckbox.checked = (checkedVisibleRows === visibleRows.length && visibleRows.length > 0);
            }
        }

        function toggleSelectAll(master) {
            const visibleRows = Array.from(document.querySelectorAll('.user-row')).filter(r => r.style.display !== 'none');
            visibleRows.forEach(row => {
                const cb = row.querySelector('.user-checkbox');
                if (cb) cb.checked = master.checked;
            });
            updateBulkCounter();
        }

        function toggleBulkMenu() {
            if (bulkBtn.classList.contains('active')) {
                bulkMenu.classList.toggle('show');
            }
        }

        document.addEventListener('click', (e) => {
            const container = document.getElementById('bulkActionsContainer');
            if (container && !container.contains(e.target)) {
                if(bulkMenu) bulkMenu.classList.remove('show');
            }
        });

        // The list is paged on the server, so hiding rows in the browser would
        // only filter the current page and leave the counter and the pager
        // lying. The status choice is sent to the server instead.
        function applyStatusFilter(val) {
            if (typeof window.wsListNavigate === 'function') {
                window.wsListNavigate({ ws_status: val });
            }
        }

        function handleBulkAction(action) {
            const selected = document.querySelectorAll('.user-checkbox:checked').length;
            if (selected === 0) return;
            
            
            // Themed dialog instead of the browser one: the native dialog cannot
            // be styled and it freezes and hides the custom cursor.
            const titles = {
                'enable': "\u0641\u0639\u0627\u0644 \u06a9\u0631\u062f\u0646 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646",
                'disable': "\u063a\u06cc\u0631\u0641\u0639\u0627\u0644 \u06a9\u0631\u062f\u0646 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646",
                'reset_usage': "\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06cc \u0645\u0635\u0631\u0641 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646",
                'reset_day': "\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06cc \u0634\u0645\u0627\u0631\u0646\u062f\u0647\u0654 \u0631\u0648\u0632",
                'delete': "\u062d\u0630\u0641 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646"
            };
            const messages = {
                'enable': "\u062a\u0639\u062f\u0627\u062f %(count)s \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628\u200c\u0634\u062f\u0647 \u0641\u0639\u0627\u0644 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f.",
                'disable': "\u062a\u0639\u062f\u0627\u062f %(count)s \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628\u200c\u0634\u062f\u0647 \u063a\u06cc\u0631\u0641\u0639\u0627\u0644 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f.",
                'reset_usage': "\u0645\u0635\u0631\u0641 %(count)s \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628\u200c\u0634\u062f\u0647 \u0635\u0641\u0631 \u0645\u06cc\u200c\u0634\u0648\u062f.",
                'reset_day': "\u0634\u0645\u0627\u0631\u0646\u062f\u0647\u0654 \u0631\u0648\u0632 %(count)s \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628\u200c\u0634\u062f\u0647 \u0635\u0641\u0631 \u0645\u06cc\u200c\u0634\u0648\u062f.",
                'delete': "\u062a\u0639\u062f\u0627\u062f %(count)s \u06a9\u0627\u0631\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628\u200c\u0634\u062f\u0647 \u0628\u0631\u0627\u06cc \u0647\u0645\u06cc\u0634\u0647 \u062d\u0630\u0641 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f."
            };
            wsConfirm({
                title: titles[action] || "\u0644\u0637\u0641\u0627\u064b \u062a\u0623\u06cc\u06cc\u062f \u06a9\u0646\u06cc\u062f",
                message: (messages[action] || '').replace('%(count)s', selected),
                confirmText: action === 'delete' ? "\u062d\u0630\u0641" : "\u0627\u062f\u0627\u0645\u0647",
                cancelText: "\u0644\u063a\u0648",
                danger: action === 'delete'
            }).then(function (agreed) {
                if (!agreed) return;
                const _f = document.getElementById('bulkActionForm');
                _f.querySelectorAll('input[name="rowid"]').forEach(el => el.remove());
                document.getElementById('bulkActionInput').value = action;
                document.querySelectorAll('.user-checkbox:checked').forEach(cb => {
                    const _i = document.createElement('input');
                    _i.type = 'hidden'; _i.name = 'rowid'; _i.value = cb.value;
                    _f.appendChild(_i);
                });
                _f.submit();
            });
        }

        /* --- toolbar filters and ordering ---------------------------------
           The funnel and the sort button used to be decoration. They now drive
           real query arguments (ws_*) that the server understands, so the
           result is filtered and ordered across every page, not just this one. */
        (function wsListTools() {
            var tool = document.getElementById('wsFilterTool');
            var pop = document.getElementById('wsFilterPop');
            var sortTool = document.getElementById('wsSortTool');
            var sortPop = document.getElementById('wsSortPop');
            if (!tool || !pop || !sortTool || !sortPop) { return; }

            var FIELDS = ['ws_status', 'ws_mode', 'ws_note', 'ws_online',
                'ws_usage_min', 'ws_usage_max', 'ws_days_min', 'ws_days_max'];
            var GROUPS = {
                ws_status: "\u0648\u0636\u0639\u06cc\u062a",
                ws_mode: "\u0633\u06cc\u0627\u0633\u062a \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06cc",
                ws_note: "\ud83d\udcdd \u06cc\u0627\u062f\u062f\u0627\u0634\u062a",
                ws_online: "\u0627\u062a\u0635\u0627\u0644",
                usage: "\u0645\u0635\u0631\u0641",
                days: "\u0631\u0648\u0632\u0647\u0627\u06cc \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647",
                sort: "\u0645\u0631\u062a\u0628\u200c\u0633\u0627\u0632\u06cc"
            };
            var VALUES = {
                ws_status: {
                    active: "\u0641\u0639\u0627\u0644",
                    expired: "\u0645\u0646\u0642\u0636\u06cc",
                    banned: "\u0645\u0633\u062f\u0648\u062f"
                },
                ws_mode: {
                    no_reset: "\u0628\u062f\u0648\u0646 \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06cc",
                    daily: "\u0631\u0648\u0632\u0627\u0646\u0647",
                    weekly: "\u0647\u0641\u062a\u06af\u06cc",
                    monthly: "\u0645\u0627\u0647\u0627\u0646\u0647"
                },
                ws_note: {
                    'with': "\u062f\u0627\u0631\u0627\u06cc \u06cc\u0627\u062f\u062f\u0627\u0634\u062a",
                    without: "\u0641\u0627\u0642\u062f \u06cc\u0627\u062f\u062f\u0627\u0634\u062a"
                },
                ws_online: { '1': "\u0647\u0645\u200c\u0627\u06a9\u0646\u0648\u0646 \u0622\u0646\u0644\u0627\u06cc\u0646" }
            };
            var SORTS = {
                name: "\u06a9\u0627\u0631\u0628\u0631",
                status: "\u0648\u0636\u0639\u06cc\u062a",
                mode: "\u0633\u06cc\u0627\u0633\u062a \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06cc",
                usage: "\u0645\u0635\u0631\u0641",
                usage_pct: "\u062f\u0631\u0635\u062f \u0645\u0635\u0631\u0641",
                days: "\u0631\u0648\u0632\u0647\u0627\u06cc \u0628\u0627\u0642\u06cc\u200c\u0645\u0627\u0646\u062f\u0647",
                expire: "\u062a\u0627\u0631\u06cc\u062e \u0627\u0646\u0642\u0636\u0627",
                online: "\u0622\u062e\u0631\u06cc\u0646 \u0627\u062a\u0635\u0627\u0644",
                uuid: 'UUID'
            };
            var DAY_UNIT = "\u0631\u0648\u0632";
            var CLEAR_ALL = "\u067e\u0627\u06a9 \u06a9\u0631\u062f\u0646 \u0647\u0645\u0647\u0654 \u0641\u06cc\u0644\u062a\u0631\u0647\u0627";
            var REMOVE_ONE = "\u062d\u0630\u0641 \u0627\u06cc\u0646 \u0641\u06cc\u0644\u062a\u0631";

            function params() {
                return new URL(window.location.href).searchParams;
            }

            function get(key) {
                var v = params().get(key);
                return (v === null || v === 'all') ? '' : v;
            }

            // Changing a filter always sends the reader back to the first page:
            // page 5 of a narrower result set would otherwise be empty.
            function navigate(patch, keepPage) {
                var u = new URL(window.location.href);
                Object.keys(patch).forEach(function (key) {
                    var v = patch[key];
                    if (v === null || v === undefined || v === '' || v === 'all') {
                        u.searchParams.delete(key);
                    } else {
                        u.searchParams.set(key, String(v));
                    }
                });
                if (!keepPage) { u.searchParams.delete('page'); }
                window.location.href = u.toString();
            }
            window.wsListNavigate = navigate;

            function num(raw, lo, hi) {
                var t = String(raw === null || raw === undefined ? '' : raw).trim();
                if (!t) { return ''; }
                var v = parseFloat(t.replace(',', '.'));
                if (isNaN(v)) { return ''; }
                v = Math.round(v);
                if (v < lo) { v = lo; }
                if (v > hi) { v = hi; }
                return String(v);
            }

            /* ---- the filter panel ---- */
            var draft = {};
            FIELDS.forEach(function (f) { draft[f] = get(f); });

            function paint() {
                pop.querySelectorAll('.ws-pills').forEach(function (group) {
                    var field = group.getAttribute('data-field');
                    var fallback = group.getAttribute('data-default') || '';
                    var cur = draft[field] || '';
                    group.querySelectorAll('.ws-pill').forEach(function (pill) {
                        var v = pill.getAttribute('data-value');
                        var on = (v === cur) || (!cur && v === fallback);
                        pill.classList.toggle('active', !!on);
                    });
                });
                pop.querySelectorAll('.ws-range-input').forEach(function (input) {
                    input.value = draft[input.getAttribute('data-field')] || '';
                });
            }

            pop.querySelectorAll('.ws-pills').forEach(function (group) {
                group.querySelectorAll('.ws-pill').forEach(function (pill) {
                    pill.addEventListener('click', function () {
                        draft[group.getAttribute('data-field')] = pill.getAttribute('data-value');
                        paint();
                    });
                });
            });

            function readRanges() {
                pop.querySelectorAll('.ws-range-input').forEach(function (input) {
                    draft[input.getAttribute('data-field')] = input.value;
                });
                draft.ws_usage_min = num(draft.ws_usage_min, 0, 100);
                draft.ws_usage_max = num(draft.ws_usage_max, 0, 100);
                draft.ws_days_min = num(draft.ws_days_min, -99999, 99999);
                draft.ws_days_max = num(draft.ws_days_max, -99999, 99999);
                // A reversed pair is a slip of the hand, not an empty result.
                if (draft.ws_usage_min && draft.ws_usage_max
                    && parseInt(draft.ws_usage_min, 10) > parseInt(draft.ws_usage_max, 10)) {
                    var u = draft.ws_usage_min;
                    draft.ws_usage_min = draft.ws_usage_max;
                    draft.ws_usage_max = u;
                }
                if (draft.ws_days_min && draft.ws_days_max
                    && parseInt(draft.ws_days_min, 10) > parseInt(draft.ws_days_max, 10)) {
                    var d = draft.ws_days_min;
                    draft.ws_days_min = draft.ws_days_max;
                    draft.ws_days_max = d;
                }
            }

            function applyFilters() {
                readRanges();
                var patch = {};
                FIELDS.forEach(function (f) { patch[f] = draft[f]; });
                navigate(patch);
            }

            function clearFilters() {
                var patch = {};
                FIELDS.forEach(function (f) { patch[f] = ''; });
                navigate(patch);
            }

            pop.querySelectorAll('.ws-range-input').forEach(function (input) {
                input.addEventListener('keydown', function (event) {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        applyFilters();
                    }
                });
            });
            document.querySelectorAll('[data-filter-apply]').forEach(function (el) {
                el.addEventListener('click', applyFilters);
            });
            document.querySelectorAll('[data-filter-clear]').forEach(function (el) {
                el.addEventListener('click', clearFilters);
            });

            /* ---- the sort menu ---- */
            var dir = params().get('ws_dir') === 'desc' ? 'desc' : 'asc';
            var activeKey = params().get('ws_sort') || '';

            sortPop.querySelectorAll('.ws-dir-btn').forEach(function (button) {
                button.addEventListener('click', function () {
                    dir = button.getAttribute('data-dir') === 'desc' ? 'desc' : 'asc';
                    sortPop.querySelectorAll('.ws-dir-btn').forEach(function (other) {
                        other.classList.toggle('active', other === button);
                    });
                    // Only reload when there is something to reorder.
                    if (activeKey) { navigate({ ws_sort: activeKey, ws_dir: dir }); }
                });
            });
            sortPop.querySelectorAll('.ws-sort-item').forEach(function (item) {
                item.addEventListener('click', function () {
                    var key = item.getAttribute('data-key') || '';
                    navigate({ ws_sort: key, ws_dir: key ? dir : '' });
                });
            });

            /* ---- opening and closing ---- */
            function close(host) {
                if (!host) { return; }
                host.classList.remove('open');
                var button = host.querySelector('.ws-tool-btn');
                if (button) { button.setAttribute('aria-expanded', 'false'); }
            }

            function open(host) {
                close(host === tool ? sortTool : tool);
                host.classList.add('open');
                var button = host.querySelector('.ws-tool-btn');
                if (button) { button.setAttribute('aria-expanded', 'true'); }
            }

            [tool, sortTool].forEach(function (host) {
                var button = host.querySelector('.ws-tool-btn');
                if (!button) { return; }
                button.addEventListener('click', function (event) {
                    event.stopPropagation();
                    if (host.classList.contains('open')) { close(host); } else { open(host); }
                });
            });
            [pop, sortPop].forEach(function (panel) {
                panel.addEventListener('click', function (event) { event.stopPropagation(); });
            });
            document.addEventListener('click', function () {
                close(tool);
                close(sortTool);
            });
            document.addEventListener('keydown', function (event) {
                if (event.key === 'Escape') {
                    close(tool);
                    close(sortTool);
                }
            });

            /* ---- the chips: what is filtered right now, and how to undo it ---- */
            function chip(text, remove, icon) {
                var box = document.createElement('span');
                box.className = 'ws-chip';
                var mark = document.createElement('i');
                mark.className = 'fa-solid ' + icon + ' ws-chip-icon';
                box.appendChild(mark);
                var label = document.createElement('span');
                label.textContent = text;
                box.appendChild(label);
                var kill = document.createElement('button');
                kill.type = 'button';
                kill.className = 'ws-chip-x';
                kill.title = REMOVE_ONE;
                kill.setAttribute('aria-label', REMOVE_ONE);
                kill.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                kill.addEventListener('click', function () {
                    var patch = {};
                    remove.forEach(function (key) { patch[key] = ''; });
                    navigate(patch);
                });
                box.appendChild(kill);
                return box;
            }

            function renderChips() {
                var host = document.getElementById('wsChips');
                if (!host) { return; }
                host.innerHTML = '';
                var chips = [];
                ['ws_status', 'ws_mode', 'ws_note', 'ws_online'].forEach(function (field) {
                    var v = get(field);
                    if (!v) { return; }
                    var names = VALUES[field] || {};
                    var text = names[v] || v;
                    if (field === 'ws_online') {
                        chips.push(chip(text, [field], 'fa-wifi'));
                    } else {
                        chips.push(chip(GROUPS[field] + ': ' + text, [field], 'fa-filter'));
                    }
                });
                var uMin = get('ws_usage_min');
                var uMax = get('ws_usage_max');
                if (uMin || uMax) {
                    var usage = GROUPS.usage + ': ' + (uMin || '0') + '% - ' + (uMax || '100') + '%';
                    chips.push(chip(usage, ['ws_usage_min', 'ws_usage_max'], 'fa-chart-simple'));
                }
                var dMin = get('ws_days_min');
                var dMax = get('ws_days_max');
                if (dMin || dMax) {
                    var days = GROUPS.days + ': ' + (dMin || '…') + ' - ' + (dMax || '…') + ' ' + DAY_UNIT;
                    chips.push(chip(days, ['ws_days_min', 'ws_days_max'], 'fa-calendar-day'));
                }
                var key = params().get('ws_sort') || '';
                if (key && SORTS[key]) {
                    var arrow = dir === 'desc' ? '↓' : '↑';
                    chips.push(chip(GROUPS.sort + ': ' + SORTS[key] + ' ' + arrow,
                        ['ws_sort', 'ws_dir'], 'fa-arrow-down-short-wide'));
                }
                chips.forEach(function (node) { host.appendChild(node); });
                if (chips.length > 1) {
                    var all = document.createElement('button');
                    all.type = 'button';
                    all.className = 'ws-chips-clear';
                    all.textContent = CLEAR_ALL;
                    all.addEventListener('click', function () {
                        var patch = {};
                        FIELDS.forEach(function (f) { patch[f] = ''; });
                        patch.ws_sort = '';
                        patch.ws_dir = '';
                        navigate(patch);
                    });
                    host.appendChild(all);
                }
                host.hidden = chips.length === 0;
            }

            /* ---- keep the filters while paging and searching ---- */
            function carried() {
                var out = [];
                params().forEach(function (value, key) {
                    if (key.indexOf('ws_') === 0) { out.push([key, value]); }
                });
                return out;
            }

            function keepOnLinks() {
                var keep = carried();
                if (!keep.length) { return; }
                document.querySelectorAll('.pg-btn[href], .pg-size-btn[href]').forEach(function (link) {
                    var href = link.getAttribute('href');
                    if (!href || href.charAt(0) === '#') { return; }
                    var target = new URL(href, window.location.href);
                    keep.forEach(function (pair) {
                        if (!target.searchParams.has(pair[0])) {
                            target.searchParams.set(pair[0], pair[1]);
                        }
                    });
                    link.setAttribute('href', target.pathname + target.search);
                });
            }

            function keepOnSearch() {
                var form = document.querySelector('form.search-box');
                if (!form) { return; }
                params().forEach(function (value, key) {
                    if (key === 'search' || key === 'page') { return; }
                    if (form.querySelector('[name="' + key + '"]')) { return; }
                    var hidden = document.createElement('input');
                    hidden.type = 'hidden';
                    hidden.name = key;
                    hidden.value = value;
                    form.appendChild(hidden);
                });
            }

            paint();
            renderChips();
            keepOnLinks();
            keepOnSearch();
        })();

    
