// watashi v12.2.130aq: the page only reads, so the script only copies,
	// folds and filters. Nothing here calls the panel.
	(function () {
		var TXT = {
			copied: "\u06a9\u067e\u06cc \u0634\u062f",
			failed: "\u06a9\u067e\u06cc \u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f\u060c \u0644\u0637\u0641\u0627\u064b \u062f\u0633\u062a\u06cc \u06a9\u067e\u06cc \u06a9\u0646\u06cc\u062f"
		};
		var MASK = '••••••••-••••-••••-••••-••••••••••••';

		function copyText(text) {
			if (!text) { return Promise.reject(); }
			if (navigator.clipboard && navigator.clipboard.writeText) {
				return navigator.clipboard.writeText(text);
			}
			return new Promise(function (done, fail) {
				try {
					var pad = document.createElement('textarea');
					pad.value = text;
					pad.setAttribute('readonly', 'readonly');
					pad.style.position = 'fixed';
					pad.style.opacity = '0';
					document.body.appendChild(pad);
					pad.select();
					var won = document.execCommand('copy');
					document.body.removeChild(pad);
					won ? done() : fail();
				} catch (e) { fail(); }
			});
		}

		function say(msg, bad) {
			if (window.wsToast) { window.wsToast(msg, bad ? 'error' : 'success'); }
		}

		function textOf(id) {
			var box = document.getElementById(id);
			if (!box) { return ''; }
			if (id === 'ab-key') { return box.getAttribute('data-real') || ''; }
			return box.textContent || '';
		}

		function sift() {
			var box = document.getElementById('ab-q');
			var want = box ? box.value.trim().toLowerCase() : '';
			var pill = document.querySelector('.ab-pill.on');
			var group = pill ? (pill.getAttribute('data-group') || '') : '';
			var only = document.getElementById('ab-only');
			var mine = !!(only && only.checked);
			var alive = 0;
			document.querySelectorAll('.ab-group').forEach(function (card) {
				var here = 0;
				card.querySelectorAll('.ab-row').forEach(function (row) {
					var hay = row.getAttribute('data-find') || '';
					var ok = (!want || hay.indexOf(want) >= 0)
						&& (!group || row.getAttribute('data-group') === group)
						&& (!mine || row.getAttribute('data-mine') === '1');
					row.classList.toggle('ab-hide', !ok);
					if (ok) { here += 1; }
				});
				card.classList.toggle('ab-hide', here === 0);
				alive += here;
			});
			var none = document.getElementById('ab-none');
			if (none) { none.style.display = alive === 0 ? 'block' : 'none'; }
		}

		document.addEventListener('click', function (e) {
			var hit = function (sel) { return e.target.closest ? e.target.closest(sel) : null; };

			var eye = hit('#ab-eye');
			if (eye) {
				var key = document.getElementById('ab-key');
				if (!key) { return; }
				var open = key.textContent !== MASK;
				key.textContent = open ? MASK : (key.getAttribute('data-real') || '');
				eye.innerHTML = open
					? '<i class="fa-solid fa-eye"></i>'
					: '<i class="fa-solid fa-eye-slash"></i>';
				return;
			}

			var cp = hit('[data-copy]');
			if (cp) {
				copyText(textOf(cp.getAttribute('data-copy'))).then(function () {
					cp.classList.add('ok');
					setTimeout(function () { cp.classList.remove('ok'); }, 1300);
					say(TXT.copied, false);
				}, function () { say(TXT.failed, true); });
				return;
			}

			var pill = hit('.ab-pill');
			if (pill) {
				document.querySelectorAll('.ab-pill').forEach(function (one) { one.classList.remove('on'); });
				pill.classList.add('on');
				sift();
				return;
			}

			var head = hit('.ab-row-h');
			if (head && head.parentElement) { head.parentElement.classList.toggle('open'); }
		});

		var q = document.getElementById('ab-q');
		if (q) { q.addEventListener('input', sift); }
		var only = document.getElementById('ab-only');
		if (only) { only.addEventListener('change', sift); }
		var top = document.getElementById('ab-key-copy');
		if (top) {
			top.addEventListener('click', function () {
				copyText(textOf('ab-key')).then(function () { say(TXT.copied, false); },
					function () { say(TXT.failed, true); });
			});
		}
	})();


	(function () {
		var ADV = {
			list: wsApi('advkeys/list'),
			create: wsApi('advkeys/create'),
			revoke: wsApi('advkeys/revoke'),
			toggle: wsApi('advkeys/toggle'),
			csrf: "",
			done: "\u0627\u0646\u062c\u0627\u0645 \u0634\u062f",
			pauseWord: "\u062a\u0648\u0642\u0641",
			resumeWord: "\u0627\u062f\u0627\u0645\u0647",
			revokeWord: "\u0628\u0627\u0637\u0644 \u06a9\u0631\u062f\u0646",
			expiredWord: "\u0645\u0646\u0642\u0636\u06cc",
			pausedWord: "\u0645\u062a\u0648\u0642\u0641",
			neverWord: "\u0628\u062f\u0648\u0646 \u0627\u0646\u0642\u0636\u0627",
			expiresWord: "\u0627\u0646\u0642\u0636\u0627:",
			lastUsedWord: "\u0622\u062e\u0631\u06cc\u0646 \u0627\u0633\u062a\u0641\u0627\u062f\u0647:",
			maxDays: 3650,
			scopes: {
				"read": "\u062e\u0648\u0627\u0646\u062f\u0646","write": "\u0646\u0648\u0634\u062a\u0646","panel": "\u067e\u0646\u0644","users": "\u06a9\u0627\u0631\u0628\u0631\u0627\u0646","admins": "\u0627\u062f\u0645\u06cc\u0646 \u0647\u0627","configs": "\u06a9\u0627\u0646\u0641\u06cc\u06af\u200c\u0647\u0627","logs": "\u0644\u0627\u06af\u200c\u0647\u0627","messages": "\u067e\u06cc\u0627\u0645\u200c\u0647\u0627","monitoring": "\u0645\u0627\u0646\u06cc\u062a\u0648\u0631\u06cc\u0646\u06af","inbounds": "\u0627\u06cc\u0646\u0628\u0627\u0646\u062f\u0647\u0627","outbounds": "\u0627\u0648\u062a\u0628\u0627\u0646\u062f\u0647\u0627","routing": "\u0645\u0633\u06cc\u0631\u06cc\u0627\u0628\u06cc","tunnels": "\u062a\u0648\u0646\u0644\u200c\u0647\u0627","advkeys": "\u06a9\u0644\u06cc\u062f\u0647\u0627\u06cc API",
			}
		};
		var listEl = document.getElementById('abAdvList');
		var onceEl = document.getElementById('abAdvOnce');
		var tokenEl = document.getElementById('abAdvToken');
		if (!listEl) { return; }

		function say(msg, bad) {
			if (window.wsToast) { window.wsToast(msg, bad ? 'error' : 'success'); }
		}
		function call(url, body) {
			var opts = { method: body ? 'POST' : 'GET', credentials: 'same-origin',
				headers: { 'Accept': 'application/json', 'X-CSRFToken': ADV.csrf } };
			if (body) {
				opts.headers['Content-Type'] = 'application/json';
				opts.body = JSON.stringify(body);
			}
			return fetch(url, opts).then(function (res) {
				return res.json().catch(function () { return {}; }).then(function (data) {
					if (!res.ok || data.ok === false) {
						var err = (data.errors && data.errors[0]) || data.message || 'Error';
						throw new Error(err);
					}
					return data;
				});
			});
		}
		function fmtDate(v) {
			if (!v) { return ''; }
			var s = String(v);
			if (!/[zZ]$|[+-]\d\d:?\d\d$/.test(s)) { s += 'Z'; }
			var d = new Date(s);
			if (isNaN(d.getTime())) { return String(v); }
			try {
				return d.toLocaleString(document.documentElement.lang || undefined, {
					year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
				});
			} catch (e) {
				return d.toISOString().slice(0, 16).replace('T', ' ');
			}
		}
		function rowHtml(k) {
			var scopes = (k.scopes || []).map(function (s) { return ADV.scopes[s] || s; }).join(', ') || '—';
			var badges = '';
			if (k.expired) {
				badges += '<span class="ab-adv-badge expired">' + esc(ADV.expiredWord) + '</span>';
			} else if (!k.enable) {
				badges += '<span class="ab-adv-badge paused">' + esc(ADV.pausedWord) + '</span>';
			}
			var exp = k.expires_at ? (ADV.expiresWord + ' ' + fmtDate(k.expires_at)) : ADV.neverWord;
			var used = k.last_used_at ? (' · ' + ADV.lastUsedWord + ' ' + fmtDate(k.last_used_at)) : '';
			var act = '';
			if (!k.expired) {
				act += '<button type="button" class="ab-adv-btn" data-adv-toggle="' + k.id + '">'
					+ esc(k.enable ? ADV.pauseWord : ADV.resumeWord) + '</button>';
			}
			act += '<button type="button" class="ab-adv-btn bad" data-adv-revoke="' + k.id + '">'
				+ esc(ADV.revokeWord) + '</button>';
			return '<div class="ab-adv-row ' + ((k.enable && !k.expired) ? '' : 'off') + '">'
				+ '<div><b>' + esc(k.name) + '</b> <code class="ab-mono">' + esc(k.prefix || '') + '</code>' + badges + '<br>'
				+ '<small>' + esc(scopes) + ' · ' + esc(exp) + esc(used) + '</small></div>'
				+ '<span class="ab-adv-act">' + act + '</span></div>';
		}
		function esc(s) {
			return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
				return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
			});
		}
		function paint(list) {
			if (!list || !list.length) {
				listEl.innerHTML = '<div class="ab-adv-empty">هنوز کلید پیشرفته‌ای ساخته نشده.</div>';
				return;
			}
			listEl.innerHTML = list.map(rowHtml).join('');
		}
		function load() {
			call(ADV.list).then(function (data) { paint(data.keys || []); })
				.catch(function (err) {
					listEl.innerHTML = '<div class="ab-adv-empty">' + esc(err.message || 'Error') + '</div>';
				});
		}
		var daysEl = document.getElementById('abAdvDays');
		var whenEl = document.getElementById('abAdvWhen');
		function paintWhen() {
			if (!whenEl || !daysEl) { return; }
			var d = parseInt(daysEl.value || '0', 10);
			if (!isFinite(d) || d <= 0) { whenEl.textContent = ADV.neverWord; return; }
			var end = new Date(Date.now() + Math.min(d, ADV.maxDays) * 86400000);
			whenEl.textContent = ADV.expiresWord + ' ' + fmtDate(end.toISOString());
		}
		if (daysEl) { daysEl.addEventListener('input', paintWhen); paintWhen(); }
		var make = document.getElementById('abAdvMake');
		if (make) {
			make.addEventListener('click', function () {
				var name = (document.getElementById('abAdvName') || {}).value || '';
				var rawDays = (daysEl || {}).value;
				var days = parseInt(rawDays || '0', 10);
				if (!isFinite(days)) { days = 0; }
				var scopes = [];
				document.querySelectorAll('.ab-adv-scope input:checked').forEach(function (c) { scopes.push(c.value); });
				call(ADV.create, { name: name.trim(), scopes: scopes, days: days }).then(function (data) {
					tokenEl.textContent = data.token || '';
					onceEl.hidden = false;
					(document.getElementById('abAdvName')).value = '';
					if (daysEl) { daysEl.value = '0'; paintWhen(); }
					say(data.message || ADV.done, false);
					load();
				}).catch(function (err) { say(err.message, true); });
			});
		}
		var cp = document.getElementById('abAdvCopy');
		if (cp) {
			cp.addEventListener('click', function () {
				var text = tokenEl.textContent || '';
				if (navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(text).then(function () { say(ADV.done, false); });
				}
			});
		}
		listEl.addEventListener('click', function (e) {
			var t = e.target.closest ? e.target.closest('[data-adv-toggle],[data-adv-revoke]') : null;
			if (!t) { return; }
			if (t.hasAttribute('data-adv-revoke')) {
				call(ADV.revoke, { id: parseInt(t.getAttribute('data-adv-revoke'), 10) })
					.then(function (data) { say(data.message || ADV.done, false); load(); })
					.catch(function (err) { say(err.message, true); });
			} else {
				call(ADV.toggle, { id: parseInt(t.getAttribute('data-adv-toggle'), 10) })
					.then(function (data) { say(data.message || ADV.done, false); load(); })
					.catch(function (err) { say(err.message, true); });
			}
		});
		load();
	})();

