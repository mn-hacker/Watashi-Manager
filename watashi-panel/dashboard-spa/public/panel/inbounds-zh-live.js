
    (function () {
        'use strict';

        var URLS = {
            state: wsApi('inbounds/state'),
            keys: wsApi('inbounds/keys'),
            port: wsApi('inbounds/port'),
            check: wsApi('inbounds/check'),
            save: wsApi('inbounds/save'),
            toggle: wsApi('inbounds/toggle'),
            del: wsApi('inbounds/delete'),
            apply: wsApi('inbounds/apply')
        };
        var CSRF = "demo";
        var OPT = {"address": "", "alpns": ["h2,http/1.1", "h2", "http/1.1"], "fingerprints": ["", "chrome", "firefox", "safari", "random", "randomized"], "max_rows": 50, "networks": ["tcp", "ws", "grpc", "httpupgrade", "xhttp"], "outbounds": ["default", "direct", "warp"], "protocols": ["vless", "vmess", "trojan", "shadowsocks", "hysteria2", "tuic", "anytls", "naive", "shadowtls", "ss2022", "snell"], "sb_protocols": ["hysteria2", "tuic", "anytls", "naive", "shadowtls", "ss2022", "snell"], "securities": ["none", "tls", "reality"], "snell_versions": [4, 5, 6], "ss2022_methods": ["2022-blake3-aes-128-gcm", "2022-blake3-aes-256-gcm"], "ss_methods": ["aes-128-gcm", "aes-256-gcm", "chacha20-ietf-poly1305"], "stls_versions": [1, 2, 3], "tls_domains": [], "tls_versions": ["1.2", "1.3"], "tuic_ccs": ["cubic", "new_reno", "bbr"], "vmess_securities": ["auto", "aes-128-gcm", "chacha20-poly1305", "none"], "warp_on": false, "xhttp_modes": ["auto", "packet-up", "stream-up", "stream-one"]};
        var TXT = {
            newTitle: "\u65b0\u5efa\u5165\u7ad9",
            editTitle: "\u7f16\u8f91\u5165\u7ad9",
            none: "\u65e0",
            st: {
                serving: "\u670d\u52a1\u4e2d",
                pending: "\u5c1a\u672a\u5e94\u7528",
                down: "\u672a\u76d1\u542c",
                rejected: "\u88ab xray \u62d2\u7edd",
                held: "\u6682\u7f13",
                paused: "\u5df2\u6682\u505c",
                off: "\u5173"
            },
            downNote: "xray \u5df2\u8fd0\u884c\uff0c\u4f46\u6b64\u7aef\u53e3\u4e0a\u6ca1\u6709\u76d1\u542c\u3002\u8bf7\u70b9\u51fb\u201c\u5e94\u7528\u201d\uff0c\u82e5\u4ecd\u5982\u6b64\u8bf7\u67e5\u770b\u65e5\u5fd7\u3002",
            pausedNote: "\u56e0\u9762\u677f\u5904\u4e8e\u7b80\u5355\u6a21\u5f0f\u800c\u6682\u505c\u3002",
            simpleKeep: "\u9762\u677f\u5904\u4e8e\u7b80\u5355\u6a21\u5f0f\u3002\u4e0b\u65b9\u5165\u7ad9\u6309\u9000\u51fa\u9ad8\u7ea7\u6a21\u5f0f\u65f6\u7684\u9009\u62e9\u7ee7\u7eed\u63d0\u4f9b\u670d\u52a1\u3002",
            simplePause: "\u9762\u677f\u5904\u4e8e\u7b80\u5355\u6a21\u5f0f\uff0c\u56e0\u6b64\u4e0b\u65b9\u5165\u7ad9\u5df2\u6682\u505c\u3002\u5207\u6362\u5230\u9ad8\u7ea7\u6a21\u5f0f\u4ee5\u6062\u590d\u670d\u52a1\u3002",
            simpleEmpty: "\u9762\u677f\u5904\u4e8e\u7b80\u5355\u6a21\u5f0f\u3002\u5207\u6362\u5230\u9ad8\u7ea7\u6a21\u5f0f\u4ee5\u5728\u6b64\u521b\u5efa\u5165\u7ad9\u3002",
            // watashi v12.3.42dev: the texts of the whole page name no core any more
            applying: "\u6b63\u5728\u670d\u52a1\u5668\u4e0a\u5e94\u7528\u3002\u53ea\u6709\u5165\u7ad9\u53d1\u751f\u53d8\u66f4\u7684\u5185\u6838\u4f1a\u91cd\u542f\u4e00\u6b21\uff0c\u7ea6\u4e00\u79d2\u3002",
            notApplied: "\u90e8\u5206\u66f4\u6539\u5c1a\u672a\u5e94\u7528\u5230\u670d\u52a1\u5668\u3002",
            someRefused: "\u670d\u52a1\u5668\u62d2\u7edd\u4e86\u4e00\u4e9b\u5165\u7ad9\u3002\u5b83\u4eec\u5df2\u88ab\u6392\u9664\uff0c\u5176\u4f59\u6b63\u5e38\u670d\u52a1\uff1a",
            allRefused: "The server refused the hand built inbounds, so they are left out. The panel\u0027s own configs keep serving.",
            applyNow: "\u7acb\u5373\u5e94\u7528",
            tryAgain: "\u91cd\u8bd5",
            started: "\u5df2\u4fdd\u5b58\u3002\u6b63\u5728\u670d\u52a1\u5668\u4e0a\u5e94\u7528\u3002",
            queued: "\u5df2\u4fdd\u5b58\u3002\u53e6\u4e00\u4e2a\u5e94\u7528\u6b63\u5728\u8fdb\u884c\uff0c\u6b64\u66f4\u6539\u5c06\u968f\u540e\u5e94\u7528\u3002",
            busy: "\u5df2\u4fdd\u5b58\uff0c\u4f46\u5b89\u88c5\u6216\u66f4\u65b0\u6b63\u5728\u8fdb\u884c\u3002\u5b8c\u6210\u540e\u8bf7\u70b9\u51fb\u201c\u5e94\u7528\u201d\u3002",
            applyError: "\u5df2\u4fdd\u5b58\uff0c\u4f46\u65e0\u6cd5\u5f00\u59cb\u5e94\u7528\u3002\u8bf7\u67e5\u770b\u65e5\u5fd7\u3002",
            saved: "\u5df2\u4fdd\u5b58\u3002",
            applied: "\u5df2\u5e94\u7528\u3002\u5165\u7ad9\u6b63\u5728\u670d\u52a1\u3002",
            appliedNothing: "\u5df2\u5e94\u7528\u3002",
            stillGoing: "\u4ecd\u5728\u8fdb\u884c\u3002\u53ef\u4ee5\u79bb\u5f00\u9875\u9762\uff0c\u4efb\u52a1\u4f1a\u7ee7\u7eed\u3002",
            passed: "xray \u63a5\u53d7\u6b64\u5165\u7ad9\u3002",
            preview: "xray \u6536\u5230\u7684\u5185\u5bb9",
            failed: "\u64cd\u4f5c\u672a\u6210\u529f\u3002",
            copied: "\u5df2\u590d\u5236\u3002",
            copyFailed: "\u590d\u5236\u5931\u8d25\u3002\u8bf7\u9009\u4e2d\u6587\u672c\u624b\u52a8\u590d\u5236\u3002",
            delTitle: "\u5220\u9664\u6b64\u5165\u7ad9\uff1f",
            delMsg: "@N@ \u5c06\u505c\u6b62\u670d\u52a1\uff0c\u5176\u94fe\u63a5\u4f1a\u4ece\u6240\u6709\u8ba2\u9605\u4e2d\u79fb\u9664\u3002",
            del: "\u5220\u9664",
            cancel: "\u53d6\u6d88",
            deleted: "\u5df2\u5220\u9664\u3002",
            tooMany: "\u624b\u5de5\u5165\u7ad9\u6700\u591a\u53ea\u80fd\u6709 @N@ \u4e2a\u3002",
            noLog: "\u6682\u65e0\u5185\u5bb9\u3002",
            sample: "\u4f7f\u7528\u5360\u4f4d\u7528\u6237 id \u7684\u793a\u4f8b\u94fe\u63a5\u3002\u6bcf\u4e2a\u7528\u6237\u53ef\u5728\u8ba2\u9605\u4e2d\u627e\u5230\u81ea\u5df1\u7684\u94fe\u63a5\u3002",
            copyLink: "\u590d\u5236\u793a\u4f8b\u94fe\u63a5",
            edit: "\u7f16\u8f91",
            since: "\u81ea xray \u4e0a\u6b21\u542f\u52a8\u4ee5\u6765",
            notInSub: "\u4e0d\u5728\u8ba2\u9605\u4e2d",
            outDirect: "\u76f4\u63a5\u53d1\u51fa",
            noKeys: "\u65e0\u6cd5\u751f\u6210\u5bc6\u94a5\u5bf9\u3002",
            // watashi v12.3.42dev: the rows sing-box serves
            rejectedSb: "\u88ab sing-box \u62d2\u7edd",
            downNoteSb: "sing-box \u5df2\u8fd0\u884c\uff0c\u4f46\u6b64\u7aef\u53e3\u4e0a\u6ca1\u6709\u76d1\u542c\u3002\u8bf7\u70b9\u51fb\u201c\u5e94\u7528\u201d\uff0c\u82e5\u4ecd\u5982\u6b64\u8bf7\u67e5\u770b\u65e5\u5fd7\u3002",
            passedSb: "sing-box \u63a5\u53d7\u6b64\u5165\u7ad9\u3002",
            previewSb: "sing-box \u6536\u5230\u7684\u5185\u5bb9",
            sinceSb: "\u81ea sing-box \u4e0a\u6b21\u542f\u52a8\u4ee5\u6765",
            sbNote: {
                hysteria2: "Hysteria2 \u57fa\u4e8e QUIC\uff0c\u4ec5 UDP\uff0c\u4f7f\u7528\u9762\u677f\u57df\u540d\u7684\u8bc1\u4e66\u3002\u670d\u52a1\u5668\u4f1a\u81ea\u884c\u6253\u5f00 UDP \u7aef\u53e3\uff0c\u4e91\u9632\u706b\u5899\u4e5f\u987b\u653e\u884c\u3002",
                tuic: "TUIC v5 \u57fa\u4e8e QUIC\uff0c\u4ec5 UDP\uff0c\u4f7f\u7528\u9762\u677f\u57df\u540d\u7684\u8bc1\u4e66\u3002\u670d\u52a1\u5668\u4f1a\u81ea\u884c\u6253\u5f00 UDP \u7aef\u53e3\uff0c\u4e91\u9632\u706b\u5899\u4e5f\u987b\u653e\u884c\u3002",
                anytls: "AnyTLS \u5728 TLS \u5185\u627f\u8f7d\u6240\u6709\u8fde\u63a5\uff0c\u5e76\u5e26\u968f\u673a\u586b\u5145\u3002\u5ba2\u6237\u7aef\uff1asing-box 1.12 \u6216\u66f4\u65b0\u3001Hiddify\u3001Karing \u548c mihomo\u3002",
                naive: "Naive \u770b\u8d77\u6765\u50cf\u666e\u901a HTTPS \u7ad9\u70b9\uff0c\u9700\u8981 NaiveProxy \u5ba2\u6237\u7aef\uff08NaiveProxy\u3001NekoBox\u3001Karing\uff09\uff1b\u5927\u591a\u6570\u5176\u4ed6\u5e94\u7528\u65e0\u6cd5\u4f7f\u7528\u3002",
                ss2022: "Shadowsocks 2022 \u76f4\u63a5\u5728\u5176\u7aef\u53e3\u4e0a\u8fd0\u884c\uff0c\u65e0 TLS\u3002"
            }
        };
        var PROTO = { vless: 'VLESS', vmess: 'VMess', trojan: 'Trojan', shadowsocks: 'Shadowsocks',
            // watashi v12.3.42dev: and the ones sing-box serves
            hysteria2: 'Hysteria2', tuic: 'TUIC', anytls: 'AnyTLS', naive: 'Naive', shadowtls: 'ShadowTLS', ss2022: 'SS2022', snell: 'Snell' };
        var SB_UDP = ['hysteria2', 'tuic'];
        var SB_TLS = ['hysteria2', 'tuic', 'anytls', 'naive'];
        function isSb(protocol) { return (OPT.sb_protocols || []).indexOf(protocol) >= 0; }
        var NET = { tcp: 'TCP', ws: 'WebSocket', grpc: 'gRPC', httpupgrade: 'HTTPUpgrade', xhttp: 'XHTTP' };
        var SEC = { none: '', tls: 'TLS', reality: 'REALITY' };
        var STATE_ICON = { serving: 'fa-circle-check', pending: 'fa-clock', down: 'fa-circle-exclamation', rejected: 'fa-ban',
            held: 'fa-hand', paused: 'fa-pause', off: 'fa-power-off' };

        var state = {"applied": true, "log": "", "mode": {"advanced": true, "keep": true, "on": true}, "rev": "demo", "rows": [], "running": true, "status": {"held": [], "lines": [], "rejected": [], "state": "ok"}};
        var E = null;
        var busy = false;
        var timer = null;
        var ticks = 0;
        var watching = false;

        function byId(id) { return document.getElementById(id); }
        function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
        function esc(text) {
            return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
            });
        }
        function say(message, kind) {
            if (typeof window.wsToast === 'function' && message) { window.wsToast(message, kind || 'info'); }
        }
        function show(id) { var box = byId(id); if (box) { box.classList.add('show'); } }
        function hide(id) { var box = byId(id); if (box) { box.classList.remove('show'); } }
        window.ibHide = hide;
        // watashi v12.3.41dev: Escape closes the window on top, as it does on the other pages of the panel
        document.addEventListener('keydown', function (ev) {
            if (ev.key !== 'Escape' || document.querySelector('.ws-confirm-overlay.ws-confirm-open')) { return; }
            var top = ['ibLogModal', 'ibEditModal'].filter(function (id) { var box = byId(id); return box && box.classList.contains('show'); })[0];
            if (top) { hide(top); }
        });
        function vis(id, on) { var box = byId(id); if (box) { box.classList.toggle('ib-hidden', !on); } }

        function readJson(res) {
            return res.text().then(function (text) {
                var data = null;
                try { data = JSON.parse(text); } catch (e) { data = null; }
                if (!data || typeof data !== 'object') {
                    data = { ok: false, errors: [TXT.failed + ' (HTTP ' + res.status + ')'] };
                }
                return data;
            });
        }
        function get(url) {
            return window.fetch(url, { credentials: 'same-origin', headers: { 'X-Requested-With': 'fetch' } }).then(readJson);
        }
        function send(url, body) {
            var payload = body || {};
            payload.csrf_token = CSRF;
            return window.fetch(url, {
                method: 'POST', credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': CSRF, 'X-Requested-With': 'fetch' },
                body: JSON.stringify(payload)
            }).then(readJson);
        }
        function errorsOf(data) {
            var list = (data && data.errors) || [];
            return list.length ? list : [TXT.failed];
        }
        function size(n) {
            n = Number(n) || 0;
            var units = ['B', 'KB', 'MB', 'GB', 'TB'];
            var i = 0;
            while (n >= 1024 && i < units.length - 1) { n = n / 1024; i++; }
            return (i ? n.toFixed(n < 10 ? 2 : 1) : String(n)) + ' ' + units[i];
        }
        function nameOf(row) { return row.remark || row.tag; }
        function rowById(id) {
            for (var i = 0; i < state.rows.length; i++) { if (state.rows[i].id === id) { return state.rows[i]; } }
            return null;
        }

        /* ---------- the page ---------- */

        function renderSimple() {
            var mode = state.mode || {};
            var text = '';
            if (!mode.advanced) {
                if (!state.rows.length) { text = TXT.simpleEmpty; }
                else if (mode.keep) { text = TXT.simpleKeep; }
                else { text = TXT.simplePause; }
            }
            byId('ibSimpleText').textContent = text;
            vis('ibSimpleBanner', !!text);
        }

        var barKind = '';
        function renderBar() {
            var bar = byId('ibBar');
            var status = state.status || {};
            var kind = '';
            var icon = 'fa-solid fa-circle-info';
            var text = '';
            var list = [];
            var applyText = TXT.applyNow;
            if (state.running) {
                kind = 'run'; icon = 'fa-solid fa-spinner fa-spin'; text = TXT.applying;
            } else if (!state.applied) {
                kind = 'wait'; icon = 'fa-solid fa-clock-rotate-left'; text = TXT.notApplied;
            } else if (status.state === 'partial' || status.state === 'rejected') {
                kind = 'bad'; icon = 'fa-solid fa-triangle-exclamation';
                text = status.state === 'partial' ? TXT.someRefused : TXT.allRefused;
                applyText = TXT.tryAgain;
                (status.rejected || []).forEach(function (one) {
                    if (!one || !one.tag) { return; }
                    var id = parseInt(String(one.tag).replace('custom-', ''), 10);
                    var row = rowById(id);
                    list.push('<li><b>' + esc(row ? nameOf(row) : one.tag) + '</b>: <code>' + esc(one.reason || '') + '</code></li>');
                });
            }
            barKind = kind;
            bar.className = 'ib-bar' + (kind ? ' show ' + kind : '');
            byId('ibBarIcon').className = icon;
            byId('ibBarText').textContent = text;
            byId('ibBarApplyText').textContent = applyText;
            vis('ibBarApply', kind === 'wait' || kind === 'bad');
            vis('ibBarLog', kind !== '' && !!state.log);
            var ul = byId('ibBarList');
            ul.innerHTML = list.join('');
            vis('ibBarList', list.length > 0);
        }

        function card(row) {
            var o = row.settings || {};
            var chips = ['<span class="ib-chip p">' + esc(PROTO[row.protocol] || row.protocol) + '</span>'];
            if (isSb(row.protocol)) {
                // watashi v12.3.42dev: the core, then QUIC or TCP, or the method
                chips.push('<span class="ib-chip c">sing-box</span>');
                if (row.protocol === 'ss2022' || row.protocol === 'shadowtls') {
                    chips.push('<span class="ib-chip n">' + esc(String(o.ss2022_method || '').replace('2022-blake3-', '')) + '</span>');
                } else {
                    chips.push('<span class="ib-chip n">' + (row.network === 'udp' ? 'QUIC' : 'TCP') + '</span>');
                }
                if (row.security === 'tls') { chips.push('<span class="ib-chip s">TLS</span>'); }
            } else if (row.protocol === 'shadowsocks') {
                chips.push('<span class="ib-chip n">' + esc(o.ss_method || '') + '</span>');
            } else {
                chips.push('<span class="ib-chip n">' + esc(NET[row.network] || row.network) + '</span>');
                if (SEC[row.security]) { chips.push('<span class="ib-chip s">' + esc(SEC[row.security]) + '</span>'); }
            }
            chips.push('<span class="ib-chip port">:' + esc(row.port) + '</span>');
            if (o.flow) { chips.push('<span class="ib-chip dim">vision</span>'); }
            if (o.outbound === 'warp') { chips.push('<span class="ib-chip dim">&rarr; WARP</span>'); }
            else if (o.outbound === 'direct') { chips.push('<span class="ib-chip dim">&rarr; ' + esc(TXT.outDirect) + '</span>'); }
            // watashi v12.3.58dev: a WireGuard node names itself on the chip
            else if (typeof o.outbound === 'string' && o.outbound.indexOf('custom-out-') === 0) { chips.push('<span class="ib-chip dim">&rarr; WG ' + esc(o.outbound.replace('custom-out-wg-node-', '')) + '</span>'); }
            if (o.sub === false) { chips.push('<span class="ib-chip dim">' + esc(TXT.notInSub) + '</span>'); }

            var note = '';
            if (row.problem && (row.state === 'rejected' || row.state === 'held')) {
                note = '<div class="ib-problem' + (row.state === 'held' ? ' soft' : '') + '">' + esc(row.problem) + '</div>';
            } else if (row.state === 'down') {
                // watashi v12.3.42dev: a sing-box row that is down names sing-box
                note = '<div class="ib-problem">' + esc(isSb(row.protocol) ? TXT.downNoteSb : TXT.downNote) + '</div>';
            } else if (row.state === 'paused') {
                note = '<div class="ib-problem soft">' + esc(TXT.pausedNote) + '</div>';
            }
            var traffic = row.traffic || {};
            // watashi v12.3.42dev: the counters of a sing-box row start with sing-box
            var numbers = '<div class="ib-numbers" title="' + esc(isSb(row.protocol) ? TXT.sinceSb : TXT.since) + '">' +
                '<span><i class="fa-solid fa-arrow-up"></i> <b>' + esc(size(traffic.up)) + '</b></span>' +
                '<span><i class="fa-solid fa-arrow-down"></i> <b>' + esc(size(traffic.down)) + '</b></span>' +
                (row.listen ? '<span><i class="fa-solid fa-ethernet"></i> <b>' + esc(row.listen) + '</b></span>' : '') +
                '</div>';
            var link = '';
            if (row.link) {
                link = '<div class="ib-link" title="' + esc(TXT.sample) + '"><code>' + esc(row.link) + '</code>' +
                    '<button type="button" class="ib-icon-btn" data-copy="' + row.id + '" title="' + esc(TXT.copyLink) + '"><i class="fa-regular fa-copy"></i></button></div>';
            }
            return '<div class="ib-card st-' + esc(row.state) + '" data-id="' + row.id + '">' +
                '<span class="ib-beam"></span>' +
                '<div class="ib-head">' +
                    '<div class="ib-title"><span class="ib-name">' + esc(nameOf(row)) + '</span><span class="ib-tagline">' + esc(row.tag) + '</span></div>' +
                    // watashi v12.3.42dev: a refused sing-box row says sing-box refused it
                    '<span class="ib-state st-' + esc(row.state) + '"><i class="fa-solid ' + (STATE_ICON[row.state] || 'fa-circle') + '"></i> ' + esc((row.state === 'rejected' && isSb(row.protocol)) ? TXT.rejectedSb : (TXT.st[row.state] || row.state)) + '</span>' +
                    '<label class="toggle-switch"><input type="checkbox" data-toggle="' + row.id + '"' + (row.enable ? ' checked' : '') + '><span class="toggle-slider"></span></label>' +
                '</div>' +
                '<div class="ib-chips">' + chips.join('') + '</div>' +
                note + numbers + link +
                '<div class="ib-actions">' +
                    '<button type="button" class="ib-icon-btn" data-edit="' + row.id + '"><i class="fa-solid fa-pen"></i> ' + esc(TXT.edit) + '</button>' +
                    '<button type="button" class="ib-icon-btn danger" data-del="' + row.id + '"><i class="fa-regular fa-trash-can"></i> ' + esc(TXT.del) + '</button>' +
                '</div>' +
            '</div>';
        }

        function render() {
            renderSimple();
            renderBar();
            var grid = byId('ibGrid');
            grid.innerHTML = state.rows.map(card).join('');
            byId('ibEmpty').classList.toggle('show', state.rows.length === 0);
        }

        byId('ibGrid').addEventListener('click', function (ev) {
            var btn = ev.target.closest ? ev.target.closest('button') : null;
            if (!btn) { return; }
            if (btn.hasAttribute('data-edit')) { ibEdit(parseInt(btn.getAttribute('data-edit'), 10)); }
            else if (btn.hasAttribute('data-del')) { ibDelete(parseInt(btn.getAttribute('data-del'), 10)); }
            else if (btn.hasAttribute('data-copy')) {
                var row = rowById(parseInt(btn.getAttribute('data-copy'), 10));
                if (row && row.link) { copy(row.link); }
            }
        });
        byId('ibGrid').addEventListener('change', function (ev) {
            var box = ev.target;
            if (box && box.hasAttribute && box.hasAttribute('data-toggle')) {
                ibToggle(parseInt(box.getAttribute('data-toggle'), 10), box.checked, box);
            }
        });

        function copy(text) {
            function fallback() {
                var area = document.createElement('textarea');
                area.value = text;
                area.setAttribute('readonly', '');
                area.style.position = 'fixed';
                area.style.opacity = '0';
                document.body.appendChild(area);
                area.select();
                var done = false;
                try { done = document.execCommand('copy'); } catch (e) { done = false; }
                document.body.removeChild(area);
                say(done ? TXT.copied : TXT.copyFailed, done ? 'success' : 'error');
            }
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(function () { say(TXT.copied, 'success'); }, fallback);
            } else {
                fallback();
            }
        }

        /* ---------- following an apply ---------- */

        function adopt(next) {
            if (next && Array.isArray(next.rows)) { state = next; render(); }
        }
        function finishWatch() {
            watching = false;
            var status = state.status || {};
            if (status.state === 'partial') { say(TXT.someRefused, 'warning'); }
            else if (status.state === 'rejected') { say(TXT.allRefused, 'error'); }
            else if (state.applied) {
                say(state.rows.some(function (r) { return r.state === 'serving'; }) ? TXT.applied : TXT.appliedNothing, 'success');
            } else {
                say(TXT.notApplied, 'warning');
            }
        }
        function tick() {
            ticks++;
            get(URLS.state).then(function (data) {
                if (data.ok) { adopt(data.state); }
                if (!state.running) {
                    stopPoll();
                    if (watching) { finishWatch(); }
                } else if (ticks > 90) {
                    stopPoll();
                    say(TXT.stillGoing, 'info');
                }
            }).catch(function () {
                if (ticks > 90) { stopPoll(); }
            });
        }
        function startPoll() {
            ticks = 0;
            if (timer) { return; }
            timer = window.setInterval(tick, 2000);
        }
        function stopPoll() {
            if (timer) { window.clearInterval(timer); timer = null; }
        }
        function applying(how, quiet) {
            if (how === 'started' || how === 'queued') {
                watching = true;
                if (!quiet) { say(how === 'queued' ? TXT.queued : TXT.started, 'info'); }
                startPoll();
            } else if (how === 'busy') {
                say(TXT.busy, 'warning');
            } else if (how === 'error') {
                say(TXT.applyError, 'error');
            } else if (!quiet) {
                say(TXT.saved, 'success');
            }
        }

        window.ibRefresh = function (loud) {
            var btn = byId('ibRefreshBtn');
            if (btn) { btn.disabled = true; }
            get(URLS.state).then(function (data) {
                if (data.ok) { adopt(data.state); if (state.running) { startPoll(); } }
                else if (loud) { say(errorsOf(data)[0], 'error'); }
            }).catch(function () {
                if (loud) { say(TXT.failed, 'error'); }
            }).then(function () { if (btn) { btn.disabled = false; } });
        };

        window.ibApply = function () {
            if (busy) { return; }
            busy = true;
            send(URLS.apply, { retry: barKind === 'bad' }).then(function (data) {
                if (!data.ok) { say(errorsOf(data)[0], 'error'); return; }
                adopt(data.state);
                if (data.applying === 'started' || data.applying === 'queued') {
                    watching = true;
                    say(TXT.applying, 'info');
                    startPoll();
                } else {
                    applying(data.applying, true);
                }
            }).catch(function () { say(TXT.failed, 'error'); }).then(function () { busy = false; });
        };

        window.ibShowLog = function () {
            byId('ibLogText').textContent = state.log || TXT.noLog;
            show('ibLogModal');
        };

        window.ibGoAdvanced = function () {
            if (typeof window.wsModeAsk === 'function') { window.wsModeAsk('advanced'); }
        };

        function ibToggle(id, enable, box) {
            if (busy) { if (box) { box.checked = !enable; } return; }
            busy = true;
            send(URLS.toggle, { id: id, enable: enable }).then(function (data) {
                if (!data.ok) {
                    if (box) { box.checked = !enable; }
                    say(errorsOf(data).join(' '), 'error');
                    return;
                }
                adopt(data.state);
                applying(data.applying, false);
            }).catch(function () {
                if (box) { box.checked = !enable; }
                say(TXT.failed, 'error');
            }).then(function () { busy = false; });
        }

        function ibDelete(id) {
            var row = rowById(id);
            if (!row) { return; }
            var ask = typeof window.wsConfirm === 'function'
                ? window.wsConfirm({ title: TXT.delTitle, message: TXT.delMsg.replace('@N@', nameOf(row)), confirmText: TXT.del, cancelText: TXT.cancel, danger: true })
                : Promise.resolve(window.confirm(TXT.delTitle));
            ask.then(function (yes) {
                if (!yes || busy) { return; }
                busy = true;
                send(URLS.del, { id: id }).then(function (data) {
                    if (!data.ok) { say(errorsOf(data).join(' '), 'error'); return; }
                    adopt(data.state);
                    if (data.applying === 'started' || data.applying === 'queued') { say(TXT.deleted, 'success'); }
                    applying(data.applying, true);
                    if (data.applying === 'none') { say(TXT.deleted, 'success'); }
                }).catch(function () { say(TXT.failed, 'error'); }).then(function () { busy = false; });
            });
        }

        /* ---------- the editor ---------- */

        var TEXTS = ['remark', 'port', 'listen', 'path', 'host', 'service_name', 'ss_method', 'tls_domain', 'sni', 'alpn',
            'reality_dest', 'reality_server_names', 'reality_private_key', 'reality_public_key', 'reality_short_ids',
            'fingerprint', 'address', 'extra',
            // watashi v12.3.42dev: the fields of the sing-box protocols
            'hy2_obfs_password', 'ss2022_method', 'ss2022_key', 'stls_server', 'stls_port', 'snell_psk',
            'ws_max_early_data', 'vmess_security', 'tls_min_version', 'tls_max_version', 'fallbacks',
            'hy2_up_mbps', 'hy2_down_mbps', 'hy2_masquerade', 'tuic_auth_timeout', 'tuic_heartbeat',
            'anytls_idle_check', 'anytls_idle_timeout', 'anytls_min_idle', 'stls_version', 'snell_version'];
        var CHECKS = ['enable', 'sub', 'sniffing', 'sniff_route_only', 'sniff_metadata_only', 'tuic_zero_rtt', 'stls_strict'];

        function fresh() {
            return {
                id: null, enable: true, remark: '', protocol: 'vless', port: '', listen: '', network: 'tcp', security: 'reality',
                sub: true, sniffing: true, sniff_route_only: false, sniff_metadata_only: false, outbound: 'default',
                ss_method: 'chacha20-ietf-poly1305', ss_network: 'tcp,udp',
                tcp_header: 'none', path: '', host: '', ws_max_early_data: 0, xhttp_mode: 'auto', service_name: '',
                flow: 'xtls-rprx-vision', vmess_security: 'auto',
                fingerprint: 'chrome', tls_domain: (OPT.tls_domains && OPT.tls_domains[0]) || '', sni: '', alpn: 'h2,http/1.1',
                tls_min_version: '1.2', tls_max_version: '1.3', fallbacks: '',
                reality_dest: 'www.speedtest.net:443', reality_server_names: 'www.speedtest.net', reality_private_key: '',
                reality_public_key: '', reality_short_ids: '', address: '', extra: '',
                // watashi v12.3.42dev
                hy2_obfs_password: '', hy2_up_mbps: 0, hy2_down_mbps: 0, hy2_masquerade: '',
                tuic_cc: 'bbr', tuic_auth_timeout: '3s', tuic_heartbeat: '10s', tuic_zero_rtt: false,
                anytls_idle_check: '30s', anytls_idle_timeout: '30s', anytls_min_idle: 0,
                ss2022_method: '2022-blake3-aes-128-gcm', ss2022_key: '',
                stls_server: 'www.speedtest.net', stls_port: 443, stls_version: 3, stls_strict: true,
                snell_psk: '', snell_version: 6
            };
        }

        function fix() {
            // watashi v12.3.42dev: a sing-box protocol brings its own transport and
            // security, the same that hutils/proxy/custom.py forces on save
            if (isSb(E.protocol)) {
                E.network = SB_UDP.indexOf(E.protocol) >= 0 ? 'udp' : 'tcp';
                E.security = SB_TLS.indexOf(E.protocol) >= 0 ? 'tls' : 'none';
                E.flow = ''; E.tcp_header = 'none'; E.sniffing = true;
                if (E.security === 'tls' && !E.tls_domain && OPT.tls_domains && OPT.tls_domains.length) { E.tls_domain = OPT.tls_domains[0]; }
                if ((OPT.ss2022_methods || []).indexOf(E.ss2022_method) < 0) { E.ss2022_method = (OPT.ss2022_methods || [''])[0]; }
                if ((OPT.tuic_ccs || []).indexOf(E.tuic_cc) < 0) { E.tuic_cc = 'bbr'; }
                if ((OPT.stls_versions || [3]).indexOf(Number(E.stls_version)) < 0) { E.stls_version = 3; }
                if ((OPT.snell_versions || [6]).indexOf(Number(E.snell_version)) < 0) { E.snell_version = 6; }
                if (E.ss_network !== 'tcp') { E.ss_network = 'tcp,udp'; }
                if (E.outbound === 'warp' && !OPT.warp_on) { E.outbound = 'default'; }
                return { ss: false, sb: true, realityOk: false, flowOk: false };
            }
            // back on xray from sing-box: udp is no transport of xray
            if (!NET[E.network]) { E.network = 'tcp'; }
            var ss = E.protocol === 'shadowsocks';
            if (ss) { E.network = 'tcp'; E.security = 'none'; }
            var realityOk = (E.protocol === 'vless' || E.protocol === 'trojan') && ['tcp', 'grpc', 'xhttp'].indexOf(E.network) >= 0;
            if (E.security === 'reality' && !realityOk) { E.security = 'tls'; }
            if (E.security === 'tls' && !E.tls_domain && OPT.tls_domains && OPT.tls_domains.length) { E.tls_domain = OPT.tls_domains[0]; }
            var flowOk = E.protocol === 'vless' && E.network === 'tcp' && (E.security === 'tls' || E.security === 'reality');
            if (!flowOk) { E.flow = ''; }
            if (!(E.network === 'tcp' && E.security === 'none' && !ss)) { E.tcp_header = 'none'; }
            if ((OPT.vmess_securities || ['auto']).indexOf(E.vmess_security) < 0) { E.vmess_security = 'auto'; }
            if (E.security === 'tls') {
                if (OPT.alpns.indexOf(E.alpn) < 0) { E.alpn = 'h2,http/1.1'; }
                if (E.network === 'grpc' && E.alpn.indexOf('h2') < 0) { E.alpn = 'h2'; }
                if ((E.network === 'ws' || E.network === 'httpupgrade') && E.alpn !== 'http/1.1') { E.alpn = 'http/1.1'; }
                if ((OPT.tls_versions || ['1.2', '1.3']).indexOf(E.tls_min_version) < 0) { E.tls_min_version = '1.2'; }
                if ((OPT.tls_versions || ['1.2', '1.3']).indexOf(E.tls_max_version) < 0) { E.tls_max_version = '1.3'; }
                if (parseFloat(E.tls_min_version) > parseFloat(E.tls_max_version)) { E.tls_max_version = E.tls_min_version; }
            }
            if (E.outbound === 'warp' && !OPT.warp_on) { E.outbound = 'default'; }
            return { ss: ss, realityOk: realityOk, flowOk: flowOk };
        }

        function paint() {
            var how = fix();
            qa('#ibEditModal .ib-seg').forEach(function (seg) {
                var key = seg.getAttribute('data-k');
                qa('button', seg).forEach(function (b) {
                    var v = b.getAttribute('data-v');
                    b.classList.toggle('on', String(E[key]) === v);
                    var off = false;
                    if (key === 'security' && v === 'reality') { off = !how.realityOk; }
                    if (key === 'outbound' && v === 'warp') { off = !OPT.warp_on; }
                    b.disabled = off;
                });
            });
            var net = E.network;
            var sb = !!how.sb;  // watashi v12.3.42dev
            vis('ibW_corenote', sb);
            vis('ibW_network', !how.ss && !sb);
            vis('ibW_ssnote', how.ss);
            vis('ibSecSecurity', !how.ss && (!sb || E.security === 'tls' || E.protocol === 'shadowtls'));
            vis('ibW_tcp_header', !sb && net === 'tcp' && E.security === 'none' && !how.ss);
            vis('ibW_pathhost', !sb && (['ws', 'httpupgrade', 'xhttp'].indexOf(net) >= 0 || (net === 'tcp' && E.tcp_header === 'http')));
            vis('ibW_xhttp_mode', !sb && net === 'xhttp');
            vis('ibW_service_name', !sb && net === 'grpc');
            vis('ibW_ss', how.ss);
            vis('ibW_secseg', !sb);
            vis('ibW_flow', how.flowOk);
            vis('ibW_tls', E.security === 'tls');
            vis('ibW_tls_versions', !sb && E.security === 'tls');
            vis('ibW_alpn', !sb);
            vis('ibW_ws_early', !sb && net === 'ws');
            vis('ibW_vmess_security', !sb && E.protocol === 'vmess');
            vis('ibW_fallbacks', !sb && (E.protocol === 'vless' || E.protocol === 'trojan') && net === 'tcp' && (E.security === 'tls' || E.security === 'reality'));
            vis('ibW_reality', !sb && E.security === 'reality');
            vis('ibW_realitynote', !sb && !how.realityOk);
            vis('ibW_fingerprint', sb ? (E.protocol === 'anytls' || E.protocol === 'shadowtls') : (E.security === 'tls' || E.security === 'reality'));
            // watashi v12.3.42dev: the fields of the sing-box protocols
            var sbNote = sb ? ((TXT.sbNote || {})[E.protocol] || '') : '';
            byId('ibW_sbnote').textContent = sbNote;
            vis('ibW_sbnote', !!sbNote);
            vis('ibW_hy2', E.protocol === 'hysteria2');
            vis('ibW_hy2_bw', E.protocol === 'hysteria2');
            vis('ibW_hy2_masquerade', E.protocol === 'hysteria2');
            vis('ibW_tuic', E.protocol === 'tuic');
            vis('ibW_tuic_time', E.protocol === 'tuic');
            vis('ibW_tuic_zero_rtt', E.protocol === 'tuic');
            vis('ibW_anytls', E.protocol === 'anytls');
            vis('ibW_stls', E.protocol === 'shadowtls');
            vis('ibW_ss2022', E.protocol === 'ss2022' || E.protocol === 'shadowtls');
            vis('ibW_ss2022_net', E.protocol === 'ss2022');
            vis('ibW_snell', E.protocol === 'snell');
            vis('ibW_sniffing', !sb);
            vis('ibW_sniff_route_only', !sb && E.sniffing);
            vis('ibW_sniff_metadata_only', !sb && E.sniffing);
            vis('ibW_extra_x', !sb);
            vis('ibW_extra_sb', sb);
            byId('ibF_extra').placeholder = sb ? '{"tcp_fast_open": true}' : '{"streamSettings": {"sockopt": {"tcpFastOpen": true}}}';
            TEXTS.forEach(function (k) {
                var el = byId('ibF_' + k);
                if (el && document.activeElement !== el && el.value !== String(E[k] == null ? '' : E[k])) { el.value = E[k] == null ? '' : E[k]; }
            });
            CHECKS.forEach(function (k) { var el = byId('ibF_' + k); if (el) { el.checked = !!E[k]; } });
        }

        qa('#ibEditModal .ib-seg').forEach(function (seg) {
            seg.addEventListener('click', function (ev) {
                var b = ev.target.closest ? ev.target.closest('button') : null;
                if (!b || b.disabled || !E) { return; }
                E[seg.getAttribute('data-k')] = b.getAttribute('data-v');
                clearMsgs();
                paint();
            });
        });
        TEXTS.forEach(function (k) {
            var el = byId('ibF_' + k);
            if (!el) { return; }
            el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function () {
                if (!E) { return; }
                E[k] = el.value;
                if (k === 'reality_private_key') { E.reality_public_key = ''; byId('ibF_reality_public_key').value = ''; }
                // watashi v12.3.42dev: a key of the old method does not fit the new one
                if (k === 'ss2022_method') { E.ss2022_key = ''; byId('ibF_ss2022_key').value = ''; }
            });
        });
        // watashi v12.3.72dev: the address input has no entry in TEXTS, so the
        // typed value never landed in E.address - the save then stored an empty
        // address and the user's address surfaced only as the host header
        var ibAddrEl = byId('ibF_address');
        if (ibAddrEl) {
            ibAddrEl.addEventListener('input', function () {
                if (E) { E.address = ibAddrEl.value; }
            });
        }
        CHECKS.forEach(function (k) {
            var el = byId('ibF_' + k);
            if (el) { el.addEventListener('change', function () { if (E) { E[k] = el.checked; } }); }
        });

        // watashi v12.3.58dev: the browser's own shutter is replaced with the
        // panel's dropdown. The original select stays in the DOM, hidden, so
        // every reader of select.value keeps working; the dropdown only
        // writes the value into it, and a programmatic write (the paint()
        // above) is caught by the value accessor so the label keeps up.
        function ibSyncSelect(sel) {
            var cont = sel.nextElementSibling;
            if (!cont || !cont.classList.contains('dropdown-container')) { return; }
            var opt = sel.options[sel.selectedIndex];
            cont.querySelector('.dropdown-trigger span').textContent = opt ? opt.textContent : '';
            qa('.dropdown-option', cont).forEach(function (item) {
                item.classList.toggle('selected', item.getAttribute('data-value') === sel.value);
            });
        }
        function ibEnhanceSelect(sel) {
            if (sel.getAttribute('data-ib-enhanced')) { return; }
            sel.setAttribute('data-ib-enhanced', '1');
            sel.classList.add('ib-select-hidden');
            var cont = document.createElement('div');
            cont.className = 'dropdown-container form-dropdown';
            cont.innerHTML = '<div class="dropdown-trigger"><span></span><i class="fa-solid fa-chevron-down"></i></div>' +
                             '<div class="dropdown-menu"></div>';
            sel.parentNode.insertBefore(cont, sel.nextSibling);
            var trigger = cont.querySelector('.dropdown-trigger');
            var menu = cont.querySelector('.dropdown-menu');
            Array.prototype.forEach.call(sel.options, function (opt) {
                var item = document.createElement('div');
                item.className = 'dropdown-option';
                item.setAttribute('data-value', opt.value);
                item.textContent = opt.textContent;
                menu.appendChild(item);
                item.addEventListener('click', function (ev) {
                    ev.stopPropagation();
                    sel.value = opt.value;
                    ibSyncSelect(sel);
                    cont.classList.remove('open');
                    sel.dispatchEvent(new Event('change'));
                    if (typeof paint === 'function') { paint(); }
                });
            });
            trigger.addEventListener('click', function (ev) {
                ev.stopPropagation();
                qa('.dropdown-container.open').forEach(function (other) {
                    if (other !== cont) { other.classList.remove('open'); }
                });
                if (!cont.classList.contains('open')) {
                    var tRect = trigger.getBoundingClientRect();
                    var clip = cont.closest('.modal-body') || document.documentElement;
                    var cRect = clip.getBoundingClientRect();
                    var menuH = menu.scrollHeight || menu.offsetHeight || 200;
                    var spaceBelow = cRect.bottom - tRect.bottom;
                    var spaceAbove = tRect.top - cRect.top;
                    cont.classList.toggle('dropup', spaceBelow < menuH + 16 && spaceAbove > spaceBelow);
                }
                cont.classList.toggle('open');
            });
            var desc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
            Object.defineProperty(sel, 'value', {
                get: function () { return desc.get.call(this); },
                set: function (v) { desc.set.call(this, v); ibSyncSelect(this); }
            });
            ibSyncSelect(sel);
        }
        qa('#ibEditModal select').forEach(ibEnhanceSelect);
        document.addEventListener('click', function () {
            qa('.dropdown-container.open').forEach(function (c) { c.classList.remove('open'); });
        });

        function clearMsgs() {
            var bad = byId('ibErrors'); bad.innerHTML = ''; bad.classList.remove('show');
            var good = byId('ibPassed'); good.innerHTML = ''; good.classList.remove('show');
        }
        function showErrors(list, output) {
            var bad = byId('ibErrors');
            var html = '<ul>' + list.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>';
            if (output) { html += '<details><summary>' + (E && isSb(E.protocol) ? 'sing-box' : 'xray') + '</summary><pre>' + esc(output) + '</pre></details>'; }  // watashi v12.3.42dev
            bad.innerHTML = html;
            bad.classList.add('show');
            byId('ibPassed').classList.remove('show');
            var body = bad.closest('.modal-body');
            if (body) { body.scrollTop = 0; }
        }
        function showPassed(inbound) {
            var good = byId('ibPassed');
            var sbRow = !!(E && isSb(E.protocol));  // watashi v12.3.42dev
            good.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + esc(sbRow ? TXT.passedSb : TXT.passed) +
                '<details><summary>' + esc(sbRow ? TXT.previewSb : TXT.preview) + '</summary><pre>' + esc(JSON.stringify(inbound, null, 2)) + '</pre></details>';
            good.classList.add('show');
            byId('ibErrors').classList.remove('show');
            var body = good.closest('.modal-body');
            if (body) { body.scrollTop = 0; }
        }

        function body() {
            var s = {
                sub: !!E.sub, sniffing: !!E.sniffing, outbound: E.outbound, address: E.address, extra: E.extra,
                fingerprint: E.fingerprint, ss_method: E.ss_method, ss_network: E.ss_network, tcp_header: E.tcp_header,
                path: E.path, host: E.host, xhttp_mode: E.xhttp_mode, service_name: E.service_name, flow: E.flow,
                tls_domain: E.tls_domain, sni: E.sni, alpn: E.alpn, reality_dest: E.reality_dest,
                reality_server_names: E.reality_server_names, reality_private_key: E.reality_private_key,
                reality_short_ids: E.reality_short_ids,
                // watashi v12.3.42dev
                hy2_obfs_password: E.hy2_obfs_password, tuic_cc: E.tuic_cc, ss2022_method: E.ss2022_method,
                ss2022_key: E.ss2022_key, stls_server: E.stls_server, stls_port: E.stls_port, snell_psk: E.snell_psk,
                vmess_security: E.vmess_security, tls_min_version: E.tls_min_version, tls_max_version: E.tls_max_version,
                ws_max_early_data: E.network === 'ws' ? E.ws_max_early_data : 0,
                sniff_route_only: !!E.sniff_route_only, sniff_metadata_only: !!E.sniff_metadata_only,
                fallbacks: (E.protocol === 'vless' || E.protocol === 'trojan') && E.network === 'tcp' && (E.security === 'tls' || E.security === 'reality') ? E.fallbacks : '',
                hy2_up_mbps: E.hy2_up_mbps, hy2_down_mbps: E.hy2_down_mbps, hy2_masquerade: E.hy2_masquerade,
                tuic_auth_timeout: E.tuic_auth_timeout, tuic_heartbeat: E.tuic_heartbeat, tuic_zero_rtt: !!E.tuic_zero_rtt,
                anytls_idle_check: E.anytls_idle_check, anytls_idle_timeout: E.anytls_idle_timeout, anytls_min_idle: E.anytls_min_idle,
                stls_version: E.stls_version, stls_strict: !!E.stls_strict, snell_version: E.snell_version
            };
            return {
                id: E.id, enable: !!E.enable, remark: E.remark, protocol: E.protocol, port: E.port, listen: E.listen,
                network: E.network, security: E.security, settings: s
            };
        }

        function open(title) {
            byId('ibEditTitle').textContent = title;
            clearMsgs();
            byId('ibExtraBox').open = !!E.extra;
            paint();
            show('ibEditModal');
        }

        window.ibNew = function () {
            if (state.rows.length >= (OPT.max_rows || 50)) { say(TXT.tooMany.replace('@N@', OPT.max_rows || 50), 'error'); return; }
            E = fresh();
            open(TXT.newTitle);
            ibRandomPort(true);
            ibNewKeys(true);
        };

        function ibEdit(id) {
            var row = rowById(id);
            if (!row) { return; }
            E = fresh();
            ['id', 'enable', 'remark', 'protocol', 'port', 'listen', 'network', 'security'].forEach(function (k) { E[k] = row[k]; });
            var o = row.settings || {};
            Object.keys(o).forEach(function (k) { if (k in E) { E[k] = o[k]; } });
            E.flow = o.flow || '';
            E.fallbacks = Array.isArray(o.fallbacks) ? JSON.stringify(o.fallbacks, null, 2) : (o.fallbacks || '');
            if (row.security === 'tls' || row.security === 'reality') { E.fingerprint = o.fingerprint || ''; }
            open(TXT.editTitle + ' - ' + nameOf(row));
        }

        window.ibRandomPort = function (quiet) {
            var url = URLS.port + (E && E.id ? ('?id=' + encodeURIComponent(E.id)) : '');
            get(url).then(function (data) {
                if (!E) { return; }
                if (data.ok && data.port) { E.port = data.port; byId('ibF_port').value = data.port; }
                else if (!quiet) { say(errorsOf(data)[0], 'error'); }
            }).catch(function () { if (!quiet) { say(TXT.failed, 'error'); } });
        };

        window.ibNewKeys = function (quiet) {
            get(URLS.keys).then(function (data) {
                if (!E) { return; }
                if (data.ok && data.reality_private_key) {
                    E.reality_private_key = data.reality_private_key;
                    E.reality_public_key = data.reality_public_key;
                    if (!E.reality_short_ids) { E.reality_short_ids = data.reality_short_ids; }
                    paint();
                } else if (!quiet) { say(TXT.noKeys, 'error'); }
            }).catch(function () { if (!quiet) { say(TXT.noKeys, 'error'); } });
        };

        // watashi v12.3.42dev: a random password of letters and digits, and a
        // Shadowsocks 2022 server key of the size its method asks for
        function randomBytes(n) {
            var bytes = new Uint8Array(n);
            window.crypto.getRandomValues(bytes);
            return bytes;
        }
        window.ibRandomSecret = function (key, length) {
            if (!E) { return; }
            var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            var out = '';
            while (out.length < length) {
                randomBytes(length * 2).forEach(function (b) {
                    if (b < 248 && out.length < length) { out += chars.charAt(b % chars.length); }
                });
            }
            E[key] = out;
            paint();
        };
        window.ibNewSsKey = function () {
            if (!E) { return; }
            var bin = '';
            randomBytes(E.ss2022_method === '2022-blake3-aes-256-gcm' ? 32 : 16).forEach(function (b) { bin += String.fromCharCode(b); });
            E.ss2022_key = window.btoa(bin);
            paint();
        };

        function lock(on) {
            ['ibTestBtn', 'ibSaveBtn'].forEach(function (id) { var b = byId(id); if (b) { b.disabled = on; } });
        }

        window.ibTest = function () {
            if (!E || busy) { return; }
            busy = true; lock(true); clearMsgs();
            send(URLS.check, body()).then(function (data) {
                if (!data.ok) { showErrors(errorsOf(data), data.output || ''); return; }
                if (data.public_key) { E.reality_public_key = data.public_key; byId('ibF_reality_public_key').value = data.public_key; }
                // watashi v12.3.42dev: the keys the panel made for empty fields, kept for the save
                if (data.made) { Object.keys(data.made).forEach(function (k) { if (k in E) { E[k] = data.made[k]; } }); paint(); }
                showPassed(data.inbound);
            }).catch(function () { showErrors([TXT.failed]); }).then(function () { busy = false; lock(false); });
        };

        window.ibSave = function () {
            if (!E || busy) { return; }
            busy = true; lock(true); clearMsgs();
            send(URLS.save, body()).then(function (data) {
                if (!data.ok) { showErrors(errorsOf(data), data.output || ''); return; }
                hide('ibEditModal');
                E = null;
                adopt(data.state);
                applying(data.applying, false);
            }).catch(function () { showErrors([TXT.failed]); }).then(function () { busy = false; lock(false); });
        };

        render();
        if (state.running) { watching = true; startPoll(); }
    })();

