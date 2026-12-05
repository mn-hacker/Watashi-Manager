// watashi v12.3.43dev: a pick shows at once (watashi-ui.js) and is saved on the account
	document.addEventListener('DOMContentLoaded', function () {
		if (!window.wsUI) { return; }
		var WORDS = { saved: "\u5df2\u4fdd\u5b58", busy: "\u6b63\u5728\u4fdd\u5b58\u2026", auto: "\u81ea\u52a8\u4fdd\u5b58",
			failed: "\u66f4\u6539\u5df2\u663e\u793a\uff0c\u4f46\u672a\u80fd\u4fdd\u5b58\u3002" };
		var tiles = document.querySelectorAll('.ps-tile[data-key]');
		var state = document.getElementById('psState');
		var stateText = state ? state.querySelector('span') : null;
		var stateIcon = state ? state.querySelector('i') : null;
		var rest = null;
		function show(kind) {
			if (!state) { return; }
			state.classList.remove('ok', 'busy', 'bad');
			clearTimeout(rest);
			if (kind === 'busy') { state.classList.add('busy'); stateIcon.className = 'fa-solid fa-spinner fa-spin'; stateText.textContent = WORDS.busy; return; }
			if (kind === 'bad') { state.classList.add('bad'); stateIcon.className = 'fa-solid fa-triangle-exclamation'; stateText.textContent = WORDS.failed; return; }
			state.classList.add('ok'); stateIcon.className = 'fa-solid fa-check'; stateText.textContent = WORDS.saved;
			rest = setTimeout(function () { state.classList.remove('ok'); stateIcon.className = 'fa-solid fa-cloud'; stateText.textContent = WORDS.auto; }, 2400);
		}
		function mark() {
			var now = window.wsUI.read();
			tiles.forEach(function (t) { t.setAttribute('aria-checked', now[t.getAttribute('data-key')] === t.getAttribute('data-value') ? 'true' : 'false'); });
		}
		function pick(change) {
			window.wsUI.apply(change);
			mark();
			show('busy');
			window.wsUI.save(change, function (ok, answer) {
				show(ok ? 'ok' : 'bad');
				if (!ok && typeof window.wsToast === 'function') { window.wsToast((answer && answer.msg) || WORDS.failed, 'error'); }
			});
		}
		tiles.forEach(function (t) {
			t.addEventListener('click', function () {
				var change = {};
				change[t.getAttribute('data-key')] = t.getAttribute('data-value');
				pick(change);
			});
		});
		var reset = document.getElementById('psReset');
		if (reset) { reset.addEventListener('click', function () { pick({ mode: 'dark', cursor: 'system', scrollbar: 'auto', motion: 'system', palette: 'violet', direction: 'auto' }); }); }// watashi v12.3.44dev: palette, direction
		// the header switch changes the mode too; keep the tiles honest
		document.addEventListener('ws:theme', mark);
		mark();
	});


/* The user page has no route of its own in the SPA yet: the one link out of
   this page opens the panel's own page at the address it is mounted under.
   Saves go out through wsPost, which already carries a fresh csrf token. */
(function () {
    var go = document.querySelector('[data-ps-userpage]');
    if (!go) { return; }
    if (typeof window.wsApi === 'function') {
        go.setAttribute('href', window.wsApi('userpage/'));
    } else {
        go.setAttribute('href', './userpage/');
    }
})();
