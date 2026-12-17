
    (function () {
        var ACC_CSRF = "";  /* Watashi v12.2.36b */
        var TEXT = {
            saved: "Your account was saved.",
            unsaved: "You have unsaved changes.",
            failed: "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435.",
            copied: "\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u043e",
            copyFailed: "The text could not be copied.",
            weak: "Weak",
            fair: "Fair",
            good: "Good",
            strong: "Strong",
            short: "At least 8 characters.",
            same: "The two passwords match.",
            notSame: "The two passwords are not the same.",
            rotateTitle: "Replace my sign in link",
            rotateBody: "Every old link stops working right away and you will be sent to the new address. Continue?",
            rotateYes: "Yes, replace it",
            cancel: "\u041e\u0442\u043c\u0435\u043d\u0430",
            leaving: "Your new address is opening...",
            badUser: "The sign in name may hold latin letters, numbers, dot, dash and underline only, at least three of them."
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
            copyTip: "Click to copy this QR code as an image",
            copied: "QR code image copied",
            copyFail: "Could not copy the QR image",
            noImages: "This browser cannot copy images",
            nothing: "No QR code to copy",
            broken: "Could not build the QR image"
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
        var note = "Please reload the page and try again.";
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
            saved: "The picture was saved.",
            failed: "Saving failed.",
            gone: "The picture was removed.",
            heavy: "The picture has to stay under three megabytes.",
            sidebarOn: "The menu will only open with the button now.",
            sidebarOff: "The menu opens by itself again when the pointer passes over it."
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