/* spa only: the fragment is one static file for every panel, so the address
   and the key it was drawn with are placeholders. The panel answers the real
   ones; until it does, the page shows them as unfinished. */
(function () {
	var ROOT = 'https://YOUR-PANEL-HOST/proxy-path';
	var PLACE = '{YOUR-API-KEY}';
	function paint(f) {
		var root = String(f.root || '').replace(/\/+$/, '');
		var key = String(f.key || '');
		var base = document.getElementById('ab-base');
		var ubase = document.getElementById('ab-ubase');
		var keyel = document.getElementById('ab-key');
		var mode = document.getElementById('ab-mode');
		if (base && f.admin_base) base.textContent = f.admin_base;
		if (ubase && f.user_base) ubase.textContent = f.user_base;
		if (keyel && key) keyel.setAttribute('data-real', key);
		if (mode && f.mode_word) mode.textContent = f.mode_word;
		document.querySelectorAll('[data-ws-href]').forEach(function (a) {
			if (typeof wsPanelApi === 'function') {
				a.setAttribute('href', wsPanelApi(a.getAttribute('data-ws-href')));
			}
		});
		document.querySelectorAll('.ab-pre').forEach(function (pre) {
			var text = pre.textContent;
			if (root) text = text.split(ROOT).join(root);
			if (key) text = text.split(PLACE).join(key);
			if (text !== pre.textContent) pre.textContent = text;
		});
		if (f.mine && f.total) {
			var mine = {};
			f.mine.forEach(function (one) { mine[one] = 1; });
			document.querySelectorAll('.ab-row[data-key]').forEach(function (row) {
				row.setAttribute('data-mine', mine[row.getAttribute('data-key')] ? '1' : '0');
			});
			var count = document.getElementById('ab-mine-n');
			if (count) count.textContent = '(' + f.mine.length + '/' + f.total + ')';
		}
	}
	function ask() {
		if (typeof wsApi !== 'function') return;
		fetch(wsApi('api-guide/facts/'), { credentials: 'same-origin',
			headers: { 'Accept': 'application/json' } })
			.then(function (res) { return res.ok ? res.json() : null; })
			.then(function (f) { if (f) paint(f); })
			.catch(function () {});
	}
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', ask);
	} else {
		ask();
	}
})();
