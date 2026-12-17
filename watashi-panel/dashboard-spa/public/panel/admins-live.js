
        window.WS_TEXT = {
            permSelected: "\u0627\u0646\u062a\u062e\u0627\u0628\u200c\u0634\u062f\u0647",
            noLinks: "\u0644\u06cc\u0646\u06a9\u06cc \u0628\u0631\u0627\u06cc \u0627\u06cc\u0646 \u0645\u062f\u06cc\u0631 \u062f\u0631 \u062f\u0633\u062a\u0631\u0633 \u0646\u06cc\u0633\u062a.",
            current: "\u0641\u0639\u0644\u06cc",
            ownerAlways: "\u0645\u0627\u0644\u06a9 \u0647\u0645\u06cc\u0634\u0647 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u062f \u0645\u062f\u06cc\u0631 \u0628\u0633\u0627\u0632\u062f.",
            openTitle: "\u0628\u0627\u0632\u06a9\u0631\u062f\u0646 \u062f\u0631 \u0628\u0631\u06af\u0647\u0654 \u062a\u0627\u0632\u0647",
            copied: "\u06a9\u067e\u06cc \u0634\u062f!",
            copyFailed: "\u06a9\u067e\u06cc \u0646\u0634\u062f",
            saving: "\u062f\u0631 \u062d\u0627\u0644 \u0630\u062e\u06cc\u0631\u0647...",
            saved: "\u0630\u062e\u06cc\u0631\u0647 \u0634\u062f",
            saveFailed: "\u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f",
            createTitle: "\u0627\u0641\u0632\u0648\u062f\u0646 \u0645\u062f\u06cc\u0631",
            editTitle: "\u0648\u06cc\u0631\u0627\u06cc\u0634 \u0645\u062f\u06cc\u0631"
        };
    

        function setExpanded(row, open) {
            var btn = row.querySelector('.act-btn.details');
            if (btn) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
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

        function openModal(modalId) {
            document.getElementById(modalId).classList.add('show');
            if (modalId === 'createUserModal') {
                const u = document.getElementById('createUuidInput');
                if (u && window.crypto && crypto.randomUUID) u.value = crypto.randomUUID();
            }
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('show');
        }

        function wsCopyValue(text) {
            return new Promise(function (resolve, reject) {
                var box = document.createElement('textarea');
                box.value = text;
                box.setAttribute('readonly', '');
                box.style.position = 'fixed';
                box.style.top = '-1000px';
                box.style.opacity = '0';
                document.body.appendChild(box);
                box.select();
                var copied = false;
                try { copied = document.execCommand('copy'); } catch (err) { copied = false; }
                document.body.removeChild(box);
                if (copied) { resolve(); return; }
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(text).then(resolve).catch(reject);
                    return;
                }
                reject(new Error('copy rejected'));
            });
        }
        window.wsCopyValue = wsCopyValue;

        function wsCopyDone(el) {
            if (window.wsToast) { window.wsToast(WS_TEXT.copied, 'success'); }
            if (!el || !el.classList) { return; }
            el.classList.add('copied');
            setTimeout(function () { el.classList.remove('copied'); }, 1200);
        }

        function wsCopyFailed() {
            if (window.wsToast) { window.wsToast(WS_TEXT.copyFailed, 'danger'); }
        }

        window.copyUuidValue = function (el, ev) {
            if (ev) { ev.preventDefault(); ev.stopPropagation(); }
            var value = (el && el.getAttribute('data-uuid')) || '';
            if (!value) { wsCopyFailed(); return; }
            wsCopyValue(value).then(function () { wsCopyDone(el); }).catch(wsCopyFailed);
        };

        window.wsCopyInput = function (id) {
            var box = document.getElementById(id);
            var value = box ? (box.value || '') : '';
            if (!value) { wsCopyFailed(); return; }
            wsCopyValue(value).then(function () { wsCopyDone(null); }).catch(wsCopyFailed);
        };

        /* --- copying the admin panel link --- */
        window.wsCopyLink = function (el, ev) {
            if (ev) { ev.stopPropagation(); }
            var text = el.getAttribute('data-link') || '';
            if (!text) { return false; }
            var box = document.createElement('textarea');
            box.value = text;
            box.setAttribute('readonly', '');
            box.style.position = 'fixed';
            box.style.opacity = '0';
            document.body.appendChild(box);
            box.select();
            var ok = false;
            try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
            document.body.removeChild(box);
            if (!ok && navigator.clipboard) {
                navigator.clipboard.writeText(text).then(function () {
                    if (window.wsToast) { window.wsToast(WS_TEXT.copied, 'success'); }
                });
                return false;
            }
            if (window.wsToast) { window.wsToast(ok ? WS_TEXT.copied : WS_TEXT.copyFailed, ok ? 'success' : 'danger'); }
            return false;
        };

        /* --- the note saves itself --- */
        (function wsAdminNotes() {
            var SAVE_URL = wsApi('adminuser/save_note');
            var DEBOUNCE = 700;
            var timers = {};
            function status(box, text, tone) {
                var item = box.closest('.detail-item');
                var label = item ? item.querySelector('[data-note-status]') : null;
                if (!label) { return; }
                label.textContent = text || '';
                label.style.color = tone === 'bad' ? 'var(--primary-red, #ef4444)' : 'var(--text-muted)';
            }
            function save(box) {
                var id = box.getAttribute('data-uid');
                var value = box.value;
                if (value === box.getAttribute('data-saved')) { status(box, ''); return; }
                status(box, WS_TEXT.saving);
                var body = new FormData();
                body.append('admin_id', id);
                body.append('note', value);
                var token = document.querySelector('input[name="csrf_token"]');
                if (token) { body.append('csrf_token', token.value); }
                fetch(SAVE_URL, { method: 'POST', body: body, credentials: 'same-origin' })
                    .then(function (r) { return r.json(); })
                    .then(function (out) {
                        if (out && out.ok) {
                            box.setAttribute('data-saved', value);
                            status(box, WS_TEXT.saved);
                            setTimeout(function () { status(box, ''); }, 1800);
                        } else {
                            status(box, WS_TEXT.saveFailed, 'bad');
                        }
                    })
                    .catch(function () { status(box, WS_TEXT.saveFailed, 'bad'); });
            }
            document.addEventListener('input', function (e) {
                var box = e.target;
                if (!box || !box.matches || !box.matches('[data-note-input]')) { return; }
                var id = box.getAttribute('data-uid');
                clearTimeout(timers[id]);
                timers[id] = setTimeout(function () { save(box); }, DEBOUNCE);
            });
            document.addEventListener('blur', function (e) {
                var box = e.target;
                if (!box || !box.matches || !box.matches('[data-note-input]')) { return; }
                clearTimeout(timers[box.getAttribute('data-uid')]);
                save(box);
            }, true);
        })();

        /* --- the create and edit window --- */
        window.wsAdminModal = function (btn) {
            var title = document.getElementById('adminModalTitle');
            var form = document.getElementById('adminForm');
            if (!form) { return; }
            var id = document.getElementById('adminId');
            var name = document.getElementById('adminName');
            var comment = document.getElementById('adminComment');
            var limit = document.getElementById('adminLimit');
            var maxUsers = document.getElementById('adminMaxUsers');
            var mode = document.getElementById('adminMode');
            var canAdd = document.getElementById('adminCanAdd');
            var uuid = document.getElementById('adminUuid');
            var uuidGroup = document.getElementById('adminUuidGroup');
            var pass = document.getElementById('adminPassword');
            if (btn) {
                title.textContent = WS_TEXT.editTitle;
                id.value = btn.getAttribute('data-id') || '';
                name.value = btn.getAttribute('data-name') || '';
                comment.value = btn.getAttribute('data-comment') || '';
                limit.value = btn.getAttribute('data-limit') || '0';
                maxUsers.value = btn.getAttribute('data-max-users') || '0';
                wsSetMode(btn.getAttribute('data-mode') || 'agent');
                if (canAdd) { canAdd.checked = btn.getAttribute('data-can-add') === '1'; }
                wsPermSet(btn.getAttribute('data-perms') || '');
                if (uuid) { uuid.value = btn.getAttribute('data-uuid') || ''; }
                if (uuidGroup) { uuidGroup.style.display = ''; }
            } else {
                title.textContent = WS_TEXT.createTitle;
                id.value = '';
                name.value = '';
                comment.value = '';
                limit.value = '0';
                maxUsers.value = '0';
                wsSetMode('agent');
                if (canAdd) { canAdd.checked = false; }
                wsPermSet('');
                if (uuidGroup) { uuidGroup.style.display = ''; }
                if (uuid) { uuid.value = ''; }
            }
            if (pass) { pass.value = ''; pass.type = 'password'; }
            openModal('adminModal');
            setTimeout(function () { if (window.matchMedia('(min-width: 769px)').matches) { name.focus(); } }, 60);
        };

        window.wsTogglePassword = function () {
            var box = document.getElementById('adminPassword');
            var icon = document.getElementById('adminPasswordIcon');
            if (!box) { return; }
            var hidden = box.type === 'password';
            box.type = hidden ? 'text' : 'password';
            if (icon) { icon.className = hidden ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'; }
        };

        window.wsNewUuid = function () {
            var box = document.getElementById('adminUuid');
            if (!box) { return; }
            var value = '';
            if (window.crypto && window.crypto.randomUUID) {
                value = window.crypto.randomUUID();
            } else {
                value = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                    var r = Math.random() * 16 | 0;
                    var v = c === 'x' ? r : ((r & 0x3) | 0x8);
                    return v.toString(16);
                });
            }
            box.value = value;
        };

        /* --- filters and ordering --- */
        (function wsAdminTools() {
            var tool = document.getElementById('wsFilterTool');
            var btn = document.getElementById('wsFilterBtn');
            var pop = document.getElementById('wsFilterPop');
            var sortTool = document.getElementById('wsSortTool');
            var sortBtn = document.getElementById('wsSortBtn');
            var sortPop = document.getElementById('wsSortPop');
            var chips = document.getElementById('wsChips');
            if (!tool || !pop || !sortTool || !sortPop) { return; }

            var FIELDS = ['ws_mode', 'ws_can_add', 'ws_quota', 'ws_note', 'ws_online'];
            var draft = {};

            function current() {
                return new URLSearchParams(window.location.search);
            }

            function navigate(patch) {
                var params = current();
                Object.keys(patch).forEach(function (key) {
                    var value = patch[key];
                    if (value === null || value === '' || value === 'all') { params.delete(key); }
                    else { params.set(key, value); }
                });
                params.delete('page');
                var query = params.toString();
                window.location.search = query ? '?' + query : '';
            }
            window.wsAdminNavigate = navigate;

            function paint() {
                var params = current();
                FIELDS.forEach(function (field) {
                    var group = pop.querySelector('.ws-pills[data-field="' + field + '"]');
                    if (!group) { return; }
                    var fallback = group.getAttribute('data-default') || 'all';
                    var value = draft[field] !== undefined ? draft[field] : (params.get(field) || fallback);
                    Array.prototype.forEach.call(group.querySelectorAll('.ws-pill'), function (pill) {
                        pill.classList.toggle('active', (pill.getAttribute('data-value') || '') === value);
                    });
                });
            }

            function chipsPaint() {
                if (!chips) { return; }
                var params = current();
                chips.innerHTML = '';
                var any = false;
                FIELDS.forEach(function (field) {
                    var value = params.get(field);
                    if (!value) { return; }
                    var group = pop.querySelector('.ws-pills[data-field="' + field + '"]');
                    var pill = group ? group.querySelector('.ws-pill[data-value="' + value + '"]') : null;
                    var label = pill ? pill.textContent.trim() : value;
                    var chip = document.createElement('span');
                    chip.className = 'ws-chip';
                    chip.textContent = label;
                    var drop = document.createElement('button');
                    drop.type = 'button';
                    drop.className = 'ws-chip-x';
                    drop.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                    drop.addEventListener('click', function () {
                        var patch = {};
                        patch[field] = null;
                        navigate(patch);
                    });
                    chip.appendChild(drop);
                    chips.appendChild(chip);
                    any = true;
                });
                if (params.get('ws_sort')) {
                    var item = sortPop.querySelector('.ws-sort-item[data-sort="' + params.get('ws_sort') + '"]');
                    var chip2 = document.createElement('span');
                    chip2.className = 'ws-chip';
                    chip2.textContent = (item ? item.querySelector('span').textContent.trim() : params.get('ws_sort'));
                    var drop2 = document.createElement('button');
                    drop2.type = 'button';
                    drop2.className = 'ws-chip-x';
                    drop2.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                    drop2.addEventListener('click', function () { navigate({ ws_sort: null, ws_dir: null }); });
                    chip2.appendChild(drop2);
                    chips.appendChild(chip2);
                    any = true;
                }
                chips.hidden = !any;
            }

            function close(which) { which.parentNode.classList.remove('open'); }
            function open(which) { which.parentNode.classList.add('open'); }
            function isOpen(which) { return which.parentNode.classList.contains('open'); }

            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                close(sortPop);
                if (!isOpen(pop)) { open(pop); paint(); } else { close(pop); }
            });
            sortBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                close(pop);
                if (!isOpen(sortPop)) { open(sortPop); } else { close(sortPop); }
            });
            document.addEventListener('click', function (e) {
                if (!tool.contains(e.target)) { close(pop); }
                if (!sortTool.contains(e.target)) { close(sortPop); }
            });
            pop.addEventListener('click', function (e) { e.stopPropagation(); });
            sortPop.addEventListener('click', function (e) { e.stopPropagation(); });

            Array.prototype.forEach.call(pop.querySelectorAll('.ws-pill'), function (pill) {
                pill.addEventListener('click', function () {
                    var group = pill.closest('.ws-pills');
                    draft[group.getAttribute('data-field')] = pill.getAttribute('data-value') || '';
                    paint();
                });
            });

            var apply = pop.querySelector('[data-filter-apply]');
            if (apply) {
                apply.addEventListener('click', function () {
                    var patch = {};
                    FIELDS.forEach(function (field) {
                        if (draft[field] !== undefined) { patch[field] = draft[field]; }
                    });
                    navigate(patch);
                });
            }
            var clear = pop.querySelector('[data-filter-clear]');
            if (clear) {
                clear.addEventListener('click', function () {
                    var patch = {};
                    FIELDS.forEach(function (field) { patch[field] = null; });
                    navigate(patch);
                });
            }

            Array.prototype.forEach.call(sortPop.querySelectorAll('.ws-sort-item'), function (item) {
                item.addEventListener('click', function () {
                    var params = current();
                    var key = item.getAttribute('data-sort');
                    var dir = (params.get('ws_sort') === key && params.get('ws_dir') !== 'desc') ? 'desc' : 'asc';
                    navigate({ ws_sort: key, ws_dir: dir });
                });
            });
            var sortClear = sortPop.querySelector('[data-sort-clear]');
            if (sortClear) {
                sortClear.addEventListener('click', function () { navigate({ ws_sort: null, ws_dir: null }); });
            }

            /* the search box and the pager must keep the chosen filters */
            var form = document.getElementById('wsSearchForm');
            if (form) {
                form.addEventListener('submit', function () {
                    var params = current();
                    FIELDS.concat(['ws_sort', 'ws_dir']).forEach(function (field) {
                        var value = params.get(field);
                        if (!value) { return; }
                        var hidden = document.createElement('input');
                        hidden.type = 'hidden';
                        hidden.name = field;
                        hidden.value = value;
                        form.appendChild(hidden);
                    });
                });
            }

            paint();
            chipsPaint();
        })();

        /* --- the small window with the panel links --- */
        window.wsAdminLinks = function (el, ev) {
            if (ev) { ev.preventDefault(); ev.stopPropagation(); }
            var list = document.getElementById('adminLinksList');
            var who = document.getElementById('adminLinksWho');
            if (!list) { return false; }
            var links = [];
            try { links = JSON.parse(el.getAttribute('data-links') || '[]'); } catch (err) { links = []; }
            if (who) { who.textContent = el.getAttribute('data-name') || ''; }
            list.innerHTML = '';
            if (!links.length) {
                var empty = document.createElement('div');
                empty.className = 'sub-links-empty';
                empty.textContent = WS_TEXT.noLinks;
                list.appendChild(empty);
            }
            links.forEach(function (item) {
                var row = document.createElement('div');
                row.className = 'sub-link-row';

                var copy = document.createElement('button');
                copy.type = 'button';
                copy.className = 'sub-link-btn';
                copy.title = item.link;

                var icon = document.createElement('i');
                icon.className = item.kind === 'cdn' ? 'fa-solid fa-bolt' : 'fa-solid fa-shield-halved';

                var name = document.createElement('span');
                name.className = 'sub-link-name';
                name.setAttribute('dir', 'ltr');
                name.textContent = item.label || item.domain || '';

                copy.appendChild(icon);
                copy.appendChild(name);
                if (item.current) {
                    var badge = document.createElement('span');
                    badge.className = 'sub-link-badge current';
                    badge.textContent = WS_TEXT.current;
                    copy.appendChild(badge);
                }
                copy.addEventListener('click', function () {
                    wsCopyValue(item.link).then(function () { wsCopyDone(null); }).catch(wsCopyFailed);
                });

                var open = document.createElement('a');
                open.className = 'sub-link-open';
                open.href = item.link;
                open.target = '_blank';
                open.rel = 'noopener';
                open.title = WS_TEXT.openTitle;
                open.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i>';

                row.appendChild(copy);
                row.appendChild(open);
                list.appendChild(row);
            });
            openModal('adminLinksModal');
            return false;
        };

        /* --- the mode menu, drawn the way the rest of the panel is --- */
        /* --- the switches of the hand made mode --- */
        window.wsPermBoxes = function () {
            return document.querySelectorAll('#adminPermGroup .perm-box');
        };

        window.wsPermCount = function () {
            var tag = document.getElementById('adminPermCount');
            if (!tag) { return; }
            var all = wsPermBoxes();
            var on = 0;
            Array.prototype.forEach.call(all, function (box) { if (box.checked) { on += 1; } });
            tag.textContent = WS_TEXT.permSelected + ': ' + on + ' / ' + all.length;
        };

        window.wsPermSet = function (list) {
            var wanted = String(list || '').split(',').map(function (part) { return part.trim(); });
            Array.prototype.forEach.call(wsPermBoxes(), function (box) {
                box.checked = wanted.indexOf(box.value) !== -1;
            });
            wsPermCount();
        };

        window.wsPermAll = function (on) {
            Array.prototype.forEach.call(wsPermBoxes(), function (box) { box.checked = !!on; });
            wsPermCount();
        };

        document.addEventListener('change', function (e) {
            if (e.target && e.target.classList && e.target.classList.contains('perm-box')) { wsPermCount(); }
        });

        function wsModeChanged(value) {
            var custom = value === 'custom';
            var board = document.getElementById('adminPermGroup');
            var addGroup = document.getElementById('adminCanAddGroup');
            if (board) { board.style.display = custom ? '' : 'none'; }
            if (addGroup) { addGroup.style.display = custom ? 'none' : ''; }
            if (custom) { wsPermCount(); }
            var canAdd = document.getElementById('adminCanAdd');
            if (!canAdd) { return; }
            if (value === 'super_admin') {
                canAdd.checked = true;
                canAdd.setAttribute('data-locked', '1');
            } else {
                canAdd.removeAttribute('data-locked');
            }
        }

        window.wsSetMode = function (value) {
            var wanted = value || 'agent';
            var sel = document.getElementById('adminMode');
            if (sel) { sel.value = wanted; }
            wsModeChanged(wanted);
        };

        document.addEventListener('change', function (e) {
            if (e.target && e.target.id === 'adminMode') { wsModeChanged(e.target.value); }
        });

        document.addEventListener('change', function (e) {
            var canAdd = document.getElementById('adminCanAdd');
            if (canAdd && e.target === canAdd && canAdd.getAttribute('data-locked') === '1' && !canAdd.checked) {
                canAdd.checked = true;
                if (window.wsToast) { window.wsToast(WS_TEXT.ownerAlways, 'info'); }
            }
        });

        Array.prototype.forEach.call(document.querySelectorAll('.dropdown-container.form-dropdown'), function (box) {
            var trigger = box.querySelector('.dropdown-trigger');
            if (!trigger) { return; }
            var label = trigger.querySelector('span');
            var options = box.querySelectorAll('.dropdown-option');
            trigger.addEventListener('click', function (e) {
                e.stopPropagation();
                Array.prototype.forEach.call(document.querySelectorAll('.dropdown-container.open'), function (other) {
                    if (other !== box) { other.classList.remove('open'); }
                });
                if (!box.classList.contains('open')) {
                    var menu = box.querySelector('.dropdown-menu');
                    var clip = box.closest('.modal-body') || document.documentElement;
                    var tRect = trigger.getBoundingClientRect();
                    var cRect = clip.getBoundingClientRect();
                    var screenH = window.innerHeight || document.documentElement.clientHeight;
                    var floor = Math.min(cRect.bottom, screenH);
                    var ceiling = Math.max(cRect.top, 0);
                    var menuH = menu ? (menu.scrollHeight || menu.offsetHeight || 200) : 200;
                    var below = floor - tRect.bottom;
                    var above = tRect.top - ceiling;
                    if (below < menuH + 16 && above > below) { box.classList.add('dropup'); }
                    else { box.classList.remove('dropup'); }
                }
                box.classList.toggle('open');
            });
            Array.prototype.forEach.call(options, function (option) {
                option.addEventListener('click', function (e) {
                    e.stopPropagation();
                    Array.prototype.forEach.call(options, function (other) { other.classList.remove('selected'); });
                    option.classList.add('selected');
                    if (label) { label.textContent = option.textContent; }
                    box.classList.remove('open');
                    var value = option.getAttribute('data-value');
                    var hidden = box.querySelector('input[type="hidden"]');
                    if (hidden && value !== null) { hidden.value = value; }
                });
            });
        });

        window.addEventListener('click', function () {
            Array.prototype.forEach.call(document.querySelectorAll('.dropdown-container.open'), function (box) {
                box.classList.remove('open');
            });
        });

        /* --- a window closes when you click beside it or press escape --- */
        window.addEventListener('click', function (e) {
            if (e.target && e.target.classList && e.target.classList.contains('modal-overlay')) {
                e.target.classList.remove('show');
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape' && e.keyCode !== 27) { return; }
            Array.prototype.forEach.call(document.querySelectorAll('.modal-overlay.show'), function (box) {
                box.classList.remove('show');
            });
        });
    
