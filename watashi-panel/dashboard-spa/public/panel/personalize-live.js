// watashi v12.3.43dev: a pick shows at once (watashi-ui.js) and is saved on the account
	document.addEventListener('DOMContentLoaded', function () {
		if (!window.wsUI) { return; }
		var WORDS = { saved: "\u0630\u062e\u06cc\u0631\u0647 \u0634\u062f", busy: "\u062f\u0631 \u062d\u0627\u0644 \u0630\u062e\u06cc\u0631\u0647...", auto: "\u062e\u0648\u062f\u06a9\u0627\u0631 \u0630\u062e\u06cc\u0631\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f",
			failed: "\u062a\u063a\u06cc\u06cc\u0631 \u0627\u0639\u0645\u0627\u0644 \u0634\u062f\u060c \u0648\u0644\u06cc \u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f." };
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
