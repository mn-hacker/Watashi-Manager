(function () {
        var JOBS = {"amnezia_status": {"ask": "Check the AmneziaWG tunnel now?", "body": "This only looks. Nothing on the server is changed.", "btn": "Run the check", "btn_icon": "fa-signal", "btn_kind": "line", "danger": false, "desc": "Reads the unit, the interface, the listening port, the firewall rule and every peer\u0027s last handshake, then says where the packets stop.", "effects": ["The real state of the tunnel is written to the log screen.", "Nothing is restarted."], "group": "watch", "icon": "fa-shield-halved", "key": "amnezia_status", "method": "get", "name": "Check the AmneziaWG tunnel", "note": "", "ok": "Yes, check", "tag": "Safe", "tag_kind": "safe", "tone": "cyan", "url": ""}, "apply": {"ask": "Apply the saved settings now?", "body": "The panel rebuilds the service files and loads them again.", "btn": "Apply now", "btn_icon": "fa-play", "btn_kind": "green", "danger": false, "desc": "Writes everything you saved into the running services. Run this after you change a setting, a domain or a proxy.", "effects": ["Saved settings are written to every service.", "Services are reloaded one after another.", "Connected people may drop for a few seconds."], "group": "daily", "icon": "fa-bolt", "key": "apply", "method": "post", "name": "Apply saved settings", "note": "", "ok": "Yes, apply", "tag": "Safe", "tag_kind": "safe", "tone": "green", "url": ""}, "backupnow": {"ask": "Write a backup now?", "body": "Nothing on the server changes. A json file is written into the backup folder.", "btn": "Back up", "btn_icon": "fa-download", "btn_kind": "green", "danger": false, "desc": "Writes a fresh backup of the database and sends it to every admin who connected the Telegram bot. The automatic backup follows the hours you chose in the Telegram settings.", "effects": ["A json backup is written.", "Admins with Telegram receive the file.", "Only the newest 48 backup files are kept."], "group": "daily", "icon": "fa-download", "key": "backupnow", "method": "post", "name": "Back up now", "note": "", "ok": "Yes, back up", "tag": "Safe", "tag_kind": "safe", "tone": "green", "url": ""}, "logs": {"ask": "", "body": "", "btn": "Go to the logs", "btn_icon": "fa-arrow-down", "btn_kind": "ghost", "danger": false, "desc": "The log reader sits at the bottom of this page. Pick any log file and watch it fill in live.", "effects": [], "group": "watch", "icon": "fa-file-lines", "key": "logs", "method": "jump", "name": "Open the log reader", "note": "", "ok": "", "quiet": true, "tag": "", "tag_kind": "safe", "tone": "purple", "url": ""}, "probe": {"ask": "Test sites for Reality now?", "body": "Nothing on the server is changed. The result is shown right here on this page.", "btn": "Start the test", "btn_icon": "fa-magnifying-glass", "btn_kind": "ghost", "danger": false, "desc": "Tries a list of well known sites and shows which of them your server can borrow as a Reality front.", "effects": ["A handful of sites are pinged from this server.", "The best answers are listed with their ping."], "group": "keys", "icon": "fa-satellite-dish", "key": "probe", "method": "probe", "name": "Find a Reality friendly site", "note": "The test takes up to twenty seconds.", "ok": "Yes, test", "tag": "Only looks", "tag_kind": "safe", "tone": "cyan", "url": ""}, "reality": {"ask": "Make a new Reality key pair?", "body": "The panel writes a new private and public key and asks you to apply the settings afterwards.", "btn": "Make new keys", "btn_icon": "fa-key", "btn_kind": "orange", "danger": true, "desc": "Makes a fresh Reality key pair. Use it when you think the old keys became known.", "effects": ["A new Reality key pair is stored.", "Every Reality link that is already handed out stops working.", "You are taken to Settings to apply the change."], "group": "keys", "icon": "fa-key", "key": "reality", "method": "get", "name": "New Reality keys", "note": "Everyone connected through Reality needs a new link afterwards.", "ok": "Yes, make new keys", "tag": "Users must resubscribe", "tag_kind": "warn", "tone": "purple", "url": ""}, "reinstall": {"ask": "Reinstall the whole panel?", "body": "Every service is set up again from the beginning. This is the longest and heaviest job on this page.", "btn": "Reinstall", "btn_icon": "fa-screwdriver-wrench", "btn_kind": "red", "danger": true, "desc": "Installs the panel and all services again from scratch. Only reach for this when nothing else helped.", "effects": ["All services are installed again.", "Everyone is disconnected until the work ends.", "It can take several minutes.", "Make sure you have a backup before you start."], "group": "fresh", "icon": "fa-screwdriver-wrench", "key": "reinstall", "method": "post", "name": "Reinstall everything", "note": "Download a backup first, from the Backup page.", "ok": "Yes, reinstall", "tag": "Heavy", "tag_kind": "red", "tone": "red", "url": ""}, "restart": {"ask": "Restart the services now?", "body": "Nothing is reinstalled and no setting is changed.", "btn": "Restart", "btn_icon": "fa-rotate", "btn_kind": "orange", "danger": false, "desc": "Stops and starts the proxy services again without touching any setting. A good first move when something stopped answering.", "effects": ["Every proxy service stops and starts again.", "The panel itself restarts too, so it stops answering for a few seconds.", "The result page waits for the panel and opens the way back on its own.", "Connected people drop once and come back on their own.", "It usually takes less than a minute."], "group": "daily", "icon": "fa-rotate", "key": "restart", "method": "post", "name": "Restart the services", "note": "", "ok": "Yes, restart", "tag": "", "tag_kind": "safe", "tone": "orange", "url": ""}, "status": {"ask": "Check every service now?", "body": "This only looks. Nothing on the server is changed.", "btn": "Run the check", "btn_icon": "fa-signal", "btn_kind": "line", "danger": false, "desc": "Asks the server which services are alive and prints the answer on the log screen.", "effects": ["The state of every service is written to the log screen.", "Nothing is restarted."], "group": "watch", "icon": "fa-heart-pulse", "key": "status", "method": "get", "name": "Check every service", "note": "", "ok": "Yes, check", "tag": "Safe", "tag_kind": "safe", "tone": "cyan", "url": ""}, "testnotify": {"ask": "Send a test message now?", "body": "One message is sent. Nothing on the server changes.", "btn": "Send the test", "btn_icon": "fa-paper-plane", "btn_kind": "ghost", "danger": false, "desc": "Sends one short Telegram message to every admin who connected the bot, so you can see whether the notifications really work.", "effects": ["The bot is woken with the saved token.", "Every admin with Telegram gets one message."], "group": "watch", "icon": "fa-paper-plane", "key": "testnotify", "method": "post", "name": "Send a test notification", "note": "Open the bot and press start first, otherwise Telegram has nobody to send to.", "ok": "Yes, send", "tag": "Only looks", "tag_kind": "safe", "tone": "cyan", "url": ""}, "update": {"ask": "Update the panel now?", "body": "The newest release is downloaded and installed on top of this one.", "btn": "Update", "btn_icon": "fa-cloud-arrow-down", "btn_kind": "blue", "danger": false, "desc": "Fetches the newest panel release and installs it. Your settings, users and domains are kept.", "effects": ["Settings, users and domains are kept.", "The panel and the services restart during the work.", "The page may look frozen for a few minutes."], "group": "fresh", "icon": "fa-cloud-arrow-down", "key": "update", "method": "post", "name": "Update the panel", "note": "Give it around five minutes and do not close the page.", "ok": "Yes, update", "tag": "Takes a while", "tag_kind": "warn", "tone": "blue", "url": ""}, "usage": {"ask": "Read the usage counters now?", "body": "The panel asks every service how much each user spent and stores the answer.", "btn": "Read now", "btn_icon": "fa-arrows-rotate", "btn_kind": "line", "danger": false, "desc": "Collects how much traffic each user has spent since the last read, and saves it in the panel.", "effects": ["User usage numbers are brought up to date.", "Nothing is restarted."], "group": "daily", "icon": "fa-chart-simple", "key": "usage", "method": "get", "name": "Read the usage counters", "note": "", "ok": "Yes, read", "tag": "Safe", "tag_kind": "safe", "tone": "blue", "url": ""}, "users": {"ask": "Push the user list to the services?", "body": "Only the user list is sent. Settings and services stay as they are.", "btn": "Push users", "btn_icon": "fa-user-check", "btn_kind": "line", "danger": false, "desc": "Hands the current list of users to the running services. Use it when a new user cannot connect yet but the settings are already fine.", "effects": ["Every service learns about the current users.", "Nobody is disconnected."], "group": "daily", "icon": "fa-users-gear", "key": "users", "method": "post", "name": "Push the user list", "note": "", "ok": "Yes, push", "tag": "Safe", "tag_kind": "safe", "tone": "cyan", "url": ""}, "wgusage": {"ask": "Read the WireGuard usage now?", "body": "Only the WireGuard counters are read.", "btn": "Read now", "btn_icon": "fa-arrows-rotate", "btn_kind": "line", "danger": false, "desc": "Collects the traffic WireGuard users have spent. This one is only needed while WireGuard is switched on.", "effects": ["WireGuard usage numbers are brought up to date.", "Nothing is restarted."], "group": "daily", "icon": "fa-shield-heart", "key": "wgusage", "method": "post", "name": "Read WireGuard usage", "note": "", "ok": "Yes, read", "tag": "Safe", "tag_kind": "safe", "tone": "cyan", "url": ""}};
        var TXT = {"copied": "The log was copied.", "copyFail": "The log could not be copied.", "goOn": "Go on", "lastRead": "Last read at", "levels": {"error": "error", "info": "info", "ok": "ok", "warn": "warn"}, "logEmpty": "This log file is still empty.", "logFail": "The log could not be read right now.", "noFiles": "There is no log file yet.", "nothingToCopy": "There is nothing to copy yet.", "probeFail": "The test could not be finished.", "probing": "Testing sites, this can take twenty seconds...", "starting": "Starting...", "tgCopied": "The start link was copied.", "tgCopyFail": "The start link could not be copied."};
        var LOG = {"first": "0-install.log", "key": "", "url": ""};
        var picked = LOG.first || '';
        var follow = true;
        var busy = false;
        var waiting = null;

        function el(id) {
            return document.getElementById(id);
        }

        /* say the result inside the button that was pressed: a floating toast
           sits over the cards and hides the very controls the page is about */
        function flash(btn, text) {
            if (!btn || !text) return;
            var span = btn.querySelector('span');
            if (!span) return;
            var old = span.textContent;
            span.textContent = text;
            btn.classList.add('ac-said');
            window.setTimeout(function () {
                span.textContent = old;
                btn.classList.remove('ac-said');
            }, 2200);
        }

        window.acJump = function () {
            var mark = el('ac-logs');
            if (mark) mark.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };

        window.acAsk = function (key) {
            var job = JOBS[key];
            if (!job) return;
            waiting = key;
            if (job.quiet) {
                window.acRun();
                return;
            }
            el('ac-ask-t').textContent = job.ask || job.name || '';
            el('ac-ask-d').textContent = job.body || '';
            var mic = el('ac-mic');
            mic.innerHTML = '';
            var sign = document.createElement('i');
            sign.className = job.danger ? 'fa-solid fa-skull-crossbones' : 'fa-solid fa-triangle-exclamation';
            mic.appendChild(sign);
            var yes = el('ac-yes');
            yes.className = 'ac-btn ' + (job.danger ? 'ac-btn-red' : 'ac-btn-green');
            el('ac-yes-t').textContent = job.ok || TXT.goOn;
            var box = el('ac-what');
            var list = el('ac-what-l');
            list.innerHTML = '';
            if (job.effects && job.effects.length) {
                box.classList.remove('ac-hide');
                job.effects.forEach(function (one) {
                    var row = document.createElement('li');
                    row.textContent = one;
                    list.appendChild(row);
                });
            } else {
                box.classList.add('ac-hide');
            }
            var over = el('ac-ask');
            over.classList.toggle('ac-hot', !!job.danger);
            over.classList.add('ac-show');
            veil(true);
            window.setTimeout(function () {
                yes.focus();
            }, 60);
        };

        window.acClose = function () {
            el('ac-ask').classList.remove('ac-show');
            waiting = null;
            veil(false);
        };

        window.acShut = function (ev) {
            if (ev && ev.target === el('ac-ask')) window.acClose();
        };

        window.acRun = function () {
            var job = JOBS[waiting];
            if (!job) return;
            if (job.method === 'jump') {
                window.acClose();
                window.acJump();
                return;
            }
            if (job.method === 'probe' || (window.wsJobUrl && job.method === 'get')) {
                window.acClose();
                probe(job);
                return;
            }
            var yes = el('ac-yes');
            yes.setAttribute('disabled', 'disabled');
            el('ac-yes-t').textContent = TXT.starting;
            if (job.method === 'post') {
                var form = el('ac-f-' + waiting);
                if (form) {
                    /* requestSubmit() still fires the submit event, so a host
                       page (the SPA) can take the post over instead of
                       navigating; a plain submit() would skip that event */
                    if (form.requestSubmit) form.requestSubmit();
                    else form.submit();
                    return;
                }
            }
            var href = window.wsJobUrl ? window.wsJobUrl(job.key) : job.url;
            if (href) {
                /* a job that opens the panel's own page: under the SPA it opens
                   in its own tab, so the dashboard keeps its state */
                if (window.wsJobUrl) window.open(href, '_blank', 'noopener');
                else window.location.href = href;
                return;
            }
            yes.removeAttribute('disabled');
            window.acClose();
        };

        function probe(job) {
            var over = el('ac-res');
            var body = el('ac-res-b');
            body.innerHTML = '';
            var wait = document.createElement('div');
            wait.className = 'ac-busy';
            var ring = document.createElement('span');
            ring.className = 'ac-spin';
            var say = document.createElement('span');
            say.textContent = TXT.probing;
            wait.appendChild(ring);
            wait.appendChild(say);
            body.appendChild(wait);
            over.classList.add('ac-show');
            veil(true);
            fetch(window.wsJobUrl ? window.wsJobUrl(job.key) : job.url, { credentials: 'same-origin' }).then(function (res) {
                if (!res.ok) throw new Error('no');
                return res.text();
            }).then(function (html) {
                var page = new DOMParser().parseFromString(html, 'text/html');
                var table = page.querySelector('table');
                body.innerHTML = '';
                if (table) {
                    body.appendChild(table);
                    return;
                }
                var plain = document.createElement('div');
                plain.className = 'ac-busy';
                plain.textContent = page.body ? (page.body.textContent || '').trim() : '';
                body.appendChild(plain);
            }).catch(function () {
                body.innerHTML = '';
                var sad = document.createElement('div');
                sad.className = 'ac-busy';
                sad.textContent = TXT.probeFail;
                body.appendChild(sad);
            });
        }

        window.acCloseRes = function () {
            el('ac-res').classList.remove('ac-show');
            veil(false);
        };

        /* a dialog takes the screen: the page under it stays where it is, dimmed
           and blurred by the backdrop like every other dialog in the panel, but
           is out of reach for a keyboard and a screen reader */
        function veil(on) {
            var wrap = document.querySelector('.ac-wrap');
            if (!wrap) return;
            if (on) {
                wrap.setAttribute('inert', '');
                wrap.setAttribute('aria-hidden', 'true');
            } else {
                wrap.removeAttribute('inert');
                wrap.removeAttribute('aria-hidden');
            }
        }
        window.acShutRes = function (ev) {
            if (ev && ev.target === el('ac-res')) window.acCloseRes();
        };

        function place(btn, pop) {
            var box = btn.getBoundingClientRect();
            var rtl = window.getComputedStyle(pop).direction === 'rtl';
            pop.style.minWidth = Math.max(210, box.width) + 'px';
            pop.style.visibility = 'hidden';
            pop.classList.add('ac-show');
            var tall = pop.offsetHeight;
            var room = window.innerHeight - box.bottom;
            var top = room > tall + 14 || box.top < tall + 14 ? box.bottom + 6 : box.top - tall - 6;
            var span = window.innerWidth - pop.offsetWidth - 8;
            pop.style.top = Math.max(8, top) + 'px';
            if (rtl) {
                pop.style.left = 'auto';
                pop.style.right = Math.max(8, Math.min(window.innerWidth - box.right, span)) + 'px';
            } else {
                pop.style.right = 'auto';
                pop.style.left = Math.max(8, Math.min(box.left, span)) + 'px';
            }
            pop.style.visibility = '';
        }

        window.acOpenPick = function (btn) {
            var pop = el('ac-pop');
            if (pop.classList.contains('ac-show')) {
                pop.classList.remove('ac-show');
                btn.classList.remove('ac-open');
                return;
            }
            btn.classList.add('ac-open');
            place(btn, pop);
        };

        function shutPick() {
            var pop = el('ac-pop');
            if (pop) pop.classList.remove('ac-show');
            var btn = el('ac-pickbtn');
            if (btn) btn.classList.remove('ac-open');
        }

        window.acPickLog = function (btn) {
            picked = btn.getAttribute('data-file') || '';
            el('ac-pk-tx').textContent = picked;
            var all = document.querySelectorAll('#ac-pop .ac-opt');
            for (var i = 0; i < all.length; i++) all[i].classList.remove('ac-picked');
            btn.classList.add('ac-picked');
            shutPick();
            el('ac-log-b').innerHTML = '';
            read();
        };

        document.addEventListener('click', function (ev) {
            var pick = ev.target.closest ? ev.target.closest('.ac-pick') : null;
            if (!pick) shutPick();
        });
        document.addEventListener('keydown', function (ev) {
            if (ev.key !== 'Escape') return;
            shutPick();
            if (el('ac-ask').classList.contains('ac-show')) window.acClose();
            if (el('ac-res').classList.contains('ac-show')) window.acCloseRes();
        });
        window.addEventListener('resize', shutPick);
        // watashi v12.2.68: the capture phase saw the scrolling inside the list too,
        // so reading a long list of files closed the list under the hand.
        window.addEventListener('scroll', function (ev) {
            var t = ev.target;
            if (t && t.closest && t.closest('.ac-pick, #ac-pop')) return;
            shutPick();
        }, true);

        function beat(alive) {
            var dot = el('ac-beat');
            if (dot) dot.classList.toggle('ac-off', !alive);
        }

        function levelOf(line) {
            var low = line.toLowerCase();
            if (low.indexOf('error') >= 0 || low.indexOf('failed') >= 0 || low.indexOf('fatal') >= 0 || low.indexOf('critical') >= 0) return 'error';
            if (low.indexOf('warn') >= 0) return 'warn';
            if (low.indexOf('finished') >= 0 || low.indexOf('success') >= 0 || low.indexOf('done') >= 0 || low.indexOf('active (running)') >= 0) return 'ok';
            return 'info';
        }

        var ACCSSY = /^\s*[@.#a-zA-Z][^{}]*\{[^{}]*\}\s*$/;

        function acPlain(html) {
            var page = new DOMParser().parseFromString(html || '', 'text/html');
            if (!page) return String(html || '');
            var junk = page.querySelectorAll('style, script, link, meta, title');
            for (var j = 0; j < junk.length; j++) {
                if (junk[j].parentNode) junk[j].parentNode.removeChild(junk[j]);
            }
            return (page.body ? page.body.textContent : '') || '';
        }

        function draw(text) {
            var body = el('ac-log-b');
            var raw = String(text || '').replace(/####\d+####[\s\S]*?####[\s\S]*?####/g, '').split('\n');
            var keep = [];
            for (var i = 0; i < raw.length; i++) {
                var line = raw[i].replace(/\s+$/, '');
                if (line && !ACCSSY.test(line)) keep.push(line);
            }
            keep = keep.slice(-400);
            body.innerHTML = '';
            if (!keep.length) {
                var none = document.createElement('div');
                none.className = 'ac-empty';
                none.textContent = TXT.logEmpty;
                body.appendChild(none);
            } else {
                keep.forEach(function (line) {
                    var row = document.createElement('div');
                    row.className = 'ac-line';
                    var kind = levelOf(line);
                    var mark = document.createElement('span');
                    mark.className = 'ac-lv ac-lv-' + kind;
                    mark.textContent = TXT.levels[kind] || kind;
                    var say = document.createElement('span');
                    say.className = 'ac-lt';
                    say.textContent = line;
                    row.appendChild(mark);
                    row.appendChild(say);
                    body.appendChild(row);
                });
            }
            el('ac-count').textContent = String(keep.length);
            el('ac-when').textContent = TXT.lastRead + ' ' + new Date().toLocaleTimeString('en-GB');
            if (follow) body.scrollTop = body.scrollHeight;
        }

        function sorry(words) {
            var body = el('ac-log-b');
            if (body.querySelector('.ac-line')) return;
            body.innerHTML = '';
            var note = document.createElement('div');
            note.className = 'ac-empty';
            note.textContent = words;
            body.appendChild(note);
        }

        function read() {
            if (!(window.wsLogUrl || LOG.url) || !picked) {
                beat(false);
                sorry(TXT.noFiles);
                return;
            }
            if (busy) return;
            busy = true;
            var load = new FormData();
            load.append('file', picked);
            fetch((window.wsLogUrl || LOG.url) + '?r=' + Math.random(), {
                method: 'POST',
                body: load,
                credentials: 'same-origin',
                headers: { 'Watashi-API-Key': LOG.key || window.wsLogKey || '' }
            }).then(function (res) {
                if (!res.ok) throw new Error('no');
                return res.text();
            }).then(function (html) {
                draw(acPlain(html));
                beat(true);
            }).catch(function () {
                beat(false);
                sorry(TXT.logFail);
            }).then(function () {
                busy = false;
            });
        }

        window.acReload = function () {
            read();
        };

        window.acFollow = function () {
            follow = !follow;
            var btn = el('ac-follow');
            btn.classList.toggle('ac-on', follow);
            if (follow) {
                var body = el('ac-log-b');
                body.scrollTop = body.scrollHeight;
            }
        };

        window.acCopyLog = function (btn) {
            var rows = document.querySelectorAll('#ac-log-b .ac-lt');
            if (!rows.length) {
                flash(btn, TXT.nothingToCopy);
                return;
            }
            var lines = [];
            for (var i = 0; i < rows.length; i++) lines.push(rows[i].textContent);
            var text = lines.join('\n');
            var done = function () {
                flash(btn, TXT.copied);
            };
            var fail = function () {
                flash(btn, TXT.copyFail);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done).catch(fail);
                return;
            }
            var pad = document.createElement('textarea');
            pad.value = text;
            pad.setAttribute('readonly', 'readonly');
            pad.style.position = 'fixed';
            pad.style.opacity = '0';
            document.body.appendChild(pad);
            pad.select();
            try {
                document.execCommand('copy');
                done();
            } catch (err) {
                fail();
            }
            document.body.removeChild(pad);
        };

        /* watashi v12.2.130co: one button, one link, no dialog boxes */
        document.addEventListener('click', function (ev) {
            var hit = ev.target && ev.target.closest ? ev.target.closest('.ac-tg-cp') : null;
            if (!hit) return;
            ev.preventDefault();
            var link = hit.getAttribute('data-link') || '';
            if (!link) return;
            var done = function () {
                flash(hit, TXT.tgCopied);
            };
            var fail = function () {
                flash(hit, TXT.tgCopyFail);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(link).then(done).catch(fail);
                return;
            }
            var pad = document.createElement('textarea');
            pad.value = link;
            pad.setAttribute('readonly', 'readonly');
            pad.style.position = 'fixed';
            pad.style.opacity = '0';
            document.body.appendChild(pad);
            pad.select();
            try {
                document.execCommand('copy');
                done();
            } catch (err) {
                fail();
            }
            document.body.removeChild(pad);
        });

        if (picked) {
            var first = document.querySelector('#ac-pop .ac-opt');
            if (first) first.classList.add('ac-picked');
            read();
            window.setInterval(function () {
                if (!document.hidden) read();
            }, 4000);
        } else {
            beat(false);
            sorry(TXT.noFiles);
        }
    })();


/* Under the SPA the page must not navigate: a job's post form goes out through
   the panel api and the page stays where it is. The panel page itself keeps
   its own submit, this only runs when the api helpers are on the page. */
(function () {
    if (typeof window.wsApi !== 'function') {
        return;
    }
    var jobs = {"amnezia_status": "amnezia_status", "apply": "apply_configs", "backupnow": "backup_now", "probe": "get_some_random_reality_friendly_domain", "reality": "change_reality_keys", "reinstall": "reinstall", "restart": "reset", "status": "status", "testnotify": "test_notification", "update": "update", "usage": "update_usage", "users": "apply_users", "wgusage": "update_wg_usage"};
    var words = {"start": "Starting...", "done": "Done.", "failed": "That did not work. Try again."};

    window.wsJobUrl = function (key) {
        return jobs[key] ? wsApi('actions/' + jobs[key]) : '';
    };
    if (typeof window.wsPanelApi === 'function') {
        window.wsLogUrl = wsPanelApi('api/v2/admin/log/');
    }

    /* the answer belongs on the page, not in a floating toast that covers
       the cards: it is written into the panel's own result dialog */
    function saySaid(text) {
        var over = document.getElementById('ac-res');
        var body = document.getElementById('ac-res-b');
        if (!over || !body) return false;
        body.innerHTML = '';
        var box = document.createElement('div');
        box.className = 'ac-busy';
        box.textContent = text;
        body.appendChild(box);
        var wrap = document.querySelector('.ac-wrap');
        if (wrap) {
            wrap.setAttribute('inert', '');
            wrap.setAttribute('aria-hidden', 'true');
        }
        over.classList.add('ac-show');
        return true;
    }

    /* the hidden form carries the endpoint name itself
       (data-ws-job="apply_configs"), so it can be posted straight */
    document.addEventListener('submit', function (event) {
        var form = event.target;
        if (!form || !form.getAttribute || !form.getAttribute('data-ws-job')) {
            return;
        }
        event.preventDefault();
        var url = wsApi('actions/' + form.getAttribute('data-ws-job'));
        wsPost(url, { method: 'POST', body: new FormData(form) }).then(function (res) {
            if (!res.ok) {
                throw new Error('HTTP ' + res.status);
            }
            return res.text();
        }).then(function (body) {
            var said = '';
            try {
                said = JSON.parse(body).log || '';
            } catch (err) {
                said = '';
            }
            var ask = document.getElementById('ac-ask');
            if (ask) {
                ask.classList.remove('ac-show');
            }
            saySaid(said || words.done);
        }).catch(function () {
            var ask = document.getElementById('ac-ask');
            if (ask) {
                ask.classList.remove('ac-show');
            }
            saySaid(words.failed);
        });
    });

    /* The panel mints the log api key per session and puts it in the page; a
       static fragment cannot carry a secret, so it is asked for once here. */
    fetch(wsApi('actions/log_key'), {
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
    }).then(function (res) {
        if (!res.ok) {
            throw new Error('HTTP ' + res.status);
        }
        return res.json();
    }).then(function (body) {
        window.wsLogKey = body && body.api_key ? body.api_key : '';
        /* the page booted before this file ran, so its first read() had no
           address and no key; ask it to read the picked file again */
        if (typeof window.acReload === 'function') {
            window.acReload();
        }
    }).catch(function () {
        window.wsLogKey = '';
    });
})();
