
    window.DM_ROWS = [{"alias": "\u4e3b\u670d\u52a1\u5668", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "de1.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "direct", "grpc": false, "health": {"age": 120, "behind_cdn": false, "cert": {"days": 74, "issuer": "Let\u0027s Encrypt", "self_signed": false, "trusted": true, "where": ""}, "checked_at": 0, "ip_state": "match", "ips": ["185.10.20.30"], "kept": true, "note_tones": [], "notes": [], "server_ips": ["185.10.20.30"], "state": "ok", "title": "\u57df\u540d\u6307\u5411\u6b64\u670d\u52a1\u5668"}, "hint": "\u6b64\u57df\u540d\u7684 DNS \u8bb0\u5f55\u5fc5\u987b\u6307\u5411\u6b64\u670d\u52a1\u5668\u7684 IP\u3002\u5f53\u670d\u52a1\u5668 IP \u672a\u88ab\u5c01\u7981\u65f6\u4f7f\u7528\u3002", "id": 1, "mode": "direct", "mode_label": "\u76f4\u8fde\u6a21\u5f0f", "old_mode": false, "order": 1, "resolve_ip": false, "servernames": "", "shown": ["cdn1.myserver.ir", "sub.myserver.ir"], "shown_ids": [], "ssl": true, "ssl_busy": false, "sub_only": false, "tone": "direct", "visit_url": "https://de1.myserver.ir"}, {"alias": "Cloudflare \u5c42", "allowed": [], "allowed_all": true, "cdn_ips": ["104.21.32.18", "172.67.8.9", "188.114.96.7"], "domain": "cdn1.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "cdn", "grpc": false, "health": {"age": 400, "behind_cdn": true, "cert": {"days": 51, "issuer": "Cloudflare Inc ECC CA-3", "self_signed": false, "trusted": true, "where": "cloudflare"}, "checked_at": 0, "ip_state": "cdn", "ips": ["104.21.32.18", "172.67.8.9"], "kept": true, "note_tones": ["warn"], "notes": ["\u6b64\u57df\u540d\u7684\u5730\u5740\u4e0d\u5c5e\u4e8e\u6b64\u670d\u52a1\u5668\u4e5f\u4e0d\u5c5e\u4e8e Cloudflare\u2014\u2014\u82e5\u524d\u9762\u8fd8\u6709\u5176\u4ed6 CDN\uff0c\u8fd9\u662f\u5141\u8bb8\u7684\u3002"], "server_ips": ["185.10.20.30"], "state": "warn", "title": "\u57df\u540d\u7ecf\u7531 Cloudflare \u63d0\u4f9b"}, "hint": "\u57df\u540d\u901a\u8fc7 CDN\uff08\u5982 Cloudflare\uff09\u4ee3\u7406\uff0c\u5176 DNS \u8bb0\u5f55\u6307\u5411 CDN \u7684 IP\u3002", "id": 2, "mode": "cdn", "mode_label": "CDN", "old_mode": false, "order": 2, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": true, "ssl_busy": false, "sub_only": false, "tone": "cdn", "visit_url": "https://cdn1.myserver.ir"}, {"alias": "\u8ba2\u9605\u94fe\u63a5", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "sub.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "sub", "grpc": false, "health": null, "hint": "\u6b64\u57df\u540d\u53ea\u63d0\u4f9b\u8ba2\u9605\u94fe\u63a5\uff0c\u4e0d\u627f\u8f7d\u7528\u6237\u6d41\u91cf\u3002", "id": 3, "mode": "sub_link_only", "mode_label": "\u4ec5\u8ba2\u9605\u94fe\u63a5", "old_mode": false, "order": 3, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": false, "ssl_busy": false, "sub_only": true, "tone": "sub", "visit_url": "https://sub.myserver.ir"}, {"alias": "\u5fb7\u56fd\u4e2d\u8f6c", "allowed": ["vless-tcp"], "allowed_all": false, "cdn_ips": [], "domain": "relay.de2.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "helper", "grpc": false, "health": null, "hint": "\u57df\u540d\u5c5e\u4e8e\u5c06\u6d41\u91cf\u8f6c\u53d1\u5230\u6b64\u670d\u52a1\u5668\u7684\u4e2d\u8f6c\u670d\u52a1\u5668\u3002", "id": 4, "mode": "relay", "mode_label": "\u4e2d\u8f6c", "old_mode": false, "order": 4, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": true, "ssl_busy": false, "sub_only": false, "tone": "relay", "visit_url": "https://relay.de2.myserver.ir"}, {"alias": "Reality \u4f2a\u88c5", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "cover.example.com", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "reality", "grpc": false, "health": null, "hint": "\u57fa\u4e8e TCP \u7684 Reality\u3002\u57df\u540d\u5728\u8fd9\u91cc\u662f\u4f5c\u4e3a\u63a9\u62a4\u7684\u5916\u90e8\u7f51\u7ad9\u3002", "id": 5, "mode": "special_reality_tcp", "mode_label": "Reality TCP", "old_mode": false, "order": 5, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": false, "ssl_busy": false, "sub_only": false, "tone": "reality", "visit_url": "https://cover.example.com"}, {"alias": "\u9762\u677f\u5730\u5740", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "panel.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": false, "family": "direct", "grpc": false, "health": null, "hint": "\u6b64\u57df\u540d\u7684 DNS \u8bb0\u5f55\u5fc5\u987b\u6307\u5411\u6b64\u670d\u52a1\u5668\u7684 IP\u3002\u5f53\u670d\u52a1\u5668 IP \u672a\u88ab\u5c01\u7981\u65f6\u4f7f\u7528\u3002", "id": 6, "mode": "direct", "mode_label": "\u76f4\u8fde\u6a21\u5f0f", "old_mode": false, "order": 6, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": false, "ssl_busy": false, "sub_only": false, "tone": "direct", "visit_url": "https://panel.myserver.ir"}];
    window.DM_IPS = ["185.10.20.30"];
    window.DM_MAY_WRITE = true;
    window.DM_URL = {
        health: wsApi('domain/ws_health/'),
        usage: wsApi('domain/ws_usage/'),
        create: wsApi('domain/new/'),
        index: "domain/",
        toggle: wsApi('domain/ws_toggle/'),
        forget: wsApi('domain/ws_forget/'),
        order: wsApi('domain/ws_order/'),
        allowed: wsApi('domain/ws_allowed/'),
        
        certForce: wsApi('domain/ws_cert_force/'),
        certStatus: wsApi('domain/ws_cert_status/')
    };
    window.DM_TEXT = {
        add: "\u6dfb\u52a0\u57df\u540d",
        orderSaved: "The new order is saved. Your users see it in their next update.",
        orderFail: "The new order could not be saved.",
        allowedFail: "The config list of this domain could not be saved.",
        allowedFailShort: "Save failed",
        allowedSaved: "\u5df2\u4fdd\u5b58",
        active: "ACTIVE",
        orderLocked: "Take the search and the mode filter off first, then the cards can be moved.",
        edit: "\u7f16\u8f91\u57df\u540d",
        copied: "\u57df\u540d\u5df2\u590d\u5236\u5230\u526a\u8d34\u677f\u3002",
        copyFail: "\u6d4f\u89c8\u5668\u963b\u6b62\u4e86\u590d\u5236\u3002",
        checking: "\u6b63\u5728\u68c0\u67e5",
        notYet: "\u5c1a\u672a\u68c0\u67e5",
        healthOk: "\u4e00\u5207\u6b63\u5e38",
        healthWarn: "\u9700\u8981\u67e5\u770b",
        healthBad: "\u5b58\u5728\u95ee\u9898",
        askFail: "\u670d\u52a1\u5668\u672a\u54cd\u5e94\u68c0\u67e5\u3002",
        noMatch: "\u6ca1\u6709\u4e0e\u641c\u7d22\u5339\u914d\u7684\u57df\u540d\u3002",
        noneYet: "\u6b64\u670d\u52a1\u5668\u5c1a\u672a\u8bbe\u7f6e\u57df\u540d\u3002",
        countAll: "@N@ \u4e2a\u57df\u540d",
        needLook: "@N@ \u4e2a\u9700\u8981\u67e5\u770b",
        broken: "@N@ \u4e2a\u5b58\u5728\u95ee\u9898",
        allFine: "\u6240\u6709\u57df\u540d\u90fd\u6b63\u5e38",
        checked: "\u5df2\u68c0\u67e5 @DONE@ / @ALL@",
        certLeft: "\u8bc1\u4e66\u8fd8\u6709 @N@ \u5929\u6709\u6548\u671f",
        certGone: "\u8bc1\u4e66\u5df2\u8fc7\u671f\u3002",
        certNone: "\u65e0\u6cd5\u4ece\u6b64\u57df\u540d\u8bfb\u53d6\u8bc1\u4e66\u3002",
        certBy: "\u8bc1\u4e66\u7531",
        seenAt: "\u57df\u540d\u54cd\u5e94\u81ea",
        thisServer: "\u6b64\u670d\u52a1\u5668\u54cd\u5e94\u81ea",
        lastOne: "\u8fd9\u662f\u6700\u540e\u4e00\u4e2a\u57df\u540d\u3002\u6ca1\u6709\u57df\u540d\u5c06\u65e0\u6cd5\u8bbf\u95ee\u9762\u677f\u3002",
        offers: "\u5df2\u9009\u62e9 @N@ \u4e2a",
        offersNone: "\u5982\u679c\u4e0d\u9009\u62e9\uff0c\u5176\u8ba2\u9605\u94fe\u63a5\u4e2d\u5c06\u53ea\u5217\u51fa\u6b64\u57df\u540d\u3002",
        offersNoneSub: "A subscription link domain has no config of its own: the picked domains are shown, and every domain when nothing is picked.",
        certWord: "\u8bc1\u4e66",
        certDays: "\u5269\u4f59 @N@ \u5929",
        certOver: "\u5df2\u8fc7\u671f",
        certNo: "\u65e0\u8bc1\u4e66",
        
        certCdn: "\u7531 CDN \u7ba1\u7406",
        certCdnNote: "\u6b64\u540d\u79f0\u5c5e\u4e8e CDN\uff0c\u56e0\u6b64\u8bc1\u4e66\u7531 CDN \u4fdd\u7ba1\u3002\u9762\u677f\u4e0d\u4f1a\u5411\u8bc1\u4e66\u9881\u53d1\u673a\u6784\u7533\u8bf7\u3002",
        noUse: "\u6b64\u57df\u540d\u672a\u5728\u5176\u4ed6\u4efb\u4f55\u5730\u65b9\u4f7f\u7528\u3002",
        oldPick: "\u6b64\u6a21\u5f0f\u4ec5\u4e3a\u65e7\u5ba2\u6237\u7aef\u4fdd\u7559\u3002\u8bf7\u5c3d\u91cf\u9009\u62e9\u66f4\u65b0\u7684\u6a21\u5f0f\u3002",
        deleteWait: "\u6b63\u5728\u67e5\u627e\u6b64\u57df\u540d\u7684\u4f7f\u7528\u4f4d\u7f6e\u2026",
        on: "\u5f00",
        off: "\u5173",
        powerOn: "\u6b64\u57df\u540d\u91cd\u65b0\u5728\u94fe\u63a5\u4e2d\u4f7f\u7528\u3002",
        powerOff: "\u57df\u540d\u5df2\u4fdd\u7559\uff0c\u4f46\u4e0d\u7528\u4e8e\u4efb\u4f55\u94fe\u63a5\u548c\u914d\u7f6e\u3002",
        powerFail: "\u65e0\u6cd5\u4fdd\u5b58\u66f4\u6539\u3002",
        justNow: "\u521a\u521a\u68c0\u67e5",
        minsAgo: "@N@ \u5206\u949f\u524d\u68c0\u67e5",
        hoursAgo: "@N@ \u5c0f\u65f6\u524d\u68c0\u67e5",
        keptNote: "\u9762\u677f\u4fdd\u7559\u68c0\u67e5\u7ed3\u679c 6 \u5c0f\u65f6\u3002\u518d\u6b21\u70b9\u51fb\u201c\u68c0\u67e5\u201d\u83b7\u53d6\u65b0\u7ed3\u679c\u3002",
        modeNone: "\u6ca1\u6709\u4e0e\u8f93\u5165\u5339\u914d\u7684\u6a21\u5f0f\u3002",
        
        certSelf: "\u81ea\u7b7e\u540d",
        certUntrusted: "\u4e0d\u53d7\u4fe1\u4efb",
        certSelfNote: "\u6b64\u8bc1\u4e66\u4e3a\u81ea\u7b7e\u540d\uff0c\u5ba2\u6237\u7aef\u4f1a\u62d2\u7edd\u5b83\u3002",
        certHere: "\u8bc1\u4e66\u662f\u4ece\u672c\u670d\u52a1\u5668\u672c\u5730\u8bfb\u53d6\u7684\u3002",
        sslBtn: "\u83b7\u53d6 SSL",
        sslBusy: "\u6b63\u5728\u83b7\u53d6 SSL\u2026",
        sslGo: "\u83b7\u53d6\u65b0\u8bc1\u4e66",
        sslAgain: "\u518d\u6b21\u7533\u8bf7",
        sslIntro: "\u6b63\u5728\u4e3a\u6b64\u57df\u540d\u91cd\u65b0\u7533\u8bf7\u8bc1\u4e66\uff0c\u5373\u4f7f\u5f53\u524d\u8bc1\u4e66\u4ecd\u7136\u6709\u6548\u3002\u9002\u7528\u4e8e\u8fc1\u79fb\u5230\u65b0\u670d\u52a1\u5668\u3001\u6062\u590d\u5907\u4efd\u6216\u4fee\u590d DNS \u8bb0\u5f55\u4e4b\u540e\u3002",
        sslLimit: "\u6bcf\u6b21\u7533\u8bf7\u90fd\u4f1a\u6d88\u8017\u9881\u53d1\u673a\u6784\u7684\u9650\u989d\uff08Let\u0027s Encrypt \u4e00\u4e2a\u57df\u540d\u4e00\u5468\u6700\u591a\u4e94\u6b21\uff09\uff0c\u8bf7\u52ff\u65e0\u8c13\u91cd\u590d\u3002",
        sslDnsBad: "\u4e0a\u6b21\u68c0\u67e5\u663e\u793a\u6b64\u57df\u540d\u672a\u6307\u5411\u6b64\u670d\u52a1\u5668\u3002\u5728 DNS \u8bb0\u5f55\u4fee\u590d\u4e4b\u524d\u7533\u8bf7\u90fd\u4f1a\u5931\u8d25\u3002",
        sslLast: "\u4e0a\u6b21\u8bf7\u6c42\uff1a",
        sslAsking: "\u6b63\u5728\u5411\u8bc1\u4e66\u9881\u53d1\u673a\u6784\u7533\u8bf7\u2026",
        sslRunning: "\u8fd9\u53ef\u80fd\u9700\u8981\u51e0\u5206\u949f\u3002\u53ef\u4ee5\u5173\u95ed\u6b64\u7a97\u53e3\uff0c\u7533\u8bf7\u4f1a\u7ee7\u7eed\u8fdb\u884c\u3002",
        sslOk: "\u65b0\u8bc1\u4e66\u5df2\u5c31\u4f4d\u3002\u6709\u6548\u671f @N@ \u5929\u3002",
        sslOkPlain: "\u65b0\u8bc1\u4e66\u5df2\u5c31\u4f4d\u3002",
        sslKept: "\u5f53\u524d\u8bc1\u4e66\u4ecd\u7136\u6709\u6548\uff0c\u56e0\u6b64\u672a\u7533\u8bf7\u65b0\u8bc1\u4e66\u3002",
        sslOther: "\u6b64\u57df\u540d\u7684\u53e6\u4e00\u4e2a\u8bc1\u4e66\u7533\u8bf7\u4ecd\u5728\u8fdb\u884c\u4e2d\u3002\u8bf7\u51e0\u5206\u949f\u540e\u91cd\u8bd5\u3002",
        sslForeign: "\u6b64\u540d\u79f0\u7531\u5176\u4ed6\u670d\u52a1\u5668\u6216 CDN \u63d0\u4f9b\uff0c\u56e0\u6b64\u672a\u7533\u8bf7\u8bc1\u4e66\u3002",
        sslCooldown: "\u4e0a\u6b21\u5c1d\u8bd5\u521a\u5931\u8d25\u4e0d\u4e45\uff0c\u56e0\u6b64\u8fd9\u6b21\u672a\u518d\u7533\u8bf7\u3002",
        sslTooLong: "\u8d85\u8fc7 64 \u4e2a\u5b57\u7b26\u7684\u57df\u540d\u65e0\u6cd5\u83b7\u53d6\u8bc1\u4e66\u3002",
        sslInvalid: "\u8fd9\u4e0d\u662f\u8bc1\u4e66\u9881\u53d1\u673a\u6784\u4e3a\u5176\u7b7e\u53d1\u8bc1\u4e66\u7684\u540d\u79f0\u3002",
        sslNoDns: "\u6b64\u57df\u540d\u6ca1\u6709 DNS \u8bb0\u5f55\uff0c\u56e0\u6b64\u6ca1\u6709\u9881\u53d1\u673a\u6784\u80fd\u9a8c\u8bc1\u5b83\u3002",
        sslElsewhere: "\u6b64\u57df\u540d\u672a\u6307\u5411\u6b64\u670d\u52a1\u5668\uff0c\u56e0\u6b64\u6ca1\u6709\u9881\u53d1\u673a\u6784\u80fd\u9a8c\u8bc1\u5b83\u3002\u8bf7\u5c06\u57df\u540d\u6307\u5411\u6b64\u670d\u52a1\u5668\uff0c\u7b49\u5f85\u51e0\u5206\u949f\u540e\u518d\u7533\u8bf7\u3002",
        sslRelayNo80: "\u4e2d\u8f6c\u670d\u52a1\u5668\u7684 443 \u7aef\u53e3\u80fd\u5230\u8fbe\u6b64\u670d\u52a1\u5668\uff0c\u4f46\u901a\u8fc7 443 \u7684\u9a8c\u8bc1\u672a\u6210\u529f\uff0c\u4e14 80 \u7aef\u53e3\u672a\u4ece\u4e2d\u8f6c\u670d\u52a1\u5668\u8f6c\u53d1\u3002\u8bf7\u5c06\u4e2d\u8f6c\u670d\u52a1\u5668\u7684 TCP 80 \u7aef\u53e3\u4e5f\u8f6c\u53d1\u5230\u6b64\u670d\u52a1\u5668\uff0c\u7136\u540e\u518d\u7533\u8bf7\u3002",
        sslRelayWrongTarget: "\u4e2d\u8f6c\u670d\u52a1\u5668\u5728 443 \u7aef\u53e3\u4e0a\u4f7f\u7528\u53e6\u4e00\u4e2a\u670d\u52a1\u5668\u7684\u8bc1\u4e66\u54cd\u5e94\uff08\u672a\u5c06\u6d41\u91cf\u8f6c\u53d1\u5230\u6b64\u670d\u52a1\u5668\uff09\u3002\u5982\u679c\u9762\u677f\u5df2\u8fc1\u79fb\u5230\u65b0\u670d\u52a1\u5668\uff0c\u8bf7\u5c06\u4e2d\u8f6c\u670d\u52a1\u5668\u4e0a\u96a7\u9053\u7684\u76ee\u6807 IP \u66f4\u65b0\u4e3a\u6b64\u670d\u52a1\u5668\u7684 IP\uff0c\u5e76\u8f6c\u53d1 80 \u548c 443 \u7aef\u53e3\uff0c\u7136\u540e\u518d\u7533\u8bf7\u3002",
        sslRelayNo443: "\u4e2d\u8f6c\u670d\u52a1\u5668\u7684 443 \u7aef\u53e3\u65e0\u54cd\u5e94\uff0c\u7aef\u53e3 80 \u4e5f\u672a\u8f6c\u53d1\u5230\u6b64\u670d\u52a1\u5668\u3002\u8bf7\u4fee\u590d\u4e2d\u8f6c\u670d\u52a1\u5668\u4e0a\u7684\u96a7\u9053\uff0c\u4f7f 443 \u548c 80 \u7aef\u53e3\u80fd\u5230\u8fbe\u6b64\u670d\u52a1\u5668\uff0c\u7136\u540e\u518d\u7533\u8bf7\u3002",
        sslRelayPointsHere: "\u6b64\u57df\u540d\u8bbe\u7f6e\u4e3a Relay \u6a21\u5f0f\uff0c\u4f46\u5176 DNS \u8bb0\u5f55\u6307\u5411\u6b64\u670d\u52a1\u5668\u672c\u8eab\u800c\u4e0d\u662f\u4e2d\u8f6c\u670d\u52a1\u5668\u3002",
        sslInstall: "\u8bc1\u4e66\u5df2\u7b7e\u53d1\uff0c\u4f46\u65e0\u6cd5\u5b89\u88c5\u3002\u4e0b\u65b9\u65e5\u5fd7\u8bf4\u660e\u4e86\u539f\u56e0\u3002",
        sslFailed: "\u6ca1\u6709\u4efb\u4f55\u9881\u53d1\u673a\u6784\u7b7e\u53d1\u8bc1\u4e66\u3002\u57df\u540d\u4f1a\u4fdd\u7559\u539f\u6765\u7684\u8bc1\u4e66\u6216\u81ea\u7b7e\u540d\u8bc1\u4e66\u3002\u4e0b\u65b9\u65e5\u5fd7\u8bf4\u660e\u4e86\u539f\u56e0\u3002",
        sslStale: "\u4e0a\u6b21\u8bf7\u6c42\u4e2d\u9014\u505c\u6b62\u3002",
        sslUnknown: "\u8bf7\u6c42\u7ed3\u675f\u4f46\u672a\u8bf4\u660e\u539f\u56e0\u3002\u4e0b\u65b9\u65e5\u5fd7\u53ef\u80fd\u63d0\u4f9b\u7ebf\u7d22\u3002",
        sslNoStart: "\u65e0\u6cd5\u5f00\u59cb\u8bc1\u4e66\u7533\u8bf7\u3002"
    };

    (function () {
        var ROWS = window.DM_ROWS || [];
        var URLS = window.DM_URL || {};
        var TXT = window.DM_TEXT || {};
        var IPS = window.DM_IPS || [];
        var seen = {};
        var reports = {};  // watashi v12.3.39dev: the last check of each card, read by the certificate window
        var lastCheck = 0;

        function byId(id) {
            return document.getElementById(id);
        }
        function qa(sel, root) {
            return Array.prototype.slice.call((root || document).querySelectorAll(sel));
        }
        function iso(value) {
            // Keeps latin text and numbers upright inside a right to left sentence.
            return '\u2068' + String(value) + '\u2069';
        }
        function fill(text, marks) {
            var out = String(text || '');
            Object.keys(marks || {}).forEach(function (mark) {
                out = out.split(mark).join(iso(marks[mark]));
            });
            return out;
        }
        function say(text) {
            if (typeof window.wsToast === 'function') {
                window.wsToast(text);
                return;
            }
            console.log(text);
        }
        function stick(ask) {
            // A change like this one only lands in the configs once the settings
            // are applied, so the message carries that button and waits.
            if (!ask || !ask.url || typeof window.wsToast !== 'function') {
                return;
            }
            window.wsToast(ask.text, 'warning', 0, { sticky: true, action: ask });
        }
        function rowOf(id) {
            for (var i = 0; i < ROWS.length; i++) {
                if (String(ROWS[i].id) === String(id)) {
                    return ROWS[i];
                }
            }
            return null;
        }

        function show(id) {
            var box = byId(id);
            if (!box) {
                return;
            }
            box.classList.add('show');
        }
        function hide(id) {
            var box = byId(id);
            if (!box) {
                return;
            }
            box.classList.remove('show');
        }
        window.wsDomShow = show;
        window.wsDomHide = hide;

        ['dmFormModal', 'dmHealthModal', 'dmDeleteModal', 'dmModeModal', 'dmIpsModal', 'dmSslModal'].forEach(function (id) {
            var box = byId(id);
            if (!box) {
                return;
            }
            box.addEventListener('click', function (event) {
                if (event.target === box) {
                    hide(id);
                }
            });
        });
        document.addEventListener('keydown', function (event) {
            if (event.key !== 'Escape') {
                return;
            }
            qa('.modal-overlay.show').forEach(function (box) {
                box.classList.remove('show');
            });
            qa('.dropdown-container.open').forEach(function (box) {
                box.classList.remove('open');
            });
        });

        // The panel dresses its own menus, so no browser select is used here.
        function menuPick(container, value, quiet) {
            var store = container.querySelector('input');
            var label = container.querySelector('.dropdown-trigger span');
            var found = null;
            qa('.dropdown-option', container).forEach(function (option) {
                var mine = option.getAttribute('data-value') || '';
                if (String(mine) === String(value)) {
                    found = option;
                }
                option.classList.remove('selected');
            });
            if (!found) {
                found = container.querySelector('.dropdown-option');
            }
            if (!found) {
                return null;
            }
            found.classList.add('selected');
            if (store) {
                store.value = found.getAttribute('data-value') || '';
            }
            if (label) {
                label.textContent = found.getAttribute('data-label') || (found.textContent || '').trim();
            }
            if (!quiet && container.wsTold) {
                container.wsTold(found);
            }
            return found;
        }

        qa('.dropdown-container').forEach(function (container) {
            var trigger = container.querySelector('.dropdown-trigger');
            if (!trigger) {
                return;
            }
            trigger.addEventListener('click', function (event) {
                event.stopPropagation();
                qa('.dropdown-container.open').forEach(function (other) {
                    if (other !== container) {
                        other.classList.remove('open');
                    }
                });
                container.classList.toggle('open');
            });
            qa('.dropdown-option', container).forEach(function (option) {
                option.addEventListener('click', function (event) {
                    event.stopPropagation();
                    container.classList.remove('open');
                    menuPick(container, option.getAttribute('data-value'));
                });
            });
        });
        qa('#dmDownloadPick input[type="radio"]').forEach(function (pick) {
            pick.addEventListener('change', function () {
                var store = byId('dmDownload');
                if (store && pick.checked) {
                    store.value = pick.value;
                }
            });
        });

        document.addEventListener('click', function () {
            qa('.dropdown-container.open').forEach(function (box) {
                box.classList.remove('open');
            });
        });

        // form ------------------------------------------------------------
        // The modes live in their own window now. A tall menu made the choice
        // hard, so every mode shows its name and what it does, side by side.
        function modeCards() {
            return qa('#dmModeGrid .dm-mode-card');
        }

        function modeCardOf(value) {
            var found = null;
            modeCards().forEach(function (card) {
                if (String(card.getAttribute('data-value')) === String(value)) {
                    found = card;
                }
            });
            return found;
        }

        function paintFields(option) {
            var mode = byId('dmMode') ? byId('dmMode').value : 'direct';
            var hint = byId('dmModeHint');
            if (!option) {
                option = modeCardOf(mode);
            }
            if (hint) {
                hint.textContent = option ? (option.getAttribute('data-hint') || '') : '';
            }
            var note = hint ? hint.parentNode : null;
            if (note) {
                note.style.display = (hint.textContent || '').length ? '' : 'none';
            }
            qa('.dm-field[data-modes]').forEach(function (field) {
                var list = (field.getAttribute('data-modes') || '').split(' ');
                if (list.indexOf(mode) >= 0) {
                    field.classList.remove('dm-off');
                    return;
                }
                field.classList.add('dm-off');
            });
            fitModalScroll();
        }
        function fitModalScroll() {
            var box = byId('dmFormModal');
            var body = box && box.querySelector('.modal-body');
            if (!body) {
                return;
            }
            window.setTimeout(function () {
                var room = body.scrollHeight - body.clientHeight;
                if (body.scrollTop > Math.max(0, room)) {
                    body.scrollTop = Math.max(0, room);
                }
            }, 0);
        }

        window.wsDomFields = paintFields;

        function setMode(value, quiet) {
            var card = modeCardOf(value) || modeCards()[0];
            if (!card) {
                return;
            }
            modeCards().forEach(function (one) {
                one.classList.remove('on');
            });
            card.classList.add('on');
            var store = byId('dmMode');
            if (store) {
                store.value = card.getAttribute('data-value') || '';
            }
            var name = byId('dmModeName');
            if (name) {
                name.textContent = card.getAttribute('data-label') || '';
            }
            var dot = byId('dmModeDot');
            if (dot) {
                dot.style.background = card.getAttribute('data-dot') || '#6b7280';
            }
            paintFields(card);
            if (!quiet && card.getAttribute('data-old') === '1') {
                say(TXT.oldPick);
            }
        }

        function sieveModes() {
            var find = byId('dmModeSearch');
            var wanted = find ? find.value.trim().toLowerCase() : '';
            var left = 0;
            modeCards().forEach(function (card) {
                var mine = card.getAttribute('data-find') || '';
                var fits = !wanted || mine.indexOf(wanted) >= 0;
                card.classList.toggle('dm-hide', !fits);
                if (fits) {
                    left = left + 1;
                }
            });
            // A group title only belongs on screen when a mode under it stayed.
            qa('#dmModeGrid .dm-mode-sect').forEach(function (sect) {
                var alive = false;
                qa('.dm-mode-card', sect).forEach(function (card) {
                    if (!card.classList.contains('dm-hide')) {
                        alive = true;
                    }
                });
                sect.classList.toggle('dm-hide', !alive);
            });
            return left;
        }

        window.wsDomModeOpen = function () {
            var find = byId('dmModeSearch');
            if (find) {
                find.value = '';
            }
            sieveModes();
            show('dmModeModal');
            window.setTimeout(function () {
                if (find) {
                    find.focus();
                }
            }, 260);
        };

        window.wsDomModePick = function (card) {
            setMode(card.getAttribute('data-value'));
            hide('dmModeModal');
        };

        var modeSearch = byId('dmModeSearch');
        if (modeSearch) {
            modeSearch.addEventListener('input', function () {
                if (!sieveModes()) {
                    say(TXT.modeNone);
                }
            });
            modeSearch.addEventListener('keydown', function (event) {
                if (event.key !== 'Enter') {
                    return;
                }
                event.preventDefault();
                var first = modeCards().filter(function (card) {
                    return !card.classList.contains('dm-hide');
                })[0];
                if (first) {
                    window.wsDomModePick(first);
                }
            });
        }

        function tellPicked() {
            var boxes = qa('#dmShown input[type="checkbox"]');
            var many = 0;
            boxes.forEach(function (box) {
                if (box.checked) {
                    many = many + 1;
                }
            });
            var hint = byId('dmShownHint');
            if (!hint) {
                return;
            }
            var row = window.wsDomCurrentId ? rowOf(window.wsDomCurrentId) : null;
            if (many) {
                hint.textContent = fill(TXT.offers, { '@N@': many });
            } else {
                hint.textContent = (row && row.sub_only) ? TXT.offersNoneSub : TXT.offersNone;
            }
        }
        qa('#dmShown input[type="checkbox"]').forEach(function (box) {
            box.addEventListener('change', tellPicked);
        });

        window.wsDomOpen = function (id) {
            var row = id ? rowOf(id) : null;
            window.wsDomCurrentId = id || null;
            var form = byId('dmForm');
            if (!form) {
                return;
            }
            form.action = row ? row.edit_url : URLS.create;
            byId('dmFormTitle').textContent = row ? TXT.edit : TXT.add;
            byId('dmDomain').value = row ? (row.domain || '') : '';
            byId('dmAlias').value = row ? (row.alias || '') : '';
            byId('dmCdnIp').value = row ? (row.cdn_ips || []).join(', ') : '';
            byId('dmNames').value = row ? (row.servernames || '') : '';
            byId('dmResolve').checked = row ? !!row.resolve_ip : false;
            byId('dmEnable').checked = row ? (row.enable !== false) : true;
            setMode(row ? (row.mode || 'direct') : 'direct', true);
            var wanted = (row && row.download_id) ? String(row.download_id) : '__None';
            qa('#dmDownloadPick input[type="radio"]').forEach(function (pick) {
                pick.checked = (pick.value === wanted);
            });
            byId('dmDownload').value = wanted;
            var picked = (row && row.shown_ids) ? row.shown_ids : [];
            qa('#dmShown input[type="checkbox"]').forEach(function (box) {
                var mine = parseInt(box.value, 10);
                box.checked = picked.indexOf(mine) >= 0;
                box.parentNode.style.display = (row && String(row.id) === box.value) ? 'none' : '';
            });
            // watashi v12.3.57dev: the config chips. A domain with no saved
            // pick (null) runs the flexible "every enabled config" state.
            // Edit mode saves at once; create mode keeps them part of the
            // form until the domain exists.
            wsDomAllowedState = row ? (row.allowed_all ? null : (row.allowed || []).slice()) : null;
            paintAllowed();
            paintFields();
            tellPicked();
            show('dmFormModal');
            window.setTimeout(function () {
                byId('dmDomain').focus();
            }, 260);
            fitModalScroll();
        };

        // config picker ----------------------------------------------------
        // watashi v12.3.57dev: null means "every enabled config" (the old
        // behaviour and the create default); a list means exactly those.
        // The box copies the users-page protocols box: N/M counter on top, a
        // save status beside it, an "All" tag and the config tags.
        var wsDomAllowedState = null;
        function wsDomAllowedStatus(cls, text) {
            var el = byId('dmAllowedStatus');
            if (!el) return;
            el.className = 'dm-proto-status' + (cls ? ' ' + cls : '');
            el.textContent = text || '';
            if (cls) {
                window.setTimeout(function () { el.className = 'dm-proto-status'; el.textContent = ''; }, 1600);
            }
        }
        function paintAllowed() {
            var chips = qa('#dmAllowed .dm-proto-tag[data-name]');
            var on = 0;
            chips.forEach(function (chip) {
                var mine = wsDomAllowedState === null || wsDomAllowedState.indexOf(chip.dataset.name) >= 0;
                chip.classList.toggle('on', mine);
                chip.classList.toggle('off', !mine);
                if (mine) {
                    on = on + 1;
                }
            });
            var counter = byId('dmAllowedCount');
            if (counter) {
                counter.textContent = on + ' / ' + chips.length + ' ' + (TXT.active || 'ACTIVE');
            }
            var all = byId('dmAllowed').querySelector('.dm-proto-all');
            if (all) {
                var every = chips.length && on === chips.length;
                all.classList.toggle('on', every);
                all.classList.toggle('off', !every);
            }
            var field = byId('dmAllowedField');
            if (field) {
                field.classList.toggle('dm-off', !chips.length);
            }
            var hidden = byId('dmAllowedNames');
            if (hidden) {
                hidden.value = (wsDomAllowedState === null ? [] : wsDomAllowedState).join(',');
            }
        }
        function wsDomAllowedToggle(chip) {
            if (chip.hasAttribute('data-proto-all')) {
                // the blue "All" tag: one click back to the flexible state
                wsDomAllowedState = null;
                paintAllowed();
                wsDomAllowedSave();
                return;
            }
            var name = chip.dataset.name;
            var nowOn = !chip.classList.contains('on');
            // First switch-off pins the list; the flexible "all" state ends.
            wsDomAllowedState = (wsDomAllowedState === null ? qa('#dmAllowed .dm-proto-tag[data-name]').map(function (c) { return c.dataset.name; }) : wsDomAllowedState.slice());
            if (nowOn) {
                if (wsDomAllowedState.indexOf(name) < 0) {
                    wsDomAllowedState.push(name);
                }
            } else {
                wsDomAllowedState = wsDomAllowedState.filter(function (n) { return n !== name; });
            }
            if (wsDomAllowedState.length === qa('#dmAllowed .dm-proto-tag[data-name]').length) {
                wsDomAllowedState = null;  // everything on again = the flexible state
            }
            paintAllowed();
            wsDomAllowedSave();
        }
        window.wsDomAllowedToggle = wsDomAllowedToggle;
        function wsDomAllowedSave() {
            var currentId = wsDomEditingId();
            var row = currentId ? rowOf(currentId) : null;
            if (!row) {
                return;  // create mode: the pick rides with the form
            }
            window.fetch(URLS.allowed, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: row.id, allowed: wsDomAllowedState || [] })
            }).then(function (answer) { return answer.json(); }).then(function (data) {
                if (!data || !data.ok) {
                    wsDomAllowedStatus('failed', TXT.allowedFailShort);
                    window.wsToast((data && data.msg) || TXT.allowedFail, 'error');
                } else {
                    wsDomAllowedStatus('saved', TXT.allowedSaved);
                }
            }).catch(function () {
                wsDomAllowedStatus('failed', TXT.allowedFailShort);
                window.wsToast(TXT.allowedFail, 'error');
            });
        }
        function wsDomEditingId() {
            return window.wsDomCurrentId || null;
        }

        // health ----------------------------------------------------------
        function ask(url, body) {
            return window.fetch(url, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body || {})
            }).then(function (answer) {
                return answer.json().then(function (data) {
                    return { code: answer.status, data: data || {} };
                }).catch(function () {
                    return { code: answer.status, data: {} };
                });
            });
        }

        function stateWord(state) {
            if (state === 'bad') {
                return TXT.healthBad;
            }
            if (state === 'warn') {
                return TXT.healthWarn;
            }
            return TXT.healthOk;
        }
        function stateIcon(state) {
            if (state === 'bad') {
                return 'fa-solid fa-circle-xmark';
            }
            if (state === 'warn') {
                return 'fa-solid fa-triangle-exclamation';
            }
            return 'fa-solid fa-circle-check';
        }

        // The addresses a check found are kept here, so the small window can
        // show all of them while the card keeps its own height.
        var ipsSeen = {};

        function ipLine(id, ips, tone, icon) {
            var box = byId('dmIpBox' + id);
            if (!box) {
                return;
            }
            ipsSeen[id] = ips || [];
            box.innerHTML = '';
            var badge = document.createElement('span');
            badge.className = 'dm-ip ' + tone;
            badge.id = 'dmIp' + id;
            var pin = document.createElement('i');
            pin.className = icon;
            var text = document.createElement('span');
            text.className = 'dm-ltr';
            // One address on the card is enough; the button beside it opens the rest.
            // The cell keeps one line whatever the length (a full IPv6 fits 39
            // characters), so a long address is cut with an ellipsis instead of
            // resizing the card; the title keeps the whole address reachable.
            text.textContent = (ips || []).length ? String((ips || [])[0]) : '';
            text.title = text.textContent;
            badge.appendChild(pin);
            badge.appendChild(text);
            box.appendChild(badge);
            if ((ips || []).length > 1) {
                var more = document.createElement('button');
                more.type = 'button';
                more.className = 'dm-more';
                more.textContent = '+' + ((ips || []).length - 1);
                more.onclick = function () {
                    window.wsDomIps(id);
                };
                box.appendChild(more);
            }
        }

        function paintCert(id, cert) {
            var line = byId('dmCert' + id);
            if (!line) {
                return;
            }
            var tone = '';
            var word = TXT.notYet;
            if (cert) {
                if (cert.days === null || typeof cert.days === 'undefined') {
                    tone = 'warn';
                    word = TXT.certNo;
                } else if (cert.days < 0) {
                    tone = 'bad';
                    word = TXT.certOver;
                } else if (cert.trusted === false) {
                    // watashi v12.3.39dev: 3650 days in green was how a self signed
                    // certificate looked here, the one no client accepts
                    tone = 'bad';
                    word = cert.self_signed ? TXT.certSelf : TXT.certUntrusted;
                } else {
                    tone = cert.days <= 14 ? 'warn' : 'ok';
                    word = fill(TXT.certDays, { '@N@': cert.days });
                }
            }
            // watashi v12.2.130bl: a cdn hostname keeps its own certificate, so the
            // line says who owns it and wears a cloud instead of a seal. Same
            // single line, same place, nothing added to the card.
            var byCdn = !!(cert && cert.cdn_managed);
            if (byCdn && tone !== 'bad') {
                tone = 'ok';
            }
            line.className = 'dm-cert ' + tone;
            line.innerHTML = '';
            var mark = document.createElement('i');
            mark.className = byCdn ? 'fa-solid fa-cloud' : 'fa-solid fa-certificate';
            var text = document.createElement('span');
            text.textContent = TXT.certWord + ': ' + word
                + (byCdn ? ' (' + TXT.certCdn + ')' : '');
            line.appendChild(mark);
            line.appendChild(text);
        }

        window.wsDomIps = function (id) {
            var row = rowOf(id) || {};
            var list = (ipsSeen[id] && ipsSeen[id].length) ? ipsSeen[id] : (row.cdn_ips || []);
            var host = byId('dmIpsList');
            var title = byId('dmIpsTitle');
            if (title) {
                title.textContent = row.domain || '';
            }
            if (!host) {
                return;
            }
            host.innerHTML = '';
            list.forEach(function (ip) {
                var line = document.createElement('div');
                line.className = 'dm-ipline';
                var text = document.createElement('span');
                text.className = 'dm-ltr';
                text.textContent = ip;
                var copy = document.createElement('button');
                copy.type = 'button';
                copy.className = 'dm-copy';
                copy.setAttribute('data-copy', ip);
                copy.onclick = function () {
                    window.wsDomCopy(copy);
                };
                var mark = document.createElement('i');
                mark.className = 'fa-regular fa-copy';
                var tip = document.createElement('span');
                tip.className = 'dm-tip';
                tip.textContent = TXT.copied;
                copy.appendChild(mark);
                copy.appendChild(tip);
                line.appendChild(text);
                line.appendChild(copy);
                host.appendChild(line);
            });
            show('dmIpsModal');
        };

        function paintCard(id, report) {
            var line = byId('dmSay' + id);
            if (line) {
                line.className = 'dm-state ' + (report.state || '');
                line.innerHTML = '';
                var mark = document.createElement('i');
                mark.className = stateIcon(report.state);
                var word = document.createElement('span');
                word.textContent = report.title || stateWord(report.state);
                line.appendChild(mark);
                line.appendChild(word);
            }
            if ((report.ips || []).length) {
                var ipState = report.ip_state || report.state || 'ok';
                var tone = 'neutral';
                var ipIcon = 'fa-solid fa-triangle-exclamation';
                if (report.behind_cdn) {
                    tone = 'cloud';
                    ipIcon = 'fa-solid fa-cloud';
                } else if (ipState === 'ok') {
                    tone = 'match';
                    ipIcon = 'fa-solid fa-circle-check';
                } else if (ipState === 'bad') {
                    tone = 'mismatch';
                    ipIcon = 'fa-solid fa-circle-xmark';
                }
                ipLine(id, report.ips, tone, ipIcon);
            }
            paintCert(id, report.cert || null);
            reports[id] = report;
            seen[id] = report.state || 'ok';
            tellStats();
        }

        function busyCard(id) {
            var line = byId('dmSay' + id);
            if (!line) {
                return;
            }
            line.className = 'dm-state busy';
            line.innerHTML = '';
            var mark = document.createElement('i');
            mark.className = 'fa-solid fa-spinner';
            var word = document.createElement('span');
            word.textContent = TXT.checking;
            line.appendChild(mark);
            line.appendChild(word);
        }

        function tellStats() {
            var dot = byId('dmHealthDot');
            var word = byId('dmHealthSay');
            if (!dot || !word) {
                return;
            }
            var bad = 0;
            var warn = 0;
            var many = 0;
            Object.keys(seen).forEach(function (key) {
                many = many + 1;
                if (seen[key] === 'bad') {
                    bad = bad + 1;
                }
                if (seen[key] === 'warn') {
                    warn = warn + 1;
                }
            });
            if (!many) {
                dot.style.background = '#6b7280';
                word.textContent = TXT.notYet;
                return;
            }
            if (bad) {
                dot.style.background = '#ef4444';
                word.textContent = fill(TXT.broken, { '@N@': bad });
                return;
            }
            if (warn) {
                dot.style.background = '#f59e0b';
                word.textContent = fill(TXT.needLook, { '@N@': warn });
                return;
            }
            dot.style.background = '#10b981';
            word.textContent = many < ROWS.length ? fill(TXT.checked, { '@DONE@': many, '@ALL@': ROWS.length }) : TXT.allFine;
        }

        function ageWord(age) {
            var mins = Math.floor((age || 0) / 60);
            if (mins < 1) {
                return TXT.justNow;
            }
            if (mins < 60) {
                return fill(TXT.minsAgo, { '@N@': mins });
            }
            return fill(TXT.hoursAgo, { '@N@': Math.floor(mins / 60) });
        }

        function healthLines(report) {
            var out = [];
            var tones = report.note_tones || [];
            var fallbackTone = report.state === 'bad' ? 'bad' : (report.state === 'warn' ? 'warn' : 'ok');
            (report.notes || []).forEach(function (note, idx) {
                out.push({ tone: tones[idx] || fallbackTone, text: note });
            });
            if ((report.ips || []).length) {
                out.push({ tone: 'ok', text: TXT.seenAt + ' ' + iso((report.ips || []).join(', ')) });
            }
            if ((report.server_ips || []).length) {
                out.push({ tone: 'ok', text: TXT.thisServer + ' ' + iso((report.server_ips || []).join(', ')) });
            }
            var cert = report.cert || null;
            if (cert) {
                if (cert.days === null || typeof cert.days === 'undefined') {
                    out.push({ tone: 'warn', text: TXT.certNone });
                } else if (cert.days < 0) {
                    out.push({ tone: 'bad', text: TXT.certGone });
                } else if (cert.trusted === false && cert.self_signed) {
                    // watashi v12.3.39dev: the server already says so for its own certificate
                    if (cert.where !== 'here') {
                        out.push({ tone: 'bad', text: TXT.certSelfNote });
                    }
                } else {
                    out.push({ tone: cert.days <= 14 ? 'warn' : 'ok', text: fill(TXT.certLeft, { '@N@': cert.days }) });
                }
                // watashi v12.3.39dev: a self signed certificate names whatever issuer it likes
                if (cert.issuer && !cert.self_signed) {
                    out.push({ tone: 'ok', text: TXT.certBy + ' ' + iso(cert.issuer) });
                }
                if (cert.where === 'here' && cert.days !== null && typeof cert.days !== 'undefined') {
                    out.push({ tone: 'ok', text: TXT.certHere });
                }
                if (cert.cdn_managed) {
                    out.push({ tone: 'ok', text: TXT.certCdnNote });
                }
            }
            if (report.advice) {
                out.push({ tone: 'warn', text: report.advice });
            }
            if (report.kept) {
                out.push({ tone: 'ok', text: ageWord(report.age) + '. ' + TXT.keptNote });
            }
            return out;
        }

        function paintLines(host, lines) {
            host.innerHTML = '';
            lines.forEach(function (line) {
                var box = document.createElement('div');
                box.className = 'dm-line ' + line.tone;
                var mark = document.createElement('i');
                mark.className = line.tone === 'wait' ? 'fa-solid fa-spinner' : stateIcon(line.tone === 'ok' ? 'ok' : line.tone);
                var text = document.createElement('span');
                text.textContent = line.text;
                box.appendChild(mark);
                box.appendChild(text);
                host.appendChild(box);
            });
        }

        function openHealth(id, report) {
            var row = rowOf(id) || {};
            byId('dmHealthTitle').textContent = row.domain || '';
            var verdict = byId('dmHealthVerdict');
            verdict.className = 'dm-verdict dm-state ' + (report.state || '');
            verdict.innerHTML = '';
            var mark = document.createElement('i');
            mark.className = stateIcon(report.state);
            var word = document.createElement('span');
            word.textContent = report.title || stateWord(report.state);
            verdict.appendChild(mark);
            verdict.appendChild(word);
            paintLines(byId('dmHealthLines'), healthLines(report));
            var again = byId('dmHealthAgain');
            again.onclick = function () {
                hide('dmHealthModal');
                window.wsDomCheck(id, true, true);
            };
            show('dmHealthModal');
        }

        window.wsDomCheck = function (id, open, fresh) {
            busyCard(id);
            // fresh means the network is asked again instead of reading the
            // answer the panel already keeps.
            return ask(URLS.health, { id: id, cert: true, fresh: !!fresh }).then(function (answer) {
                var report = (answer.data && answer.data.health) ? answer.data.health : null;
                if (!report) {
                    seen[id] = 'bad';
                    paintCard(id, { state: 'bad', title: (answer.data && answer.data.msg) || TXT.askFail, notes: [(answer.data && answer.data.msg) || TXT.askFail], ips: [], server_ips: IPS });
                    if (open) {
                        openHealth(id, { state: 'bad', title: (answer.data && answer.data.msg) || TXT.askFail, notes: [(answer.data && answer.data.msg) || TXT.askFail], ips: [], server_ips: IPS });
                    }
                    return;
                }
                paintCard(id, report);
                if (open) {
                    openHealth(id, report);
                }
            }).catch(function () {
                paintCard(id, { state: 'bad', title: TXT.askFail, notes: [TXT.askFail], ips: [], server_ips: IPS });
            });
        };

        window.wsDomCheckAll = function () {
            var now = Date.now();
            if (now - lastCheck < 1200) {
                return;
            }
            lastCheck = now;
            var button = byId('dmAllBtn');
            if (button) {
                button.disabled = true;
            }
            var queue = ROWS.map(function (row) {
                return row.id;
            });
            var live = 0;
            function next() {
                if (!queue.length) {
                    if (!live && button) {
                        button.disabled = false;
                    }
                    return;
                }
                var id = queue.shift();
                live = live + 1;
                window.wsDomCheck(id, false).then(function () {
                    live = live - 1;
                    next();
                });
            }
            var lanes = Math.min(3, queue.length);
            for (var i = 0; i < lanes; i++) {
                next();
            }
        };

        // delete ----------------------------------------------------------
        window.wsDomDelete = function (id) {
            var row = rowOf(id) || {};
            byId('dmDeleteName').textContent = row.domain || '';
            byId('dmDeleteId').value = id;
            // The waiting line stays inside the window until the answer about
            // the places of this domain arrives, and an empty answer is said in
            // plain words instead of leaving a blank space behind.
            paintLines(byId('dmDeleteLines'), [{ tone: 'wait', text: TXT.deleteWait }]);
            byId('dmDeleteGo').onclick = function () {
                byId('dmDeleteForm').submit();
            };
            show('dmDeleteModal');
            ask(URLS.usage, { id: id }).then(function (answer) {
                var lines = [];
                var data = answer.data || {};
                if (data.alone) {
                    lines.push({ tone: 'bad', text: TXT.lastOne });
                }
                (data.usage || []).forEach(function (item) {
                    lines.push({ tone: 'warn', text: item.text });
                });
                if (!lines.length) {
                    lines.push({ tone: 'ok', text: TXT.noUse });
                }
                paintLines(byId('dmDeleteLines'), lines);
            }).catch(function () {
                paintLines(byId('dmDeleteLines'), [{ tone: 'ok', text: TXT.noUse }]);
            });
        };

        // copy ------------------------------------------------------------
        // The old markup handed the domain inside the onclick text, and the
        // quotes there closed the attribute early, so the click did nothing at
        // all. The domain now travels in data-copy, and when the browser keeps
        // the clipboard shut the page copies through a hidden field instead.
        function oldWayCopy(text) {
            var hold = document.createElement('textarea');
            hold.value = text;
            hold.setAttribute('readonly', 'readonly');
            hold.style.position = 'fixed';
            hold.style.top = '-1000px';
            hold.style.opacity = '0';
            document.body.appendChild(hold);
            hold.focus();
            hold.select();
            var won = false;
            try {
                won = document.execCommand('copy');
            } catch (err) {
                won = false;
            }
            document.body.removeChild(hold);
            return won;
        }

        window.wsDomCopy = function (button, text) {
            var what = text || (button ? (button.getAttribute('data-copy') || '') : '');
            if (!what) {
                say(TXT.copyFail);
                return;
            }
            function done() {
                if (button) {
                    button.classList.add('dm-done');
                    window.setTimeout(function () {
                        button.classList.remove('dm-done');
                    }, 1400);
                }
                say(TXT.copied);
            }
            if (window.navigator && navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(what).then(done).catch(function () {
                    if (oldWayCopy(what)) {
                        done();
                        return;
                    }
                    say(TXT.copyFail);
                });
                return;
            }
            if (oldWayCopy(what)) {
                done();
                return;
            }
            say(TXT.copyFail);
        };

        // on and off ------------------------------------------------------
        window.wsDomPower = function (id, want) {
            var box = byId('dmPowerBox' + id);
            var wrap = byId('dmPower' + id);
            var word = byId('dmPowerWord' + id);
            var card = byId('dmCard' + id);
            if (box) {
                box.disabled = true;
            }
            ask(URLS.toggle, { id: id, enable: !!want }).then(function (answer) {
                var data = answer.data || {};
                if (box) {
                    box.disabled = false;
                }
                if (!data.ok) {
                    if (box) {
                        box.checked = !want;
                    }
                    say(data.msg || TXT.powerFail);
                    return;
                }
                if (wrap) {
                    wrap.classList.toggle('on', !!want);
                }
                if (word) {
                    word.textContent = want ? TXT.on : TXT.off;
                }
                if (card) {
                    card.classList.toggle('dm-dead', !want);
                }
                var row = rowOf(id);
                if (row) {
                    row.enable = !!want;
                }
                say(want ? TXT.powerOn : TXT.powerOff);
                window.setTimeout(function () {
                    stick(data.apply);
                }, 900);
            }).catch(function () {
                if (box) {
                    box.disabled = false;
                    box.checked = !want;
                }
                say(TXT.powerFail);
            });
        };

        // the order of the cards ------------------------------------------
        // The place of a domain is nothing but the position of its card, so
        // the page renumbers from one after every move and sends the whole
        // list. No gaps to explain, and the number on a card is the truth.
        var orderTimer = null;

        function cards() {
            return qa('#dmGrid .dm-card');
        }
        function renumber() {
            cards().forEach(function (card, index) {
                var num = card.querySelector('.dm-rank-num');
                if (num && !card.querySelector('.dm-rank-in')) {
                    num.textContent = String(index + 1);
                }
            });
        }
        function filtered() {
            var search = byId('dmSearch');
            var family = byId('dmFamily');
            return Boolean((search && search.value.trim()) || (family && family.value));
        }
        function saveOrder() {
            if (!DM_URL.order) {
                return;
            }
            var ids = cards().map(function (card) {
                return card.getAttribute('data-id');
            });
            window.clearTimeout(orderTimer);
            orderTimer = window.setTimeout(function () {
                ask(DM_URL.order, { ids: ids }).then(function (answer) {
                    if (answer.code === 200 && answer.data.ok) {
                        say(TXT.orderSaved);
                        return;
                    }
                    say(answer.data.msg || TXT.orderFail);
                }).catch(function () {
                    say(TXT.orderFail);
                });
            }, 420);
        }
        var settleTimer = null;

        function settle(card) {
            if (!card) {
                return;
            }
            // watashi v12.2.130au: everything that can be moved is pinned
            // visible first, so neither the moved card nor the cards that
            // shift around it can be blinked away by an intro animation that
            // starts over.
            cards().forEach(function (other) {
                other.classList.add('dm-placed');
                other.classList.remove('dm-settled');
            });
            card.classList.add('dm-settled');
            window.clearTimeout(settleTimer);
            settleTimer = window.setTimeout(function () {
                card.classList.remove('dm-settled');
            }, 900);
        }

        var lifted = null;

        qa('button.dm-rank').forEach(function (grip) {
            var card = grip.closest('.dm-card');
            if (!card) {
                return;
            }
            grip.addEventListener('dragstart', function (event) {
                if (filtered()) {
                    event.preventDefault();
                    say(TXT.orderLocked);
                    return;
                }
                lifted = card;
                card.classList.add('dm-lift');
                if (event.dataTransfer) {
                    event.dataTransfer.effectAllowed = 'move';
                    // Some browsers refuse to start a drag with nothing set.
                    event.dataTransfer.setData('text/plain', card.getAttribute('data-id') || '');
                    if (event.dataTransfer.setDragImage) {
                        event.dataTransfer.setDragImage(card, 40, 30);
                    }
                }
            });
            grip.addEventListener('dragend', function () {
                card.classList.remove('dm-lift');
                cards().forEach(function (other) {
                    other.classList.remove('dm-aim');
                });
                lifted = null;
            });
            // The handle is a button, so a plain click asks for the number.
            grip.addEventListener('click', function () {
                typePlace(grip, card);
            });
        });

        qa('#dmGrid .dm-card').forEach(function (card) {
            card.addEventListener('dragover', function (event) {
                if (!lifted || lifted === card) {
                    return;
                }
                event.preventDefault();
                if (event.dataTransfer) {
                    event.dataTransfer.dropEffect = 'move';
                }
                card.classList.add('dm-aim');
            });
            card.addEventListener('dragleave', function () {
                card.classList.remove('dm-aim');
            });
            card.addEventListener('drop', function (event) {
                event.preventDefault();
                card.classList.remove('dm-aim');
                if (!lifted || lifted === card) {
                    return;
                }
                var all = cards();
                var from = all.indexOf(lifted);
                var to = all.indexOf(card);
                var grid = byId('dmGrid');
                if (from < 0 || to < 0 || !grid) {
                    return;
                }
                if (from < to) {
                    grid.insertBefore(lifted, card.nextSibling);
                } else {
                    grid.insertBefore(lifted, card);
                }
                renumber();
                settle(lifted);
                saveOrder();
            });
        });

        function typePlace(grip, card) {
            if (grip.querySelector('.dm-rank-in')) {
                return;
            }
            var num = grip.querySelector('.dm-rank-num');
            var grab = grip.querySelector('.dm-rank-grip');
            var was = num ? num.textContent : '';
            var box = document.createElement('input');
            box.type = 'number';
            box.min = '1';
            box.max = String(cards().length);
            box.value = was;
            box.className = 'dm-rank-in dm-num';
            if (num) {
                num.style.display = 'none';
            }
            if (grab) {
                grab.style.display = 'none';
            }
            grip.appendChild(box);
            box.focus();
            box.select();

            function close(keep) {
                var wanted = parseInt(box.value, 10);
                box.remove();
                if (num) {
                    num.style.display = '';
                }
                if (grab) {
                    grab.style.display = '';
                }
                if (!keep || !wanted || String(wanted) === String(was)) {
                    return;
                }
                var all = cards();
                var grid = byId('dmGrid');
                if (!grid) {
                    return;
                }
                if (wanted < 1) {
                    wanted = 1;
                }
                if (wanted > all.length) {
                    wanted = all.length;
                }
                var others = all.filter(function (other) {
                    return other !== card;
                });
                var before = others[wanted - 1] || null;
                grid.insertBefore(card, before);
                renumber();
                settle(card);
                saveOrder();
            }

            box.addEventListener('keydown', function (event) {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    close(true);
                }
                if (event.key === 'Escape') {
                    event.preventDefault();
                    close(false);
                }
            });
            box.addEventListener('blur', function () {
                close(true);
            });
            box.addEventListener('click', function (event) {
                event.stopPropagation();
            });
        }

        // search and filter -----------------------------------------------
        var familyPick = byId('dmFamilyPick');
        if (familyPick) {
            familyPick.wsTold = function () {
                window.wsDomFilter();
            };
        }

        window.wsDomFilter = function () {
            var search = byId('dmSearch');
            var wanted = search ? search.value.trim().toLowerCase() : '';
            var family = byId('dmFamily') ? byId('dmFamily').value : '';
            var many = 0;
            qa('.dm-card').forEach(function (card) {
                var mine = card.getAttribute('data-find') || '';
                var fits = (!wanted || mine.indexOf(wanted) >= 0) && (!family || card.getAttribute('data-family') === family);
                if (fits) {
                    card.classList.remove('dm-gone');
                    many = many + 1;
                    return;
                }
                card.classList.add('dm-gone');
            });
            var count = byId('dmCount');
            if (count) {
                count.textContent = fill(TXT.countAll, { '@N@': many });
            }
            var empty = byId('dmEmpty');
            var text = byId('dmEmptyText');
            if (empty && text) {
                empty.style.display = many ? 'none' : '';
                text.textContent = ROWS.length ? TXT.noMatch : TXT.noneYet;
            }
        };

        // watashi v12.3.39dev: the certificate button --------------------------
        // The request runs on the server as a job of its own, so this window
        // can be closed and opened again, or the page reloaded, while it runs.
        var sslTimer = {};
        var sslPhase = {};
        var sslShown = 0;

        function sslButton(id, busy) {
            var btn = byId('dmSsl' + id);
            if (!btn) {
                return;
            }
            btn.className = 'dm-ssl' + (busy ? ' busy' : '');
            btn.innerHTML = '';
            var mark = document.createElement('i');
            mark.className = busy ? 'fa-solid fa-spinner' : 'fa-solid fa-rotate';
            var word = document.createElement('span');
            word.textContent = busy ? TXT.sslBusy : TXT.sslBtn;
            btn.appendChild(mark);
            btn.appendChild(word);
        }

        function sslVerdict(job, id) {
            var result = (job && job.result) || '';
            var reason = (job && job.reason) || '';
            var row = id ? rowOf(id) : null;
            var isRelay = !!(row && row.mode === 'relay');
            if (result === 'ok') {
                if (job.days !== null && typeof job.days !== 'undefined') {
                    return { tone: 'ok', text: fill(TXT.sslOk, { '@N@': job.days }) };
                }
                return { tone: 'ok', text: TXT.sslOkPlain };
            }
            if (result === 'kept') {
                return { tone: 'ok', text: TXT.sslKept };
            }
            if (result === 'busy') {
                return { tone: 'warn', text: TXT.sslOther };
            }
            if (result === 'foreign' || result === 'cdn') {
                return { tone: 'warn', text: TXT.sslForeign };
            }
            if (result === 'cooldown') {
                return { tone: 'warn', text: TXT.sslCooldown };
            }
            if (result === 'toolong') {
                return { tone: 'bad', text: TXT.sslTooLong };
            }
            if (result === 'invalid') {
                return { tone: 'bad', text: TXT.sslInvalid };
            }
            if (result === 'nodns' || (result === 'failed' && reason === 'dns-none')) {
                return { tone: 'bad', text: TXT.sslNoDns };
            }
            if (result === 'failed' && reason === 'relay-no-80') {
                return { tone: 'bad', text: TXT.sslRelayNo80 };
            }
            if (result === 'failed' && (reason === 'relay-wrong-target' || (isRelay && reason === 'dns-elsewhere-other'))) {
                return { tone: 'bad', text: TXT.sslRelayWrongTarget };
            }
            if (result === 'failed' && (reason === 'relay-no-443' || (isRelay && reason === 'dns-elsewhere'))) {
                return { tone: 'bad', text: TXT.sslRelayNo443 };
            }
            if (result === 'failed' && (reason === 'dns-elsewhere' || reason === 'dns-elsewhere-other')) {
                return { tone: 'bad', text: TXT.sslElsewhere };
            }
            if (result === 'failed' && reason === 'install') {
                return { tone: 'bad', text: TXT.sslInstall };
            }
            if (result === 'failed') {
                return { tone: 'bad', text: TXT.sslFailed };
            }
            if (job && job.state === 'stale') {
                return { tone: 'warn', text: TXT.sslStale };
            }
            return { tone: 'warn', text: TXT.sslUnknown };
        }

        // what the last check said about the dns or relay tunnel, without asking it again
        function sslDnsWarning(id) {
            var report = reports[id];
            if (!report || !(report.ips || []).length) {
                return '';
            }
            var mine = report.server_ips || [];
            var hasMine = (report.ips || []).some(function (ip) {
                return mine.indexOf(ip) >= 0;
            });
            if (report.wants === 'here' && !hasMine) {
                return TXT.sslDnsBad;
            }
            if (report.wants === 'relay') {
                if (hasMine) {
                    return TXT.sslRelayPointsHere;
                }
                if (report.ip_state === 'bad' && (report.notes || []).length) {
                    return report.notes[0] + (report.advice ? ' ' + report.advice : '');
                }
            }
            return '';
        }

        function sslPaint(id, job) {
            var box = byId('dmSslModal');
            if (sslShown !== id || !box || !box.classList.contains('show')) {
                return;
            }
            var phase = sslPhase[id] || 'idle';
            var verdict = byId('dmSslVerdict');
            var go = byId('dmSslGo');
            var lines = [];
            verdict.innerHTML = '';
            verdict.style.display = 'none';
            if (phase === 'running') {
                verdict.className = 'dm-verdict dm-state busy';
                verdict.style.display = '';
                var spin = document.createElement('i');
                spin.className = 'fa-solid fa-spinner';
                var said = document.createElement('span');
                said.textContent = TXT.sslAsking;
                verdict.appendChild(spin);
                verdict.appendChild(said);
                lines.push({ tone: 'wait', text: TXT.sslRunning });
                go.style.display = 'none';
            } else if (phase === 'done' && job) {
                var end = sslVerdict(job, id);
                verdict.className = 'dm-verdict dm-state ' + end.tone;
                verdict.style.display = '';
                var mark = document.createElement('i');
                mark.className = stateIcon(end.tone);
                var word = document.createElement('span');
                word.textContent = end.text;
                verdict.appendChild(mark);
                verdict.appendChild(word);
                go.style.display = '';
                go.querySelector('span').textContent = TXT.sslAgain;
            } else {
                lines.push({ tone: 'ok', text: TXT.sslIntro });
                lines.push({ tone: 'warn', text: TXT.sslLimit });
                var dnsWarn = sslDnsWarning(id);
                if (dnsWarn) {
                    lines.push({ tone: 'bad', text: dnsWarn });
                }
                if (job && job.state !== 'none' && job.state !== 'running' && job.result) {
                    var last = sslVerdict(job, id);
                    lines.push({ tone: last.tone, text: TXT.sslLast + ' ' + last.text });
                }
                go.style.display = '';
                go.querySelector('span').textContent = TXT.sslGo;
            }
            paintLines(byId('dmSslLines'), lines);
            var log = byId('dmSslLog');
            var tail = (job && job.tail) || [];
            log.textContent = tail.join('\n');
            log.scrollTop = log.scrollHeight;
        }

        function sslPoll(id) {
            if (sslTimer[id]) {
                window.clearTimeout(sslTimer[id]);
                sslTimer[id] = 0;
            }
            return ask(URLS.certStatus, { id: id }).then(function (answer) {
                var job = (answer.data && answer.data.job) || null;
                if (!job) {
                    return null;
                }
                if (job.state === 'running') {
                    sslPhase[id] = 'running';
                    sslButton(id, true);
                    sslPaint(id, job);
                    sslTimer[id] = window.setTimeout(function () {
                        sslPoll(id);
                    }, sslShown === id ? 3000 : 6000);
                    return job;
                }
                sslButton(id, false);
                if (sslPhase[id] === 'running') {
                    sslPhase[id] = 'done';
                    // the card shows what the server serves now
                    window.wsDomCheck(id, false, true);
                }
                sslPaint(id, job);
                return job;
            }).catch(function () {
                sslTimer[id] = window.setTimeout(function () {
                    sslPoll(id);
                }, 8000);
            });
        }

        window.wsDomSsl = function (id) {
            var row = rowOf(id) || {};
            sslShown = id;
            byId('dmSslName').textContent = row.domain || '';
            if (sslPhase[id] === 'done') {
                sslPhase[id] = 'idle';
            }
            byId('dmSslGo').onclick = function () {
                window.wsDomSslGo(id);
            };
            paintLines(byId('dmSslLines'), [{ tone: 'wait', text: TXT.checking }]);
            byId('dmSslLog').textContent = '';
            byId('dmSslVerdict').style.display = 'none';
            show('dmSslModal');
            sslPoll(id);
        };

        window.wsDomSslGo = function (id) {
            var go = byId('dmSslGo');
            go.disabled = true;
            sslPhase[id] = 'running';
            sslButton(id, true);
            sslPaint(id, { state: 'running', tail: [] });
            ask(URLS.certForce, { id: id }).then(function (answer) {
                go.disabled = false;
                if (!answer.data || !answer.data.ok) {
                    sslPhase[id] = 'idle';
                    sslButton(id, false);
                    paintLines(byId('dmSslLines'), [{ tone: 'bad', text: (answer.data && answer.data.msg) || TXT.sslNoStart }]);
                    byId('dmSslGo').style.display = '';
                    return;
                }
                sslPoll(id);
            }).catch(function () {
                go.disabled = false;
                sslPhase[id] = 'idle';
                sslButton(id, false);
                paintLines(byId('dmSslLines'), [{ tone: 'bad', text: TXT.sslNoStart }]);
                byId('dmSslGo').style.display = '';
            });
        };

        // a request that was already running when the page opened is watched too
        ROWS.forEach(function (row) {
            if (row.ssl && row.ssl_busy) {
                sslPhase[row.id] = 'running';
                sslPoll(row.id);
            }
        });

        // The panel hands over the answers it still keeps, so the page shows
        // the real state at once instead of a row of grey dots.
        ROWS.forEach(function (row) {
            if (row.health) {
                paintCard(row.id, row.health);
            }
        });
        paintFields();
        tellPicked();
        tellStats();
        window.wsDomFilter();
    })();

(function () {
    if (!window.wsCsrf) { return; }
    window.wsCsrf().then(function (token) {
        Array.prototype.forEach.call(
            document.querySelectorAll('#dmDeleteForm input[name="csrf_token"], #dmForm input[name="csrf_token"], #dmFormModal input[name="csrf_token"]'),
            function (input) { input.value = token; });
    }).catch(function () {});
})();

