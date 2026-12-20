(function () {
        'use strict';

        var URLS = window.URLS = {
            state: wsApi('nodes/state'),
            change: wsApi('nodes/change'),
            wgList: wsApi('nodes/wg-nodes'),
            wgSave: wsApi('nodes/wg-node/save'),
            wgToggle: wsApi('nodes/wg-node/toggle'),
            wgDelete: wsApi('nodes/wg-node/delete'),
            wgTest: wsApi('nodes/wg-node/test'),
            wgSpeed: wsApi('nodes/wg-node/speed'),
            wgRoute: wsApi('nodes/wg-node/routing'),
            wgSettings: wsApi('nodes/wg-node/settings'),
            wgConfigs: wsApi('nodes/wg-node/configs'),
            wgTypes: wsApi('nodes/wg-node/types'),
            wgConfigSave: wsApi('nodes/wg-node/config/save'),
            wgConfigDelete: wsApi('nodes/wg-node/config/delete'),
            warpSpeed: wsApi('nodes/warp-speed'),
            warpLog: wsApi('nodes/warp-log'),
            wgLog: wsApi('nodes/wg-node/log'),
            wgGeo: wsApi('nodes/wg-node/geo')
        };
        var CSRF = window.CSRF = "preview";
        var TXT = {
            on: "\u0631\u0648\u0634\u0646",
            off: "\u062e\u0627\u0645\u0648\u0634",
            working: "\u06a9\u0627\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f",
            plus: "\u0648\u0627\u0631\u067e\u200c\u067e\u0644\u0627\u0633 \u06a9\u0627\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f",
            dead: "\u062c\u0648\u0627\u0628 \u0646\u0645\u06cc\u200c\u062f\u0647\u062f",
            busy: "\u062f\u0631 \u062d\u0627\u0644 \u0627\u0646\u062c\u0627\u0645...",
            unknown: "\u0647\u0646\u0648\u0632 \u0645\u0639\u0644\u0648\u0645 \u0646\u06cc\u0633\u062a",
            missing: "\u0646\u0635\u0628 \u0646\u0634\u062f\u0647",
            all: "\u0647\u0645\u0647 \u0686\u06cc\u0632",
            psiphonWorking: "\u0633\u0627\u06cc\u0641\u0648\u0646 \u06a9\u0627\u0631 \u0645\u06cc\u200c\u06a9\u0646\u062f",
            subWarp: "\u06a9\u0644\u0627\u062f\u0641\u0644\u0631\u060c \u0628\u0627 \u0645\u0648\u062a\u0648\u0631 \u0648\u0627\u0631\u067e\u200c\u067e\u0644\u0627\u0633",
            subGool: "\u06a9\u0644\u0627\u062f\u0641\u0644\u0631 \u062f\u0648 \u0644\u0627\u06cc\u0647\u060c \u0628\u0627 \u0645\u0648\u062a\u0648\u0631 \u0648\u0627\u0631\u067e\u200c\u067e\u0644\u0627\u0633",
            subPsiphon: "\u0633\u0627\u06cc\u0641\u0648\u0646\u060c \u0628\u0627 \u0645\u0648\u062a\u0648\u0631 \u0648\u0627\u0631\u067e\u200c\u067e\u0644\u0627\u0633",
            subMasque: "\u06a9\u0644\u0627\u062f\u0641\u0644\u0631 \u0628\u0627 MASQUE (HTTP/3)\u060c \u0627\u0632 \u0637\u0631\u06cc\u0642 \u0645\u0648\u062a\u0648\u0631 watashi-masque",
            
            groups: "@N@ \u06af\u0631\u0648\u0647",
            saved: "\u0630\u062e\u06cc\u0631\u0647 \u0634\u062f.",
            ipDone: "\u0646\u0648\u062f \u06cc\u06a9 \u0622\u06cc\u200c\u067e\u06cc \u062e\u0631\u0648\u062c\u06cc \u062a\u0627\u0632\u0647 \u06af\u0631\u0641\u062a.",
            ipBusy: "\u062f\u0631\u062e\u0648\u0627\u0633\u062a \u0622\u06cc\u200c\u067e\u06cc \u062e\u0631\u0648\u062c\u06cc \u062a\u0627\u0632\u0647\u061b \u0627\u06cc\u0646 \u06a9\u0627\u0631 \u06cc\u06a9 \u062f\u0642\u06cc\u0642\u0647 \u0637\u0648\u0644 \u0645\u06cc\u200c\u06a9\u0634\u062f.",
            upBusy: "\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0644\u0627 \u0622\u0648\u0631\u062f\u0646 \u0646\u0648\u062f...",
            downBusy: "\u062f\u0631 \u062d\u0627\u0644 \u062e\u0627\u0645\u0648\u0634 \u06a9\u0631\u062f\u0646 \u0646\u0648\u062f...",
            askOffTitle: "\u0627\u06cc\u0646 \u0646\u0648\u062f \u062e\u0627\u0645\u0648\u0634 \u0634\u0648\u062f\u061f",
            askOff: "\u0647\u0631 \u0686\u06cc\u0632\u06cc \u06a9\u0647 \u0627\u0632 \u0622\u0646 \u0639\u0628\u0648\u0631 \u0645\u06cc\u200c\u06a9\u0631\u062f\u060c \u0627\u0632 \u0627\u06cc\u0646 \u067e\u0633 \u0645\u0633\u062a\u0642\u06cc\u0645 \u0648 \u0628\u0627 IP \u0627\u0635\u0644\u06cc \u0647\u0645\u06cc\u0646 \u0633\u0631\u0648\u0631 \u0628\u06cc\u0631\u0648\u0646 \u0645\u06cc\u200c\u0631\u0648\u062f.",
            askAllTitle: "\u0647\u0645\u0647 \u062a\u0631\u0627\u0641\u06cc\u06a9 \u0627\u0632 \u0627\u06cc\u0646 \u0646\u0648\u062f \u0628\u0631\u0648\u062f\u061f",
            askAll: "\u062a\u0645\u0627\u0645 \u0627\u062a\u0635\u0627\u0644\u200c\u0647\u0627\u06cc \u0647\u0645\u0647 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646 \u0627\u0632 \u0627\u06cc\u0646 \u0646\u0648\u062f \u0628\u06cc\u0631\u0648\u0646 \u0645\u06cc\u200c\u0631\u0648\u0646\u062f. \u06a9\u0646\u062f\u062a\u0631\u06cc\u0646 \u062d\u0627\u0644\u062a \u0627\u0633\u062a \u0648 \u0628\u06cc\u0634\u062a\u0631 \u0627\u0632 \u0647\u0645\u0647 \u0628\u0647 \u0686\u0634\u0645 \u0645\u06cc\u200c\u0622\u06cc\u062f.",
            deleteWord: "\u062d\u0630\u0641",
            yes: "\u0628\u0644\u0647",
            no: "\u0644\u063a\u0648",
            nothing: "\u0647\u0646\u0648\u0632 \u0686\u06cc\u0632\u06cc \u0628\u0631\u0627\u06cc \u0646\u0634\u0627\u0646 \u062f\u0627\u062f\u0646 \u0646\u06cc\u0633\u062a.",
            failed: "\u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f.",
            
            oneAtATime: "\u06cc\u06a9\u06cc\u200c\u06cc\u06a9\u06cc. \u0627\u06cc\u0646 \u0646\u0648\u062f \u0647\u0646\u0648\u0632 \u062f\u0627\u0631\u062f \u06a9\u0627\u0631 \u0642\u0628\u0644\u06cc \u0631\u0627 \u0627\u0646\u062c\u0627\u0645 \u0645\u06cc\u200c\u062f\u0647\u062f.",
            takes: "\u0627\u06cc\u0646 \u06a9\u0627\u0631 \u0645\u0639\u0645\u0648\u0644\u0627\u064b \u06f1\u06f0 \u062a\u0627 \u06f4\u06f0 \u062b\u0627\u0646\u06cc\u0647 \u0637\u0648\u0644 \u0645\u06cc\u200c\u06a9\u0634\u062f.",
            stillGoing: "\u0647\u0646\u0648\u0632 \u062f\u0631 \u062c\u0631\u06cc\u0627\u0646 \u0627\u0633\u062a. \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u06cc \u0627\u0632 \u0627\u06cc\u0646 \u0635\u0641\u062d\u0647 \u0628\u0631\u0648\u06cc\u061b \u06a9\u0627\u0631 \u0627\u062f\u0627\u0645\u0647 \u067e\u06cc\u062f\u0627 \u0645\u06cc\u200c\u06a9\u0646\u062f.",
            ready: "\u0622\u0645\u0627\u062f\u0647.",
            probing: "\u062f\u0631 \u062d\u0627\u0644 \u0622\u0632\u0645\u0627\u06cc\u0634 \u0646\u0648\u062f...",
            answered: "\u0646\u0648\u062f \u067e\u0627\u0633\u062e \u062f\u0627\u062f.",
            speedBusy: "\u062f\u0631 \u062d\u0627\u0644 \u0627\u0646\u062f\u0627\u0632\u0647\u200c\u06af\u06cc\u0631\u06cc \u067e\u06cc\u0646\u06af \u0648 \u0633\u0631\u0639\u062a \u062f\u0627\u0646\u0644\u0648\u062f \u0627\u0632 \u0627\u06cc\u0646 \u0646\u0648\u062f...",
            delAsk: "\u0627\u06cc\u0646 \u0646\u0648\u062f \u062d\u0630\u0641 \u0634\u0648\u062f\u061f \u0647\u0631 \u06a9\u0633 \u0627\u0632 \u0622\u0646 \u0639\u0628\u0648\u0631 \u0645\u06cc\u200c\u06a9\u0631\u062f \u0628\u0647 \u0622\u062f\u0631\u0633 \u062e\u0648\u062f \u0633\u0631\u0648\u0631 \u0628\u0631\u0645\u06cc\u200c\u06af\u0631\u062f\u062f.",
            delBusy: "\u062f\u0631 \u062d\u0627\u0644 \u062d\u0630\u0641 \u0646\u0648\u062f...",
            liveAt: "\u0632\u0646\u062f\u0647",
            liveWarp: "\u0644\u0627\u06af \u0632\u0646\u062f\u0647\u0654 \u0648\u0627\u0631\u067e",
            liveNode: "\u0644\u0627\u06af \u0632\u0646\u062f\u0647\u0654 \u0646\u0648\u062f",
            reading: "\u062f\u0631 \u062d\u0627\u0644 \u062e\u0648\u0627\u0646\u062f\u0646 \u0644\u0627\u06af...",
            loggingOff: "\u0647\u0633\u062a\u0647 \u062f\u0631 \u0627\u06cc\u0646 \u0644\u062d\u0638\u0647 \u0647\u06cc\u0686 \u0644\u0627\u06af\u06cc \u0646\u0645\u06cc\u200c\u0646\u0648\u06cc\u0633\u062f. \u0628\u0631\u0627\u06cc \u062f\u06cc\u062f\u0646 \u0627\u062a\u0635\u0627\u0644\u200c\u0647\u0627\u06cc \u0627\u06cc\u0646 \u0646\u0648\u062f\u060c \u0644\u0627\u06af \u062f\u0633\u062a\u0631\u0633\u06cc \u0631\u0627 \u062f\u0631 \u062a\u0646\u0638\u06cc\u0645\u0627\u062a \u0631\u0648\u0634\u0646 \u06a9\u0646\u06cc\u062f \u06cc\u0627 \u0633\u0637\u062d \u0644\u0627\u06af \u0631\u0627 \u0631\u0648\u06cc info \u0628\u06af\u0630\u0627\u0631\u06cc\u062f \u0648 \u062a\u063a\u06cc\u06cc\u0631\u0627\u062a \u0631\u0627 \u0627\u0639\u0645\u0627\u0644 \u06a9\u0646\u06cc\u062f.",
            noMatch: "\u0647\u0646\u0648\u0632 \u0647\u06cc\u0686 \u062e\u0637\u06cc \u0627\u0632 \u0644\u0627\u06af \u0647\u0633\u062a\u0647 \u0628\u0647 \u0627\u06cc\u0646 \u0646\u0648\u062f \u0627\u0634\u0627\u0631\u0647 \u0646\u06a9\u0631\u062f\u0647. \u0627\u06cc\u0646\u200c\u0647\u0627 \u062a\u0627\u0632\u0647\u200c\u062a\u0631\u06cc\u0646 \u062e\u0637\u0648\u0637 \u0647\u0633\u062a\u0647 \u0647\u0633\u062a\u0646\u062f:",
            soon: "\u062a\u063a\u06cc\u06cc\u0631 \u0622\u06cc\u067e\u06cc \u0628\u0631\u0627\u06cc \u0648\u0627\u06cc\u0631\u06af\u0627\u0631\u062f \u062f\u0631 \u0631\u0627\u0647 \u0627\u0633\u062a.",
            noType: "\u0647\u0646\u0648\u0632 \u0646\u0648\u0639 \u06a9\u0627\u0646\u0641\u06cc\u06af\u06cc \u0646\u06cc\u0633\u062a. \u0627\u0648\u0644 \u06cc\u06a9 \u067e\u0631\u0648\u06a9\u0633\u06cc \u0631\u0627 \u062f\u0631 \u067e\u0646\u0644 \u0631\u0648\u0634\u0646 \u06a9\u0646\u060c \u0628\u0639\u062f \u0628\u0647 \u0627\u06cc\u0646\u062c\u0627 \u0628\u0631\u06af\u0631\u062f."
        };

        var state = {"all": false, "busy": false, "city": "Frankfurt", "colo": "FRA", "cover_excluded": ["google:youtube"], "enabled": true, "engine": "warp-plus 1.2.24", "excluded": ["netflix", "youtube"], "has_key": true, "installed": true, "ip": "104.28.219.74", "job": "", "job_log": "", "loc": "DE", "name": "warp", "on": true, "org": "Cloudflare, Inc.", "panel_mode": "custom", "plus": true, "presets": ["ir", "google", "ai", "streaming", "tools"], "server_ip": "185.212.44.18", "settings": {"COUNTRY": "DE", "DNS": "1.1.1.1", "IPV": "auto", "MODE": "warp", "SCAN": "1", "TEST_URL": "http://1.1.1.1"}, "sites": "", "state": "running", "warp": "plus", "working": true};
        var mode = state.all ? 'all' : 'custom';
        var lastLog = state.job_log || '';
        var timer = null;
        
        var inFlight = null;
        var ticks = 0;
        var jobSince = state.busy ? Date.now() : 0;
        // watashi v12.3.82dev: the job line is temporary. It shows while the
        // work runs and for a few seconds after it ends, then goes away so a
        // finished message never sits on the card forever.
        var jobHideTimer = null;
        var jobDoneLine = '';
        var JOB_LINE_MS = 8000;

        function byId(id) { return document.getElementById(id); }
        function qa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

        function say(message, kind) {
            if (typeof window.wsToast === 'function' && message) {
                window.wsToast(message, kind || 'info');
            }
        }

        function show(id) { var box = byId(id); if (box) { box.classList.add('show'); } }
        function hide(id) { var box = byId(id); if (box) { box.classList.remove('show'); } }
        window.ndHide = hide;
        window.ndShow = show;
        // the WireGuard section below runs after this closure closes, so the
        // words, the toast and the "apply the configs" step are shared here.
        window.TXT = TXT;
        window.say = say;
        window.after = after;

        // ------------------------------------------------- the waiting bits
        // A pressed control keeps its colour, swaps its label for what it is
        // doing and gets a sweeping light. runEnd puts the label back and,
        // when the work went through, flashes a green edge for a moment so the
        // end of the wait is as visible as its start.
        function runStart(btn, label) {
            if (!btn) { return; }
            if (btn.getAttribute('data-nd-back') === null) {
                btn.setAttribute('data-nd-back', btn.innerHTML);
            }
            btn.innerHTML = '<i class="fa-solid fa-circle-notch nd-spin"></i> ' + (label || TXT.busy);
            btn.classList.add('nd-run');
            btn.classList.remove('nd-done');
            btn.setAttribute('aria-busy', 'true');
            btn.disabled = true;
        }
        function runEnd(btn, good) {
            if (!btn) { return; }
            var back = btn.getAttribute('data-nd-back');
            if (back !== null) { btn.innerHTML = back; btn.removeAttribute('data-nd-back'); }
            btn.classList.remove('nd-run');
            btn.removeAttribute('aria-busy');
            btn.disabled = false;
            if (good) {
                btn.classList.add('nd-done');
                window.setTimeout(function () { btn.classList.remove('nd-done'); }, 1400);
            }
        }
        // One action at a time. A refused second click is told why instead of
        // being queued: queueing is what would run the same thing twice.
        function claim(what, btn, label) {
            if (inFlight) { say(TXT.oneAtATime, 'info'); return false; }
            inFlight = what;
            var card = byId('ndCard');
            if (card) { card.classList.add('nd-working'); }
            lock(true);
            runStart(btn, label);
            return true;
        }
        function release(btn, good) {
            inFlight = null;
            var card = byId('ndCard');
            if (card && !(state && state.busy)) { card.classList.remove('nd-working'); }
            runEnd(btn, good);
            lock(!!(state && state.busy));
        }
        // Everything on the card except the control that is running: while the
        // node is busy nothing else may be pressed, and the page says so by
        // looking pressed rather than by looking broken.
        function lock(on) {
            qa('.nd-act, #ndPowerBox').forEach(function (btn) {
                if (btn.classList.contains('nd-run')) { return; }
                if (btn.getAttribute('data-nd-keep') !== null) { return; }
                btn.disabled = !!on;
            });
        }

        qa('.modal-overlay').forEach(function (box) {
            box.addEventListener('click', function (event) {
                if (event.target === box) { box.classList.remove('show'); }
            });
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                qa('.modal-overlay.show').forEach(function (box) { box.classList.remove('show'); });
            }
        });

        // ------------------------------------------------------------ paint
        function paint(node) {
            if (!node) { return; }
            state = node;
            var card = byId('ndCard');
            var badge = byId('ndBadge');
            card.classList.toggle('nd-up', !!node.working);
            card.classList.toggle('nd-warn', !node.working && !!node.on);
            badge.className = 'nd-badge ' + (node.plus ? 'plus' : (node.working ? 'up' : (node.on ? 'warn' : 'down')));
            var ndMode = (node.settings || {}).MODE || 'warp';
            badge.innerHTML = '<span class="nd-dot"></span><span id="ndBadgeWord"></span>';
            byId('ndBadgeWord').textContent = node.plus ? TXT.plus
                : (node.working ? (ndMode === 'cfon' ? TXT.psiphonWorking : TXT.working) : (node.on ? TXT.dead : TXT.off));
            var sub = byId('ndSub');
            if (sub) { sub.textContent = ndMode === 'cfon' ? TXT.subPsiphon : (ndMode === 'gool' ? TXT.subGool : (ndMode === 'masque' ? TXT.subMasque : TXT.subWarp)); }
            var srv = byId('ndServerIp');
            if (srv) {
                srv.className = 'nd-hop-v nd-ltr' + (node.server_ip ? '' : ' nd-quiet');
                srv.textContent = node.server_ip || TXT.unknown;
            }

            var ip = byId('ndIp');
            ip.className = 'nd-hop-v nd-ltr' + (node.ip ? '' : ' nd-quiet');
            ip.textContent = node.ip || TXT.unknown;

            var where = [node.loc || '-'];
            if (node.colo) { where.push(node.colo); }
            if (node.city) { where.push(node.city); }
            byId('ndWhere').textContent = where.join(' / ');
            byId('ndOrg').textContent = node.org || '-';
            byId('ndEngine').textContent = node.engine || TXT.missing;
            byId('ndUnit').textContent = node.state || '-';
            byId('ndCount').textContent = (node.presets || []).length;
            byId('ndRouteSay').textContent = !node.on ? TXT.off
                : (node.all ? TXT.all : TXT.groups.replace('@N@', (node.presets || []).length).replace('%(n)s', (node.presets || []).length));
            var conf = node.settings || {};
            byId('ndModeSay').textContent = (conf.MODE || 'warp') + (conf.SCAN === '1' ? ' + scan' : '');

            byId('ndPower').classList.toggle('on', !!node.on);
            byId('ndPowerWord').textContent = node.on ? TXT.on : TXT.off;
            byId('ndPowerBox').checked = !!node.on;

            var job = byId('ndJob');
            job.classList.toggle('nd-busy', !!node.busy);
            if (node.job_log) { lastLog = node.job_log; }
            
            var jobLine = node.busy ? (node.job_log || TXT.busy) : (node.job_log || '');
            if (node.busy) {
                if (jobHideTimer) { window.clearTimeout(jobHideTimer); jobHideTimer = null; }
                jobDoneLine = '';
            } else if (jobLine && jobLine === jobDoneLine) {
                jobLine = '';
            }
            if (jobHideTimer) { window.clearTimeout(jobHideTimer); jobHideTimer = null; }
            byId('ndJobSay').textContent = jobLine;
            job.style.display = jobLine ? '' : 'none';
            if (!node.busy && jobLine) {
                var shownLine = jobLine;
                jobHideTimer = window.setTimeout(function () {
                    jobHideTimer = null;
                    jobDoneLine = shownLine;
                    byId('ndJobSay').textContent = '';
                    byId('ndJob').style.display = 'none';
                }, JOB_LINE_MS);
            }
            
            if (node.busy) {
                if (!jobSince) { jobSince = Date.now(); }
            } else {
                jobSince = 0;
            }
            var note = byId('ndJobNote');
            if (note) {
                note.classList.toggle('nd-show', !!node.busy);
                note.textContent = (jobSince && (Date.now() - jobSince) > 90000) ? TXT.stillGoing : TXT.takes;
            }
            card.classList.toggle('nd-working', !!node.busy || !!inFlight);
            lock(!!node.busy || !!inFlight);

            mode = node.all ? 'all' : 'custom';
            byId('ndPickAll').classList.toggle('on', mode === 'all');
            byId('ndPickCustom').classList.toggle('on', mode !== 'all');
            byId('ndGroups').classList.toggle('nd-dim', mode === 'all');
        }

        
        function watch(on) {
            if (timer) { window.clearInterval(timer); timer = null; }
            ticks = 0;
            if (!on) { return; }
            var beat = function () {
                ticks++;
                refresh(false);
                if (ticks === 5 && timer) {
                    window.clearInterval(timer);
                    timer = window.setInterval(beat, 4000);
                }
            };
            timer = window.setInterval(beat, 1200);
        }

        function refresh(loud) {
            var btn = byId('ndRefreshBtn');
            if (loud) { runStart(btn, TXT.busy); }
            return window.fetch(URLS.state, { headers: { 'X-Requested-With': 'fetch' } })
                .then(function (r) { return r.json(); })
                .then(function (data) {
                    paint(data.node);
                    if (!data.node || !data.node.busy) { watch(false); }
                    if (loud && data.error) { say(data.error, 'error'); }
                })
                .catch(function () { if (loud) { say(TXT.failed, 'error'); } })
                .then(function () { if (loud) { runEnd(btn, false); } });
        }
        window.ndRefresh = refresh;

        function ask(payload) {
            payload.csrf_token = CSRF;
            return window.fetch(URLS.change, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
                body: JSON.stringify(payload)
            }).then(function (r) { return r.json().then(function (data) { data._code = r.status; return data; }); });
        }

        function after(data, good) {
            if (data.node) { paint(data.node); }
            if (data.needs_apply) { byId('ndApply').classList.add('nd-show'); }
            if (data.ok) {
                say(good || data.log || TXT.saved, 'success');
                if (data.node && data.node.busy) { watch(true); }
            } else {
                say(data.log || TXT.failed, 'error');
            }
            return data.ok;
        }

        // ----------------------------------------------------------- power
        window.ndPower = function (wanted) {
            byId('ndPowerBox').checked = !wanted;
            var go = function () {
                
                var pow = byId('ndPower');
                var word = byId('ndPowerWord');
                if (!claim('power', null)) { return; }
                if (pow) { pow.classList.add('nd-run'); }
                if (word) { word.textContent = wanted ? TXT.upBusy : TXT.downBusy; }
                say(wanted ? TXT.upBusy : TXT.downBusy, 'info');
                var done = function (good) {
                    if (pow) { pow.classList.remove('nd-run'); }
                    release(null, false);
                    if (good && pow) {
                        pow.classList.add('nd-done');
                        window.setTimeout(function () { pow.classList.remove('nd-done'); }, 1400);
                    }
                    paint(state);
                };
                ask({ action: wanted ? 'on' : 'off' })
                    .then(function (data) { done(after(data)); })
                    .catch(function () { done(false); say(TXT.failed, 'error'); });
            };
            if (!wanted && typeof window.wsConfirm === 'function') {
                window.wsConfirm({ title: TXT.askOffTitle, message: TXT.askOff, confirmText: TXT.yes, cancelText: TXT.no, danger: true })
                    .then(function (yes) { if (yes) { go(); } });
                return;
            }
            go();
        };

        window.ndChangeIp = function () {
            var btn = byId('ndIpBtn');
            if (!claim('change-ip', btn, TXT.busy)) { return; }
            say(TXT.ipBusy, 'info');
            ask({ action: 'change-ip' })
                .then(function (data) { release(btn, after(data, TXT.ipBusy)); })
                .catch(function () { release(btn, false); say(TXT.failed, 'error'); });
        };

        window.ndLog = function () {
            byId('ndLogText').textContent = lastLog || TXT.nothing;
            show('ndLogModal');
        };

        // ------------------------------------------------- WARP speed and live log
        window.ndSpeed = function () {
            var btn = byId('ndSpeedBtn');
            if (!claim('warp-speed', btn, TXT.speedBusy)) { return; }
            say(TXT.speedBusy, 'info');
            window.fetch(URLS.warpSpeed, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
                body: JSON.stringify({ csrf_token: CSRF })
            }).then(function (r) { return r.json(); }).then(function (data) {
                release(btn, !!data.ok);
                say(data.log || (data.ok ? TXT.answered : TXT.failed), data.ok ? 'info' : 'error');
            }).catch(function () { release(btn, false); say(TXT.failed, 'error'); });
        };

        var liveTimer = null;
        var liveTarget = 'warp';
        var liveBusy = false;
        var liveAbort = null;
        function livePaint(data) {
            var box = byId('ndLiveText');
            var text = (data && data.log) || '';
            if (data && data.hint === 'logging_off') {
                text = TXT.loggingOff;
            } else if (data && data.hint === 'no_match') {
                text = TXT.noMatch + (text ? '\n\n' + text : '');
            }
            if (!text) { text = TXT.nothing; }
            var stay = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
            box.textContent = text;
            if (stay) { box.scrollTop = box.scrollHeight; }
            byId('ndLiveAt').textContent = TXT.liveAt;
        }
        function liveStop() {
            if (liveTimer) { clearInterval(liveTimer); liveTimer = null; }
            if (liveAbort) { try { liveAbort.abort(); } catch (e) {} liveAbort = null; }
            liveBusy = false;
        }
        function livePull() {
            if (liveBusy) { return; }
            if (!byId('ndLiveModal').classList.contains('show')) { liveStop(); return; }
            var url = liveTarget === 'warp' ? URLS.warpLog : URLS.wgLog + '?name=' + encodeURIComponent(liveTarget.slice(3));
            var ctl = (window.AbortController ? new AbortController() : null);
            liveBusy = true;
            liveAbort = ctl;
            var timer = setTimeout(function () { if (ctl) { ctl.abort(); } }, 7000);
            window.fetch(url + (url.indexOf('?') === -1 ? '?' : '&') + 'lines=150', {
                headers: { 'X-CSRFToken': CSRF },
                signal: ctl ? ctl.signal : undefined
            })
                .then(function (r) { return r.json(); })
                .then(function (data) {
                    if (data && data.busy) { return; }
                    if (!data || data.ok === false) {
                        livePaint({ log: (data && data.log) || TXT.failed, hint: '' });
                        byId('ndLiveAt').textContent = TXT.failed;
                        return;
                    }
                    livePaint(data);
                })
                .catch(function () { byId('ndLiveAt').textContent = TXT.failed; })
                .then(function () {
                    clearTimeout(timer);
                    liveBusy = false;
                    if (liveAbort === ctl) { liveAbort = null; }
                });
        }
        window.ndLiveOpen = function (target) {
            liveTarget = target || 'warp';
            byId('ndLiveTitle').textContent = liveTarget === 'warp' ? TXT.liveWarp : TXT.liveNode;
            byId('ndLiveText').textContent = TXT.reading;
            show('ndLiveModal');
            liveStop();
            livePull();
            liveTimer = setInterval(function () {
                if (!byId('ndLiveModal').classList.contains('show')) { liveStop(); return; }
                livePull();
            }, 3000);
        };
        window.ndLiveClose = function () {
            liveStop();
            hide('ndLiveModal');
        };

        // --------------------------------------------------------- routing
        window.ndOpenRoute = function () {
            mode = state.all ? 'all' : 'custom';
            byId('ndPickAll').classList.toggle('on', mode === 'all');
            byId('ndPickCustom').classList.toggle('on', mode !== 'all');
            var picked = state.presets || [];
            qa('.nd-group-box').forEach(function (box) {
                box.checked = picked.indexOf(box.value) >= 0;
            });
            byId('ndSites').value = state.sites || '';
            ndGroupPaint();
            show('ndRouteModal');
        };

        window.ndPickMode = function (wanted) {
            var go = function () {
                mode = wanted;
                byId('ndPickAll').classList.toggle('on', mode === 'all');
                byId('ndPickCustom').classList.toggle('on', mode !== 'all');
                byId('ndGroups').classList.toggle('nd-dim', mode === 'all');
            };
            if (wanted === 'all' && typeof window.wsConfirm === 'function') {
                window.wsConfirm({ title: TXT.askAllTitle, message: TXT.askAll, confirmText: TXT.yes, cancelText: TXT.no })
                    .then(function (yes) { if (yes) { go(); } });
                return;
            }
            go();
        };

        window.ndGroupPaint = function () {
            qa('.nd-group-box').forEach(function (box) {
                var row = byId('ndGroup' + box.value);
                if (row) { row.classList.toggle('on', box.checked); }
            });
        };

        // watashi v12.3.77dev: open one group's site list, and paint each site
        // by whether it is in. Turning a group off dims and re-enables all of
        // its sites (the whole group is out either way); turning it back on
        // restores the checkboxes as they were left.
        window.ndToggleSites = function (key) {
            var box = byId('ndSites' + key);
            if (!box) { return; }
            box.classList.toggle('nd-hidden');
            var btn = box.parentNode.querySelector('.nd-group-open i');
            if (btn) { btn.classList.toggle('fa-chevron-down'); btn.classList.toggle('fa-chevron-up'); }
        };

        window.ndSitePaint = function (box) {
            box.closest('.nd-site').classList.toggle('in', box.checked);
        };

        // watashi v12.3.77dev: open the "what does this rule-set cover" list
        // under a geo chip. The chip stays a working on/off switch; the arrow
        // only folds the coverage row.
        // watashi v12.3.78dev: a chip the admin unticked paints struck-through;
        // its direct rule (or drop from the parent group) happens in the backend.
        window.ndCoverPaint = function (box) {
            box.closest('.nd-cover').classList.toggle('on', box.checked);
        };

        window.ndToggleCovers = function (key, idx) {
            var row = byId('ndCovers' + key + idx);
            if (!row) { return; }
            row.classList.toggle('nd-hidden');
            var wrap = byId('ndWrap' + key + idx);
            var icon = wrap && wrap.querySelector('.nd-covers-open i');
            if (icon) { icon.classList.toggle('fa-chevron-down'); icon.classList.toggle('fa-chevron-up'); }
        };

        window.ndSaveRoute = function () {
            var picked = qa('.nd-group-box').filter(function (box) { return box.checked; })
                .map(function (box) { return box.value; });
            // watashi v12.3.77dev: the unticked sites of the ticked groups. A
            // site of a group that is off is not counted — the whole group is
            // out anyway.
            var out = [];
            qa('.nd-site-box').forEach(function (box) {
                var group = box.getAttribute('data-group');
                if (!box.checked && picked.indexOf(group) >= 0) { out.push(box.value); }
            });
            // watashi v12.3.78dev: the unticked covers of the ticked rule-sets.
            // A cover of an unticked rule-set rides with its group — dropped here.
            var covOut = [];
            qa('.nd-cover-box').forEach(function (box) {
                var grp = box.getAttribute('data-cgroup');
                if (!box.disabled && !box.checked && picked.indexOf(grp) >= 0) { covOut.push(box.value); }
            });
            var btn = byId('ndRouteSave');
            if (!claim('routing', btn, TXT.busy)) { return; }
            ask({ action: 'routing', mode: mode, presets: picked, excluded: out, cover_excluded: covOut, sites: byId('ndSites').value })
                .then(function (data) {
                    var good = after(data);
                    release(btn, good);
                    if (good) { hide('ndRouteModal'); }
                })
                .catch(function () { release(btn, false); say(TXT.failed, 'error'); });
        };

        // ---------------------------------------------------------- engine
        var wanted = {};

        window.ndSeg = function (key, value) {
            wanted[key] = value;
            var box = byId({ MODE: 'ndSegMode', IPV: 'ndSegIpv', SCAN: 'ndSegScan', COUNTRY: 'ndSegCountry' }[key]);
            if (box) {
                qa('#' + box.id + ' button').forEach(function (btn) {
                    btn.classList.toggle('on', btn.getAttribute('data-v') === value);
                });
            }
            if (key === 'MODE') {
                byId('ndCountryField').classList.toggle('nd-hidden', value !== 'cfon');
            }
        };

        window.ndOpenConf = function () {
            var conf = state.settings || {};
            wanted = {};
            ndSeg('MODE', conf.MODE || 'warp');
            ndSeg('IPV', conf.IPV || 'auto');
            ndSeg('SCAN', conf.SCAN === '0' ? '0' : '1');
            ndSeg('COUNTRY', conf.COUNTRY || 'AT');
            byId('ndDns').value = conf.DNS || '1.1.1.1';
            byId('ndTest').value = conf.TEST_URL || 'http://1.1.1.1';
            byId('ndKey').value = '';
            byId('ndKey').placeholder = state.has_key ? '********-********-********' : 'XXXXXXXX-XXXXXXXX-XXXXXXXX';
            wanted = {};
            show('ndConfModal');
        };

        window.ndSaveConf = function () {
            var conf = state.settings || {};
            var send = {};
            var pick = function (key, value) {
                if (value !== '' && value !== (conf[key] || '')) { send[key] = value; }
            };
            pick('MODE', wanted.MODE || conf.MODE || '');
            pick('IPV', wanted.IPV || conf.IPV || '');
            pick('SCAN', wanted.SCAN || conf.SCAN || '');
            pick('DNS', byId('ndDns').value.trim());
            pick('TEST_URL', byId('ndTest').value.trim());
            if ((wanted.MODE || conf.MODE) === 'cfon') {
                pick('COUNTRY', wanted.COUNTRY || conf.COUNTRY || '');
            }
            var body = { action: 'engine', settings: send };
            var key = byId('ndKey').value.trim();
            if (key) { body.plus_code = key; }
            var btn = byId('ndConfSave');
            if (!claim('engine', btn, TXT.busy)) { return; }
            ask(body).then(function (data) {
                var good = after(data);
                release(btn, good);
                if (good) { hide('ndConfModal'); }
            }).catch(function () { release(btn, false); say(TXT.failed, 'error'); });
        };

        var form = byId('ndApplyForm');
        if (form) {
            
            form.addEventListener('submit', function (event) {
                var btn = byId('ndApplyBtn');
                if (inFlight) {
                    event.preventDefault();
                    say(TXT.oneAtATime, 'info');
                    return;
                }
                inFlight = 'apply';
                if (btn) { window.setTimeout(function () { runStart(btn, TXT.busy); }, 0); }
            });
        }

        paint(state);
        if (state.busy) { watch(true); }
    })();

    // ------------------------------ wireguard nodes (watashi v12.3.58dev)
    var wgState = { nodes: [], editing: null };
    var wgBy = function (id) { return document.getElementById(id); };

    window.ndWgOpen = function () {
        wgState.editing = null;
        wgBy('ndWgTitle').textContent = "\u0627\u0641\u0632\u0648\u062f\u0646 \u0646\u0648\u062f \u0648\u0627\u06cc\u0631\u06af\u0627\u0631\u062f";
        wgBy('ndWgName').value = '';
        wgBy('ndWgName').disabled = false;
        wgBy('ndWgOrig').value = '';
        wgBy('ndWgConf').value = '';
        wgBy('ndWgMsg').style.display = 'none';
        ndWgDropSay("\u0641\u0627\u06cc\u0644 .conf \u0631\u0627 \u0647\u0645\u06cc\u0646\u200c\u062c\u0627 \u0631\u0647\u0627 \u06a9\u0646\u06cc\u062f \u06cc\u0627 \u0628\u0631\u0627\u06cc \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0644\u06cc\u06a9 \u06a9\u0646\u06cc\u062f");
        ndWgSummary();
        ndWgTab('conf');
        window.ndShow('ndWgModal');
    };

    // watashi v12.3.62dev: the card's gear opens the same popup for the node
    // the card is showing, so an existing node's settings and configs are
    // reachable without adding it again.
    window.ndWgEditCurrent = function () {
        var name = wgState.active || (wgState.nodes[0] && wgState.nodes[0].name);
        if (name) { ndWgEdit(name); } else { ndWgOpen(); }
    };

    window.ndWgEdit = function (name) {
        var row = wgNodeOf(name) || { name: name, conf: '', node_settings: {} };
        wgState.editing = name;
        wgBy('ndWgTitle').textContent = "\u0648\u06cc\u0631\u0627\u06cc\u0634 \u0646\u0648\u062f" + ' ' + name;
        wgBy('ndWgName').value = name;
        wgBy('ndWgName').disabled = true;
        wgBy('ndWgOrig').value = name;
        wgBy('ndWgConf').value = row.conf || '';
        wgBy('ndWgMsg').style.display = 'none';
        ndWgDropSay("\u0641\u0627\u06cc\u0644 .conf \u0631\u0627 \u0647\u0645\u06cc\u0646\u200c\u062c\u0627 \u0631\u0647\u0627 \u06a9\u0646\u06cc\u062f \u06cc\u0627 \u0628\u0631\u0627\u06cc \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0644\u06cc\u06a9 \u06a9\u0646\u06cc\u062f");
        ndWgSummary();
        ndWgTab('conf');
        window.ndShow('ndWgModal');
    };

    // watashi v12.3.61dev: the popup has three tabs — the conf, the settings of
    // the node (its roles, DNS, MTU, keepalive and own domain) and the configs
    // of a multi-location node.
    var wgTab = 'conf';
    window.ndWgTab = function (which) {
        wgTab = which;
        Array.prototype.slice.call(document.querySelectorAll('#ndWgModal .ws-tab')).forEach(function (tab) {
            tab.classList.toggle('active', tab.getAttribute('data-wg-tab') === which);
        });
        Array.prototype.slice.call(document.querySelectorAll('#ndWgModal .ws-pane')).forEach(function (pane) {
            pane.classList.toggle('active', pane.getAttribute('data-wg-pane') === which);
        });
        if (which === 'settings') { ndWgSettingsFill(); }
        if (which === 'configs') { ndWgCfgLoad(); ndWgTypesLoad(); }
    };

    function ndWgDropSay(text) {
        var box = wgBy('ndWgDropSay');
        if (box) { box.textContent = text; }
    }

    // the file is read in the page: it never leaves the browser except as the
    // text the save sends, exactly as if it was pasted.
    window.ndWgFilePicked = function (input) {
        var file = input && input.files && input.files[0];
        if (!file) { return; }
        if (file.size > 200 * 1024) {
            wgSay("\u0627\u06cc\u0646 \u0641\u0627\u06cc\u0644 \u0627\u0632 \u0647\u0631 \u0641\u0627\u06cc\u0644 \u06a9\u0627\u0646\u0641\u06cc \u0628\u0632\u0631\u06af\u200c\u062a\u0631 \u0627\u0633\u062a.");
            return;
        }
        var reader = new FileReader();
        reader.onload = function () {
            wgBy('ndWgConf').value = String(reader.result || '');
            ndWgDropSay(file.name);
            ndWgSummary();
            wgBy('ndWgMsg').style.display = 'none';
            if (!wgBy('ndWgName').value.trim()) {
                var guess = file.name.replace(/\.(conf|txt)$/i, '').toLowerCase()
                    .replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32);
                if (guess) { wgBy('ndWgName').value = guess; }
            }
        };
        reader.readAsText(file);
    };

    (function () {
        var drop = wgBy('ndWgDrop');
        if (!drop) { return; }
        ['dragenter', 'dragover'].forEach(function (ev) {
            drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); });
        });
        ['dragleave', 'drop'].forEach(function (ev) {
            drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
        });
        drop.addEventListener('drop', function (e) {
            var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
            if (!file) { return; }
            var input = wgBy('ndWgFile');
            var list = new DataTransfer();
            list.items.add(file);
            input.files = list.files;
            window.ndWgFilePicked(input);
        });
    })();

    // a small read of the pasted conf, so the admin sees what was understood
    window.ndWgSummary = function () {
        var text = wgBy('ndWgConf').value || '';
        var box = wgBy('ndWgSummary');
        if (!box) { return; }
        box.textContent = '';
        if (!text.trim()) { return; }
        var get = function (key) {
            var m = text.match(new RegExp('^\\s*' + key + '\\s*=\\s*(.+)$', 'mi'));
            return m ? m[1].trim() : '';
        };
        var parts = [
            ['Address', get('Address')],
            ['Endpoint', get('Endpoint')],
            ['DNS', get('DNS')],
            ['MTU', get('MTU')],
            ['Keepalive', get('PersistentKeepalive')]
        ];
        parts.forEach(function (pair) {
            if (!pair[1]) { return; }
            var chip = document.createElement('span');
            var name = document.createElement('b');
            name.textContent = pair[0] + ': ';
            chip.appendChild(name);
            chip.appendChild(document.createTextNode(pair[1].slice(0, 60)));
            box.appendChild(chip);
        });
    };

    function wgSetSay(text) {
        var box = wgBy('ndWgSetMsg');
        if (!box) { return; }
        box.textContent = text || '';
        box.style.color = 'var(--danger, #ef4444)';
        box.style.display = text ? 'block' : 'none';
    }

    window.ndWgSettingsFill = function () {
        var name = wgBy('ndWgOrig').value || '';
        var row = name ? wgNodeOf(name) : null;
        var set = (row && (row.node_settings || {})) || {};
        var roles = set.roles || ['exit'];
        wgBy('ndWgRoleExit').checked = roles.indexOf('exit') !== -1;
        wgBy('ndWgRoleMulti').checked = roles.indexOf('multi') !== -1;
        wgBy('ndWgDns').value = set.dns || '';
        wgBy('ndWgMtu').value = set.mtu || 1420;
        wgBy('ndWgKeep').value = set.keepalive || 0;
        wgBy('ndWgDomain').value = set.node_domain || '';
        var off = !name;
        ['ndWgRoleExit', 'ndWgRoleMulti', 'ndWgDns', 'ndWgMtu', 'ndWgKeep', 'ndWgDomain', 'ndWgSetBtn'].forEach(function (id) {
            var el = wgBy(id);
            if (el) { el.disabled = off; }
        });
        wgSetSay(off ? "\u0627\u0648\u0644 \u0646\u0648\u062f \u0631\u0627 \u0630\u062e\u06cc\u0631\u0647 \u06a9\u0646\u06cc\u062f\u060c \u0628\u0639\u062f \u062a\u0646\u0638\u06cc\u0645\u0627\u062a\u0634 \u0631\u0627." : '');
    };

    window.ndWgSettingsSave = function (event) {
        event.preventDefault();
        var name = wgBy('ndWgOrig').value || '';
        if (!name) { return false; }
        var roles = [];
        if (wgBy('ndWgRoleExit').checked) { roles.push('exit'); }
        if (wgBy('ndWgRoleMulti').checked) { roles.push('multi'); }
        if (!roles.length) {
            wgSetSay("\u062d\u062f\u0627\u0642\u0644 \u06cc\u06a9 \u0646\u0642\u0634 \u0628\u0631\u0627\u06cc \u0646\u0648\u062f \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u06cc\u062f.");
            return false;
        }
        var btn = wgBy('ndWgSetBtn');
        btn.disabled = true;
        window.fetch(URLS.wgSettings, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
            body: JSON.stringify({
                csrf_token: CSRF, name: name, roles: roles,
                dns: wgBy('ndWgDns').value, mtu: wgBy('ndWgMtu').value,
                keepalive: wgBy('ndWgKeep').value, node_domain: wgBy('ndWgDomain').value
            })
        }).then(function (r) { return r.json(); }).then(function (data) {
            btn.disabled = false;
            if (!data.ok) { wgSetSay(data.log || TXT.failed); return; }
            after(data, data.log);
            wgLoad();
        }).catch(function () { btn.disabled = false; wgSetSay(TXT.failed); });
        return false;
    };

    var wgCfgs = [];
    var wgTypes = [];
    function wgCfgSay(text) {
        var box = wgBy('ndWgCfgMsg');
        if (!box) { return; }
        box.textContent = text || '';
        box.style.color = 'var(--danger, #ef4444)';
        box.style.display = text ? 'block' : 'none';
    }

    function ndWgTypesLoad() {
        var pick = wgBy('ndWgCfgProto');
        if (!pick) { return; }
        window.fetch(URLS.wgTypes, { headers: { 'X-Requested-With': 'fetch' } })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                wgTypes = (data && data.rows) || [];
                var keep = pick.value;
                pick.textContent = '';
                if (!wgTypes.length) {
                    var none = document.createElement('option');
                    none.value = ''; none.textContent = TXT.noType;
                    pick.appendChild(none);
                    return;
                }
                wgTypes.forEach(function (row) {
                    var opt = document.createElement('option');
                    opt.value = row.proto + '|' + row.network + '|' + row.security;
                    opt.textContent = row.label;
                    pick.appendChild(opt);
                });
                if (keep) { pick.value = keep; }
            })
            .catch(function () {});
    }

    window.ndWgCfgLoad = function () {
        var name = wgBy('ndWgOrig').value || '';
        var list = wgBy('ndWgCfgList');
        if (!list) { return; }
        if (!name) {
            list.innerHTML = '';
            wgBy('ndWgCfgEmpty').style.display = 'none';
            ndWgCfgFormShow(false);
            wgBy('ndWgCfgAddBtn').disabled = true;
            return;
        }
        wgBy('ndWgCfgAddBtn').disabled = false;
        window.fetch(URLS.wgConfigs + '?name=' + encodeURIComponent(name), { headers: { 'X-Requested-With': 'fetch' } })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                wgCfgs = data.rows || [];
                list.textContent = '';
                var count = wgBy('ndWgCfgCount');
                if (count) { count.textContent = wgCfgs.length ? (wgCfgs.length + '') : ''; }
                wgBy('ndWgCfgEmpty').style.display = wgCfgs.length ? 'none' : 'block';
                if (!wgCfgs.length) { return; }
                wgCfgs.forEach(function (row) {
                    var item = document.createElement('div');
                    item.className = 'nd-wg-cfg';
                    var nameBox = document.createElement('div');
                    nameBox.className = 'nd-wg-cfg-name';
                    nameBox.textContent = row.remark || ('#' + row.id);
                    var meta = document.createElement('small');
                    meta.className = 'nd-ltr';
                    var bits = [(row.protocol || '').toUpperCase(), ':' + (row.port || ''), row.enable ? TXT.working : TXT.off];
                    if ((row.sites || []).length) { bits.push((row.sites || []).join(', ')); }
                    meta.textContent = bits.join(' · ');
                    nameBox.appendChild(meta);
                    item.appendChild(nameBox);
                    var edit = document.createElement('button');
                    edit.type = 'button'; edit.className = 'nd-act'; edit.innerHTML = '<i class="fa-solid fa-pen"></i>';
                    edit.onclick = function () { ndWgCfgEdit(row.id); };
                    item.appendChild(edit);
                    var del = document.createElement('button');
                    del.type = 'button'; del.className = 'nd-act danger'; del.innerHTML = '<i class="fa-solid fa-trash"></i>';
                    del.onclick = function () { ndWgCfgDelete(row.id); };
                    item.appendChild(del);
                    list.appendChild(item);
                });
            });
    };

    function ndWgCfgFormShow(show) {
        wgBy('ndWgCfgForm').style.display = show ? 'flex' : 'none';
        var foot = wgBy('ndWgCfgFoot');
        if (foot) { foot.style.display = show ? 'none' : ''; }
    }

    function ndWgCfgTypeSet(proto, network, security) {
        var pick = wgBy('ndWgCfgProto');
        if (!pick) { return; }
        var want = (proto || 'vless') + '|' + (network || 'tcp') + '|' + (security || 'none');
        var found = false;
        Array.prototype.slice.call(pick.options).forEach(function (opt) {
            if (opt.value === want) { found = true; }
        });
        if (found) { pick.value = want; return; }
        if (!pick.options.length) {
            var opt = document.createElement('option');
            opt.value = want;
            opt.textContent = (proto || 'vless').toUpperCase() + ' · ' + (network || 'tcp') + ' · ' + (security || 'none');
            pick.appendChild(opt);
        }
        pick.value = want;
    }

    function ndWgCfgTypeGet() {
        var pick = wgBy('ndWgCfgProto');
        var parts = (pick && pick.value ? pick.value : 'vless|tcp|none').split('|');
        return { proto: parts[0] || 'vless', network: parts[1] || 'tcp', security: parts[2] || 'none' };
    }

    window.ndWgCfgNew = function () {
        ndWgCfgClear();
        ndWgCfgFormShow(true);
        var port = wgBy('ndWgCfgPort');
        if (!port.value) { port.value = 443; }
        wgBy('ndWgCfgRemark').focus();
    };

    function ndWgCfgClear() {
        wgBy('ndWgCfgId').value = '';
        wgBy('ndWgCfgRemark').value = '';
        ndWgCfgTypeSet('vless', 'tcp', 'none');
        wgBy('ndWgCfgPort').value = '';
        wgBy('ndWgCfgSites').value = '';
        wgBy('ndWgCfgEnable').checked = true;
        wgCfgSay('');
    }

    window.ndWgCfgCancel = function () {
        ndWgCfgClear();
        ndWgCfgFormShow(false);
    };

    window.ndWgCfgEdit = function (id) {
        var row = wgCfgs.filter(function (r) { return r.id === id; })[0];
        if (!row) { return; }
        ndWgCfgClear();
        wgBy('ndWgCfgId').value = row.id;
        wgBy('ndWgCfgRemark').value = row.remark || '';
        ndWgCfgTypeSet(row.protocol || 'vless', row.network || 'tcp', row.security || 'none');
        wgBy('ndWgCfgPort').value = row.port || '';
        wgBy('ndWgCfgSites').value = (row.sites || []).join(', ');
        wgBy('ndWgCfgEnable').checked = !!row.enable;
        ndWgCfgFormShow(true);
    };

    window.ndWgCfgSave = function () {
        var name = wgBy('ndWgOrig').value || '';
        if (!name) { return; }
        var btn = wgBy('ndWgCfgSaveBtn');
        btn.disabled = true;
        var kind = ndWgCfgTypeGet();
        window.fetch(URLS.wgConfigSave, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
            body: JSON.stringify({
                csrf_token: CSRF, name: name,
                id: wgBy('ndWgCfgId').value || 0,
                remark: wgBy('ndWgCfgRemark').value,
                protocol: kind.proto,
                network: kind.network,
                security: kind.security,
                port: wgBy('ndWgCfgPort').value,
                sites: wgBy('ndWgCfgSites').value,
                enable: wgBy('ndWgCfgEnable').checked
            })
        }).then(function (r) { return r.json(); }).then(function (data) {
            btn.disabled = false;
            if (!data.ok) { wgCfgSay(data.log || TXT.failed); return; }
            after(data, data.log);
            ndWgCfgFormShow(false);
            ndWgCfgClear();
            ndWgCfgLoad();
            wgLoad();
        }).catch(function () { btn.disabled = false; wgCfgSay(TXT.failed); });
    };

    window.ndWgCfgDelete = function (id) {
        var name = wgBy('ndWgOrig').value || '';
        if (!name) { return; }
        var ask = "\u0627\u06cc\u0646 \u06a9\u0627\u0646\u0641\u06cc\u06af \u0646\u0648\u062f \u062d\u0630\u0641 \u0634\u0648\u062f\u061f";
        var run = function () {
            window.fetch(URLS.wgConfigDelete, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
                body: JSON.stringify({ csrf_token: CSRF, name: name, id: id })
            }).then(function (r) { return r.json(); }).then(function (data) {
                if (!data.ok) { wgCfgSay(data.log || TXT.failed); return; }
                after(data, data.log);
                ndWgCfgLoad();
                wgLoad();
            });
        };
        if (typeof window.wsConfirm === 'function') {
            window.wsConfirm({ title: TXT.deleteWord, message: ask, confirmText: TXT.deleteWord, cancelText: TXT.no, danger: true })
                .then(function (yes) { if (yes) { run(); } });
            return;
        }
        if (!window.confirm(ask)) { return; }
        run();
    };

    var wgSay = function (text, good) {
        var box = wgBy('ndWgMsg');
        box.textContent = text;
        box.style.color = good ? 'var(--ok, #22c55e)' : 'var(--danger, #ef4444)';
        box.style.display = text ? 'block' : 'none';
    };

    window.ndWgSave = function (event) {
        event.preventDefault();
        var body = {
            csrf_token: CSRF,
            name: wgBy('ndWgName').value.trim(),
            conf: wgBy('ndWgConf').value
        };
        if (wgState.editing) { body.orig = wgState.editing; }
        var btn = wgBy('ndWgSaveBtn');
        btn.disabled = true;
        window.fetch(URLS.wgSave, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json(); }).then(function (data) {
            btn.disabled = false;
            if (data.ok) {
                after(data);
                // watashi v12.3.82dev: saving a node closes its popup and the
                // card list refreshes at once, so the new card is right there.
                window.ndHide('ndWgModal');
                wgLoad();
            } else {
                wgSay(data.log || "\u0646\u0648\u062f \u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f.");
            }
        }).catch(function () { btn.disabled = false; wgSay("\u0646\u0648\u062f \u0630\u062e\u06cc\u0631\u0647 \u0646\u0634\u062f."); });
        return false;
    };

    // watashi v12.3.79dev: the card is the whole tunnel, so one picked node at
    // a time: its path, its route, its power and its probe live on the card,
    // and the list of nodes is the row of chips above the path.
    wgState.active = null;
    wgState.settings = {};

    // watashi v12.3.82dev: the line on a node card is temporary. It stays while
    // the work runs and a few seconds after it ends, then it clears itself so
    // no finished message sits on the card forever.
    var wgBarTimers = {};
    var WG_BAR_MS = 8000;
    window.ndWgBar = function (text, spinning, name) {
        var key = name || wgState.active;
        var card = wgCardOf(key);
        if (!card) { return; }
        var bar = card.querySelector('.nd-job');
        var box = card.querySelector('.nd-job-say');
        if (wgBarTimers[key]) { window.clearTimeout(wgBarTimers[key]); delete wgBarTimers[key]; }
        if (box) { box.textContent = text || ''; }
        if (bar) {
            bar.classList.toggle('nd-busy', !!spinning);
            bar.style.display = text || spinning ? '' : 'none';
        }
        if (!spinning && text) {
            wgBarTimers[key] = window.setTimeout(function () {
                delete wgBarTimers[key];
                if (!card.isConnected) { return; }
                var b = card.querySelector('.nd-job');
                var s = card.querySelector('.nd-job-say');
                if (s) { s.textContent = ''; }
                if (b) { b.style.display = 'none'; }
            }, WG_BAR_MS);
        }
    };

    var wgNodeOf = function (name) {
        return wgState.nodes.filter(function (n) { return n.name === name; })[0] || null;
    };

    function wgCardOf(name) {
        return document.querySelector('.nd-wg-card[data-node="' + (window.CSS && CSS.escape ? CSS.escape(name) : name) + '"]');
    }

    window.ndWgPick = function (name) {
        var row = wgNodeOf(name);
        if (!row) { return; }
        wgState.active = name;
        Array.prototype.slice.call(document.querySelectorAll('.nd-wg-card')).forEach(function (card) {
            card.classList.toggle('on', card.getAttribute('data-node') === name);
        });
        ndWgRoutePaint(row.settings || {});
    };

    window.ndWgPower = function (name, on) {
        if (!name) { return; }
        wgState.active = name;
        ndWgBar(on ? TXT.upBusy : TXT.downBusy, true, name);
        window.fetch(URLS.wgToggle, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
            body: JSON.stringify({ csrf_token: CSRF, name: name })
        }).then(function (r) { return r.json(); }).then(function (data) {
            after(data);
            ndWgBar(data.ok ? TXT.saved : (data.log || TXT.failed), false, name);
            // watashi v12.3.81dev: the card turns with the switch — green when
            // it is on, plain when it is off — so the colour never lies.
            if (data.ok) { ndWgPaint(name, on ? true : null); }
            wgLoad();
        }).catch(function () { ndWgBar(TXT.failed, false, name); });
    };

    // watashi: the six buttons of a node card. Each one carries its node, so a
    // page with several cards never has to guess which node was meant.
    window.ndWgAct = function (name, what) {
        wgState.active = name;
        var row = wgNodeOf(name);
        if (!row) { return; }
        ndWgPick(name);
        if (what === 'ip') { ndWgBar(TXT.ipSoon, false, name); return; }
        if (what === 'route') { ndWgRouteOpen(); return; }
        if (what === 'conf') { ndWgEdit(name); return; }
        if (what === 'speed') { ndWgSpeed(); return; }
        if (what === 'live') { ndLiveOpen('wg:' + name); return; }
        if (what === 'del') { ndWgDelete(name); return; }
    };

    window.ndWgDelete = function (name) {
        var run = function () {
            ndWgBar(TXT.delBusy, true, name);
            window.fetch(URLS.wgDelete, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
                body: JSON.stringify({ csrf_token: CSRF, name: name })
            }).then(function (r) { return r.json(); }).then(function (data) {
                if (!data.ok) { ndWgBar(data.log || TXT.failed, false, name); return; }
                // watashi v12.3.82dev: the card goes away as soon as the node is
                // removed; no reload needed. The apply notice comes from after().
                after(data);
                wgLoad();
            }).catch(function () { ndWgBar(TXT.failed, false, name); });
        };
        if (typeof window.wsConfirm === 'function') {
            window.wsConfirm({ title: TXT.deleteWord, message: TXT.delAsk, confirmText: TXT.deleteWord, cancelText: TXT.no, danger: true })
                .then(function (yes) { if (yes) { run(); } });
            return;
        }
        if (!window.confirm(TXT.delAsk)) { return; }
        run();
    };

    // ---- what goes through this node (the same sheet the WARP card opens)
    window.ndWgRouteHide = function () { window.ndHide('ndWgRouteModal'); };

    window.ndWgRouteOpen = function () {
        if (!wgState.active) { return; }
        ndWgRouteFill(wgState.settings || {});
        window.ndShow('ndWgRouteModal');
    };

    function ndWgRouteFill(settings) {
        var route = settings.wg_route || {};
        var presets = route.presets || [];
        var excluded = route.excluded || [];
        var covOut = route.cover_excluded || [];
        ndWgPickPaint(route.mode === 'all' ? 'all' : 'custom');
        Array.prototype.slice.call(document.querySelectorAll('.ndWg-group-box')).forEach(function (box) {
            box.checked = presets.indexOf(box.value) !== -1;
        });
        Array.prototype.slice.call(document.querySelectorAll('.ndWg-site-box')).forEach(function (box) {
            var on = excluded.indexOf(box.value) === -1;
            box.checked = on;
            ndWgSitePaint(box);
        });
        Array.prototype.slice.call(document.querySelectorAll('.ndWg-cover-box')).forEach(function (box) {
            box.checked = covOut.indexOf(box.value) === -1;
            ndWgCoverPaint(box);
        });
        var text = document.getElementById('ndWgSiteText');
        if (text) { text.value = route.sites || ''; }
        ndWgGroupPaint();
    }

    window.ndWgRoutePaint = function (settings) {
        var route = (settings && settings.wg_route) || {};
        var presets = route.presets || [];
        var sites = (route.sites || '').split('\n').filter(function (s) { return s.trim(); });
        var on = route.mode === 'all' || presets.length || sites.length;
        var card = wgCardOf(wgState.active);
        if (!card) { return; }
        var say = card.querySelector('.nd-wg-route-say');
        if (say) { say.textContent = on ? TXT.on : TXT.off; }
    };

    // the same sheet as the WARP card: pick a mode, fold a group open, fold
    // the coverage of a rule-set open, and save — every control behaves the
    // same way here so an admin who learned one card knows the other.
    function ndWgPickPaint(mode) {
        document.getElementById('ndWgPickCustom').classList.toggle('on', mode !== 'all');
        document.getElementById('ndWgPickAll').classList.toggle('on', mode === 'all');
        document.getElementById('ndWgGroups').classList.toggle('nd-dim', mode === 'all');
    }

    window.ndWgMode = function (wanted) {
        if (wanted === 'all' && typeof window.wsConfirm === 'function') {
            window.wsConfirm({ title: TXT.askAllTitle, message: TXT.askAll, confirmText: TXT.yes, cancelText: TXT.no })
                .then(function (yes) { if (yes) { ndWgPickPaint('all'); } });
            return;
        }
        ndWgPickPaint(wanted);
    };

    window.ndWgGroupPaint = function () {
        Array.prototype.slice.call(document.querySelectorAll('.ndWg-group-box')).forEach(function (box) {
            var row = document.getElementById('ndWgGroup' + box.value);
            if (row) { row.classList.toggle('on', box.checked); }
        });
    };

    window.ndWgToggleSites = function (key) {
        var box = document.getElementById('ndWgSites' + key);
        if (!box) { return; }
        box.classList.toggle('nd-hidden');
        var btn = box.parentNode.querySelector('.nd-group-open i');
        if (btn) { btn.classList.toggle('fa-chevron-down'); btn.classList.toggle('fa-chevron-up'); }
    };

    window.ndWgSitePaint = function (box) {
        box.closest('.nd-site').classList.toggle('in', box.checked);
    };

    window.ndWgCoverPaint = function (box) {
        box.closest('.nd-cover').classList.toggle('on', box.checked);
    };

    window.ndWgToggleCovers = function (key, idx) {
        var row = document.getElementById('ndWgCovers' + key + idx);
        if (!row) { return; }
        row.classList.toggle('nd-hidden');
        var wrap = document.getElementById('ndWgWrap' + key + idx);
        var icon = wrap && wrap.querySelector('.nd-covers-open i');
        if (icon) { icon.classList.toggle('fa-chevron-down'); icon.classList.toggle('fa-chevron-up'); }
    };

    window.ndWgRouteSave = function () {
        var name = wgState.active;
        if (!name) { return; }
        var btn = document.getElementById('ndWgRouteSaveBtn');
        var picked = Array.prototype.slice.call(document.querySelectorAll('.ndWg-group-box'))
            .filter(function (box) { return box.checked; })
            .map(function (box) { return box.value; });
        // only the unticked sites of the ticked groups count; a site of a
        // group that is off is out with its whole group anyway.
        var out = [];
        Array.prototype.slice.call(document.querySelectorAll('.ndWg-site-box')).forEach(function (box) {
            if (!box.checked && picked.indexOf(box.getAttribute('data-group')) >= 0) { out.push(box.value); }
        });
        var covOut = [];
        Array.prototype.slice.call(document.querySelectorAll('.ndWg-cover-box')).forEach(function (box) {
            if (!box.disabled && !box.checked && picked.indexOf(box.getAttribute('data-cgroup')) >= 0) { covOut.push(box.value); }
        });
        var mode = document.getElementById('ndWgPickAll').classList.contains('on') ? 'all' : 'custom';
        var sites = document.getElementById('ndWgSiteText').value;
        btn.disabled = true;
        window.fetch(URLS.wgRoute, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
            body: JSON.stringify({
                csrf_token: CSRF,
                name: name,
                mode: mode,
                presets: picked,
                excluded: out,
                cover_excluded: covOut,
                sites: sites
            })
        }).then(function (r) { return r.json(); }).then(function (data) {
            btn.disabled = false;
            if (!data.ok) { say(data.log || TXT.failed, 'error'); return; }
            var row = wgNodeOf(name);
            if (row) { row.settings = data.settings || { wg_route: { mode: mode, presets: picked, excluded: out, cover_excluded: covOut, sites: sites } }; }
            ndWgRoutePaint(row && row.settings);
            window.ndHide('ndWgRouteModal');
            after(data, data.log || TXT.saved);
        }).catch(function () { btn.disabled = false; say(TXT.failed, 'error'); });
    };

    // watashi v12.3.80dev: the speed test rides the node's own tunnel — the
    // commander runs its core for a few seconds with a local socks, reports
    // the connect time (the ping) and the download rate through it. Change IP
    // has no system behind it yet, so the button only says it is coming.
    // watashi v12.3.81dev: every node card borrows the WARP card's reading —
    // green while it answers, amber and «Not answering» when the last probe got
    // nothing back, plain when the node is off. The tiles follow the badge.
    window.ndWgPaint = function (name, alive) {
        var card = wgCardOf(name);
        if (!card) { return; }
        card.classList.toggle('nd-up', alive === true);
        card.classList.toggle('nd-warn', alive === false);
        var badge = card.querySelector('.nd-wg-badge');
        var word = badge && badge.querySelector('.nd-wg-badge-word');
        var say = card.querySelector('.nd-wg-service');
        var on = card.querySelector('input[data-wg-toggle]');
        var isOn = on ? !!on.checked : null;
        var text = alive === false ? TXT.dead : (alive === true || isOn ? TXT.working : TXT.off);
        if (badge) {
            badge.classList.toggle('up', alive !== false && (alive === true || isOn));
            badge.classList.toggle('warn', alive === false);
            badge.classList.toggle('down', alive === null && !isOn);
        }
        if (word) { word.textContent = text; }
        if (say) { say.textContent = text; }
    };

    // the two little tiles the WARP card has, filled from the node's cached
    // geo answer once the cards are on screen.
    function wgGeoLoad() {
        if (!URLS.wgGeo) { return; }
        window.fetch(URLS.wgGeo, { headers: { 'X-Requested-With': 'fetch' } })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                (data.rows || []).forEach(function (one) {
                    var at = '[data-geo-node="' + one.name + '"]';
                    qa('.nd-geo-loc' + at).forEach(function (el) { el.textContent = one.loc || '-'; });
                    qa('.nd-geo-org' + at).forEach(function (el) { el.textContent = one.org || '-'; });
                });
            }).catch(function () {});
    }

    window.ndWgSpeed = function () {
        var name = wgState.active;
        if (!name) { return; }
        ndWgBar(TXT.speedBusy, true, name);
        window.fetch(URLS.wgSpeed, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF },
            body: JSON.stringify({ csrf_token: CSRF, name: name })
        }).then(function (r) { return r.json(); }).then(function (data) {
            ndWgBar(data.log || (data.ok ? TXT.answered : TXT.failed), false, name);
            // the answer of the probe is the node's health: a node that says
            // nothing back goes amber and says so, exactly like the WARP card.
            ndWgPaint(name, data.ok ? true : false);
        }).catch(function () {
            ndWgBar(TXT.failed, false, name);
        });
    };

    window.ndWgIpSoon = function () {
        // no system behind it yet: the card's own line says what is coming,
        // so the empty promise stays on the node it belongs to.
        ndWgBar(TXT.soon, false, wgState.active);
    };

    function wgLoad() {
        window.fetch(URLS.wgList, { headers: { 'X-Requested-With': 'fetch' } })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                wgState.nodes = (data.rows || []).map(function (r) {
                    return {
                        name: (r.tag_name || '').replace('wg-node-', ''),
                        conf: r.conf || '',
                        address: r.address || '',
                        port: r.port || '',
                        core: r.core || '',
                        enable: !!r.enable,
                        local_ips: (r.settings || {}).local_ips || (r.opts || {}).local_ips || [],
                        node_settings: r.node_settings || {},
                settings: r.settings || r.opts || {},
                    };
                });
                // watashi v12.3.82dev: the server draws the cards again on every
                // list refresh, so a saved or deleted node shows on the page at
                // once — no apply, no reload. With no node only WARP is left and
                // it takes the whole row.
                if (typeof data.cards === 'string') {
                    var box = document.getElementById('ndWgCards');
                    if (box) { box.innerHTML = data.cards; }
                    var grid = document.getElementById('ndGrid');
                }
                var keep = wgNodeOf(wgState.active) ? wgState.active : (wgState.nodes[0] ? wgState.nodes[0].name : null);
                wgState.active = keep;
                if (keep) { ndWgPick(keep); }
                wgGeoLoad();
                var modal = document.getElementById('ndWgModal');
                if (modal && modal.classList.contains('show') && wgTab === 'settings') { ndWgSettingsFill(); }
            });
    }
    wgLoad();
    wgGeoLoad();

    // watashi v12.3.80dev: the add-node picker. Opens like the domain mode
    // chooser, searches its own cards, and for now routes the kinds that have
    // an editor to it; the calm ones answer "soon" instead of a dead click.
    function ndKindBy(id) { return document.getElementById(id); }
    function ndKindQa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
    window.ndKindSoonText = "\u0627\u06cc\u0646 \u0646\u0648\u0639 \u062f\u0631 \u0631\u0627\u0647 \u0627\u0633\u062a\u061b \u0627\u062f\u06cc\u062a\u0648\u0631\u0634 \u062f\u0631 \u06af\u0627\u0645\u200c\u0647\u0627\u06cc \u0628\u0639\u062f\u06cc \u0645\u06cc\u200c\u0622\u06cc\u062f.";
    window.ndKindOpen = function () {
        var search = ndKindBy('ndKindSearch');
        if (search) { search.value = ''; }
        ndKindQa('.nd-kind-card').forEach(function (card) { card.classList.remove('nd-hide'); });
        var box = ndKindBy('ndKindModal');
        if (box) { box.classList.add('show'); }
        if (search) { setTimeout(function () { search.focus(); }, 60); }
    };
    window.ndKindClose = function () {
        var box = ndKindBy('ndKindModal');
        if (box) { box.classList.remove('show'); }
    };
    window.ndKindPick = function (card) {
        var kind = card.getAttribute('data-kind');
        if (card.getAttribute('data-state') === 'soon') {
            if (typeof window.wsToast === 'function') { window.wsToast(window.ndKindSoonText, 'info'); }
            return;
        }
        window.ndKindClose();
        if (kind === 'wg' && typeof window.ndWgOpen === 'function') { window.ndWgOpen(); }
    };
    var ndKindSearch = ndKindBy('ndKindSearch');
    if (ndKindSearch) {
        ndKindSearch.addEventListener('input', function () {
            var needle = ndKindSearch.value.trim().toLowerCase();
            ndKindQa('.nd-kind-card').forEach(function (card) {
                card.classList.toggle('nd-hide', needle !== '' && card.getAttribute('data-find').indexOf(needle) === -1);
            });
        });
    }

(function () {
    var form = document.getElementById('ndApplyForm');
    if (!form || !window.wsPost) { return; }
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        var btn = document.getElementById('ndApplyBtn');
        if (btn) { btn.disabled = true; }
        window.wsPost(window.wsApi('actions/apply_configs'), {
            method: 'POST',
            body: new FormData(form)
        }).then(function () {
            var bar = document.getElementById('ndApply');
            if (bar) { bar.classList.remove('nd-show'); }
        }).catch(function () {
            var say = document.querySelector('.nd-apply-say span');
            if (say) { say.textContent = 'The panel did not answer.'; }
        }).then(function () { if (btn) { btn.disabled = false; } });
    });
    if (window.wsCsrf) {
        window.wsCsrf().then(function (token) {
            var box = form.querySelector('input[name="csrf_token"]');
            if (box && token) { box.value = token; }
        }).catch(function () {});
    }
})();
