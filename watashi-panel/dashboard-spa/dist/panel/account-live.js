
    (function () {
        var ACC_CSRF = "";  /* Watashi v12.2.36b */
        var TEXT = {
            saved: "\u062d\u0633\u0627\u0628 \u0634\u0645\u0627 \u0630\u062e\u06cc\u0631\u0647 \u0634\u062f.",
            unsaved: "\u062a\u063a\u06cc\u06cc\u0631\u0627\u062a \u0630\u062e\u06cc\u0631\u0647\u200c\u0646\u0634\u062f\u0647 \u062f\u0627\u0631\u06cc\u062f.",
            failed: "\u062a\u063a\u06cc\u06cc\u0631\u0627\u062a \u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f.",
            copied: "\u06a9\u067e\u06cc \u0634\u062f",
            copyFailed: "\u0645\u062a\u0646 \u06a9\u067e\u06cc \u0646\u0634\u062f.",
            weak: "\u0636\u0639\u06cc\u0641",
            fair: "\u0645\u062a\u0648\u0633\u0637",
            good: "\u062e\u0648\u0628",
            strong: "\u0642\u0648\u06cc",
            short: "\u062d\u062f\u0627\u0642\u0644 8 \u06a9\u0627\u0631\u0627\u06a9\u062a\u0631.",
            same: "\u062f\u0648 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u06cc\u06a9\u0633\u0627\u0646 \u0647\u0633\u062a\u0646\u062f.",
            notSame: "\u062f\u0648 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u06cc\u06a9\u0633\u0627\u0646 \u0646\u06cc\u0633\u062a\u0646\u062f.",
            rotateTitle: "\u062a\u0639\u0648\u06cc\u0636 \u0644\u06cc\u0646\u06a9 \u0648\u0631\u0648\u062f \u0645\u0646",
            rotateBody: "\u0647\u0645\u0647 \u0644\u06cc\u0646\u06a9\u200c\u0647\u0627\u06cc \u0642\u0628\u0644\u06cc \u0628\u0644\u0627\u0641\u0627\u0635\u0644\u0647 \u0627\u0632 \u06a9\u0627\u0631 \u0645\u06cc\u200c\u0627\u0641\u062a\u0646\u062f \u0648 \u0634\u0645\u0627 \u0628\u0647 \u0622\u062f\u0631\u0633 \u062c\u062f\u06cc\u062f \u0645\u0646\u062a\u0642\u0644 \u0645\u06cc\u200c\u0634\u0648\u06cc\u062f. \u0627\u062f\u0627\u0645\u0647 \u0645\u06cc\u200c\u062f\u0647\u06cc\u062f\u061f",
            rotateYes: "\u0628\u0644\u0647\u060c \u062a\u0639\u0648\u06cc\u0636 \u06a9\u0646",
            cancel: "\u0644\u063a\u0648",
            leaving: "\u0622\u062f\u0631\u0633 \u062c\u062f\u06cc\u062f \u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0632 \u0634\u062f\u0646 \u0627\u0633\u062a...",
            badUser: "\u0646\u0627\u0645 \u0648\u0631\u0648\u062f \u0641\u0642\u0637 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u062f \u062d\u0631\u0648\u0641 \u0644\u0627\u062a\u06cc\u0646\u060c \u0639\u062f\u062f\u060c \u0646\u0642\u0637\u0647\u060c \u062e\u0637 \u062a\u06cc\u0631\u0647 \u0648 \u0632\u06cc\u0631\u062e\u0637 \u062f\u0627\u0634\u062a\u0647 \u0628\u0627\u0634\u062f \u0648 \u062d\u062f\u0627\u0642\u0644 \u0633\u0647 \u0646\u0648\u06cc\u0633\u0647 \u0628\u0627\u0634\u062f."
        };
        var QR_SIZE = 190;

        function say(message, kind) {
            if (window.wsToast) { window.wsToast(message, kind || 'success'); }
        }

        function fields() {
            return Array.prototype.slice.call(document.querySelectorAll('[data-acc-field]'));
        }

        function snapshot() {
            return fields().map(function (el) { return el.value; }).join('\u0001');
        }

        var clean = snapshot();
        var bar = document.getElementById('accBar');

        
        var accSide = document.querySelector('.sidebar');
        function placeBar() {
            if (!bar) return;
            var w = window.innerWidth || 0;
            if (!accSide) { bar.style.left = '0px'; bar.style.right = '0px'; return; }
            var r = accSide.getBoundingClientRect();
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

        function refresh() {
            if (!bar) { return; }
            var waiting = snapshot() !== clean;
            var barTx = document.getElementById('accBarTx');
            if (barTx) { barTx.textContent = waiting ? TEXT.unsaved : ''; }
            var barBtn = document.getElementById('accSaveBtn');
            if (barBtn) { barBtn.disabled = !waiting; }
            bar.classList.toggle('st-show', waiting);
            placeBar();
        }

        fields().forEach(function (el) {
            el.addEventListener('input', refresh);
            el.addEventListener('change', refresh);
        });

        refresh();
        placeBar();
        window.addEventListener('resize', placeBar);
        window.addEventListener('load', placeBar);
        document.addEventListener('click', function () { setTimeout(placeBar, 480); });
        if (accSide) {
            accSide.addEventListener('transitionend', placeBar);
            try {
                if (window.ResizeObserver) { new ResizeObserver(placeBar).observe(accSide); }
                if (window.MutationObserver) {
                    new MutationObserver(placeBar).observe(accSide, { attributes: true, attributeFilter: ['class', 'style'] });
                }
            } catch (e) { }
        }

        window.wsAccDiscard = function () {
            window.location.reload();
        };

        window.wsAccSave = function () {
            var button = document.getElementById('accSaveBtn');
            var name = document.getElementById('accName');
            if (!name.value.trim()) { name.focus(); return; }
            var body = new URLSearchParams();
            body.append('name', name.value.trim());
            var user = document.getElementById('accUsername');
            if (user) {
                var wanted = user.value.trim();
                if (wanted && !/^[A-Za-z0-9._-]{3,100}$/.test(wanted)) {
                    say(TEXT.badUser, 'error');
                    user.focus();
                    return;
                }
                body.append('username', wanted);
            }
            body.append('telegram_id', document.getElementById('accTelegram').value.trim());
            body.append('comment', document.getElementById('accComment').value.trim());
            body.append('lang', document.getElementById('accLang').value);
            try {
                // keep the shell (cookie + local pick) on the same language,
                // so the profile menu, settings and quick setup follow
                localStorage.setItem('watashi-lang', document.getElementById('accLang').value);
                document.cookie = 'watashi_lang=' + document.getElementById('accLang').value + '; path=/; max-age=31536000; SameSite=Lax';
            } catch (err) { }
            button.disabled = true;
            wsPost(wsApi('account-admin/save_profile'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-CSRFToken': ACC_CSRF },
                body: body.toString(),
                credentials: 'same-origin'
            }).then(function (res) { return res.json().catch(function () { return { ok: false }; }); })
                .then(function (data) {
                    button.disabled = false;
                    if (data && data.ok) {
                        say(data.msg || TEXT.saved, 'success');
                        window.setTimeout(function () { window.location.reload(); }, 700);
                    } else {
                        say((data && data.msg) || TEXT.failed, 'error');
                    }
                }).catch(function () {
                    button.disabled = false;
                    say(TEXT.failed, 'error');
                });
        };

        window.wsAccEye = function (button) {
            var input = button.parentNode.querySelector('input');
            var icon = button.querySelector('i');
            if (!input) { return; }
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fa-regular fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fa-regular fa-eye';
            }
        };

        function score(value) {
            var points = 0;
            if (value.length >= 8) { points += 1; }
            if (value.length >= 12) { points += 1; }
            if (/[A-Z]/.test(value) && /[a-z]/.test(value)) { points += 1; }
            if (/[0-9]/.test(value)) { points += 1; }
            if (/[^A-Za-z0-9]/.test(value)) { points += 1; }
            return Math.min(4, points);
        }

        window.wsAccPwdCheck = function () {
            var value = document.getElementById('accPwdNew').value;
            var again = document.getElementById('accPwdAgain').value;
            var fill = document.getElementById('accStrengthFill');
            var label = document.getElementById('accStrengthText');
            var match = document.getElementById('accMatchText');
            var level = score(value);
            var colours = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#10b981'];
            var names = [TEXT.weak, TEXT.weak, TEXT.fair, TEXT.good, TEXT.strong];
            fill.style.width = value ? ((level + 1) * 20) + '%' : '0';
            fill.style.background = colours[level];
            label.textContent = value ? names[level] : TEXT.short;
            if (!again) { match.textContent = ''; match.style.color = ''; return; }
            if (again === value) { match.textContent = TEXT.same; match.style.color = 'var(--primary-green)'; }
            else { match.textContent = TEXT.notSame; match.style.color = 'var(--primary-red)'; }
        };

        window.wsAccPwdSave = function () {
            var button = document.getElementById('accPwdBtn');
            var body = new URLSearchParams();
            body.append('current', document.getElementById('accPwdOld').value);
            body.append('password', document.getElementById('accPwdNew').value);
            body.append('confirm', document.getElementById('accPwdAgain').value);
            button.disabled = true;
            wsPost(wsApi('account-admin/change_password'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-CSRFToken': ACC_CSRF },
                body: body.toString(),
                credentials: 'same-origin'
            }).then(function (res) { return res.json().catch(function () { return { ok: false }; }); })
                .then(function (data) {
                    button.disabled = false;
                    if (data && data.ok) {
                        say(data.msg || TEXT.saved, 'success');
                        ['accPwdOld', 'accPwdNew', 'accPwdAgain'].forEach(function (id) {
                            document.getElementById(id).value = '';
                        });
                        window.wsAccPwdCheck();
                    } else {
                        say((data && data.msg) || TEXT.failed, 'error');
                    }
                }).catch(function () {
                    button.disabled = false;
                    say(TEXT.failed, 'error');
                });
        };

        window.wsAccCopy = function (text, button) {
            if (!text) { return; }
            function done() {
                say(TEXT.copied, 'success');
                if (button && button.querySelector('i')) {
                    var icon = button.querySelector('i');
                    var old = icon.className;
                    icon.className = 'fa-solid fa-check';
                    window.setTimeout(function () { icon.className = old; }, 1200);
                }
            }
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
            } else {
                fallback(text, done);
            }
        };

        function fallback(text, done) {
            var area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            var ok = false;
            try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
            document.body.removeChild(area);
            if (ok) { done(); } else { say(TEXT.copyFailed, 'error'); }
        }

        window.wsAccQr = function (link, title) {
            var box = document.getElementById('accQrBox');
            box.innerHTML = '';
            document.getElementById('accQrTitle').textContent = title || '';
            document.getElementById('accQrLink').textContent = link;
            try {
                new QRCode(box, { text: link, width: QR_SIZE, height: QR_SIZE, correctLevel: QRCode.CorrectLevel.M });
            } catch (err) {
                box.textContent = link;
            }
            var modal = document.getElementById('accQrModal');
            modal.classList.add('show');
        };

        window.wsAccQrClose = function () {
            document.getElementById('accQrModal').classList.remove('show');
        };

                var QR_TEXT = {
            copyTip: "\u0628\u0631\u0627\u06cc \u06a9\u067e\u06cc \u0627\u06cc\u0646 \u0628\u0627\u0631\u06a9\u062f \u0628\u0647\u200c\u0635\u0648\u0631\u062a \u062a\u0635\u0648\u06cc\u0631 \u06a9\u0644\u06cc\u06a9 \u06a9\u0646\u06cc\u062f",
            copied: "\u062a\u0635\u0648\u06cc\u0631 \u0628\u0627\u0631\u06a9\u062f \u06a9\u067e\u06cc \u0634\u062f",
            copyFail: "\u062a\u0635\u0648\u06cc\u0631 \u0628\u0627\u0631\u06a9\u062f \u06a9\u067e\u06cc \u0646\u0634\u062f",
            noImages: "\u0627\u06cc\u0646 \u0645\u0631\u0648\u0631\u06af\u0631 \u0627\u0645\u06a9\u0627\u0646 \u06a9\u067e\u06cc \u062a\u0635\u0648\u06cc\u0631 \u0646\u062f\u0627\u0631\u062f",
            nothing: "\u0628\u0627\u0631\u06a9\u062f\u06cc \u0628\u0631\u0627\u06cc \u06a9\u067e\u06cc \u0648\u062c\u0648\u062f \u0646\u062f\u0627\u0631\u062f",
            broken: "\u0633\u0627\u062e\u062a \u062a\u0635\u0648\u06cc\u0631 \u0628\u0627\u0631\u06a9\u062f \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062f"
        };
        function wsAccSay(msg, kind) {
            if (window.wsToast) { window.wsToast(msg, kind); }
        }
        function wsAccCanvasCopy(canvas) {
            if (!navigator.clipboard || !window.ClipboardItem || !canvas.toBlob) { wsAccSay(QR_TEXT.noImages, 'warning'); return; }
            canvas.toBlob(function (blob) {
                if (!blob) { wsAccSay(QR_TEXT.broken, 'error'); return; }
                var pack = new ClipboardItem({ 'image/png': blob });
                navigator.clipboard.write([pack]).then(function () {
                    wsAccSay(QR_TEXT.copied, 'success');
                }).catch(function () {
                    wsAccSay(QR_TEXT.copyFail, 'error');
                });
            }, 'image/png');
        }
        window.wsAccQrCopy = function (box) {
            if (!box) { return; }
            var drawn = box.querySelector('canvas');
            if (drawn) { wsAccCanvasCopy(drawn); return; }
            var shot = box.querySelector('img');
            if (!shot) { wsAccSay(QR_TEXT.nothing, 'warning'); return; }
            var made = document.createElement('canvas');
            made.width = shot.naturalWidth || QR_SIZE;
            made.height = shot.naturalHeight || QR_SIZE;
            made.getContext('2d').drawImage(shot, 0, 0, made.width, made.height);
            wsAccCanvasCopy(made);
        };
        window.wsAccQrInline = function (link, title, btn) {
            var panel = document.getElementById('accLinksQrPanel');
            var box = document.getElementById('accLinksQrBox');
            var label = document.getElementById('accLinksQrLabel');
            if (!panel || !box) { return; }
            var already = btn && btn.classList.contains('active');
            var marked = document.querySelectorAll('.acc-qr-btn.active');
            for (var i = 0; i < marked.length; i++) { marked[i].classList.remove('active'); }
            if (already) { panel.classList.remove('open'); box.innerHTML = ''; return; }
            if (typeof QRCode === 'undefined') { wsAccSay(TEXT.failed, 'error'); return; }
            if (btn) { btn.classList.add('active'); }
            if (label) { label.textContent = title || ''; }
            box.innerHTML = '';
            new QRCode(box, { text: link, width: QR_SIZE, height: QR_SIZE, colorDark: '#000000', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
            panel.classList.add('open');
        };
        window.wsAccLinksOpen = function () {
            var modal = document.getElementById('accLinksModal');
            if (modal) { modal.classList.add('show'); }
        };

        window.wsAccLinksClose = function () {
            var modal = document.getElementById('accLinksModal');
            if (modal) { modal.classList.remove('show'); }
            var qrPanel = document.getElementById('accLinksQrPanel');
            var qrHold = document.getElementById('accLinksQrBox');
            if (qrPanel) { qrPanel.classList.remove('open'); }
            if (qrHold) { qrHold.innerHTML = ''; }
            var lit = document.querySelectorAll('.acc-qr-btn.active');
            for (var c = 0; c < lit.length; c++) { lit[c].classList.remove('active'); }
        };

        window.wsAccRotate = function () {
            function run() {
                wsPost(wsApi('account-admin/rotate_link'), {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-CSRFToken': ACC_CSRF },
                    body: '',
                    credentials: 'same-origin'
                }).then(function (res) { return res.json().catch(function () { return { ok: false }; }); })
                    .then(function (data) {
                        if (data && data.ok) {
                            say(data.msg || TEXT.saved, 'success');
                            say(TEXT.leaving, 'success');
                            window.setTimeout(function () {
                                if (data.link) { window.location.href = data.link; }
                                else { window.location.reload(); }
                            }, 1500);
                        } else {
                            say((data && data.msg) || TEXT.failed, 'error');
                        }
                    }).catch(function () { say(TEXT.failed, 'error'); });
            }
            if (window.wsConfirm) {
                window.wsConfirm({
                    title: TEXT.rotateTitle,
                    message: TEXT.rotateBody,
                    confirmText: TEXT.rotateYes,
                    cancelText: TEXT.cancel,
                    danger: true
                }).then(function (ok) { if (ok) { run(); } });
            } else { run(); }
        };

        var drop = document.getElementById('accLangDrop');
        if (drop) {
            var trigger = drop.querySelector('.dropdown-trigger');
            trigger.addEventListener('click', function (event) {
                event.stopPropagation();
                drop.classList.toggle('open');
            });
            drop.querySelectorAll('.dropdown-option').forEach(function (option) {
                option.addEventListener('click', function () {
                    drop.querySelectorAll('.dropdown-option').forEach(function (other) { other.classList.remove('selected'); });
                    option.classList.add('selected');
                    document.getElementById('accLangText').textContent = option.textContent;
                    document.getElementById('accLang').value = option.getAttribute('data-value');
                    drop.classList.remove('open');
                    refresh();
                });
            });
            document.addEventListener('click', function () { drop.classList.remove('open'); });
        }

        var compact = document.getElementById('accCompact');
        if (compact) {
            compact.checked = localStorage.getItem('compactSidebar') === 'true';
            compact.addEventListener('change', function () {
                localStorage.setItem('compactSidebar', compact.checked ? 'true' : 'false');
                var button = document.getElementById('sidebarToggleBtn');
                var sidebar = document.getElementById('sidebar');
                if (sidebar) { sidebar.classList.toggle('compact', compact.checked); }
                if (button) { button.classList.toggle('active', compact.checked); }
            });
        }

        var light = document.getElementById('accLight');
        if (light) {
            light.checked = localStorage.getItem('theme') === 'light';
            light.addEventListener('change', function () {
                var box = document.getElementById('checkbox');
                if (box) { box.checked = light.checked; box.dispatchEvent(new Event('change')); }
                else {
                    document.body.classList.toggle('light-mode', light.checked);
                    localStorage.setItem('theme', light.checked ? 'light' : 'dark');
                }
            });
        }

        var inlineBox = document.getElementById('accLinksQrBox');
        if (inlineBox) {
            inlineBox.addEventListener('click', function () { window.wsAccQrCopy(inlineBox); });
        }
        var mainBox = document.getElementById('accQrBox');
        if (mainBox) {
            mainBox.classList.add('acc-qr-box');
            mainBox.setAttribute('title', QR_TEXT.copyTip);
            mainBox.addEventListener('click', function () { window.wsAccQrCopy(mainBox); });
        }
        var qrModal = document.getElementById('accQrModal');
        if (qrModal) {
            qrModal.addEventListener('click', function (event) {
                if (event.target.classList.contains('modal-overlay')) { window.wsAccQrClose(); }
            });
        }
        var linksModal = document.getElementById('accLinksModal');
        if (linksModal) {
            linksModal.addEventListener('click', function (event) {
                if (event.target.classList.contains('modal-overlay')) { window.wsAccLinksClose(); }
            });
        }
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') { window.wsAccQrClose(); window.wsAccLinksClose(); }
        });
        window.wsAccPwdCheck();
    })();


    (function () {
        var names = ['wsAccDiscard', 'wsAccSave', 'wsAccEye', 'wsAccPwdCheck', 'wsAccPwdSave',
                     'wsAccCopy', 'wsAccQr', 'wsAccQrClose', 'wsAccQrInline', 'wsAccQrCopy', 'wsAccLinksOpen', 'wsAccLinksClose',
                     'wsAccRotate'];
        var lost = [];
        for (var i = 0; i < names.length; i++) {
            var one = names[i];
            if (typeof window[one] !== 'function') { lost.push(one); }
        }
        if (!lost.length) { document.body.setAttribute('data-acc-boot', 'ready'); return; }
        document.body.setAttribute('data-acc-boot', 'partial');
        var note = "\u0644\u0637\u0641\u0627\u064b \u0635\u0641\u062d\u0647 \u0631\u0627 \u062f\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc \u06a9\u0646\u06cc\u062f \u0648 \u0628\u0627\u0632 \u062a\u0644\u0627\u0634 \u06a9\u0646\u06cc\u062f.";
        for (var k = 0; k < lost.length; k++) {
            var gone = lost[k];
            window[gone] = function () {
                if (window.wsToast) { window.wsToast(note, 'danger'); }
            };
        }
    })();


    // the profile picture and the manual menu choice
    (function () {
        
        var ACC_CSRF = "";
        var PHOTO_TEXT = {
            saved: "\u0639\u06a9\u0633 \u0630\u062e\u06cc\u0631\u0647 \u0634\u062f.",
            failed: "\u0630\u062e\u06cc\u0631\u0647 \u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f.",
            gone: "\u0639\u06a9\u0633 \u062d\u0630\u0641 \u0634\u062f.",
            heavy: "\u062d\u062c\u0645 \u0639\u06a9\u0633 \u0628\u0627\u06cc\u062f \u06a9\u0645\u062a\u0631 \u0627\u0632 \u0633\u0647 \u0645\u06af\u0627\u0628\u0627\u06cc\u062a \u0628\u0627\u0634\u062f.",
            sidebarOn: "\u0627\u0632 \u0627\u06cc\u0646 \u067e\u0633 \u0645\u0646\u0648 \u062a\u0646\u0647\u0627 \u0628\u0627 \u062f\u06a9\u0645\u0647 \u0628\u0627\u0632 \u0645\u06cc\u200c\u0634\u0648\u062f.",
            sidebarOff: "\u0645\u0646\u0648 \u062f\u0648\u0628\u0627\u0631\u0647 \u0628\u0627 \u0639\u0628\u0648\u0631 \u0646\u0634\u0627\u0646\u06af\u0631 \u062e\u0648\u062f\u0634 \u0628\u0627\u0632 \u0645\u06cc\u200c\u0634\u0648\u062f."
        };
        function talk(text, kind) {
            if (window.wsToast) { window.wsToast(text, kind || 'success'); }
        }
        var pick = document.getElementById('accPhoto');
        var face = document.getElementById('accAvatar');
        var drop = document.getElementById('accPhotoDrop');
        if (pick) {
            function wsPhotoSend() {
                var file = pick.files && pick.files[0];
                if (!file) { return; }
                if (file.size > 3 * 1024 * 1024) { talk(PHOTO_TEXT.heavy, 'danger'); pick.value = ''; return; }
                var body = new FormData();
                body.append('photo', file);
                wsPost(wsApi('account-admin/upload_photo'), { method: 'POST', body: body, headers: { 'X-CSRFToken': ACC_CSRF } })
                    .then(function (res) { return res.json(); })
                    .then(function (data) {
                        if (!data || !data.ok) { talk((data && data.msg) || PHOTO_TEXT.failed, 'danger'); return; }
                        if (face) {
                            face.style.backgroundImage = 'url(' + data.photo + ')';
                            face.style.backgroundSize = 'cover';
                            face.style.backgroundPosition = 'center';
                            face.textContent = '';
                        }
                        var badge = document.querySelector('.ws-prof-btn .avatar-img');
                        if (badge) {
                            if (badge.tagName === 'IMG') { badge.src = data.photo; }
                            else {
                                var shot = document.createElement('img');
                                shot.className = 'avatar-img';
                                shot.src = data.photo;
                                badge.parentNode.replaceChild(shot, badge);
                            }
                        }
                        if (drop) { drop.hidden = false; }
                        talk(data.msg || PHOTO_TEXT.saved);
                    })
                    .catch(function () { talk(PHOTO_TEXT.failed, 'danger'); });
            }
            pick.addEventListener('change', function () {
                try { wsPhotoSend(); } catch (err) { talk(PHOTO_TEXT.failed, 'danger'); }
            });
        }
        function wsPhotoDropSend() {
            wsPost(wsApi('account-admin/remove_photo'), { method: 'POST', headers: { 'X-CSRFToken': ACC_CSRF } })
                .then(function (res) { return res.json(); })
                .then(function (data) {
                    if (!data || !data.ok) { talk((data && data.msg) || PHOTO_TEXT.failed, 'danger'); return; }
                    talk(data.msg || PHOTO_TEXT.gone);
                    window.location.reload();
                })
                .catch(function () { talk(PHOTO_TEXT.failed, 'danger'); });
        }
        window.wsAccPhotoDrop = function () {
            try { wsPhotoDropSend(); } catch (err) { talk(PHOTO_TEXT.failed, 'danger'); }
        };
        var compact = document.getElementById('accCompact');
        if (compact) {
            compact.checked = localStorage.getItem('compactSidebar') === 'true';
            compact.addEventListener('change', function () {
                localStorage.setItem('compactSidebar', compact.checked ? 'true' : 'false');
                document.body.classList.toggle('compact-mode', compact.checked);
                var tag = document.getElementById('wsProfSidebarState');
                if (tag && window.wsProfSidebar) { tag.textContent = tag.textContent; }
                talk(compact.checked ? PHOTO_TEXT.sidebarOn : PHOTO_TEXT.sidebarOff);
            });
        }
    })();

