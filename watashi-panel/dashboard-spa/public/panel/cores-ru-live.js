var crUrls = {
    list: wsApi('cores/list'),
    change: wsApi('cores/change'),
    latest: wsApi('cores/latest/NAME')
};
    var crText = {
        busy: "работаю...",
        done: "готово",
        failed: "не получилось",
        checked: "проверено только что",
        none: "не проверено",
        applying: "Применение...",
        nothing: "нет",
        unknownver: "Установлен, версия неизвестна",
        optional: "Не установлен (необязателен)",
        unreachable: "недоступен",
        svcRunning: "работает",
        svcStarting: "запускается",
        svcOff: "выключено намеренно",
        svcDown: "не работает"
    };
    var crPickName = '';

    // watashi v12.2.95: one word for each answer systemd gives.
    function crSvcSay(st) {
        if (st === 'active') { return crText.svcRunning; }
        if (st === 'starting') { return crText.svcStarting; }
        if (st === 'off' || st === 'absent') { return crText.svcOff; }
        return crText.svcDown;
    }

    function crRow(name) {
        return document.querySelector('tr[data-core="' + name + '"]');
    }

    function crBusy(name, busy) {
        var row = crRow(name);
        if (!row) { return; }
        var buttons = row.querySelectorAll('button');
        for (var i = 0; i < buttons.length; i++) { buttons[i].disabled = busy; }
    }

    function crStamp(text) {
        var el = document.getElementById('crStamp');
        if (el) { el.textContent = text; }
    }

    // watashi v12.2.93: this cell carries persian text first, the word for
    // "not checked", so the bidi pass of this panel gives it a right to left
    // direction and it keeps it. a version number dropped in afterwards is
    // then reordered by the browser around its one latin letter: 1.13.0.h10
    // was really being shown as h10.1.13.0, which reads like a version from
    // another project. a version now goes in carrying its own direction; a
    // sentence still goes in as plain text. the installed pill already does
    // this, which is why only this one column was wrong.
    function crVerCell(cell, text, latin) {
        if (!cell) { return; }
        cell.textContent = '';
        if (!latin) {
            cell.textContent = text;
            return;
        }
        var span = document.createElement('span');
        span.setAttribute('dir', 'ltr');
        span.textContent = text;
        cell.appendChild(span);
    }

    function crShowLog(text) {
        var card = document.getElementById('crLogCard');
        var log = document.getElementById('crLog');
        if (!card || !log) { return; }
        log.textContent = text || '';
        card.style.display = text ? '' : 'none';
        if (text) { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    }

    function crPost(url, payload) {
        return fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); });
    }

    function crGet(url) {
        return fetch(url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } }).then(function (r) { return r.json(); });
    }

    function crPaint(cores, counts) {
        if (counts) {
            // the numbers at the top are painted with the table, so a page that
            // refreshes itself cannot show one without the other
            var stat = function (id, value) {
                var el = document.getElementById(id);
                if (el && value !== undefined && value !== null) { el.textContent = value; }
            };
            stat('crCntTotal', counts.total);
            stat('crCntInstalled', counts.installed);
            stat('crCntMissing', counts.missing);
            stat('crCntOptional', counts.optional_missing);
            stat('crCntOff', counts.off_tested);
        }
        if (!cores) { return; }
        for (var i = 0; i < cores.length; i++) {
            var c = cores[i];
            var row = crRow(c.name);
            if (!row) { continue; }
            // watashi v12.2.81: the two cells are found by their own class now.
            // counting columns meant that adding one column would quietly paint
            // the wrong cell. an empty answer also used to keep the old number
            // on screen while the colour said it was gone.
            var cells = row.querySelectorAll('td');
            var instCell = row.querySelector('.cr-inst') || cells[1];
            var svcCell = row.querySelector('.cr-svc') || cells[4];
            var pill = instCell ? instCell.querySelector('.cr-pill') : null;
            if (pill) {
                // watashi v12.2.82: a present binary with no readable version is
                // not the same thing as a missing one
                // watashi v12.2.83: three states, and the pill keeps its own ltr run
                // whenever it is carrying a version number.
                pill.textContent = c.installed ? (c.installed_short || c.installed) : (c.present ? crText.unknownver : (c.optional ? crText.optional : crText.nothing));
                if (c.installed && c.installed_short && c.installed_short !== c.installed) { pill.title = c.installed; }
                pill.className = 'cr-pill ' + (c.installed ? (c.installed !== c.tested ? 'cr-p-warn' : 'cr-p-on') + ' cr-ltr' : ((c.present || c.optional) ? 'cr-p-mut' : 'cr-p-off'));
            }
            var badge = instCell ? instCell.querySelector('.cr-badge') : null;
            if (badge) {
                badge.style.display = c.pre ? '' : 'none';
            }
            var tested = row.querySelector('.cr-num .cr-ltr');
            if (tested) {
                tested.textContent = c.tested_short || c.tested || '-';
                if (c.tested_short && c.tested_short !== c.tested) { tested.title = c.tested; }
            }
            // the folded service line a phone reads instead of the column
            var small = instCell ? instCell.querySelector('.cr-svc-sm') : null;
            if (small) {
                var stw = c.state || (c.active ? 'active' : 'stopped');
                small.textContent = c.unit ? c.unit + ' · ' + crSvcSay(stw) : '';
            }
            var unit = svcCell ? svcCell.querySelector('.cr-pill') : null;
            if (unit && c.unit) {
                // watashi v12.2.95: four answers, not two, and the words beside
                // the pill say which one it is.
                var st = c.state || (c.active ? 'active' : 'stopped');
                unit.className = 'cr-pill cr-ltr ' + (st === 'active' ? 'cr-p-on'
                    : (st === 'starting' ? 'cr-p-warn'
                        : ((st === 'off' || st === 'absent') ? 'cr-p-mut' : 'cr-p-off')));
                unit.title = crSvcSay(st);
                var say = svcCell.querySelector('.cr-svc-say');
                if (say) { say.textContent = st === 'active' ? '' : crSvcSay(st); }
            }
        }
    }

    function crRefresh(loud) {
        if (loud) { crStamp(crText.busy); }
        return crGet(crUrls.list).then(function (data) {
            crPaint(data.cores, data.counts);
            crStamp(loud ? crText.checked : '');
        }).catch(function () { crStamp(crText.unreachable); });
    }

    function crLatest(name) {
        var row = crRow(name);
        var cell = row ? row.querySelector('.cr-latest') : null;
        if (cell) { cell.textContent = crText.busy; }
        return crGet(crUrls.latest.replace('NAME', name)).then(function (data) {
            if (!cell) { return; }
            crVerCell(cell, data.ok ? (data.latest_short || data.latest) : (data.error || crText.unreachable), data.ok);
            if (cell && data.ok && data.latest) { cell.title = data.latest; }
        }).catch(function () { if (cell) { cell.textContent = crText.unreachable; } });
    }

    function crCheckAll() {
        // watashi v12.3.82dev: every core is in the registry now, so the check
        // walks the whole table including the package cores
        var rows = document.querySelectorAll('tr[data-core]');
        var chain = Promise.resolve();
        for (var i = 0; i < rows.length; i++) {
            (function (name) {
                chain = chain.then(function () { return crLatest(name); });
            })(rows[i].getAttribute('data-core'));
        }
        // watashi v12.2.81: the run ended without ever saying so
        return chain.then(function () { crStamp(crText.checked); });
    }

    function crRun(action, name, version) {
        crBusy(name, true);
        crStamp(crText.busy);
        return crPost(crUrls.change, { action: action, name: name, version: version || '' })
            .then(function (data) {
                crBusy(name, false);
                crStamp(data.ok ? crText.done : crText.failed);
                crShowLog(data.log || data.error || '');
                crPaint(data.cores);
                // watashi v12.2.125: only when this core really needs it
                crAskApply(!!data.ok && crNeedsApply(data.cores, name));
            })
            .catch(function () {
                crBusy(name, false);
                crStamp(crText.failed);
            });
    }

    // watashi v12.2.125: does this change still need the settings applied.
    // a core the core manager restarted itself does not, a core with no unit
    // of its own always does, and a unit that is not in use on this server
    // has nothing running to pick the new binary up.
    function crNeedsApply(cores, name) {
        if (!cores) { return false; }
        for (var i = 0; i < cores.length; i++) {
            if (cores[i].name !== name) { continue; }
            var c = cores[i];
            if (!c.unit) { return true; }
            var st = c.state || (c.active ? 'active' : 'stopped');
            return st === 'absent' || st === 'off' || st === 'none';
        }
        return false;
    }

    function crAskApply(show) {
        var card = document.getElementById('crApplyCard');
        if (!card) { return; }
        card.style.display = show ? '' : 'none';
        if (show) { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    }

    function crApplyGo() {
        var btn = document.getElementById('crApplyBtn');
        if (btn) { btn.disabled = true; btn.textContent = crText.applying; }
    }

    function crPick(name) {
        crPickName = name;
        document.getElementById('crVersion').value = '';
        document.getElementById('crShade').classList.add('on');
        document.getElementById('crVersion').focus();
    }

    // watashi v12.2.76: ask the vendor for the newest version and drop it into
    // the same box the admin would have typed by hand. the install path itself
    // is untouched, and it still takes one deliberate press to go ahead.
    function crLatestPick(name) {
        crStamp(crText.busy);
        return crGet(crUrls.latest.replace('NAME', name)).then(function (data) {
            var row = crRow(name);
            var cell = row ? row.querySelector('.cr-latest') : null;
            if (cell) {
                crVerCell(cell, data.ok ? (data.latest_short || data.latest) : (data.error || crText.unreachable), data.ok);
                if (data.ok && data.latest) { cell.title = data.latest; }
            }
            if (!data.ok || !data.latest) { crStamp(crText.failed); return; }
            crStamp(crText.checked);
            crPick(name);
            document.getElementById('crVersion').value = data.latest;
        }).catch(function () { crStamp(crText.failed); });
    }

    // watashi v12.2.82: the only way to a test build, and nothing happens
    // until the box is filled and install is pressed after it.
    function crFillPre() {
        if (!crPickName) { return; }
        var box = document.getElementById('crVersion');
        var btn = document.getElementById('crModPre');
        if (btn) { btn.disabled = true; }
        crStamp(crText.busy);
        return crGet(crUrls.latest.replace('NAME', crPickName) + '?channel=pre').then(function (data) {
            if (btn) { btn.disabled = false; }
            if (!data.ok || !data.latest) { crStamp(crText.failed); return; }
            if (box) { box.value = data.latest; }
            crStamp(crText.checked);
        }).catch(function () {
            if (btn) { btn.disabled = false; }
            crStamp(crText.failed);
        });
    }

    function crClose() {
        document.getElementById('crShade').classList.remove('on');
    }

    function crPickGo() {
        var version = document.getElementById('crVersion').value.trim();
        if (!version) { return; }
        crClose();
        crRun('install', crPickName, version);
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { crClose(); }
    });


/* The core page keeps working when it is mounted in the SPA: the table asks
   for the installed versions and the service states on its own, and the apply
   form gets the mounted panel's address and a fresh csrf token. */
(function () {
    if (typeof window.wsApi !== 'function') {
        return;
    }

    var form = document.getElementById('crApplyForm');
    if (form) {
        form.action = wsApi('actions/apply_configs');
        if (typeof window.wsCsrf === 'function') {
            window.wsCsrf().then(function (token) {
                var field = form.querySelector('input[name="csrf_token"]');
                if (field) { field.value = token; }
            }).catch(function () {});
        }
    }

    if (typeof crRefresh === 'function') {
        crRefresh(false);
    }
})();
