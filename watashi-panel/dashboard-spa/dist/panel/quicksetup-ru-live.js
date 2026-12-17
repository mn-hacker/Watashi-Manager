(function () {
    'use strict';

    var WORDS = {
        show: "\u041f\u043e\u043a\u0430\u0437\u0430\u0442\u044c",
        hide: "\u0421\u043a\u0440\u044b\u0442\u044c",
        copied: "\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u043e",
        failed: "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c",
        on: "\u0412\u043a\u043b",
        off: "\u0412\u044b\u043a\u043b",
        wait: "\u041f\u043e\u0436\u0430\u043b\u0443\u0439\u0441\u0442\u0430, \u043f\u043e\u0434\u043e\u0436\u0434\u0438\u0442\u0435"
    };

    function say(text, kind) {
        if (window.wsToast) { window.wsToast(text, kind || 'ok', 2600); }
    }

    function lift(box, on) {
        var row = box ? box.closest('.qs-row') : null;
        if (!row) { return; }
        if (on) { row.classList.add('qs-up'); } else { row.classList.remove('qs-up'); }
    }

    function shut(except) {
        var all = document.querySelectorAll('.qs-sel.open');
        for (var i = 0; i < all.length; i++) {
            if (all[i] !== except) { all[i].classList.remove('open'); lift(all[i], false); }
        }
    }

    window.qsOpen = function (btn) {
        var box = btn.closest('.qs-sel');
        if (!box) { return; }
        var was = box.classList.contains('open');
        shut(box);
        if (was) { box.classList.remove('open'); lift(box, false); } else { box.classList.add('open'); lift(box, true); }
    };

    window.qsPick = function (op) {
        var box = op.closest('.qs-sel');
        if (!box) { return; }
        var pick = op.getAttribute('data-val');
        var real = box.querySelector('select');
        if (real) {
            real.value = pick;
            real.dispatchEvent(new Event('change', { bubbles: true }));
        }
        var face = box.querySelector('.qs-selbtn span');
        var name = op.querySelector('span');
        if (face && name) { face.textContent = name.textContent; }
        var ops = box.querySelectorAll('.qs-op');
        for (var i = 0; i < ops.length; i++) { ops[i].classList.remove('picked'); }
        op.classList.add('picked');
        box.classList.remove('open');
        lift(box, false);
    };

    window.qsEye = function (btn) {
        var wrap = btn.closest('.qs-inwrap');
        var box = wrap ? wrap.querySelector('input') : null;
        var eye = btn.querySelector('i');
        if (!box) { return; }
        if (box.type === 'password') {
            box.type = 'text';
            btn.title = WORDS.hide;
            if (eye) { eye.className = 'fa-regular fa-eye-slash'; }
        } else {
            box.type = 'password';
            btn.title = WORDS.show;
            if (eye) { eye.className = 'fa-regular fa-eye'; }
        }
        box.focus();
    };

    function hand(text, mark) {
        var done = function () {
            say(WORDS.copied, 'ok');
            if (mark) {
                var was = mark.innerHTML;
                mark.innerHTML = '<i class="fa-solid fa-check"></i>';
                setTimeout(function () { mark.innerHTML = was; }, 1400);
            }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () { say(WORDS.failed, 'bad'); });
            return;
        }
        var pad = document.createElement('textarea');
        pad.value = text;
        pad.setAttribute('readonly', '');
        pad.style.position = 'fixed';
        pad.style.opacity = '0';
        document.body.appendChild(pad);
        pad.select();
        try { document.execCommand('copy'); done(); } catch (err) { say(WORDS.failed, 'bad'); }
        document.body.removeChild(pad);
    }

    window.qsCopy = function (btn) {
        var wrap = btn.closest('.qs-inwrap');
        var box = wrap ? wrap.querySelector('input') : null;
        if (!box || !box.value) { return; }
        hand(box.value, btn);
    };

    window.qsCopyText = function (el) {
        var text = el.getAttribute('data-copy');
        if (!text) { return; }
        hand(text, el.querySelector('.qs-mini') ? null : null);
        say(WORDS.copied, 'ok');
    };

    document.addEventListener('click', function (ev) {
        if (!ev.target.closest('.qs-sel')) { shut(null); }
    });

    document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') { shut(null); }
    });

    document.addEventListener('change', function (ev) {
        var box = ev.target;
        if (!box || box.type !== 'checkbox' || !box.closest('.qs-sw')) { return; }
        var row = box.closest('.qs-row');
        var tag = row ? row.querySelector('.qs-swtx') : null;
        if (!tag) { return; }
        tag.textContent = box.checked ? WORDS.on : WORDS.off;
        if (box.checked) { tag.classList.add('on'); } else { tag.classList.remove('on'); }
    });

    var form = document.getElementById('qsForm');
    if (form) {
        form.addEventListener('submit', function (ev) {
            var who = ev.submitter;
            if (who && who.name === 'qs_back') { return; }
            // the language picked here leads the panel, the profile menu and
            // the account page: keep the shell's picks in step
            try {
                var sel = document.getElementById('qs-admin_lang');
                if (sel && sel.value) {
                    localStorage.setItem('watashi-lang', sel.value);
                    document.cookie = 'watashi_lang=' + sel.value + '; path=/; max-age=31536000; SameSite=Lax';
                }
            } catch (err) { }
            var go = form.querySelector('.qs-go');
            if (!go) { return; }
            go.classList.add('busy');
            go.setAttribute('disabled', 'disabled');
            var tx = go.querySelector('.qs-tx');
            if (tx) { tx.textContent = WORDS.wait; }
        });
    }
})();
