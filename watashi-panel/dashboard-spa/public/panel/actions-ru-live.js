(function () {
        var JOBS = {"amnezia_status": {"ask": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0442\u0443\u043d\u043d\u0435\u043b\u044c AmneziaWG \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u042d\u0442\u043e \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u043c\u043e\u0442\u0440\u0438\u0442. \u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f.", "btn": "\u0417\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443", "btn_icon": "fa-signal", "btn_kind": "line", "danger": false, "desc": "\u0427\u0438\u0442\u0430\u0435\u0442 \u044e\u043d\u0438\u0442, \u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441, \u043f\u043e\u0440\u0442 \u043f\u0440\u043e\u0441\u043b\u0443\u0448\u0438\u0432\u0430\u043d\u0438\u044f, \u043f\u0440\u0430\u0432\u0438\u043b\u043e \u0444\u0430\u0439\u0440\u0432\u043e\u043b\u0430 \u0438 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 handshake \u043a\u0430\u0436\u0434\u043e\u0433\u043e peer, \u0437\u0430\u0442\u0435\u043c \u0441\u043e\u043e\u0431\u0449\u0430\u0435\u0442, \u0433\u0434\u0435 \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u044e\u0442\u0441\u044f \u043f\u0430\u043a\u0435\u0442\u044b.", "effects": ["\u0420\u0435\u0430\u043b\u044c\u043d\u043e\u0435 \u0441\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u0435 \u0442\u0443\u043d\u043d\u0435\u043b\u044f \u0437\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043d\u0430 \u044d\u043a\u0440\u0430\u043d \u0436\u0443\u0440\u043d\u0430\u043b\u0430.", "\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f."], "group": "watch", "icon": "fa-shield-halved", "key": "amnezia_status", "method": "get", "name": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0442\u0443\u043d\u043d\u0435\u043b\u044c AmneziaWG", "note": "", "ok": "\u0414\u0430, \u043f\u0440\u043e\u0432\u0435\u0440\u044c", "tag": "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e", "tag_kind": "safe", "tone": "cyan", "url": ""}, "apply": {"ask": "\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u044b\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u041f\u0430\u043d\u0435\u043b\u044c \u043f\u0435\u0440\u0435\u0441\u043e\u0431\u0438\u0440\u0430\u0435\u0442 \u0444\u0430\u0439\u043b\u044b \u0441\u043b\u0443\u0436\u0431 \u0438 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u0438\u0445 \u0437\u0430\u043d\u043e\u0432\u043e.", "btn": "\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c \u0441\u0435\u0439\u0447\u0430\u0441", "btn_icon": "fa-play", "btn_kind": "green", "danger": false, "desc": "\u0417\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442 \u0432\u0441\u0451 \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u043e\u0435 \u0432 \u0440\u0430\u0431\u043e\u0442\u0430\u044e\u0449\u0438\u0435 \u0441\u043b\u0443\u0436\u0431\u044b. \u0417\u0430\u043f\u0443\u0441\u043a\u0430\u0439\u0442\u0435 \u043f\u043e\u0441\u043b\u0435 \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438, \u0434\u043e\u043c\u0435\u043d\u0430 \u0438\u043b\u0438 \u043f\u0440\u043e\u043a\u0441\u0438.", "effects": ["\u0421\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u044b\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0437\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u0432\u043e \u0432\u0441\u0435 \u0441\u043b\u0443\u0436\u0431\u044b.", "\u0421\u043b\u0443\u0436\u0431\u044b \u043f\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0436\u0430\u044e\u0442\u0441\u044f \u043f\u043e \u043e\u0447\u0435\u0440\u0435\u0434\u0438.", "\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0451\u043d\u043d\u044b\u0435 \u043c\u043e\u0433\u0443\u0442 \u043e\u0431\u043e\u0440\u0432\u0430\u0442\u044c\u0441\u044f \u043d\u0430 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0441\u0435\u043a\u0443\u043d\u0434."], "group": "daily", "icon": "fa-bolt", "key": "apply", "method": "post", "name": "\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u044b\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438", "note": "", "ok": "\u0414\u0430, \u043f\u0440\u0438\u043c\u0435\u043d\u0438", "tag": "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e", "tag_kind": "safe", "tone": "green", "url": ""}, "backupnow": {"ask": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043a\u043e\u043f\u0438\u044e \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u041d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f. Json-\u0444\u0430\u0439\u043b \u0437\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0432 \u043f\u0430\u043f\u043a\u0443 \u043a\u043e\u043f\u0438\u0439.", "btn": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043a\u043e\u043f\u0438\u044e", "btn_icon": "fa-download", "btn_kind": "green", "danger": false, "desc": "\u0417\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442 \u0441\u0432\u0435\u0436\u0443\u044e \u043a\u043e\u043f\u0438\u044e \u0431\u0430\u0437\u044b \u0434\u0430\u043d\u043d\u044b\u0445 \u0438 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u0442 \u043a\u0430\u0436\u0434\u043e\u043c\u0443 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0443, \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0432\u0448\u0435\u043c\u0443 Telegram-\u0431\u043e\u0442\u0430. \u0410\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u043a\u043e\u043f\u0438\u044f \u0441\u043b\u0435\u0434\u0443\u0435\u0442 \u0447\u0430\u0441\u0430\u043c, \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u043c \u0432 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u0445 Telegram.", "effects": ["Json-\u043a\u043e\u043f\u0438\u044f \u0437\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f.", "\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u044b \u0441 Telegram \u043f\u043e\u043b\u0443\u0447\u0430\u0442 \u0444\u0430\u0439\u043b.", "\u0425\u0440\u0430\u043d\u044f\u0442\u0441\u044f \u0442\u043e\u043b\u044c\u043a\u043e 48 \u043d\u043e\u0432\u0435\u0439\u0448\u0438\u0445 \u0444\u0430\u0439\u043b\u043e\u0432 \u043a\u043e\u043f\u0438\u0439."], "group": "daily", "icon": "fa-download", "key": "backupnow", "method": "post", "name": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043a\u043e\u043f\u0438\u044e \u0441\u0435\u0439\u0447\u0430\u0441", "note": "", "ok": "\u0414\u0430, \u0441\u043e\u0437\u0434\u0430\u0439", "tag": "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e", "tag_kind": "safe", "tone": "green", "url": ""}, "logs": {"ask": "", "body": "", "btn": "\u041a \u0436\u0443\u0440\u043d\u0430\u043b\u0430\u043c", "btn_icon": "fa-arrow-down", "btn_kind": "ghost", "danger": false, "desc": "\u041f\u0440\u043e\u0441\u043c\u043e\u0442\u0440 \u0436\u0443\u0440\u043d\u0430\u043b\u043e\u0432 \u043d\u0430\u0445\u043e\u0434\u0438\u0442\u0441\u044f \u0432\u043d\u0438\u0437\u0443 \u044d\u0442\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b. \u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043b\u044e\u0431\u043e\u0439 \u0444\u0430\u0439\u043b \u0436\u0443\u0440\u043d\u0430\u043b\u0430 \u0438 \u0441\u043c\u043e\u0442\u0440\u0438\u0442\u0435, \u043a\u0430\u043a \u043e\u043d \u043d\u0430\u043f\u043e\u043b\u043d\u044f\u0435\u0442\u0441\u044f \u0432\u0436\u0438\u0432\u0443\u044e.", "effects": [], "group": "watch", "icon": "fa-file-lines", "key": "logs", "method": "jump", "name": "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0440\u043e\u0441\u043c\u043e\u0442\u0440 \u0436\u0443\u0440\u043d\u0430\u043b\u043e\u0432", "note": "", "ok": "", "quiet": true, "tag": "", "tag_kind": "safe", "tone": "purple", "url": ""}, "probe": {"ask": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0441\u0430\u0439\u0442\u044b \u0434\u043b\u044f Reality \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u041d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f. \u0420\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u043f\u0440\u044f\u043c\u043e \u043d\u0430 \u044d\u0442\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435.", "btn": "\u0417\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u0442\u0435\u0441\u0442", "btn_icon": "fa-magnifying-glass", "btn_kind": "ghost", "danger": false, "desc": "\u041f\u0435\u0440\u0435\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u043f\u0438\u0441\u043e\u043a \u0438\u0437\u0432\u0435\u0441\u0442\u043d\u044b\u0445 \u0441\u0430\u0439\u0442\u043e\u0432 \u0438 \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442, \u043a\u0430\u043a\u043e\u0439 \u0438\u0437 \u043d\u0438\u0445 \u0432\u0430\u0448 \u0441\u0435\u0440\u0432\u0435\u0440 \u043c\u043e\u0436\u0435\u0442 \u0432\u0437\u044f\u0442\u044c \u043a\u0430\u043a \u043f\u0440\u0438\u043a\u0440\u044b\u0442\u0438\u0435 Reality.", "effects": ["\u041d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0441\u0430\u0439\u0442\u043e\u0432 \u043f\u0438\u043d\u0433\u0443\u044e\u0442\u0441\u044f \u0441 \u044d\u0442\u043e\u0433\u043e \u0441\u0435\u0440\u0432\u0435\u0440\u0430.", "\u041b\u0443\u0447\u0448\u0438\u0435 \u043e\u0442\u0432\u0435\u0442\u044b \u043f\u0435\u0440\u0435\u0447\u0438\u0441\u043b\u0435\u043d\u044b \u0441\u043e \u0441\u0432\u043e\u0435\u0439 \u0437\u0430\u0434\u0435\u0440\u0436\u043a\u043e\u0439."], "group": "keys", "icon": "fa-satellite-dish", "key": "probe", "method": "probe", "name": "\u041d\u0430\u0439\u0442\u0438 \u0441\u0430\u0439\u0442, \u0434\u0440\u0443\u0436\u0435\u043b\u044e\u0431\u043d\u044b\u0439 \u043a Reality", "note": "\u0422\u0435\u0441\u0442 \u0437\u0430\u043d\u0438\u043c\u0430\u0435\u0442 \u0434\u043e \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u0438 \u0441\u0435\u043a\u0443\u043d\u0434.", "ok": "\u0414\u0430, \u043f\u0440\u043e\u0442\u0435\u0441\u0442\u0438\u0440\u0443\u0439", "tag": "\u0422\u043e\u043b\u044c\u043a\u043e \u0441\u043c\u043e\u0442\u0440\u0438\u0442", "tag_kind": "safe", "tone": "cyan", "url": ""}, "reality": {"ask": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043d\u043e\u0432\u0443\u044e \u043f\u0430\u0440\u0443 \u043a\u043b\u044e\u0447\u0435\u0439 Reality?", "body": "\u041f\u0430\u043d\u0435\u043b\u044c \u0437\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u0435\u0442 \u043d\u043e\u0432\u044b\u0435 \u0437\u0430\u043a\u0440\u044b\u0442\u044b\u0439 \u0438 \u043e\u0442\u043a\u0440\u044b\u0442\u044b\u0439 \u043a\u043b\u044e\u0447\u0438 \u0438 \u043f\u0440\u043e\u0441\u0438\u0442 \u0432\u0430\u0441 \u043f\u043e\u0441\u043b\u0435 \u044d\u0442\u043e\u0433\u043e \u043f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438.", "btn": "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043d\u043e\u0432\u044b\u0435 \u043a\u043b\u044e\u0447\u0438", "btn_icon": "fa-key", "btn_kind": "orange", "danger": true, "desc": "\u0421\u043e\u0437\u0434\u0430\u0451\u0442 \u0441\u0432\u0435\u0436\u0443\u044e \u043f\u0430\u0440\u0443 \u043a\u043b\u044e\u0447\u0435\u0439 Reality. \u0418\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0439\u0442\u0435, \u043a\u043e\u0433\u0434\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0435, \u0447\u0442\u043e \u0441\u0442\u0430\u0440\u044b\u0435 \u0441\u0442\u0430\u043b\u0438 \u0438\u0437\u0432\u0435\u0441\u0442\u043d\u044b.", "effects": ["\u041d\u043e\u0432\u0430\u044f \u043f\u0430\u0440\u0430 \u043a\u043b\u044e\u0447\u0435\u0439 Reality \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0430.", "\u0412\u0441\u0435 \u0443\u0436\u0435 \u0432\u044b\u0434\u0430\u043d\u043d\u044b\u0435 Reality-\u0441\u0441\u044b\u043b\u043a\u0438 \u043f\u0435\u0440\u0435\u0441\u0442\u0430\u043d\u0443\u0442 \u0440\u0430\u0431\u043e\u0442\u0430\u0442\u044c.", "\u0412\u044b \u043f\u0435\u0440\u0435\u0439\u0434\u0451\u0442\u0435 \u0432 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435."], "group": "keys", "icon": "fa-key", "key": "reality", "method": "get", "name": "\u041d\u043e\u0432\u044b\u0435 \u043a\u043b\u044e\u0447\u0438 Reality", "note": "\u0412\u0441\u0435, \u043a\u0442\u043e \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0451\u043d \u0447\u0435\u0440\u0435\u0437 Reality, \u043f\u043e\u0441\u043b\u0435 \u044d\u0442\u043e\u0433\u043e \u043f\u043e\u043b\u0443\u0447\u0430\u0442 \u043d\u043e\u0432\u0443\u044e \u0441\u0441\u044b\u043b\u043a\u0443.", "ok": "\u0414\u0430, \u0441\u043e\u0437\u0434\u0430\u0439 \u043d\u043e\u0432\u044b\u0435", "tag": "\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f\u043c \u043d\u0443\u0436\u043d\u0430 \u043f\u0435\u0440\u0435\u043f\u043e\u0434\u043f\u0438\u0441\u043a\u0430", "tag_kind": "warn", "tone": "purple", "url": ""}, "reinstall": {"ask": "\u041f\u0435\u0440\u0435\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u0432\u0441\u044e \u043f\u0430\u043d\u0435\u043b\u044c?", "body": "\u041a\u0430\u0436\u0434\u0430\u044f \u0441\u043b\u0443\u0436\u0431\u0430 \u043d\u0430\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0437\u0430\u043d\u043e\u0432\u043e \u0441 \u0441\u0430\u043c\u043e\u0433\u043e \u043d\u0430\u0447\u0430\u043b\u0430. \u042d\u0442\u043e \u0441\u0430\u043c\u0430\u044f \u0434\u043e\u043b\u0433\u0430\u044f \u0438 \u0442\u044f\u0436\u0451\u043b\u0430\u044f \u0440\u0430\u0431\u043e\u0442\u0430 \u043d\u0430 \u044d\u0442\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435.", "btn": "\u041f\u0435\u0440\u0435\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c", "btn_icon": "fa-screwdriver-wrench", "btn_kind": "red", "danger": true, "desc": "\u0421\u0442\u0430\u0432\u0438\u0442 \u043f\u0430\u043d\u0435\u043b\u044c \u0438 \u0432\u0441\u0435 \u0441\u043b\u0443\u0436\u0431\u044b \u0437\u0430\u043d\u043e\u0432\u043e \u0441 \u043d\u0443\u043b\u044f. \u0422\u043e\u043b\u044c\u043a\u043e \u043a\u043e\u0433\u0434\u0430 \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u043e\u043c\u043e\u0433\u043b\u043e.", "effects": ["\u0412\u0441\u0435 \u0441\u043b\u0443\u0436\u0431\u044b \u0441\u0442\u0430\u0432\u044f\u0442\u0441\u044f \u0437\u0430\u043d\u043e\u0432\u043e.", "\u0412\u0441\u0435 \u043e\u0442\u043a\u043b\u044e\u0447\u0435\u043d\u044b \u0434\u043e \u043a\u043e\u043d\u0446\u0430 \u0440\u0430\u0431\u043e\u0442\u044b.", "\u041c\u043e\u0436\u0435\u0442 \u0437\u0430\u043d\u044f\u0442\u044c \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0438\u043d\u0443\u0442.", "\u0423\u0431\u0435\u0434\u0438\u0442\u0435\u0441\u044c, \u0447\u0442\u043e \u043a\u043e\u043f\u0438\u044f \u0443 \u0432\u0430\u0441 \u0435\u0441\u0442\u044c, \u043f\u0440\u0435\u0436\u0434\u0435 \u0447\u0435\u043c \u043d\u0430\u0447\u0430\u0442\u044c."], "group": "fresh", "icon": "fa-screwdriver-wrench", "key": "reinstall", "method": "post", "name": "\u041f\u0435\u0440\u0435\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c \u0432\u0441\u0451", "note": "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0441\u043a\u0430\u0447\u0430\u0439\u0442\u0435 \u043a\u043e\u043f\u0438\u044e \u043d\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u00ab\u0420\u0435\u0437\u0435\u0440\u0432\u043d\u044b\u0435 \u043a\u043e\u043f\u0438\u0438\u00bb.", "ok": "\u0414\u0430, \u043f\u0435\u0440\u0435\u0443\u0441\u0442\u0430\u043d\u043e\u0432\u0438", "tag": "\u0422\u044f\u0436\u0435\u043b\u043e", "tag_kind": "red", "tone": "red", "url": ""}, "restart": {"ask": "\u041f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u0441\u043b\u0443\u0436\u0431\u044b \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u0435\u0440\u0435\u0443\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u043d\u0438 \u043e\u0434\u043d\u0430 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430 \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f.", "btn": "\u041f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c", "btn_icon": "fa-rotate", "btn_kind": "orange", "danger": false, "desc": "\u041e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442 \u0438 \u0441\u043d\u043e\u0432\u0430 \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442 \u0441\u043b\u0443\u0436\u0431\u044b \u043f\u0440\u043e\u043a\u0441\u0438, \u043d\u0435 \u0442\u0440\u043e\u0433\u0430\u044f \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438. \u041f\u0435\u0440\u0432\u043e\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435, \u043a\u043e\u0433\u0434\u0430 \u0447\u0442\u043e-\u0442\u043e \u043f\u0435\u0440\u0435\u0441\u0442\u0430\u043b\u043e \u043e\u0442\u0432\u0435\u0447\u0430\u0442\u044c.", "effects": ["\u041a\u0430\u0436\u0434\u0430\u044f \u0441\u043b\u0443\u0436\u0431\u0430 \u043f\u0440\u043e\u043a\u0441\u0438 \u043e\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f \u0437\u0430\u043d\u043e\u0432\u043e.", "\u0421\u0430\u043c\u0430 \u043f\u0430\u043d\u0435\u043b\u044c \u0442\u043e\u0436\u0435 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f, \u043f\u043e\u044d\u0442\u043e\u043c\u0443 \u043d\u0430 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0441\u0435\u043a\u0443\u043d\u0434 \u043f\u0435\u0440\u0435\u0441\u0442\u0430\u0451\u0442 \u043e\u0442\u0432\u0435\u0447\u0430\u0442\u044c.", "\u0421\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0430 \u0436\u0434\u0451\u0442 \u043f\u0430\u043d\u0435\u043b\u044c \u0438 \u0441\u0430\u043c\u0430 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442 \u043f\u0443\u0442\u044c \u043d\u0430\u0437\u0430\u0434.", "\u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0451\u043d\u043d\u044b\u0435 \u043e\u0431\u0440\u044b\u0432\u0430\u044e\u0442\u0441\u044f \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u0438 \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0430\u044e\u0442\u0441\u044f \u0441\u0430\u043c\u0438.", "\u041e\u0431\u044b\u0447\u043d\u043e \u0437\u0430\u043d\u0438\u043c\u0430\u0435\u0442 \u043c\u0435\u043d\u044c\u0448\u0435 \u043c\u0438\u043d\u0443\u0442\u044b."], "group": "daily", "icon": "fa-rotate", "key": "restart", "method": "post", "name": "\u041f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u0441\u043b\u0443\u0436\u0431\u044b", "note": "", "ok": "\u0414\u0430, \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u0442\u0438", "tag": "", "tag_kind": "safe", "tone": "orange", "url": ""}, "status": {"ask": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0432\u0441\u0435 \u0441\u043b\u0443\u0436\u0431\u044b \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u042d\u0442\u043e \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u043c\u043e\u0442\u0440\u0438\u0442. \u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f.", "btn": "\u0417\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443", "btn_icon": "fa-signal", "btn_kind": "line", "danger": false, "desc": "\u0421\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440, \u043a\u0430\u043a\u0438\u0435 \u0441\u043b\u0443\u0436\u0431\u044b \u0436\u0438\u0432\u044b, \u0438 \u043f\u0435\u0447\u0430\u0442\u0430\u0435\u0442 \u043e\u0442\u0432\u0435\u0442 \u043d\u0430 \u044d\u043a\u0440\u0430\u043d \u0436\u0443\u0440\u043d\u0430\u043b\u0430.", "effects": ["\u0421\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u0435 \u0432\u0441\u0435\u0445 \u0441\u043b\u0443\u0436\u0431 \u0432\u044b\u0432\u043e\u0434\u0438\u0442\u0441\u044f \u043d\u0430 \u044d\u043a\u0440\u0430\u043d \u0436\u0443\u0440\u043d\u0430\u043b\u0430.", "\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f."], "group": "watch", "icon": "fa-heart-pulse", "key": "status", "method": "get", "name": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0432\u0441\u0435 \u0441\u043b\u0443\u0436\u0431\u044b", "note": "", "ok": "\u0414\u0430, \u043f\u0440\u043e\u0432\u0435\u0440\u044c", "tag": "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e", "tag_kind": "safe", "tone": "cyan", "url": ""}, "testnotify": {"ask": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0442\u0435\u0441\u0442\u043e\u0432\u043e\u0435 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435 \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u043e\u0434\u043d\u043e \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435. \u041d\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f.", "btn": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0442\u0435\u0441\u0442", "btn_icon": "fa-paper-plane", "btn_kind": "ghost", "danger": false, "desc": "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u0442 \u043e\u0434\u043d\u043e \u043a\u043e\u0440\u043e\u0442\u043a\u043e\u0435 Telegram-\u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435 \u043a\u0430\u0436\u0434\u043e\u043c\u0443 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0443, \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0432\u0448\u0435\u043c\u0443 \u0431\u043e\u0442\u0430, \u0447\u0442\u043e\u0431\u044b \u0432\u044b \u0443\u0432\u0438\u0434\u0435\u043b\u0438, \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442 \u043b\u0438 \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u0435 \u043d\u0430 \u0441\u0430\u043c\u043e\u043c \u0434\u0435\u043b\u0435.", "effects": ["\u0411\u043e\u0442 \u0431\u0443\u0434\u0438\u0442\u0441\u044f \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d\u043d\u044b\u043c \u0442\u043e\u043a\u0435\u043d\u043e\u043c.", "\u041a\u0430\u0436\u0434\u044b\u0439 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440 \u0441 Telegram \u043f\u043e\u043b\u0443\u0447\u0438\u0442 \u043e\u0434\u043d\u043e \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435."], "group": "watch", "icon": "fa-paper-plane", "key": "testnotify", "method": "post", "name": "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0442\u0435\u0441\u0442\u043e\u0432\u043e\u0435 \u0443\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u0435", "note": "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0431\u043e\u0442\u0430 \u0438 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u0421\u0442\u0430\u0440\u0442\u00bb, \u0438\u043d\u0430\u0447\u0435 Telegram \u043d\u0435\u043a\u043e\u043c\u0443 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0442\u044c.", "ok": "\u0414\u0430, \u043e\u0442\u043f\u0440\u0430\u0432\u044c", "tag": "\u0422\u043e\u043b\u044c\u043a\u043e \u0441\u043c\u043e\u0442\u0440\u0438\u0442", "tag_kind": "safe", "tone": "cyan", "url": ""}, "update": {"ask": "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u043f\u0430\u043d\u0435\u043b\u044c \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u041d\u043e\u0432\u0435\u0439\u0448\u0438\u0439 \u0432\u044b\u043f\u0443\u0441\u043a \u0441\u043a\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u0438 \u0443\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442\u0441\u044f \u043f\u043e\u0432\u0435\u0440\u0445 \u0442\u0435\u043a\u0443\u0449\u0435\u0433\u043e.", "btn": "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c", "btn_icon": "fa-cloud-arrow-down", "btn_kind": "blue", "danger": false, "desc": "\u0421\u043a\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043d\u043e\u0432\u0435\u0439\u0448\u0438\u0439 \u0432\u044b\u043f\u0443\u0441\u043a \u043f\u0430\u043d\u0435\u043b\u0438 \u0438 \u0443\u0441\u0442\u0430\u043d\u0430\u0432\u043b\u0438\u0432\u0430\u0435\u0442 \u0435\u0433\u043e. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438, \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438 \u0438 \u0434\u043e\u043c\u0435\u043d\u044b \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f.", "effects": ["\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438, \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438 \u0438 \u0434\u043e\u043c\u0435\u043d\u044b \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f.", "\u041f\u0430\u043d\u0435\u043b\u044c \u0438 \u0441\u043b\u0443\u0436\u0431\u044b \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430\u044e\u0442\u0441\u044f \u043f\u043e \u0445\u043e\u0434\u0443 \u0440\u0430\u0431\u043e\u0442\u044b.", "\u0421\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043c\u043e\u0436\u0435\u0442 \u043d\u0430 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0438\u043d\u0443\u0442 \u00ab\u0437\u0430\u0441\u0442\u044b\u0442\u044c\u00bb."], "group": "fresh", "icon": "fa-cloud-arrow-down", "key": "update", "method": "post", "name": "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u043f\u0430\u043d\u0435\u043b\u044c", "note": "\u041f\u043e\u0434\u043e\u0436\u0434\u0438\u0442\u0435 \u043e\u043a\u043e\u043b\u043e \u043f\u044f\u0442\u0438 \u043c\u0438\u043d\u0443\u0442 \u0438 \u043d\u0435 \u0437\u0430\u043a\u0440\u044b\u0432\u0430\u0439\u0442\u0435 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443.", "ok": "\u0414\u0430, \u043e\u0431\u043d\u043e\u0432\u0438", "tag": "\u0417\u0430\u043d\u0438\u043c\u0430\u0435\u0442 \u0432\u0440\u0435\u043c\u044f", "tag_kind": "warn", "tone": "blue", "url": ""}, "usage": {"ask": "\u0421\u0447\u0438\u0442\u0430\u0442\u044c \u0441\u0447\u0451\u0442\u0447\u0438\u043a\u0438 \u0440\u0430\u0441\u0445\u043e\u0434\u0430 \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u041f\u0430\u043d\u0435\u043b\u044c \u0441\u043f\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442 \u043a\u0430\u0436\u0434\u0443\u044e \u0441\u043b\u0443\u0436\u0431\u0443, \u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0438\u0437\u0440\u0430\u0441\u0445\u043e\u0434\u043e\u0432\u0430\u043b \u043a\u0430\u0436\u0434\u044b\u0439 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c, \u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442 \u043e\u0442\u0432\u0435\u0442.", "btn": "\u0427\u0438\u0442\u0430\u0442\u044c \u0441\u0435\u0439\u0447\u0430\u0441", "btn_icon": "fa-arrows-rotate", "btn_kind": "line", "danger": false, "desc": "\u0421\u043e\u0431\u0438\u0440\u0430\u0435\u0442, \u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0442\u0440\u0430\u0444\u0438\u043a\u0430 \u0438\u0437\u0440\u0430\u0441\u0445\u043e\u0434\u043e\u0432\u0430\u043b \u043a\u0430\u0436\u0434\u044b\u0439 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0441 \u043f\u0440\u043e\u0448\u043b\u043e\u0433\u043e \u0447\u0442\u0435\u043d\u0438\u044f, \u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442 \u0432 \u043f\u0430\u043d\u0435\u043b\u044c.", "effects": ["\u0414\u0430\u043d\u043d\u044b\u0435 \u0440\u0430\u0441\u0445\u043e\u0434\u0430 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439 \u043e\u0431\u043d\u043e\u0432\u043b\u044f\u044e\u0442\u0441\u044f.", "\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f."], "group": "daily", "icon": "fa-chart-simple", "key": "usage", "method": "get", "name": "\u0421\u0447\u0438\u0442\u0430\u0442\u044c \u0441\u0447\u0451\u0442\u0447\u0438\u043a\u0438 \u0440\u0430\u0441\u0445\u043e\u0434\u0430", "note": "", "ok": "\u0414\u0430, \u043f\u0440\u043e\u0447\u0442\u0438", "tag": "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e", "tag_kind": "safe", "tone": "blue", "url": ""}, "users": {"ask": "\u041f\u0435\u0440\u0435\u0434\u0430\u0442\u044c \u0441\u043f\u0438\u0441\u043e\u043a \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439 \u0441\u043b\u0443\u0436\u0431\u0430\u043c?", "body": "\u041f\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044f \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u043f\u0438\u0441\u043e\u043a \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439. \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0438 \u0441\u043b\u0443\u0436\u0431\u044b \u043e\u0441\u0442\u0430\u044e\u0442\u0441\u044f \u043a\u0430\u043a \u0435\u0441\u0442\u044c.", "btn": "\u041f\u0435\u0440\u0435\u0434\u0430\u0442\u044c \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439", "btn_icon": "fa-user-check", "btn_kind": "line", "danger": false, "desc": "\u041f\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u0442\u0435\u043a\u0443\u0449\u0438\u0439 \u0441\u043f\u0438\u0441\u043e\u043a \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439 \u0440\u0430\u0431\u043e\u0442\u0430\u044e\u0449\u0438\u043c \u0441\u043b\u0443\u0436\u0431\u0430\u043c. \u0418\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0439\u0442\u0435, \u043a\u043e\u0433\u0434\u0430 \u043d\u043e\u0432\u044b\u0439 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u043d\u0435 \u043c\u043e\u0436\u0435\u0442 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c\u0441\u044f, \u0445\u043e\u0442\u044f \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0432 \u043f\u043e\u0440\u044f\u0434\u043a\u0435.", "effects": ["\u041a\u0430\u0436\u0434\u0430\u044f \u0441\u043b\u0443\u0436\u0431\u0430 \u0443\u0437\u043d\u0430\u0451\u0442 \u043e \u0442\u0435\u043a\u0443\u0449\u0438\u0445 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f\u0445.", "\u041d\u0438\u043a\u0442\u043e \u043d\u0435 \u043e\u0442\u043a\u043b\u044e\u0447\u0430\u0435\u0442\u0441\u044f."], "group": "daily", "icon": "fa-users-gear", "key": "users", "method": "post", "name": "\u041f\u0435\u0440\u0435\u0434\u0430\u0442\u044c \u0441\u043f\u0438\u0441\u043e\u043a \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439", "note": "", "ok": "\u0414\u0430, \u043f\u0435\u0440\u0435\u0434\u0430\u0439", "tag": "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e", "tag_kind": "safe", "tone": "cyan", "url": ""}, "wgusage": {"ask": "\u0421\u0447\u0438\u0442\u0430\u0442\u044c \u0440\u0430\u0441\u0445\u043e\u0434 WireGuard \u0441\u0435\u0439\u0447\u0430\u0441?", "body": "\u0427\u0438\u0442\u0430\u044e\u0442\u0441\u044f \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u0447\u0451\u0442\u0447\u0438\u043a\u0438 WireGuard.", "btn": "\u0427\u0438\u0442\u0430\u0442\u044c \u0441\u0435\u0439\u0447\u0430\u0441", "btn_icon": "fa-arrows-rotate", "btn_kind": "line", "danger": false, "desc": "\u0421\u043e\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u0440\u0430\u0444\u0438\u043a \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439 WireGuard. \u041d\u0443\u0436\u043d\u043e, \u0442\u043e\u043b\u044c\u043a\u043e \u043a\u043e\u0433\u0434\u0430 WireGuard \u0432\u043a\u043b\u044e\u0447\u0451\u043d.", "effects": ["\u0414\u0430\u043d\u043d\u044b\u0435 \u0440\u0430\u0441\u0445\u043e\u0434\u0430 WireGuard \u043e\u0431\u043d\u043e\u0432\u043b\u044f\u044e\u0442\u0441\u044f.", "\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043f\u0435\u0440\u0435\u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0435\u0442\u0441\u044f."], "group": "daily", "icon": "fa-shield-heart", "key": "wgusage", "method": "post", "name": "\u0421\u0447\u0438\u0442\u0430\u0442\u044c \u0440\u0430\u0441\u0445\u043e\u0434 WireGuard", "note": "", "ok": "\u0414\u0430, \u043f\u0440\u043e\u0447\u0442\u0438", "tag": "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e", "tag_kind": "safe", "tone": "cyan", "url": ""}};
        var TXT = {"copied": "\u0416\u0443\u0440\u043d\u0430\u043b \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d.", "copyFail": "\u0416\u0443\u0440\u043d\u0430\u043b \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c.", "goOn": "\u041f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c", "lastRead": "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0435\u0435 \u0447\u0442\u0435\u043d\u0438\u0435", "levels": {"error": "\u043e\u0448\u0438\u0431\u043a\u0430", "info": "\u0441\u0432\u0435\u0434\u0435\u043d\u0438\u044f", "ok": "\u043d\u043e\u0440\u043c\u0430", "warn": "\u043f\u0440\u0435\u0434\u0443\u043f\u0440\u0435\u0436\u0434\u0435\u043d\u0438\u0435"}, "logEmpty": "\u042d\u0442\u043e\u0442 \u0444\u0430\u0439\u043b \u0436\u0443\u0440\u043d\u0430\u043b\u0430 \u043f\u043e\u043a\u0430 \u043f\u0443\u0441\u0442.", "logFail": "\u0416\u0443\u0440\u043d\u0430\u043b \u0441\u0435\u0439\u0447\u0430\u0441 \u043d\u0435 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044f.", "noFiles": "\u0424\u0430\u0439\u043b\u0430 \u0436\u0443\u0440\u043d\u0430\u043b\u0430 \u0435\u0449\u0451 \u043d\u0435\u0442.", "nothingToCopy": "\u041a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u043e\u043a\u0430 \u043d\u0435\u0447\u0435\u0433\u043e.", "probeFail": "\u0422\u0435\u0441\u0442 \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044c.", "probing": "\u041f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c \u0441\u0430\u0439\u0442\u044b, \u044d\u0442\u043e \u0437\u0430\u0439\u043c\u0451\u0442 \u0434\u043e \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u0438 \u0441\u0435\u043a\u0443\u043d\u0434...", "starting": "\u0417\u0430\u043f\u0443\u0441\u043a...", "tgCopied": "\u0421\u0441\u044b\u043b\u043a\u0430 \u0437\u0430\u043f\u0443\u0441\u043a\u0430 \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u0430.", "tgCopyFail": "\u0421\u0441\u044b\u043b\u043a\u0443 \u0437\u0430\u043f\u0443\u0441\u043a\u0430 \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c."};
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
    var words = {"start": "Запуск...", "done": "Готово.", "failed": "That did not work. Try again."};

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
