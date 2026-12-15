
    window.DM_ROWS = [{"alias": "\u041e\u0441\u043d\u043e\u0432\u043d\u043e\u0439 \u0441\u0435\u0440\u0432\u0435\u0440", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "de1.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "direct", "grpc": false, "health": {"age": 120, "behind_cdn": false, "cert": {"days": 74, "issuer": "Let\u0027s Encrypt", "self_signed": false, "trusted": true, "where": ""}, "checked_at": 0, "ip_state": "match", "ips": ["185.10.20.30"], "kept": true, "note_tones": [], "notes": [], "server_ips": ["185.10.20.30"], "state": "ok", "title": "\u0414\u043e\u043c\u0435\u043d \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442 \u043d\u0430 \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440"}, "hint": "DNS-\u0437\u0430\u043f\u0438\u0441\u044c \u044d\u0442\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430 \u0434\u043e\u043b\u0436\u043d\u0430 \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u043d\u0430 IP \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u0418\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0439\u0442\u0435, \u043a\u043e\u0433\u0434\u0430 IP \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043d\u0435 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d.", "id": 1, "mode": "direct", "mode_label": "\u041f\u0440\u044f\u043c\u043e\u0439 \u0440\u0435\u0436\u0438\u043c", "old_mode": false, "order": 1, "resolve_ip": false, "servernames": "", "shown": ["cdn1.myserver.ir", "sub.myserver.ir"], "shown_ids": [], "ssl": true, "ssl_busy": false, "sub_only": false, "tone": "direct", "visit_url": "https://de1.myserver.ir"}, {"alias": "\u0421\u043b\u043e\u0439 Cloudflare", "allowed": [], "allowed_all": true, "cdn_ips": ["104.21.32.18", "172.67.8.9", "188.114.96.7"], "domain": "cdn1.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "cdn", "grpc": false, "health": {"age": 400, "behind_cdn": true, "cert": {"days": 51, "issuer": "Cloudflare Inc ECC CA-3", "self_signed": false, "trusted": true, "where": "cloudflare"}, "checked_at": 0, "ip_state": "cdn", "ips": ["104.21.32.18", "172.67.8.9"], "kept": true, "note_tones": ["warn"], "notes": ["\u0410\u0434\u0440\u0435\u0441 \u044d\u0442\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430 \u043d\u0435 \u043f\u0440\u0438\u043d\u0430\u0434\u043b\u0435\u0436\u0438\u0442 \u043d\u0438 \u044d\u0442\u043e\u043c\u0443 \u0441\u0435\u0440\u0432\u0435\u0440\u0443, \u043d\u0438 Cloudflare \u2014 \u044d\u0442\u043e \u0434\u043e\u043f\u0443\u0441\u0442\u0438\u043c\u043e, \u043a\u043e\u0433\u0434\u0430 \u0432\u043f\u0435\u0440\u0435\u0434\u0438 \u0434\u0440\u0443\u0433\u043e\u0439 CDN."], "server_ips": ["185.10.20.30"], "state": "warn", "title": "\u0414\u043e\u043c\u0435\u043d \u043e\u0431\u0441\u043b\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0447\u0435\u0440\u0435\u0437 Cloudflare"}, "hint": "\u0414\u043e\u043c\u0435\u043d \u043f\u0440\u043e\u043a\u0441\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u0447\u0435\u0440\u0435\u0437 CDN (\u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 Cloudflare), \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u0435\u0433\u043e DNS-\u0437\u0430\u043f\u0438\u0441\u044c \u0441\u043e\u0434\u0435\u0440\u0436\u0438\u0442 IP CDN.", "id": 2, "mode": "cdn", "mode_label": "CDN", "old_mode": false, "order": 2, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": true, "ssl_busy": false, "sub_only": false, "tone": "cdn", "visit_url": "https://cdn1.myserver.ir"}, {"alias": "\u0421\u0441\u044b\u043b\u043a\u0430 \u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0438", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "sub.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "sub", "grpc": false, "health": null, "hint": "\u042d\u0442\u043e\u0442 \u0434\u043e\u043c\u0435\u043d \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u044b\u0434\u0430\u0451\u0442 \u0441\u0441\u044b\u043b\u043a\u0443 \u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0438 \u0438 \u043d\u0435 \u043d\u0435\u0441\u0451\u0442 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c\u0441\u043a\u0438\u0439 \u0442\u0440\u0430\u0444\u0438\u043a.", "id": 3, "mode": "sub_link_only", "mode_label": "\u0422\u043e\u043b\u044c\u043a\u043e \u0441\u0441\u044b\u043b\u043a\u0430 \u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0438", "old_mode": false, "order": 3, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": false, "ssl_busy": false, "sub_only": true, "tone": "sub", "visit_url": "https://sub.myserver.ir"}, {"alias": "\u0420\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440 \u0432 \u0413\u0435\u0440\u043c\u0430\u043d\u0438\u0438", "allowed": ["vless-tcp"], "allowed_all": false, "cdn_ips": [], "domain": "relay.de2.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "helper", "grpc": false, "health": null, "hint": "\u0414\u043e\u043c\u0435\u043d \u043f\u0440\u0438\u043d\u0430\u0434\u043b\u0435\u0436\u0438\u0442 \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0443, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u043f\u0435\u0440\u0435\u0441\u044b\u043b\u0430\u0435\u0442 \u0442\u0440\u0430\u0444\u0438\u043a \u043d\u0430 \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440.", "id": 4, "mode": "relay", "mode_label": "\u0420\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0446\u0438\u044f", "old_mode": false, "order": 4, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": true, "ssl_busy": false, "sub_only": false, "tone": "relay", "visit_url": "https://relay.de2.myserver.ir"}, {"alias": "\u041f\u0440\u0438\u043a\u0440\u044b\u0442\u0438\u0435 Reality", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "cover.example.com", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": true, "family": "reality", "grpc": false, "health": null, "hint": "Reality \u043f\u043e\u0432\u0435\u0440\u0445 TCP. \u0414\u043e\u043c\u0435\u043d \u0437\u0434\u0435\u0441\u044c \u2014 \u0432\u043d\u0435\u0448\u043d\u0438\u0439 \u0441\u0430\u0439\u0442, \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u043c\u044b\u0439 \u043a\u0430\u043a \u043f\u0440\u0438\u043a\u0440\u044b\u0442\u0438\u0435.", "id": 5, "mode": "special_reality_tcp", "mode_label": "Reality TCP", "old_mode": false, "order": 5, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": false, "ssl_busy": false, "sub_only": false, "tone": "reality", "visit_url": "https://cover.example.com"}, {"alias": "\u0410\u0434\u0440\u0435\u0441 \u043f\u0430\u043d\u0435\u043b\u0438", "allowed": [], "allowed_all": true, "cdn_ips": [], "domain": "panel.myserver.ir", "download": "", "download_id": "", "edit_url": wsApi('domain/edit/'), "enable": false, "family": "direct", "grpc": false, "health": null, "hint": "DNS-\u0437\u0430\u043f\u0438\u0441\u044c \u044d\u0442\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430 \u0434\u043e\u043b\u0436\u043d\u0430 \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u043d\u0430 IP \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u0418\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0439\u0442\u0435, \u043a\u043e\u0433\u0434\u0430 IP \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043d\u0435 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043d.", "id": 6, "mode": "direct", "mode_label": "\u041f\u0440\u044f\u043c\u043e\u0439 \u0440\u0435\u0436\u0438\u043c", "old_mode": false, "order": 6, "resolve_ip": false, "servernames": "", "shown": [], "shown_ids": [], "ssl": false, "ssl_busy": false, "sub_only": false, "tone": "direct", "visit_url": "https://panel.myserver.ir"}];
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
        add: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0434\u043e\u043c\u0435\u043d",
        orderSaved: "The new order is saved. Your users see it in their next update.",
        orderFail: "The new order could not be saved.",
        allowedFail: "The config list of this domain could not be saved.",
        allowedFailShort: "Save failed",
        allowedSaved: "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043e",
        active: "ACTIVE",
        orderLocked: "Take the search and the mode filter off first, then the cards can be moved.",
        edit: "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u0434\u043e\u043c\u0435\u043d",
        copied: "\u0414\u043e\u043c\u0435\u043d \u0432 \u0431\u0443\u0444\u0435\u0440\u0435 \u043e\u0431\u043c\u0435\u043d\u0430.",
        copyFail: "\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043d\u0435 \u043f\u043e\u0437\u0432\u043e\u043b\u0438\u043b \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c.",
        checking: "\u041f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442\u0441\u044f",
        notYet: "\u0415\u0449\u0451 \u043d\u0435 \u043f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e",
        healthOk: "\u0412\u0441\u0451 \u0432 \u043f\u043e\u0440\u044f\u0434\u043a\u0435",
        healthWarn: "\u041d\u0443\u0436\u0435\u043d \u0432\u0437\u0433\u043b\u044f\u0434",
        healthBad: "\u0427\u0442\u043e-\u0442\u043e \u0441\u043b\u043e\u043c\u0430\u043d\u043e",
        askFail: "\u0421\u0435\u0440\u0432\u0435\u0440 \u043d\u0435 \u043e\u0442\u0432\u0435\u0442\u0438\u043b \u043d\u0430 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443.",
        noMatch: "\u041d\u0435\u0442 \u0434\u043e\u043c\u0435\u043d\u0430, \u0441\u043e\u043e\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044e\u0449\u0435\u0433\u043e \u0437\u0430\u043f\u0440\u043e\u0441\u0443.",
        noneYet: "\u041d\u0430 \u044d\u0442\u043e\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u0435\u0449\u0451 \u043d\u0435 \u0437\u0430\u0434\u0430\u043d \u0434\u043e\u043c\u0435\u043d.",
        countAll: "\u0414\u043e\u043c\u0435\u043d\u043e\u0432: @N@",
        needLook: "\u041d\u0443\u0436\u0435\u043d \u0432\u0437\u0433\u043b\u044f\u0434: @N@",
        broken: "\u0421\u043b\u043e\u043c\u0430\u043d\u043e: @N@",
        allFine: "\u0412\u0441\u0435 \u0434\u043e\u043c\u0435\u043d\u044b \u0432 \u043f\u043e\u0440\u044f\u0434\u043a\u0435",
        checked: "\u041f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e @DONE@ \u0438\u0437 @ALL@",
        certLeft: "\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u0435\u043d \u0435\u0449\u0451 @N@ \u0434\u043d.",
        certGone: "\u0421\u0440\u043e\u043a \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430 \u0443\u0436\u0435 \u0438\u0441\u0442\u0451\u043a.",
        certNone: "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u0442\u044c \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0441 \u044d\u0442\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430.",
        certBy: "\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0432\u044b\u0434\u0430\u043d",
        seenAt: "\u0414\u043e\u043c\u0435\u043d \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0441",
        thisServer: "\u042d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440 \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0441",
        lastOne: "\u042d\u0442\u043e \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u043e\u0441\u0442\u0430\u0432\u0448\u0438\u0439\u0441\u044f \u0434\u043e\u043c\u0435\u043d. \u0411\u0435\u0437 \u0434\u043e\u043c\u0435\u043d\u0430 \u043d\u0438\u043a\u0442\u043e \u043d\u0435 \u0441\u043c\u043e\u0436\u0435\u0442 \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0430\u043d\u0435\u043b\u044c.",
        offers: "\u0412\u044b\u0431\u0440\u0430\u043d\u043e: @N@",
        offersNone: "\u0415\u0441\u043b\u0438 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0432\u044b\u0431\u0440\u0430\u0442\u044c, \u0432 \u0441\u043e\u0431\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u0439 \u0441\u0441\u044b\u043b\u043a\u0435 \u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0438 \u0431\u0443\u0434\u0435\u0442 \u0443\u043a\u0430\u0437\u0430\u043d \u0442\u043e\u043b\u044c\u043a\u043e \u044d\u0442\u043e\u0442 \u0434\u043e\u043c\u0435\u043d.",
        offersNoneSub: "A subscription link domain has no config of its own: the picked domains are shown, and every domain when nothing is picked.",
        certWord: "\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442",
        certDays: "\u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c @N@ \u0434\u043d.",
        certOver: "\u0418\u0441\u0442\u0451\u043a",
        certNo: "\u041d\u0435\u0442 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430",
        
        certCdn: "\u043f\u043e\u0434 \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435\u043c CDN",
        certCdnNote: "\u042d\u0442\u043e \u0438\u043c\u044f \u043f\u0440\u0438\u043d\u0430\u0434\u043b\u0435\u0436\u0438\u0442 CDN, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0445\u0440\u0430\u043d\u0438\u0442 CDN. \u041f\u0430\u043d\u0435\u043b\u044c \u043d\u0435 \u0437\u0430\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442 \u0435\u0433\u043e \u0443 \u0446\u0435\u043d\u0442\u0440\u0430 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0446\u0438\u0438.",
        noUse: "\u042d\u0442\u043e\u0442 \u0434\u043e\u043c\u0435\u043d \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0438\u0433\u0434\u0435 \u043d\u0435 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u0442\u0441\u044f.",
        oldPick: "\u042d\u0442\u043e\u0442 \u0440\u0435\u0436\u0438\u043c \u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d \u0442\u043e\u043b\u044c\u043a\u043e \u0434\u043b\u044f \u0441\u0442\u0430\u0440\u044b\u0445 \u043a\u043b\u0438\u0435\u043d\u0442\u043e\u0432. \u041f\u043e \u0432\u043e\u0437\u043c\u043e\u0436\u043d\u043e\u0441\u0442\u0438 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0431\u043e\u043b\u0435\u0435 \u043d\u043e\u0432\u044b\u0439.",
        deleteWait: "\u041e\u043f\u0440\u0435\u0434\u0435\u043b\u044f\u0435\u0442\u0441\u044f, \u0433\u0434\u0435 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u0442\u0441\u044f \u044d\u0442\u043e\u0442 \u0434\u043e\u043c\u0435\u043d...",
        on: "\u0412\u043a\u043b",
        off: "\u0412\u044b\u043a\u043b",
        powerOn: "\u042d\u0442\u043e\u0442 \u0434\u043e\u043c\u0435\u043d \u0441\u043d\u043e\u0432\u0430 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u0442\u0441\u044f \u0432 \u0441\u0441\u044b\u043b\u043a\u0430\u0445.",
        powerOff: "\u0414\u043e\u043c\u0435\u043d \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d, \u043d\u043e \u0438\u0441\u043a\u043b\u044e\u0447\u0451\u043d \u0438\u0437 \u0432\u0441\u0435\u0445 \u0441\u0441\u044b\u043b\u043e\u043a \u0438 \u043a\u043e\u043d\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0439.",
        powerFail: "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435.",
        justNow: "\u041f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e \u0442\u043e\u043b\u044c\u043a\u043e \u0447\u0442\u043e",
        minsAgo: "\u041f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e @N@ \u043c\u0438\u043d. \u043d\u0430\u0437\u0430\u0434",
        hoursAgo: "\u041f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043e @N@ \u0447. \u043d\u0430\u0437\u0430\u0434",
        keptNote: "\u041f\u0430\u043d\u0435\u043b\u044c \u0445\u0440\u0430\u043d\u0438\u0442 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438 6 \u0447\u0430\u0441\u0430. \u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c\u00bb \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043b\u044f \u043d\u043e\u0432\u043e\u0433\u043e \u043e\u0442\u0432\u0435\u0442\u0430.",
        modeNone: "\u041d\u0435\u0442 \u0440\u0435\u0436\u0438\u043c\u0430, \u0441\u043e\u043e\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044e\u0449\u0435\u0433\u043e \u0437\u0430\u043f\u0440\u043e\u0441\u0443.",
        
        certSelf: "\u0421\u0430\u043c\u043e\u043f\u043e\u0434\u043f\u0438\u0441\u0430\u043d\u043d\u044b\u0439",
        certUntrusted: "\u041d\u0435 \u0434\u043e\u0432\u0435\u0440\u0435\u043d\u043d\u044b\u0439",
        certSelfNote: "\u042d\u0442\u043e\u0442 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0441\u0430\u043c\u043e\u043f\u043e\u0434\u043f\u0438\u0441\u0430\u043d\u043d\u044b\u0439, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043a\u043b\u0438\u0435\u043d\u0442\u044b \u0435\u0433\u043e \u043e\u0442\u0432\u0435\u0440\u0433\u0430\u044e\u0442.",
        certHere: "\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u043d \u0441 \u0441\u0430\u043c\u043e\u0433\u043e \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430.",
        sslBtn: "\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u044c SSL",
        sslBusy: "\u041f\u043e\u043b\u0443\u0447\u0430\u0435\u043c SSL...",
        sslGo: "\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u043d\u043e\u0432\u044b\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442",
        sslAgain: "\u0417\u0430\u043f\u0440\u043e\u0441\u0438\u0442\u044c \u0441\u043d\u043e\u0432\u0430",
        sslIntro: "\u041d\u043e\u0432\u044b\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0437\u0430\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0434\u043b\u044f \u044d\u0442\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430 \u043f\u0440\u044f\u043c\u043e \u0441\u0435\u0439\u0447\u0430\u0441, \u0434\u0430\u0436\u0435 \u0435\u0441\u043b\u0438 \u0442\u0435\u043a\u0443\u0449\u0438\u0439 \u0435\u0449\u0451 \u0432\u044b\u0433\u043b\u044f\u0434\u0438\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u043c. \u0418\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0439\u0442\u0435 \u043f\u043e\u0441\u043b\u0435 \u043f\u0435\u0440\u0435\u0435\u0437\u0434\u0430 \u043d\u0430 \u043d\u043e\u0432\u044b\u0439 \u0441\u0435\u0440\u0432\u0435\u0440, \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f \u043a\u043e\u043f\u0438\u0438 \u0438\u043b\u0438 \u043f\u043e\u0447\u0438\u043d\u043a\u0438 DNS-\u0437\u0430\u043f\u0438\u0441\u0438.",
        sslLimit: "\u041a\u0430\u0436\u0434\u044b\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u0440\u0430\u0441\u0445\u043e\u0434\u0443\u0435\u0442 \u043b\u0438\u043c\u0438\u0442\u044b \u0446\u0435\u043d\u0442\u0440\u0430 (Let\u0027s Encrypt \u043f\u043e\u0437\u0432\u043e\u043b\u044f\u0435\u0442 \u043f\u044f\u0442\u044c \u0434\u043b\u044f \u043e\u0434\u043d\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430 \u0432 \u043d\u0435\u0434\u0435\u043b\u044e), \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u0431\u0435\u0437 \u043f\u0440\u0438\u0447\u0438\u043d\u044b \u043d\u0435 \u043f\u043e\u0432\u0442\u043e\u0440\u044f\u0439\u0442\u0435.",
        sslDnsBad: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u044f\u044f \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0433\u043e\u0432\u043e\u0440\u0438\u0442, \u0447\u0442\u043e \u0434\u043e\u043c\u0435\u043d \u043d\u0435 \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442 \u043d\u0430 \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440. \u0417\u0430\u043f\u0440\u043e\u0441 \u0431\u0443\u0434\u0435\u0442 \u043f\u0430\u0434\u0430\u0442\u044c, \u043f\u043e\u043a\u0430 \u043d\u0435 \u043f\u043e\u0447\u0438\u043d\u0435\u043d\u0430 DNS-\u0437\u0430\u043f\u0438\u0441\u044c.",
        sslLast: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u0437\u0430\u043f\u0440\u043e\u0441:",
        sslAsking: "\u0421\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u043c \u0446\u0435\u043d\u0442\u0440 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0446\u0438\u0438...",
        sslRunning: "\u042d\u0442\u043e \u043c\u043e\u0436\u0435\u0442 \u0437\u0430\u043d\u044f\u0442\u044c \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0438\u043d\u0443\u0442. \u041e\u043a\u043d\u043e \u043c\u043e\u0436\u043d\u043e \u0437\u0430\u043a\u0440\u044b\u0442\u044c, \u0437\u0430\u043f\u0440\u043e\u0441 \u043f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u0441\u044f.",
        sslOk: "\u041d\u043e\u0432\u044b\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d. \u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 @N@ \u0434\u043d.",
        sslOkPlain: "\u041d\u043e\u0432\u044b\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d.",
        sslKept: "\u0422\u0435\u043a\u0443\u0449\u0438\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0435\u0449\u0451 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u0435\u043d, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0437\u0430\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u043b\u043e\u0441\u044c.",
        sslOther: "\u0414\u043b\u044f \u044d\u0442\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430 \u0434\u0440\u0443\u0433\u043e\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430 \u0435\u0449\u0451 \u0432\u044b\u043f\u043e\u043b\u043d\u044f\u043b\u0441\u044f. \u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0438\u043d\u0443\u0442.",
        sslForeign: "\u042d\u0442\u043e \u0438\u043c\u044f \u043e\u0431\u0441\u043b\u0443\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0434\u0440\u0443\u0433\u0438\u043c \u0441\u0435\u0440\u0432\u0435\u0440\u043e\u043c \u0438\u043b\u0438 CDN, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u043d\u0435 \u0437\u0430\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u043b\u0441\u044f.",
        sslCooldown: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u044f\u044f \u043f\u043e\u043f\u044b\u0442\u043a\u0430 \u043d\u0435\u0434\u0430\u0432\u043d\u043e \u043d\u0435\u0443\u0434\u0430\u0447\u043d\u043e\u0439, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043d\u0430 \u044d\u0442\u043e\u0442 \u0440\u0430\u0437 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0437\u0430\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u043b\u043e\u0441\u044c.",
        sslTooLong: "\u0414\u043e\u043c\u0435\u043d \u0434\u043b\u0438\u043d\u043d\u0435\u0435 64 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432 \u043d\u0435 \u043c\u043e\u0436\u0435\u0442 \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442.",
        sslInvalid: "\u0422\u0430\u043a\u043e\u0435 \u0438\u043c\u044f \u2014 \u043d\u0435 \u0434\u043b\u044f \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u0432 \u043e\u0442 \u0446\u0435\u043d\u0442\u0440\u0430.",
        sslNoDns: "\u0423 \u044d\u0442\u043e\u0433\u043e \u0434\u043e\u043c\u0435\u043d\u0430 \u043d\u0435\u0442 DNS-\u0437\u0430\u043f\u0438\u0441\u0438, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043d\u0438 \u043e\u0434\u0438\u043d \u0446\u0435\u043d\u0442\u0440 \u043d\u0435 \u0441\u043c\u043e\u0433 \u0435\u0433\u043e \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c.",
        sslElsewhere: "\u042d\u0442\u043e\u0442 \u0434\u043e\u043c\u0435\u043d \u043d\u0435 \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442 \u043d\u0430 \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043d\u0438 \u043e\u0434\u0438\u043d \u0446\u0435\u043d\u0442\u0440 \u043d\u0435 \u0441\u043c\u043e\u0433 \u0435\u0433\u043e \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c. \u041d\u0430\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u0434\u043e\u043c\u0435\u043d \u0441\u044e\u0434\u0430, \u043f\u043e\u0434\u043e\u0436\u0434\u0438\u0442\u0435 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0438\u043d\u0443\u0442 \u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u0441\u043d\u043e\u0432\u0430.",
        sslRelayNo80: "\u041f\u043e\u0440\u0442 443 \u043d\u0430 \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0435 \u0434\u043e\u0445\u043e\u0434\u0438\u0442 \u0434\u043e \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043d\u043e \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0430 \u0447\u0435\u0440\u0435\u0437 \u043f\u043e\u0440\u0442 443 \u043d\u0435 \u0443\u0434\u0430\u043b\u0430\u0441\u044c, \u0430 \u043f\u043e\u0440\u0442 80 \u0441 \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0430 \u043d\u0435 \u043f\u0440\u043e\u0431\u0440\u043e\u0448\u0435\u043d. \u041f\u0440\u043e\u0431\u0440\u043e\u0441\u044c\u0442\u0435 \u0442\u0430\u043a\u0436\u0435 TCP-\u043f\u043e\u0440\u0442 80 \u0441 \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0430 \u043d\u0430 \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440 \u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u0441\u043d\u043e\u0432\u0430.",
        sslRelayWrongTarget: "\u0420\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440 \u043d\u0430 \u043f\u043e\u0440\u0442\u0443 443 \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0441 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u043e\u043c \u0434\u0440\u0443\u0433\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430 (\u043d\u0435 \u043f\u0440\u043e\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u0435\u0442 \u0442\u0440\u0430\u0444\u0438\u043a \u043d\u0430 \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440). \u0415\u0441\u043b\u0438 \u043f\u0430\u043d\u0435\u043b\u044c \u043f\u0435\u0440\u0435\u0435\u0445\u0430\u043b\u0430 \u043d\u0430 \u043d\u043e\u0432\u044b\u0439 \u0441\u0435\u0440\u0432\u0435\u0440, \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u0435 \u0446\u0435\u043b\u0435\u0432\u043e\u0439 IP \u0442\u0443\u043d\u043d\u0435\u043b\u044f \u043d\u0430 \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0435 \u043d\u0430 IP \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043f\u0440\u043e\u0431\u0440\u043e\u0441\u044c\u0442\u0435 \u043f\u043e\u0440\u0442\u044b 80 \u0438 443 \u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u0441\u043d\u043e\u0432\u0430.",
        sslRelayNo443: "\u041f\u043e\u0440\u0442 443 \u043d\u0430 \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0435 \u043d\u0435 \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442, \u0438 \u043f\u043e\u0440\u0442 80 \u0442\u043e\u0436\u0435 \u043d\u0435 \u043f\u0440\u043e\u0431\u0440\u043e\u0448\u0435\u043d \u043d\u0430 \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440. \u041f\u043e\u0447\u0438\u043d\u0438\u0442\u0435 \u0442\u0443\u043d\u043d\u0435\u043b\u044c \u043d\u0430 \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0435, \u0447\u0442\u043e\u0431\u044b \u043f\u043e\u0440\u0442\u044b 443 \u0438 80 \u0434\u043e\u0445\u043e\u0434\u0438\u043b\u0438 \u0434\u043e \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u0441\u043d\u043e\u0432\u0430.",
        sslRelayPointsHere: "\u042d\u0442\u043e\u0442 \u0434\u043e\u043c\u0435\u043d \u0432 \u0440\u0435\u0436\u0438\u043c\u0435 Relay, \u043d\u043e \u0435\u0433\u043e DNS-\u0437\u0430\u043f\u0438\u0441\u044c \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442 \u043d\u0430 \u0441\u0430\u043c \u044d\u0442\u043e\u0442 \u0441\u0435\u0440\u0432\u0435\u0440 \u0432\u043c\u0435\u0441\u0442\u043e \u0440\u0435\u0442\u0440\u0430\u043d\u0441\u043b\u044f\u0442\u043e\u0440\u0430.",
        sslInstall: "\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0431\u044b\u043b \u0432\u044b\u0434\u0430\u043d, \u043d\u043e \u0435\u0433\u043e \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c. \u0416\u0443\u0440\u043d\u0430\u043b \u043d\u0438\u0436\u0435 \u0433\u043e\u0432\u043e\u0440\u0438\u0442 \u043f\u043e\u0447\u0435\u043c\u0443.",
        sslFailed: "\u041d\u0438 \u043e\u0434\u0438\u043d \u0446\u0435\u043d\u0442\u0440 \u043d\u0435 \u0432\u044b\u0434\u0430\u043b \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442. \u0414\u043e\u043c\u0435\u043d \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442 \u043f\u0440\u0435\u0436\u043d\u0438\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442 \u0438\u043b\u0438 \u0441\u0430\u043c\u043e\u043f\u043e\u0434\u043f\u0438\u0441\u0430\u043d\u043d\u044b\u0439. \u0416\u0443\u0440\u043d\u0430\u043b \u043d\u0438\u0436\u0435 \u0433\u043e\u0432\u043e\u0440\u0438\u0442 \u043f\u043e\u0447\u0435\u043c\u0443.",
        sslStale: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u0437\u0430\u043f\u0440\u043e\u0441 \u043e\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u043b\u0441\u044f, \u043d\u0435 \u0434\u043e\u0439\u0434\u044f \u0434\u043e \u043a\u043e\u043d\u0446\u0430.",
        sslUnknown: "\u0417\u0430\u043f\u0440\u043e\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043b\u0441\u044f, \u043d\u0435 \u0441\u043a\u0430\u0437\u0430\u0432 \u0447\u0435\u043c. \u0416\u0443\u0440\u043d\u0430\u043b \u043d\u0438\u0436\u0435 \u043c\u043e\u0436\u0435\u0442 \u043f\u043e\u0434\u0441\u043a\u0430\u0437\u0430\u0442\u044c.",
        sslNoStart: "\u0417\u0430\u043f\u0440\u043e\u0441 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043a\u0430\u0442\u0430 \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c."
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

