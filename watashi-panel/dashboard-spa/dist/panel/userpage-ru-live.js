// watashi v12.3.44dev: the designer keeps a draft, draws it at once and saves it on demand
	document.addEventListener('DOMContentLoaded', function () {
		var UP = {
			save: wsApi('userpage/save'),
			csrf: "",
			mine: {"app_title": "brand", "bot": "@watashi_bot", "brand": "Watashi", "foot": "\u0421\u0434\u0435\u043b\u0430\u043d\u043e \u0441 \u0437\u0430\u0431\u043e\u0442\u043e\u0439 \u043e \u0432\u0430\u0441", "hello": "\u0414\u043e\u0431\u0440\u043e\u0435 \u0443\u0442\u0440\u043e", "lang": "ru", "note": "\u0412\u0430\u0448\u0438 \u043f\u043b\u0430\u043d\u044b \u0438 \u0441\u0441\u044b\u043b\u043a\u0438 \u0437\u0434\u0435\u0441\u044c; \u043f\u043e \u043b\u044e\u0431\u043e\u043c\u0443 \u0432\u043e\u043f\u0440\u043e\u0441\u0443 \u043d\u0430\u043f\u0438\u0448\u0438\u0442\u0435 \u0432 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443.", "note_title": "\u041e\u0431\u044a\u044f\u0432\u043b\u0435\u043d\u0438\u0435", "palette": "violet", "skin": "dark", "sub_hello": "\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c \u0432 \u0432\u0430\u0448\u0443 \u043f\u0430\u043d\u0435\u043b\u044c", "support": "@watashi_support"},
			above: {"brand": "Watashi", "show": {}},
			room: 90000,
			pals: [["violet", "#7c3aed", "#a78bfa", "#22d3ee", "#0b0f19"], ["neon", "#c026d3", "#e879f9", "#22d3ee", "#08060f"], ["mint", "#0d9488", "#2dd4bf", "#a3e635", "#050d0c"], ["aqua", "#0891b2", "#22d3ee", "#a78bfa", "#061017"], ["rose", "#db2777", "#f472b6", "#a78bfa", "#0f0a10"], ["sunset", "#ea580c", "#fb923c", "#f472b6", "#100b0a"], ["gold", "#d97706", "#fbbf24", "#facc15", "#0c0a09"], ["graphite", "#52525b", "#a1a1aa", "#94a3b8", "#09090b"]],
			parts: ["notice", "stats", "links", "guide", "rhythm", "short", "powered"],
			words: { saved: "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e", dirty: "\u0415\u0449\u0451 \u043d\u0435 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e", busy: "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435...",
				failed: "\u042d\u0442\u043e \u043d\u0435 \u0441\u0440\u0430\u0431\u043e\u0442\u0430\u043b\u043e.", leave: "\u0418\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f \u0435\u0449\u0451 \u043d\u0435 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u044b.",
				brand: 'Watashi Manager', hello: "\u0414\u043e\u0431\u0440\u043e\u0435 \u0443\u0442\u0440\u043e", sub: "\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c \u0432 \u0441\u0432\u043e\u0439 \u0434\u0430\u0448\u0431\u043e\u0440\u0434", note: "\u0423\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u0435" },
			// watashi v12.3.49dev: the preview follows the language pick. The
			// server renders one language only (the page locale), so the two
			// sets of live labels travel with UP and paint() swaps them.
			l10n: {
				en: { dir: 'ltr', hello: 'Good morning', sub: 'Welcome to your own dashboard', note: 'Notice',
					used: 'Used', left: 'Left', days: 'days', unlim: 'Unlimited',
					rhythm: 'The rhythm of the package', links: 'Subscription links', short: 'Short link', guide: 'Setup guide',
					bot: 'Telegram bot', sup: 'Support', powered: 'Powered by' },
				fa: { dir: 'rtl', hello: 'صبح بخیر', sub: 'به داشبورد خودت خوش آمدی', note: 'اطلاعیه',
					used: 'مصرف‌شده', left: 'باقی‌مانده', days: 'روز', unlim: 'نامحدود',
					rhythm: 'ریتم بسته', links: 'لینک‌های اشتراک', short: 'لینک کوتاه', guide: 'راهنمای نصب',
					bot: 'ربات تلگرام', sup: 'پشتیبانی', powered: 'قدرت‌گرفته از' },
				/* watashi v12.3.53dev: ru and zh used to run their words through
				   _() at render time, which translated them into the ADMIN's
				   language, so picking Russian or Chinese repainted the preview
				   in Persian and looked broken. Every block now carries its own
				   words, the way fa always did. */
				ru: { dir: 'ltr', hello: 'Доброе утро', sub: 'Добро пожаловать в свой дашборд', note: 'Уведомление',
					used: 'Использовано', left: 'Осталось', days: 'дн.', unlim: 'Безлимит',
					rhythm: 'Ритм пакета', links: 'Ссылки на подписку', short: 'Короткая ссылка', guide: 'Руководство по настройке',
					bot: 'Telegram-бот', sup: 'Поддержка', powered: 'Работает на' },
				zh: { dir: 'ltr', hello: '早上好', sub: '欢迎使用您的个人面板', note: '通知',
					used: '已用', left: '剩余', days: '天', unlim: '不限量',
					rhythm: '套餐节奏', links: '订阅链接', short: '短链接', guide: '设置指南',
					bot: 'Telegram 机器人', sup: '支持', powered: '技术支持' }
			}
		};
		// the SPA mounts this page with no server render: it hands in the saved
		// design through window.wsUserpageBoot before the page draws itself;
		// the panel has no such hook and boots at once
		var boot = function () {
		var $ = function (id) { return document.getElementById(id); };
		var draft = JSON.parse(JSON.stringify(UP.mine || {}));
		var last = '';
		var phone = $('udPhone');
		var stateBox = $('udState');
		var saveBtn = $('udSave');
		var HEX = '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="none" stroke="var(--p1)" stroke-width="6"></polygon><polygon points="50,24 72,37 72,63 50,76 28,63 28,37" fill="none" stroke="var(--p1)" stroke-width="5"></polygon><path d="M38 44 L44 58 L50 49 L56 58 L62 44" fill="none" stroke="var(--p3)" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"></path></svg>';

		function pick(key) { return draft[key] || (UP.above || {})[key] || ''; }
		function shown(name) {
			if (draft.show && typeof draft.show[name] === 'boolean') { return draft.show[name]; }
			var up = (UP.above || {}).show || {};
			return up[name] !== false;
		}
		function collect() {
			var out = {};
			document.querySelectorAll('[data-k]').forEach(function (el) { var v = el.value.trim(); if (v) { out[el.getAttribute('data-k')] = el.value; } });
			['palette', 'skin', 'lang', 'app_title'].forEach(function (k) { if (draft[k]) { out[k] = draft[k]; } });
			if (draft.logo) { out.logo = draft.logo; }
			var show = {}, up = (UP.above || {}).show || {}, any = false;
			UP.parts.forEach(function (name) {
				var box = document.querySelector('[data-part="' + name + '"]');
				if (!box) { return; }
				if (box.checked !== (up[name] !== false)) { show[name] = box.checked; any = true; }
			});
			if (any) { out.show = show; }
			return out;
		}
		function say(kind, text) {
			stateBox.className = 'ud-state' + (kind ? ' is-' + kind : '');
			var icon = kind === 'dirty' ? 'fa-pen' : (kind === 'bad' ? 'fa-triangle-exclamation' : (kind === 'busy' ? 'fa-spinner fa-spin' : 'fa-circle-check'));
			stateBox.innerHTML = '<i class="fa-solid ' + icon + '"></i> <span></span>';
			stateBox.querySelector('span').textContent = text;
		}
		function dirty() { return JSON.stringify(collect()) !== last; }
		function mark() {
			var d = dirty();
			saveBtn.disabled = !d;
			if (d) { say('dirty', UP.words.dirty); } else { say('', UP.words.saved); }
		}
		function paint() {
			var row = null;
			var name = pick('palette') || 'violet';
			(UP.pals || []).forEach(function (p) { if (p[0] === name) { row = p; } });
			row = row || UP.pals[0];
			phone.style.setProperty('--p1', row[1]); phone.style.setProperty('--p2', row[2]); phone.style.setProperty('--p3', row[3]);
			var skin = pick('skin') === 'light' ? 'light' : 'dark';
			phone.setAttribute('data-skin', skin);
			phone.style.setProperty('--pb', skin === 'light' ? '#e6eaf0' : row[4]);
			// watashi v12.3.49dev: the language pick now reshapes the sketch -
			// direction and the live labels follow fa/en; the admin's own words
			// still win over the sample ones.
			var L = UP.l10n[pick('lang')] || UP.l10n[(document.documentElement.lang || 'en').split('-')[0]] || UP.l10n.en;
			phone.setAttribute('dir', L.dir);
			// the four stat boxes repaint with the picked language; the <b>
			// keeps its value, the label text around it changes
			var statWords = [L.used, L.left, L.days, L.unlim];
			phone.querySelectorAll('.ph-boxes > span').forEach(function (el, i) {
				var b = el.querySelector('b');
				if (!b) { return; }
				var value = b.textContent;
				el.textContent = statWords[i] + ' ';
				el.appendChild(b);
			});
			$('pvRhythm').querySelector('.ph-sec').textContent = L.rhythm;
			$('pvLinks').querySelector('.ph-sec').textContent = L.links;
			$('pvShort').querySelector('span').textContent = '';
			var scI = document.createElement('i'); scI.className = 'fa-solid fa-scissors';
			$('pvShort').querySelector('span').appendChild(scI);
			$('pvShort').querySelector('span').appendChild(document.createTextNode(' ' + L.short));
			$('pvGuide').querySelector('.ph-sec').textContent = L.guide;
			$('pvBot').lastChild && ($('pvBot').lastChild.textContent = ' ' + L.bot);
			$('pvSup').lastChild && ($('pvSup').lastChild.textContent = ' ' + L.sup);
			$('pvPowered').innerHTML = '';
			$('pvPowered').appendChild(document.createTextNode(L.powered + ' '));
			var pw = document.createElement('span'); pw.className = 'ph-pw'; pw.dir = 'ltr';
			var pb = document.createElement('b'); pb.textContent = 'Watashi ';
			var ps = document.createElement('span'); ps.textContent = 'Manager';
			pw.appendChild(pb); pw.appendChild(ps);
			$('pvPowered').appendChild(pw);
			$('pvG1').setAttribute('stop-color', row[1]); $('pvG2').setAttribute('stop-color', row[3]);
			var brand = (pick('brand') || UP.words.brand).trim().split(/\s+/);
			var tail = brand.length > 1 ? brand.pop() : '';
			$('pvBrandA').textContent = brand.join(' ');
			$('pvBrandB').textContent = tail;
			var logo = pick('logo');
			var box = $('pvLogo');
			box.innerHTML = '';
			if (logo) { var img = new Image(); img.alt = ''; img.src = logo; box.appendChild(img); } else { box.innerHTML = HEX; }
			var lbox = $('udLogoBox');
			lbox.innerHTML = '';
			if (draft.logo) { var im = new Image(); im.alt = ''; im.src = draft.logo; lbox.appendChild(im); } else { lbox.innerHTML = '<i class="fa-solid fa-image"></i>'; }
			$('udLogoDrop').disabled = !draft.logo;
			/* watashi v12.3.53dev: the greeting follows the language switch.
			   The old pick() fell through to the word an admin above saved,
			   which is always non-empty, so the same sentence sat on every
			   language. Only the words this admin actually keeps (typed here
			   or saved on this level) may override the sample. */
			$('pvHello').textContent = (draft.hello || '').trim() || L.hello;
			$('pvSub').textContent = (draft.sub_hello || '').trim() || L.sub;
			var note = pick('note'), site = pick('support');
			$('pvNoteT').textContent = (draft.note_title || '').trim() || L.note;
			$('pvNoteB').textContent = note;
			$('pvNoteB').hidden = !note;
			$('pvNoteL').textContent = site;
			$('pvNoteL').hidden = !site;
			$('pvNote').hidden = !shown('notice') || !(note || site);
			$('pvStats').hidden = !shown('stats');
			$('pvRhythm').hidden = !shown('rhythm');
			$('pvLinks').hidden = !shown('links');
			$('pvShort').hidden = !shown('short');
			$('pvGuide').hidden = !shown('guide');
			$('pvPowered').hidden = !shown('powered');
			$('pvFoot').textContent = pick('foot');
			$('pvFoot').hidden = !pick('foot');
			$('pvBot').hidden = !pick('bot');
			$('pvSup').hidden = !site;
		}
		function changed() { paint(); mark(); }

		document.querySelectorAll('[data-k]').forEach(function (el) {
			el.addEventListener('input', function () {
				var k = el.getAttribute('data-k');
				if (el.value.trim()) { draft[k] = el.value; } else { delete draft[k]; }
				var f = el.closest('.ud-field'); if (f) { f.classList.remove('ud-bad'); }
				changed();
			});
		});
		document.querySelectorAll('[data-pick]').forEach(function (btn) {
			btn.addEventListener('click', function () {
				var k = btn.getAttribute('data-pick'), v = btn.getAttribute('data-value');
				document.querySelectorAll('[data-pick="' + k + '"]').forEach(function (b) { b.setAttribute('aria-checked', b === btn ? 'true' : 'false'); });
				if (v) { draft[k] = v; } else { delete draft[k]; }
				changed();
			});
		});
		document.querySelectorAll('[data-part]').forEach(function (box) {
			box.addEventListener('change', function () {
				draft.show = draft.show || {};
				draft.show[box.getAttribute('data-part')] = box.checked;
				changed();
			});
		});

		// a picture is drawn again on a canvas, so whatever was chosen leaves as a small png or webp
		function shrink(img, side, kind, q) {
			var w = img.naturalWidth || img.width || side, h = img.naturalHeight || img.height || side;
			var k = Math.min(1, side / Math.max(w, h));
			var c = document.createElement('canvas');
			c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
			c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
			return c.toDataURL(kind, q);
		}
		$('udLogoFile').addEventListener('change', function () {
			var file = this.files && this.files[0];
			var err = $('udLogoErr').closest('.ud-field');
			err.classList.remove('ud-bad');
			if (!file) { return; }
			var reader = new FileReader();
			reader.onload = function () {
				var img = new Image();
				img.onload = function () {
					var out = '', tries = [[256, 'image/png'], [256, 'image/webp', 0.9], [192, 'image/webp', 0.85], [160, 'image/png'], [128, 'image/webp', 0.8], [96, 'image/png']];
					for (var i = 0; i < tries.length; i++) {
						try { out = shrink(img, tries[i][0], tries[i][1], tries[i][2]); } catch (e) { out = ''; }
						if (out && /^data:image\/(png|webp);base64,/.test(out) && out.length <= UP.room) { break; }
						out = '';
					}
					if (!out) { err.classList.add('ud-bad'); return; }
					draft.logo = out;
					changed();
				};
				img.onerror = function () { err.classList.add('ud-bad'); };
				img.src = reader.result;
			};
			reader.readAsDataURL(file);
			this.value = '';
		});
		$('udLogoDrop').addEventListener('click', function () { delete draft.logo; changed(); });

		saveBtn.addEventListener('click', function () {
			var body = collect();
			saveBtn.disabled = true;
			say('busy', UP.words.busy);
			document.querySelectorAll('.ud-field.ud-bad').forEach(function (f) { f.classList.remove('ud-bad'); });
			wsPost(UP.save, { method: 'POST', credentials: 'same-origin',
				headers: { 'Content-Type': 'application/json', 'X-CSRFToken': UP.csrf },
				body: JSON.stringify({ design: body, csrf_token: UP.csrf }) })
				.then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
				.then(function (res) {
					if (!res || !res.ok) {
						(res && res.bad || []).forEach(function (k) { var f = document.querySelector('.ud-field[data-field="' + k + '"]'); if (f) { f.classList.add('ud-bad'); } });
						say('bad', (res && res.msg) || UP.words.failed);
						saveBtn.disabled = false;
						return;
					}
					// what the server kept is what the fields show from now on
					var kept = res.design || {};
					document.querySelectorAll('[data-k]').forEach(function (el) { el.value = kept[el.getAttribute('data-k')] || ''; });
					draft = JSON.parse(JSON.stringify(kept));
					last = JSON.stringify(collect());
					paint(); mark();
				})
				.catch(function () { say('bad', UP.words.failed); saveBtn.disabled = false; });
		});
		window.addEventListener('beforeunload', function (e) { if (dirty()) { e.preventDefault(); e.returnValue = UP.words.leave; return UP.words.leave; } });

		last = JSON.stringify(collect());
		paint(); mark();
		};
		if (typeof window.wsUserpageBoot === 'function') { window.wsUserpageBoot(UP, boot); } else { boot(); }
	});


