(function () {
	var W = {
		notConnected: "\u5c1a\u672a\u8fde\u63a5",
		connected: "\u5df2\u8fde\u63a5",
		failed: "\u64cd\u4f5c\u672a\u6210\u529f\u3002",
		saved: "\u5df2\u4fdd\u5b58\u3002",
		disconnected: "\u5df2\u65ad\u5f00\u8fde\u63a5\u3002",
		sendOk: "\u6d88\u606f\u5df2\u53d1\u9001\u3002",
		loading: "\u52a0\u8f7d\u4e2d...",
		noUsers: "\u672a\u627e\u5230\u7528\u6237\u3002",
		noPanels: "\u6682\u65e0\u9762\u677f\u3002",
		noProducts: "\u8fd8\u6ca1\u6709\u4ea7\u54c1\u3002",
		noOrders: "\u8fd8\u6ca1\u6709\u8ba2\u5355\u3002",
		noPayments: "\u8fd8\u6ca1\u6709\u4ed8\u6b3e\u3002",
		noDiscounts: "\u8fd8\u6ca1\u6709\u6298\u6263\u3002",
		needBoth: "\u8bf7\u8f93\u5165\u4f1a\u8bdd ID \u548c\u6d88\u606f\u5185\u5bb9\u3002",
		connectedFirst: "\u8bf7\u5148\u8fde\u63a5\u673a\u5668\u4eba\u3002",
		installedOff: "\u5df2\u5b89\u88c5\u5728\u6b64\u670d\u52a1\u5668\uff08\u5df2\u505c\u6b62\uff09",
		installedOn: "\u5df2\u5b89\u88c5\u5e76\u5728\u6b64\u670d\u52a1\u5668\u4e0a\u8fd0\u884c",
		notInstalled: "\u672a\u5b89\u88c5\u5728\u6b64\u670d\u52a1\u5668",
		removed: "\u5df2\u79fb\u9664\u3002",
		ok: "\u5b8c\u6210\u3002"
	};
	var CSRF = "";
	function $(id) { return document.getElementById(id); }
	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
		});
	}
	function post(url, body) {
		var opts = {
			method: 'POST', credentials: 'same-origin',
			headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch', 'Accept': 'application/json', 'X-CSRFToken': CSRF },
			body: JSON.stringify(body || {})
		};
		var run = window.wsPost ? window.wsPost(url, opts) : fetch(url, opts);
		return run.then(function (res) { return res.json().catch(function () { return {}; }); });
	}
	function get(url) {
		return fetch(url, { credentials: 'same-origin', headers: { 'Accept': 'application/json', 'X-Requested-With': 'fetch' } })
			.then(function (res) { return res.json().catch(function () { return {}; }); });
	}
	function note(el, text, kind) { el.textContent = text || ''; el.className = 'bt-note' + (kind ? ' ' + kind : ''); }
	function connected() { return !!window.__btConnected; }
	function act(name, extra) {
		var body = extra || {};
		body.action = name;
		return post(wsApi('bot/action'), body);
	}
	function msgOf(r, fallback) {
		if (!r) { return fallback || W.failed; }
		if (r.ok === false && !r.status) { return r.msg || fallback || W.failed; }
		if (r.status === false) { return r.msg || fallback || W.failed; }
		return (r.msg && r.msg !== 'ok' && r.msg !== 'Done' && r.msg !== 'Saved') ? r.msg : (fallback || W.ok);
	}
	function good(r) { return !!r && (r.ok === true || r.status === true); }
	function objOf(r) { return (r && (r.obj || r)) || {}; }

	function setPill(on, bad) {
		var pill = $('btPillTop');
		pill.className = 'bt-pill' + (on ? ' on' : (bad ? ' bad' : ''));
		pill.querySelector('span').textContent = on ? W.connected : W.notConnected;
	}
	function showManage(on) {
		$('btManage').classList.toggle('bt-hidden', !on);
		$('btInstallCard').classList.toggle('bt-hidden', on);
	}
	function drawLocal(local, state) {
		var pill = $('btLocalPill');
		if (local && local.installed) {
			pill.className = 'bt-pill' + (local.running ? ' on' : ' bad');
			pill.querySelector('span').textContent = local.running ? W.installedOn : W.installedOff;
			$('btUninstall').classList.remove('bt-hidden');
			note($('btLocalNote'), local.dir + (local.port ? ' :' + local.port : ''), '');
		} else {
			pill.className = 'bt-pill';
			pill.querySelector('span').textContent = W.notInstalled;
			$('btUninstall').classList.add('bt-hidden');
		}
	}
	function fillState(s) {
		if (!s) { return; }
		window.__btConnected = !!s.token_set;
		$('btUrl').value = s.url || '';
		$('btToken2').value = '';
		if (s.token_set) {
			$('btToken2').placeholder = s.token_hint || '••••••••';
			$('btTokenHint').textContent = "\u5df2\u4fdd\u5b58\u4ee4\u724c";
			$('btOff').classList.remove('bt-hidden');
		} else {
			$('btOff').classList.add('bt-hidden');
		}
		setPill(!!s.token_set, false);
		showManage(!!s.token_set);
		if (s.token_set) { loadAll(); }
	}

	function drawStatus(r) {
		var o = objOf(r), c = o.counts || {}, b = o.bot || {};
		$('btUsers').textContent = c.users != null ? c.users : '—';
		$('btPanelsCount').textContent = c.panels != null ? c.panels : '—';
		$('btProductsCount').textContent = c.products != null ? c.products : '—';
		$('btServices').textContent = c.services != null ? c.services : '—';
		$('btPayPending').textContent = c.payments_pending != null ? c.payments_pending : '—';
		$('btDiscountCount').textContent = c.discounts != null ? c.discounts : '—';
		$('btAdminCount').textContent = c.admins != null ? c.admins : '—';
		$('btVersion').textContent = o.version || '—';
		$('btAccount').textContent = b.username ? '@' + b.username : (b.first_name || '—');
		$('btTime').textContent = o.time || '—';
		note($('btStatusNote'), good(r) ? '' : msgOf(r), good(r) ? '' : 'bad');
	}

	function loadStatus() { act('status', {}).then(drawStatus); }

	function loadUsers() {
		note($('btUsersNote'), W.loading, '');
		act('users', { search: $('btUserSearch').value.trim(), limit: 50 }).then(function (r) {
			var rows = objOf(r).users || [], body = $('btUsersBody');
			if (!good(r) || !rows.length) {
				body.innerHTML = '<tr><td colspan="6" class="bt-empty">' + esc(good(r) ? W.noUsers : msgOf(r)) + '</td></tr>';
				note($('btUsersNote'), '', ''); return;
			}
			body.innerHTML = rows.map(function (u) {
				return '<tr><td>' + esc(u.id) + '</td><td>' + esc(u.username || '—') + '</td><td dir="ltr">' + esc(u.number || '—') + '</td><td>' + esc(u.Balance) + '</td><td><span class="bt-badge">' + esc(u.User_Status || '—') + '</span></td><td><div class="bt-row-actions">' +
					'<button type="button" class="bt-btn small" data-uact="balance" data-id="' + esc(u.id) + '">' + esc("\u4f59\u989d") + '</button>' +
					'<button type="button" class="bt-btn small" data-uact="' + (u.User_Status === 'block' ? 'active' : 'block') + '" data-id="' + esc(u.id) + '">' + esc(u.User_Status === 'block' ? "\u89e3\u5c01" : "\u5c01\u7981") + '</button>' +
					'<button type="button" class="bt-btn small" data-uact="message" data-id="' + esc(u.id) + '">' + esc("\u6d88\u606f") + '</button>' +
					'</div></td></tr>';
			}).join('');
			note($('btUsersNote'), '', '');
		});
	}

	function loadProducts() {
		act('products', {}).then(function (r) {
			var rows = objOf(r).products || [], body = $('btProductsBody');
			window.__btProducts = rows;
			if (!good(r) || !rows.length) {
				body.innerHTML = '<tr><td colspan="8" class="bt-empty">' + esc(good(r) ? W.noProducts : msgOf(r)) + '</td></tr>'; return;
			}
			body.innerHTML = rows.map(function (p) {
				return '<tr><td>' + esc(p.id) + '</td><td>' + esc(p.name_product) + '</td><td>' + esc(p.price_product) + '</td><td>' + esc(p.Volume_constraint) + '</td><td dir="ltr">' + esc(p.Location) + '</td><td>' + esc(p.Service_time) + '</td><td>' + esc(p.status) + '</td><td><div class="bt-row-actions">' +
					'<button type="button" class="bt-btn small" data-pedit="' + esc(p.id) + '">' + esc("\u7f16\u8f91") + '</button>' +
					'<button type="button" class="bt-btn small danger" data-pdel="' + esc(p.id) + '">' + esc("\u5220\u9664") + '</button></div></td></tr>';
			}).join('');
		});
	}

	function loadInvoices() {
		act('invoices', { search: $('btInvSearch').value.trim(), limit: 50 }).then(function (r) {
			var rows = objOf(r).invoices || [], body = $('btInvoicesBody');
			if (!good(r) || !rows.length) {
				body.innerHTML = '<tr><td colspan="8" class="bt-empty">' + esc(good(r) ? W.noOrders : msgOf(r)) + '</td></tr>'; return;
			}
			body.innerHTML = rows.map(function (v) {
				return '<tr><td>' + esc(v.id_invoice) + '</td><td>' + esc(v.username || v.id_user) + '</td><td>' + esc(v.name_product) + '</td><td>' + esc(v.price_product) + '</td><td>' + esc(v.Volume) + '</td><td dir="ltr">' + esc(v.Service_location) + '</td><td>' + esc(v.time_sell) + '</td><td><button type="button" class="bt-btn small danger" data-invdel="' + esc(v.id_invoice) + '">' + esc("\u5220\u9664") + '</button></td></tr>';
			}).join('');
		});
	}

	function loadPayments() {
		act('payments', { status: $('btPayStatus').value.trim(), limit: 50 }).then(function (r) {
			var rows = objOf(r).payments || [], body = $('btPaymentsBody');
			if (!good(r) || !rows.length) {
				body.innerHTML = '<tr><td colspan="7" class="bt-empty">' + esc(good(r) ? W.noPayments : msgOf(r)) + '</td></tr>'; return;
			}
			body.innerHTML = rows.map(function (p) {
				return '<tr><td>' + esc(p.id) + '</td><td>' + esc(p.id_user) + '</td><td>' + esc(p.id_order || '—') + '</td><td>' + esc(p.price) + '</td><td>' + esc(p.Payment_Method) + '</td><td>' + esc(p.payment_Status) + '</td><td>' + esc(p.time) + '</td></tr>';
			}).join('');
		});
	}

	function loadDiscounts() {
		act('discounts', {}).then(function (r) {
			var rows = objOf(r).discounts || [], body = $('btDiscountsBody');
			window.__btDiscounts = rows;
			if (!good(r) || !rows.length) {
				body.innerHTML = '<tr><td colspan="6" class="bt-empty">' + esc(good(r) ? W.noDiscounts : msgOf(r)) + '</td></tr>'; return;
			}
			body.innerHTML = rows.map(function (d) {
				return '<tr><td>' + esc(d.id) + '</td><td>' + esc(d.code) + '</td><td>' + esc(d.price) + '</td><td>' + esc(d.limituse) + '</td><td>' + esc(d.limitused) + '</td><td><div class="bt-row-actions">' +
					'<button type="button" class="bt-btn small" data-dedit="' + esc(d.id) + '">' + esc("\u7f16\u8f91") + '</button>' +
					'<button type="button" class="bt-btn small danger" data-ddel="' + esc(d.id) + '">' + esc("\u5220\u9664") + '</button></div></td></tr>';
			}).join('');
		});
	}

	function loadPanels() {
		act('panels', {}).then(function (r) {
			var rows = objOf(r).panels || [], body = $('btPanelsBody');
			window.__btPanels = rows;
			if (!good(r) || !rows.length) {
				body.innerHTML = '<tr><td colspan="7" class="bt-empty">' + esc(good(r) ? W.noPanels : msgOf(r)) + '</td></tr>'; return;
			}
			body.innerHTML = rows.map(function (p) {
				return '<tr><td>' + esc(p.id) + '</td><td>' + esc(p.name_panel) + '</td><td>' + esc(p.type) + '</td><td class="bt-url" dir="ltr">' + esc(p.url_panel) + '</td><td>' + esc(p.status) + '</td><td>' + esc(p.api_key_hint) + '</td><td><div class="bt-row-actions">' +
					'<button type="button" class="bt-btn small" data-medit="' + esc(p.id) + '">' + esc("\u7f16\u8f91") + '</button>' +
					'<button type="button" class="bt-btn small danger" data-mdel="' + esc(p.id) + '">' + esc("\u5220\u9664") + '</button></div></td></tr>';
			}).join('');
		});
	}

	var skipSettings = { id: 1 };
	function loadSettings() {
		act('settings', {}).then(function (r) {
			var s = objOf(r).settings || {}, form = $('btSettingsForm'), keys = Object.keys(s);
			if (!good(r) || !keys.length) {
				form.innerHTML = '<div class="bt-empty bt-field full">' + esc(good(r) ? "\u672a\u627e\u5230\u8bbe\u7f6e\u3002" : msgOf(r)) + '</div>'; return;
			}
			form.innerHTML = keys.filter(function (k) { return !skipSettings[k]; }).map(function (k) {
				var v = s[k] == null ? '' : String(s[k]);
				return '<div class="bt-field"><label dir="ltr">' + esc(k) + '</label><input type="text" data-skey="' + esc(k) + '" value="' + esc(v) + '"' + (v.length > 60 ? ' dir="ltr"' : '') + '></div>';
			}).join('');
		});
	}

	function loadAll() {
		loadStatus(); loadUsers(); loadProducts(); loadInvoices(); loadPayments(); loadDiscounts(); loadPanels(); loadSettings();
	}

	function installCommon(prefix) {
		return {
			bot_token: $(prefix + 'Token').value.trim(),
			admin_id: $(prefix + 'AdminId').value.trim(),
			public_url: $(prefix + 'PublicUrl').value.trim()
		};
	}
	function runInstall(mode, payload, btn, noteEl) {
		if (btn) { btn.disabled = true; }
		note(noteEl, W.loading, '');
		post(wsApi('bot/install'), payload).then(function (r) {
			if (btn) { btn.disabled = false; }
			if (good(r)) {
				note(noteEl, r.msg || W.ok, 'ok');
				if (r.state) { fillState(r.state); }
				if (r.local) { drawLocal(r.local, r.state); }
				if (r.warnings && r.warnings.length) { note(noteEl, r.msg + ' — ' + r.warnings.join(' ; '), 'ok'); }
				loadStatus();
			} else {
				note(noteEl, msgOf(r), 'bad');
			}
		}).catch(function () { if (btn) { btn.disabled = false; } note(noteEl, W.failed, 'bad'); });
	}

	$('btInstallLocal').addEventListener('click', function () {
		var p = installCommon('bt');
		p.mode = 'local';
		p.install_dir = $('btInstallDir').value.trim();
		p.web_port = $('btWebPort').value.trim();
		p.db_host = $('btDbHost').value.trim(); p.db_name = $('btDbName').value.trim();
		p.db_user = $('btDbUser').value.trim(); p.db_pass = $('btDbPass').value;
		runInstall('local', p, this, $('btLocalNote'));
	});
	$('btInstallSsh').addEventListener('click', function () {
		var p = installCommon('btSsh');
		p.mode = 'ssh';
		p.ssh_host = $('btSshHost').value.trim(); p.ssh_port = $('btSshPort').value.trim();
		p.ssh_user = $('btSshUser').value.trim(); p.ssh_pass = $('btSshPass').value; p.ssh_key = $('btSshKey').value.trim();
		p.install_dir = $('btSshDir').value.trim(); p.web_port = $('btSshWebPort').value.trim();
		p.db_host = $('btSshDbHost').value.trim(); p.db_name = $('btSshDbName').value.trim();
		p.db_user = $('btSshDbUser').value.trim(); p.db_pass = $('btSshDbPass').value;
		runInstall('ssh', p, this, $('btSshNote'));
	});
	$('btInstallFtp').addEventListener('click', function () {
		var p = installCommon('btFtp');
		p.mode = 'ftp';
		p.ftp_host = $('btFtpHost').value.trim(); p.ftp_port = $('btFtpPort').value.trim();
		p.ftp_user = $('btFtpUser').value.trim(); p.ftp_pass = $('btFtpPass').value; p.ftp_dir = $('btFtpDir').value.trim();
		p.db_host = $('btFtpDbHost').value.trim(); p.db_name = $('btFtpDbName').value.trim();
		p.db_user = $('btFtpDbUser').value.trim(); p.db_pass = $('btFtpDbPass').value;
		runInstall('ftp', p, this, $('btFtpNote'));
	});
	$('btUninstall').addEventListener('click', function () {
		if (!window.confirm("\u4ece\u6b64\u670d\u52a1\u5668\u79fb\u9664\u673a\u5668\u4eba\u6587\u4ef6\u53ca\u5176\u670d\u52a1\uff1f\u6570\u636e\u5e93\u5c06\u4fdd\u7559\u3002")) { return; }
		post(wsApi('bot/uninstall'), {}).then(function (r) {
			if (good(r)) { note($('btLocalNote'), W.removed, 'ok'); if (r.local) { drawLocal(r.local, r.state); } if (r.state) { fillState(r.state); } }
			else { note($('btLocalNote'), msgOf(r), 'bad'); }
		});
	});

	$('btSave').addEventListener('click', function () {
		note($('btNote'), W.loading, '');
		post(wsApi('bot/save'), { url: $('btUrl').value.trim(), token: $('btToken2').value.trim() }).then(function (r) {
			if (good(r)) { fillState(r); note($('btNote'), r.msg || W.saved, 'ok'); }
			else { note($('btNote'), msgOf(r), 'bad'); }
		}).catch(function () { note($('btNote'), W.failed, 'bad'); });
	});
	$('btTest').addEventListener('click', function () {
		note($('btNote'), W.loading, '');
		post(wsApi('bot/test'), {}).then(function (r) {
			if (good(r)) { note($('btNote'), W.connected, 'ok'); setPill(true, false); window.__btConnected = true; showManage(true); drawStatus(r); loadAll(); }
			else { note($('btNote'), msgOf(r), 'bad'); setPill(false, true); }
		}).catch(function () { note($('btNote'), W.failed, 'bad'); });
	});
	$('btOff').addEventListener('click', function () {
		post(wsApi('bot/disconnect'), {}).then(function (r) {
			fillState(r || {}); note($('btNote'), (r && r.msg) || W.disconnected, good(r) ? 'ok' : 'bad'); setPill(false, false); showManage(false);
		});
	});

	Array.prototype.forEach.call(document.querySelectorAll('#btModeTabs .bt-tab'), function (tab) {
		tab.addEventListener('click', function () {
			var mode = tab.getAttribute('data-mode');
			Array.prototype.forEach.call(document.querySelectorAll('#btModeTabs .bt-tab'), function (t) { t.classList.toggle('on', t === tab); });
			Array.prototype.forEach.call(document.querySelectorAll('.bt-pane'), function (pane) { pane.classList.add('bt-hidden'); });
			$('btPane-' + mode).classList.remove('bt-hidden');
		});
	});
	Array.prototype.forEach.call(document.querySelectorAll('#btNavTabs .bt-tab'), function (tab) {
		tab.addEventListener('click', function () {
			var name = tab.getAttribute('data-tab');
			Array.prototype.forEach.call(document.querySelectorAll('#btNavTabs .bt-tab'), function (t) { t.classList.toggle('on', t === tab); });
			Array.prototype.forEach.call(document.querySelectorAll('.bt-pane-mg'), function (pane) { pane.classList.add('bt-hidden'); });
			$('btTab-' + name).classList.remove('bt-hidden');
		});
	});

	$('btUserSearchBtn').addEventListener('click', loadUsers);
	$('btUserSearch').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { loadUsers(); } });
	$('btUsersBody').addEventListener('click', function (ev) {
		var b = ev.target.closest('[data-uact]'); if (!b) { return; }
		var id = b.getAttribute('data-id'), kind = b.getAttribute('data-uact');
		if (kind === 'balance') {
			var amount = window.prompt("\u91d1\u989d\uff08\u571f\u66fc\uff0c\u8d1f\u6570\u6263\u51cf\uff0c0 \u8bbe\u4e3a\u8be5\u4f59\u989d\uff09", '');
			if (amount === null || amount.trim() === '') { return; }
			var n = parseInt(amount, 10); if (isNaN(n)) { return; }
			var doName = n < 0 ? 'balance_sub' : (n === 0 ? 'balance_set' : 'balance_add');
			act('user_action', { id: id, do: doName, amount: Math.abs(n) }).then(function (r) {
				note($('btUsersNote'), good(r) ? W.ok : msgOf(r), good(r) ? 'ok' : 'bad'); loadUsers(); loadStatus();
			});
		} else if (kind === 'message') {
			var text = window.prompt("\u6d88\u606f\u6587\u672c", '');
			if (!text) { return; }
			act('user_action', { id: id, do: 'message', text: text }).then(function (r) {
				note($('btUsersNote'), good(r) ? W.sendOk : msgOf(r), good(r) ? 'ok' : 'bad');
			});
		} else {
			act('user_action', { id: id, do: kind }).then(function (r) {
				note($('btUsersNote'), good(r) ? W.ok : msgOf(r), good(r) ? 'ok' : 'bad'); loadUsers(); loadStatus();
			});
		}
	});

	$('btProdSave').addEventListener('click', function () {
		var p = {
			id: $('btProdId').value, name_product: $('btProdName').value.trim(),
			price_product: $('btProdPrice').value.trim(), Volume_constraint: $('btProdVolume').value.trim(),
			Location: $('btProdLocation').value.trim(), Service_time: $('btProdTime').value.trim(),
			category: $('btProdCategory').value.trim(), status: $('btProdStatus').value,
			agent: $('btProdAgent').value, note: $('btProdNote').value.trim()
		};
		act('product_save', p).then(function (r) {
			note($('btProdNote'), good(r) ? W.saved : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { $('btProdId').value = ''; loadProducts(); loadStatus(); }
		});
	});
	$('btProdClear').addEventListener('click', function () {
		['btProdName','btProdPrice','btProdVolume','btProdLocation','btProdCategory','btProdNote'].forEach(function (id) { $(id).value = ''; });
		$('btProdId').value = ''; $('btProdTime').value = '30'; $('btProdStatus').value = 'active'; $('btProdAgent').value = 'f';
	});
	$('btProductsBody').addEventListener('click', function (ev) {
		var e = ev.target.closest('[data-pedit]'), d = ev.target.closest('[data-pdel]');
		if (e) {
			var id = e.getAttribute('data-pedit');
			(window.__btProducts || []).forEach(function (p) {
				if (String(p.id) === String(id)) {
					$('btProdId').value = p.id; $('btProdName').value = p.name_product || '';
					$('btProdPrice').value = p.price_product || ''; $('btProdVolume').value = p.Volume_constraint || '';
					$('btProdLocation').value = p.Location || ''; $('btProdTime').value = p.Service_time || '';
					$('btProdCategory').value = p.category || ''; $('btProdStatus').value = p.status || 'active';
					$('btProdAgent').value = p.agent === 't' ? 't' : 'f'; $('btProdNote').value = p.note || '';
				}
			});
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
		if (d) {
			if (!window.confirm("\u5220\u9664\u6b64\u4ea7\u54c1\uff1f")) { return; }
			act('product_delete', { id: d.getAttribute('data-pdel') }).then(function (r) {
				note($('btProdNote'), good(r) ? W.ok : msgOf(r), good(r) ? 'ok' : 'bad'); loadProducts(); loadStatus();
			});
		}
	});

	$('btInvSearchBtn').addEventListener('click', loadInvoices);
	$('btInvSearch').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { loadInvoices(); } });
	$('btInvoicesBody').addEventListener('click', function (ev) {
		var d = ev.target.closest('[data-invdel]'); if (!d) { return; }
		if (!window.confirm("\u5220\u9664\u6b64\u8ba2\u5355\u8bb0\u5f55\uff1f")) { return; }
		act('invoice_delete', { id_invoice: d.getAttribute('data-invdel') }).then(function (r) {
			note($('btInvNote'), good(r) ? W.ok : msgOf(r), good(r) ? 'ok' : 'bad'); loadInvoices(); loadStatus();
		});
	});

	$('btPayBtn').addEventListener('click', loadPayments);

	$('btDiscSave').addEventListener('click', function () {
		var p = { id: $('btDiscId').value, code: $('btDiscCode').value.trim(), price: $('btDiscPrice').value.trim(), limituse: $('btDiscLimit').value.trim() || '0' };
		act('discount_save', p).then(function (r) {
			note($('btDiscNote'), good(r) ? W.saved : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { $('btDiscId').value = ''; $('btDiscCode').value = ''; $('btDiscPrice').value = ''; $('btDiscLimit').value = '0'; loadDiscounts(); loadStatus(); }
		});
	});
	$('btDiscClear').addEventListener('click', function () { $('btDiscId').value = ''; $('btDiscCode').value = ''; $('btDiscPrice').value = ''; $('btDiscLimit').value = '0'; });
	$('btDiscountsBody').addEventListener('click', function (ev) {
		var e = ev.target.closest('[data-dedit]'), d = ev.target.closest('[data-ddel]');
		if (e) {
			var id = e.getAttribute('data-dedit');
			(window.__btDiscounts || []).forEach(function (x) {
				if (String(x.id) === String(id)) {
					$('btDiscId').value = x.id; $('btDiscCode').value = x.code || ''; $('btDiscPrice').value = x.price || ''; $('btDiscLimit').value = x.limituse || '0';
				}
			});
		}
		if (d) {
			if (!window.confirm("\u5220\u9664\u6b64\u6298\u6263\uff1f")) { return; }
			act('discount_delete', { id: d.getAttribute('data-ddel') }).then(function (r) {
				note($('btDiscNote'), good(r) ? W.ok : msgOf(r), good(r) ? 'ok' : 'bad'); loadDiscounts(); loadStatus();
			});
		}
	});

	$('btPanelSave').addEventListener('click', function () {
		var p = {
			id: $('btPanelId').value, name_panel: $('btPanelName').value.trim(), type: $('btPanelType').value.trim(),
			url_panel: $('btPanelUrl').value.trim(), username_panel: $('btPanelKey').value.trim(),
			password_panel: $('btPanelPass').value, agent: $('btPanelAgent').value
		};
		act('panel_save', p).then(function (r) {
			note($('btPanelNote'), good(r) ? W.saved : msgOf(r), good(r) ? 'ok' : 'bad');
			if (good(r)) { $('btPanelId').value = ''; $('btPanelName').value = ''; $('btPanelType').value = ''; $('btPanelUrl').value = ''; $('btPanelKey').value = ''; $('btPanelPass').value = ''; loadPanels(); loadStatus(); }
		});
	});
	$('btPanelClear').addEventListener('click', function () {
		$('btPanelId').value = ''; $('btPanelName').value = ''; $('btPanelType').value = ''; $('btPanelUrl').value = ''; $('btPanelKey').value = ''; $('btPanelPass').value = ''; $('btPanelAgent').value = 'f';
	});
	$('btPanelsBody').addEventListener('click', function (ev) {
		var e = ev.target.closest('[data-medit]'), d = ev.target.closest('[data-mdel]');
		if (e) {
			var id = e.getAttribute('data-medit');
			(window.__btPanels || []).forEach(function (x) {
				if (String(x.id) === String(id)) {
					$('btPanelId').value = x.id; $('btPanelName').value = x.name_panel || ''; $('btPanelType').value = x.type || '';
					$('btPanelUrl').value = x.url_panel || ''; $('btPanelKey').value = ''; $('btPanelPass').value = '';
					$('btPanelAgent').value = x.agent === 't' ? 't' : 'f';
				}
			});
		}
		if (d) {
			if (!window.confirm("\u5220\u9664\u6b64\u9762\u677f\uff1f")) { return; }
			act('panel_delete', { id: d.getAttribute('data-mdel') }).then(function (r) {
				note($('btPanelNote'), good(r) ? W.ok : msgOf(r), good(r) ? 'ok' : 'bad'); loadPanels(); loadStatus();
			});
		}
	});

	$('btSettingsSave').addEventListener('click', function () {
		var values = {};
		Array.prototype.forEach.call(document.querySelectorAll('#btSettingsForm [data-skey]'), function (inp) {
			values[inp.getAttribute('data-skey')] = inp.value;
		});
		note($('btSettingsNote'), W.loading, '');
		act('settings_save', { values: values }).then(function (r) {
			note($('btSettingsNote'), good(r) ? W.saved : msgOf(r), good(r) ? 'ok' : 'bad');
		});
	});

	$('btSend').addEventListener('click', function () {
		var chat = $('btChat').value.trim(), text = $('btText').value.trim();
		if (!chat || !text) { note($('btSendNote'), W.needBoth, 'bad'); return; }
		note($('btSendNote'), W.loading, '');
		post(wsApi('bot/send'), { chat_id: chat, text: text }).then(function (r) {
			if (good(r)) { note($('btSendNote'), r.msg || W.sendOk, 'ok'); $('btText').value = ''; }
			else { note($('btSendNote'), msgOf(r), 'bad'); }
		}).catch(function () { note($('btSendNote'), W.failed, 'bad'); });
	});

	function refreshAll() {
		get(wsApi('bot/install-status')).then(function (r) {
			if (r && r.local) { drawLocal(r.local, r.state); }
			fillState((r && r.state) || {});
			if (window.__btConnected) { loadAll(); }
		}).catch(function () {});
	}
	$('btRefreshTop').addEventListener('click', refreshAll);
	refreshAll();
})();