/* The SPA mounts this page with no server render: ask the panel for this
   admin's own design, put it in the form, then let the page boot. Saves go out
   through wsPost, which already carries a fresh csrf token. */
(function () {
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function each(list, run) { Array.prototype.forEach.call(list, run); }

    function fill(d) {
        var mine = d.mine || {}, above = d.above || {}, origin = d.origin || {};
        var show = mine.show || {}, aboveShow = above.show || {}, words = d.words || {};
        each(document.querySelectorAll('[data-k]'), function (el) {
            var key = el.getAttribute('data-k');
            el.value = mine[key] == null ? '' : mine[key];
            el.setAttribute('placeholder', above[key] == null ? '' : above[key]);
        });
        each(document.querySelectorAll('[data-pick]'), function (el) {
            var key = el.getAttribute('data-pick'), value = el.getAttribute('data-value');
            var on = value === '' ? !mine[key] : mine[key] === value;
            el.setAttribute('aria-checked', on ? 'true' : 'false');
        });
        each(document.querySelectorAll('[data-part]'), function (el) {
            var name = el.getAttribute('data-part');
            el.checked = typeof show[name] === 'boolean' ? show[name] : aboveShow[name] !== false;
        });
        each(document.querySelectorAll('.ud-field[data-field]'), function (f) {
            var key = f.getAttribute('data-field'), from = f.querySelector('.ud-from'), who = origin[key];
            if (!who) { if (from) { from.parentNode.removeChild(from); } return; }
            if (!from) {
                from = document.createElement('span');
                from.className = 'ud-from';
                (f.querySelector('.ud-hint') || f).appendChild(from);
            }
            from.innerHTML = '<i class="fa-solid fa-arrow-turn-down"></i> ' +
                esc((words.from || '').replace('@NAME@', who));
        });
        each(document.querySelectorAll('.ud-seg [data-pick][data-value=""]'), function (el) {
            if (words['default']) { el.textContent = words['default']; }
        });
        each(document.querySelectorAll('.ud-pal[data-value=""] span:last-child'), function (el) {
            if (words['default']) { el.textContent = words['default']; }
        });
        var hero = document.querySelector('.ud-hero p');
        if (hero && words.hero) { hero.textContent = words.hero; }
        var go = document.querySelector('.ud-acts a.ud-ghost');
        if (go) {
            if (d.sample) { go.setAttribute('href', d.sample); } else { go.parentNode.removeChild(go); }
        }
    }

    window.wsUserpageBoot = function (UP, boot) {
        var finish = function (d) {
            if (d && d.ok) {
                UP.mine = d.mine || {};
                UP.above = d.above || {};
                UP.owner = !!d.owner;
                UP.parent = d.parent || '';
                UP.sample = d.sample || '';
                try { fill(d); } catch (err) { /* the page still boots with what it has */ }
            }
            boot();
        };
        try {
            fetch(wsApi('userpage/design'), { credentials: 'same-origin' })
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(finish)
                .catch(function () { finish(null); });
        } catch (err) { finish(null); }
    };
})();
