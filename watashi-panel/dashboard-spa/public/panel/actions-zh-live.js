(function () {
        var JOBS = {"amnezia_status": {"ask": "\u73b0\u5728\u5c31\u68c0\u67e5 AmneziaWG \u96a7\u9053\uff1f", "body": "\u8fd9\u53ea\u662f\u67e5\u770b\uff0c\u670d\u52a1\u5668\u4e0a\u4e0d\u4f1a\u66f4\u6539\u4efb\u4f55\u5185\u5bb9\u3002", "btn": "\u8fd0\u884c\u68c0\u67e5", "btn_icon": "fa-signal", "btn_kind": "line", "danger": false, "desc": "\u8bfb\u53d6\u670d\u52a1\u5355\u5143\u3001\u63a5\u53e3\u3001\u76d1\u542c\u7aef\u53e3\u3001\u9632\u706b\u5899\u89c4\u5219\u4ee5\u53ca\u6bcf\u4e2a peer \u7684\u6700\u540e\u4e00\u6b21\u63e1\u624b\uff0c\u5e76\u6307\u51fa\u6570\u636e\u5305\u5728\u54ea\u91cc\u505c\u4f4f\u3002", "effects": ["\u96a7\u9053\u7684\u771f\u5b9e\u72b6\u6001\u4f1a\u5199\u5165\u65e5\u5fd7\u754c\u9762\u3002", "\u4e0d\u4f1a\u91cd\u542f\u4efb\u4f55\u5185\u5bb9\u3002"], "group": "watch", "icon": "fa-shield-halved", "key": "amnezia_status", "method": "get", "name": "\u68c0\u67e5 AmneziaWG \u96a7\u9053", "note": "", "ok": "\u662f\u7684\uff0c\u68c0\u67e5", "tag": "\u5b89\u5168", "tag_kind": "safe", "tone": "cyan", "url": ""}, "apply": {"ask": "\u73b0\u5728\u5e94\u7528\u5df2\u4fdd\u5b58\u7684\u8bbe\u7f6e\uff1f", "body": "\u9762\u677f\u4f1a\u91cd\u5efa\u670d\u52a1\u6587\u4ef6\u5e76\u91cd\u65b0\u52a0\u8f7d\u3002", "btn": "\u7acb\u5373\u5e94\u7528", "btn_icon": "fa-play", "btn_kind": "green", "danger": false, "desc": "\u5c06\u4fdd\u5b58\u7684\u6240\u6709\u5185\u5bb9\u5199\u5165\u8fd0\u884c\u4e2d\u7684\u670d\u52a1\u3002\u66f4\u6539\u8bbe\u7f6e\u3001\u57df\u540d\u6216\u4ee3\u7406\u540e\u8bf7\u8fd0\u884c\u3002", "effects": ["\u5df2\u4fdd\u5b58\u7684\u8bbe\u7f6e\u4f1a\u5199\u5165\u6240\u6709\u670d\u52a1\u3002", "\u670d\u52a1\u4f1a\u4f9d\u6b21\u91cd\u65b0\u52a0\u8f7d\u3002", "\u5df2\u8fde\u63a5\u7684\u7528\u6237\u53ef\u80fd\u77ed\u6682\u6389\u7ebf\u51e0\u79d2\u3002"], "group": "daily", "icon": "fa-bolt", "key": "apply", "method": "post", "name": "\u5e94\u7528\u5df2\u4fdd\u5b58\u7684\u8bbe\u7f6e", "note": "", "ok": "\u662f\u7684\uff0c\u5e94\u7528", "tag": "\u5b89\u5168", "tag_kind": "safe", "tone": "green", "url": ""}, "backupnow": {"ask": "\u73b0\u5728\u521b\u5efa\u5907\u4efd\uff1f", "body": "\u670d\u52a1\u5668\u4e0a\u6ca1\u6709\u4efb\u4f55\u53d8\u5316\u3002\u4f1a\u5728\u5907\u4efd\u6587\u4ef6\u5939\u5199\u5165\u4e00\u4e2a json \u6587\u4ef6\u3002", "btn": "\u521b\u5efa\u5907\u4efd", "btn_icon": "fa-download", "btn_kind": "green", "danger": false, "desc": "\u5199\u5165\u65b0\u7684\u6570\u636e\u5e93\u5907\u4efd\u5e76\u53d1\u9001\u7ed9\u5df2\u8fde\u63a5 Telegram \u673a\u5668\u4eba\u7684\u6bcf\u4f4d\u7ba1\u7406\u5458\u3002\u81ea\u52a8\u5907\u4efd\u9075\u5faa Telegram \u8bbe\u7f6e\u4e2d\u9009\u62e9\u7684\u5c0f\u65f6\u95f4\u9694\u3002", "effects": ["\u5c06\u5199\u5165\u4e00\u4e2a json \u5907\u4efd\u3002", "\u4f7f\u7528 Telegram \u7684\u7ba1\u7406\u5458\u4f1a\u6536\u5230\u6587\u4ef6\u3002", "\u53ea\u4fdd\u7559\u6700\u65b0\u7684 48 \u4e2a\u5907\u4efd\u6587\u4ef6\u3002"], "group": "daily", "icon": "fa-download", "key": "backupnow", "method": "post", "name": "\u7acb\u5373\u5907\u4efd", "note": "", "ok": "\u662f\u7684\uff0c\u5907\u4efd", "tag": "\u5b89\u5168", "tag_kind": "safe", "tone": "green", "url": ""}, "logs": {"ask": "", "body": "", "btn": "\u524d\u5f80\u65e5\u5fd7", "btn_icon": "fa-arrow-down", "btn_kind": "ghost", "danger": false, "desc": "\u65e5\u5fd7\u67e5\u770b\u5668\u4f4d\u4e8e\u672c\u9875\u5e95\u90e8\u3002\u9009\u62e9\u4efb\u610f\u65e5\u5fd7\u6587\u4ef6\uff0c\u5b9e\u65f6\u67e5\u770b\u5185\u5bb9\u66f4\u65b0\u3002", "effects": [], "group": "watch", "icon": "fa-file-lines", "key": "logs", "method": "jump", "name": "\u6253\u5f00\u65e5\u5fd7\u67e5\u770b\u5668", "note": "", "ok": "", "quiet": true, "tag": "", "tag_kind": "safe", "tone": "purple", "url": ""}, "probe": {"ask": "\u73b0\u5728\u4e3a Reality \u6d4b\u8bd5\u7f51\u7ad9\uff1f", "body": "\u670d\u52a1\u5668\u4e0a\u4e0d\u4f1a\u66f4\u6539\u4efb\u4f55\u5185\u5bb9\u3002\u7ed3\u679c\u76f4\u63a5\u663e\u793a\u5728\u6b64\u9875\u9762\u3002", "btn": "\u5f00\u59cb\u6d4b\u8bd5", "btn_icon": "fa-magnifying-glass", "btn_kind": "ghost", "danger": false, "desc": "\u5c1d\u8bd5\u4e00\u7ec4\u77e5\u540d\u7f51\u7ad9\uff0c\u663e\u793a\u54ea\u4e9b\u53ef\u88ab\u670d\u52a1\u5668\u7528\u4f5c Reality \u4f2a\u88c5\u3002", "effects": ["\u4ece\u6b64\u670d\u52a1\u5668\u5bf9\u82e5\u5e72\u7f51\u7ad9\u8fdb\u884c ping \u6d4b\u8bd5\u3002", "\u54cd\u5e94\u6700\u597d\u7684\u7f51\u7ad9\u4f1a\u8fde\u540c\u5ef6\u8fdf\u4e00\u8d77\u5217\u51fa\u3002"], "group": "keys", "icon": "fa-satellite-dish", "key": "probe", "method": "probe", "name": "\u5bfb\u627e\u9002\u5408 Reality \u7684\u7f51\u7ad9", "note": "\u6d4b\u8bd5\u6700\u957f\u9700\u8981\u4e8c\u5341\u79d2\u3002", "ok": "\u662f\u7684\uff0c\u6d4b\u8bd5", "tag": "\u4ec5\u67e5\u770b", "tag_kind": "safe", "tone": "cyan", "url": ""}, "reality": {"ask": "\u751f\u6210\u65b0\u7684 Reality \u5bc6\u94a5\u5bf9\uff1f", "body": "\u9762\u677f\u4f1a\u751f\u6210\u65b0\u7684\u79c1\u94a5\u548c\u516c\u94a5\uff0c\u4e4b\u540e\u8bf7\u60a8\u5e94\u7528\u8bbe\u7f6e\u3002", "btn": "\u751f\u6210\u65b0\u5bc6\u94a5", "btn_icon": "fa-key", "btn_kind": "orange", "danger": true, "desc": "\u751f\u6210\u65b0\u7684 Reality \u5bc6\u94a5\u5bf9\u3002\u5f53\u8ba4\u4e3a\u65e7\u5bc6\u94a5\u5df2\u6cc4\u9732\u65f6\u4f7f\u7528\u3002", "effects": ["\u65b0\u7684 Reality \u5bc6\u94a5\u5bf9\u5df2\u4fdd\u5b58\u3002", "\u6240\u6709\u5df2\u53d1\u653e\u7684 Reality \u94fe\u63a5\u90fd\u5c06\u5931\u6548\u3002", "\u60a8\u5c06\u8f6c\u5230\u8bbe\u7f6e\u9875\u9762\u5e94\u7528\u66f4\u6539\u3002"], "group": "keys", "icon": "fa-key", "key": "reality", "method": "get", "name": "\u65b0\u7684 Reality \u5bc6\u94a5", "note": "\u4e4b\u540e\u6240\u6709\u901a\u8fc7 Reality \u8fde\u63a5\u7684\u7528\u6237\u90fd\u9700\u8981\u65b0\u7684\u94fe\u63a5\u3002", "ok": "\u662f\u7684\uff0c\u751f\u6210\u65b0\u5bc6\u94a5", "tag": "\u7528\u6237\u9700\u91cd\u65b0\u8ba2\u9605", "tag_kind": "warn", "tone": "purple", "url": ""}, "reinstall": {"ask": "\u91cd\u65b0\u5b89\u88c5\u6574\u4e2a\u9762\u677f\uff1f", "body": "\u6bcf\u4e2a\u670d\u52a1\u90fd\u4ece\u5934\u91cd\u65b0\u914d\u7f6e\u3002\u8fd9\u662f\u6b64\u9875\u9762\u4e0a\u6700\u6f2b\u957f\u3001\u6700\u7e41\u91cd\u7684\u4efb\u52a1\u3002", "btn": "\u91cd\u65b0\u5b89\u88c5", "btn_icon": "fa-screwdriver-wrench", "btn_kind": "red", "danger": true, "desc": "\u4ece\u5934\u91cd\u65b0\u5b89\u88c5\u9762\u677f\u548c\u6240\u6709\u670d\u52a1\u3002\u53ea\u5728\u5176\u4ed6\u65b9\u6cd5\u90fd\u65e0\u6548\u65f6\u4f7f\u7528\u3002", "effects": ["\u6240\u6709\u670d\u52a1\u90fd\u4f1a\u91cd\u65b0\u5b89\u88c5\u3002", "\u6240\u6709\u4eba\u90fd\u4f1a\u65ad\u5f00\uff0c\u76f4\u5230\u4efb\u52a1\u7ed3\u675f\u3002", "\u53ef\u80fd\u9700\u8981\u51e0\u5206\u949f\u3002", "\u5f00\u59cb\u524d\u8bf7\u786e\u8ba4\u5df2\u6301\u6709\u5907\u4efd\u3002"], "group": "fresh", "icon": "fa-screwdriver-wrench", "key": "reinstall", "method": "post", "name": "\u91cd\u65b0\u5b89\u88c5\u5168\u90e8", "note": "\u8bf7\u5148\u5728\u5907\u4efd\u9875\u9762\u4e0b\u8f7d\u4e00\u4efd\u5907\u4efd\u3002", "ok": "\u662f\u7684\uff0c\u91cd\u88c5", "tag": "\u91cd\u91cf\u7ea7", "tag_kind": "red", "tone": "red", "url": ""}, "restart": {"ask": "\u73b0\u5728\u91cd\u542f\u670d\u52a1\uff1f", "body": "\u4e0d\u4f1a\u91cd\u88c5\u4efb\u4f55\u4e1c\u897f\uff0c\u4e5f\u4e0d\u66f4\u6539\u4efb\u4f55\u8bbe\u7f6e\u3002", "btn": "\u91cd\u542f", "btn_icon": "fa-rotate", "btn_kind": "orange", "danger": false, "desc": "\u4e0d\u6539\u52a8\u4efb\u4f55\u8bbe\u7f6e\uff0c\u505c\u6b62\u5e76\u91cd\u65b0\u542f\u52a8\u4ee3\u7406\u670d\u52a1\u3002\u5f53\u67d0\u4e9b\u670d\u52a1\u5931\u53bb\u54cd\u5e94\u65f6\u7684\u9996\u9009\u64cd\u4f5c\u3002", "effects": ["\u6bcf\u4e2a\u4ee3\u7406\u670d\u52a1\u90fd\u4f1a\u505c\u6b62\u5e76\u91cd\u65b0\u542f\u52a8\u3002", "\u9762\u677f\u81ea\u8eab\u4e5f\u4f1a\u91cd\u542f\uff0c\u56e0\u6b64\u4f1a\u77ed\u6682\u5931\u53bb\u54cd\u5e94\u51e0\u79d2\u3002", "\u7ed3\u679c\u9875\u9762\u4f1a\u7b49\u5f85\u9762\u677f\u5e76\u81ea\u52a8\u6062\u590d\u8fd4\u56de\u6309\u94ae\u3002", "\u5df2\u8fde\u63a5\u7684\u7528\u6237\u4f1a\u6389\u7ebf\u4e00\u6b21\uff0c\u7136\u540e\u81ea\u52a8\u6062\u590d\u3002", "\u901a\u5e38\u4e0d\u5230\u4e00\u5206\u949f\u3002"], "group": "daily", "icon": "fa-rotate", "key": "restart", "method": "post", "name": "\u91cd\u542f\u670d\u52a1", "note": "", "ok": "\u662f\u7684\uff0c\u91cd\u542f", "tag": "", "tag_kind": "safe", "tone": "orange", "url": ""}, "status": {"ask": "\u73b0\u5728\u68c0\u67e5\u6240\u6709\u670d\u52a1\uff1f", "body": "\u8fd9\u53ea\u662f\u67e5\u770b\uff0c\u670d\u52a1\u5668\u4e0a\u4e0d\u4f1a\u66f4\u6539\u4efb\u4f55\u5185\u5bb9\u3002", "btn": "\u8fd0\u884c\u68c0\u67e5", "btn_icon": "fa-signal", "btn_kind": "line", "danger": false, "desc": "\u5411\u670d\u52a1\u5668\u8be2\u95ee\u54ea\u4e9b\u670d\u52a1\u5b58\u6d3b\uff0c\u5e76\u5c06\u7ed3\u679c\u8f93\u51fa\u5230\u65e5\u5fd7\u5c4f\u5e55\u3002", "effects": ["\u6240\u6709\u670d\u52a1\u7684\u72b6\u6001\u4f1a\u663e\u793a\u5728\u65e5\u5fd7\u5c4f\u5e55\u4e0a\u3002", "\u4e0d\u4f1a\u91cd\u542f\u4efb\u4f55\u5185\u5bb9\u3002"], "group": "watch", "icon": "fa-heart-pulse", "key": "status", "method": "get", "name": "\u68c0\u67e5\u6240\u6709\u670d\u52a1", "note": "", "ok": "\u662f\u7684\uff0c\u68c0\u67e5", "tag": "\u5b89\u5168", "tag_kind": "safe", "tone": "cyan", "url": ""}, "testnotify": {"ask": "\u73b0\u5728\u53d1\u9001\u6d4b\u8bd5\u6d88\u606f\uff1f", "body": "\u53ea\u53d1\u9001\u4e00\u6761\u6d88\u606f\u3002\u670d\u52a1\u5668\u4e0a\u6ca1\u6709\u4efb\u4f55\u53d8\u5316\u3002", "btn": "\u53d1\u9001\u6d4b\u8bd5", "btn_icon": "fa-paper-plane", "btn_kind": "ghost", "danger": false, "desc": "\u5411\u5df2\u8fde\u63a5\u673a\u5668\u4eba\u7684\u6bcf\u4f4d\u7ba1\u7406\u5458\u53d1\u9001\u4e00\u6761\u7b80\u77ed\u7684 Telegram \u6d88\u606f\uff0c\u8ba9\u60a8\u786e\u8ba4\u901a\u77e5\u786e\u5b9e\u53ef\u7528\u3002", "effects": ["\u673a\u5668\u4eba\u4f1a\u7528\u5df2\u4fdd\u5b58\u7684\u4ee4\u724c\u5524\u9192\u3002", "\u4f7f\u7528 Telegram \u7684\u6bcf\u4f4d\u7ba1\u7406\u5458\u90fd\u4f1a\u6536\u5230\u4e00\u6761\u6d88\u606f\u3002"], "group": "watch", "icon": "fa-paper-plane", "key": "testnotify", "method": "post", "name": "\u53d1\u9001\u6d4b\u8bd5\u901a\u77e5", "note": "\u8bf7\u5148\u6253\u5f00\u673a\u5668\u4eba\u5e76\u70b9\u51fb\u201c\u542f\u52a8\u201d\uff0c\u5426\u5219 Telegram \u6ca1\u6709\u53ef\u53d1\u9001\u7684\u5bf9\u8c61\u3002", "ok": "\u662f\u7684\uff0c\u53d1\u9001", "tag": "\u4ec5\u67e5\u770b", "tag_kind": "safe", "tone": "cyan", "url": ""}, "update": {"ask": "\u73b0\u5728\u66f4\u65b0\u9762\u677f\uff1f", "body": "\u6700\u65b0\u7248\u672c\u4f1a\u4e0b\u8f7d\u5e76\u5b89\u88c5\u5230\u5f53\u524d\u7248\u672c\u4e4b\u4e0a\u3002", "btn": "\u66f4\u65b0", "btn_icon": "fa-cloud-arrow-down", "btn_kind": "blue", "danger": false, "desc": "\u4e0b\u8f7d\u6700\u65b0\u7248\u672c\u7684\u9762\u677f\u5e76\u5b89\u88c5\u3002\u8bbe\u7f6e\u3001\u7528\u6237\u548c\u57df\u540d\u90fd\u4f1a\u4fdd\u7559\u3002", "effects": ["\u8bbe\u7f6e\u3001\u7528\u6237\u548c\u57df\u540d\u90fd\u4f1a\u4fdd\u7559\u3002", "\u8fc7\u7a0b\u4e2d\u9762\u677f\u548c\u670d\u52a1\u4f1a\u91cd\u542f\u3002", "\u9875\u9762\u53ef\u80fd\u6709\u51e0\u5206\u949f\u770b\u8d77\u6765\u65e0\u54cd\u5e94\u3002"], "group": "fresh", "icon": "fa-cloud-arrow-down", "key": "update", "method": "post", "name": "\u66f4\u65b0\u9762\u677f", "note": "\u8bf7\u7b49\u5f85\u7ea6\u4e94\u5206\u949f\uff0c\u4e0d\u8981\u5173\u95ed\u9875\u9762\u3002", "ok": "\u662f\u7684\uff0c\u66f4\u65b0", "tag": "\u9700\u8981\u4e00\u4e9b\u65f6\u95f4", "tag_kind": "warn", "tone": "blue", "url": ""}, "usage": {"ask": "\u73b0\u5728\u8bfb\u53d6\u7528\u91cf\u8ba1\u6570\u5668\uff1f", "body": "\u9762\u677f\u4f1a\u8be2\u95ee\u6bcf\u4e2a\u670d\u52a1\u6bcf\u4e2a\u7528\u6237\u7684\u7528\u91cf\uff0c\u5e76\u4fdd\u5b58\u7ed3\u679c\u3002", "btn": "\u7acb\u5373\u8bfb\u53d6", "btn_icon": "fa-arrows-rotate", "btn_kind": "line", "danger": false, "desc": "\u6536\u96c6\u81ea\u4e0a\u6b21\u8bfb\u53d6\u4ee5\u6765\u6bcf\u4e2a\u7528\u6237\u6d88\u8017\u7684\u6d41\u91cf\uff0c\u5e76\u4fdd\u5b58\u5230\u9762\u677f\u3002", "effects": ["\u7528\u6237\u7528\u91cf\u6570\u636e\u4f1a\u66f4\u65b0\u3002", "\u4e0d\u4f1a\u91cd\u542f\u4efb\u4f55\u5185\u5bb9\u3002"], "group": "daily", "icon": "fa-chart-simple", "key": "usage", "method": "get", "name": "\u8bfb\u53d6\u7528\u91cf\u8ba1\u6570\u5668", "note": "", "ok": "\u662f\u7684\uff0c\u8bfb\u53d6", "tag": "\u5b89\u5168", "tag_kind": "safe", "tone": "blue", "url": ""}, "users": {"ask": "\u5c06\u7528\u6237\u5217\u8868\u63a8\u9001\u5230\u670d\u52a1\uff1f", "body": "\u53ea\u53d1\u9001\u7528\u6237\u5217\u8868\u3002\u8bbe\u7f6e\u548c\u670d\u52a1\u4fdd\u6301\u4e0d\u53d8\u3002", "btn": "\u63a8\u9001\u7528\u6237", "btn_icon": "fa-user-check", "btn_kind": "line", "danger": false, "desc": "\u5c06\u5f53\u524d\u7528\u6237\u5217\u8868\u4f20\u9001\u7ed9\u8fd0\u884c\u4e2d\u7684\u670d\u52a1\u3002\u5f53\u8bbe\u7f6e\u6b63\u5e38\u4f46\u65b0\u7528\u6237\u65e0\u6cd5\u8fde\u63a5\u65f6\u4f7f\u7528\u3002", "effects": ["\u6bcf\u4e2a\u670d\u52a1\u90fd\u4f1a\u83b7\u77e5\u5f53\u524d\u7528\u6237\u3002", "\u6ca1\u6709\u4eba\u4f1a\u88ab\u65ad\u5f00\u3002"], "group": "daily", "icon": "fa-users-gear", "key": "users", "method": "post", "name": "\u63a8\u9001\u7528\u6237\u5217\u8868", "note": "", "ok": "\u662f\u7684\uff0c\u63a8\u9001", "tag": "\u5b89\u5168", "tag_kind": "safe", "tone": "cyan", "url": ""}, "wgusage": {"ask": "\u73b0\u5728\u8bfb\u53d6 WireGuard \u7528\u91cf\uff1f", "body": "\u53ea\u8bfb\u53d6 WireGuard \u8ba1\u6570\u5668\u3002", "btn": "\u7acb\u5373\u8bfb\u53d6", "btn_icon": "fa-arrows-rotate", "btn_kind": "line", "danger": false, "desc": "\u6536\u96c6 WireGuard \u7528\u6237\u7684\u6d41\u91cf\u3002\u4ec5\u5728\u542f\u7528 WireGuard \u65f6\u9700\u8981\u3002", "effects": ["WireGuard \u7528\u91cf\u6570\u636e\u4f1a\u66f4\u65b0\u3002", "\u4e0d\u4f1a\u91cd\u542f\u4efb\u4f55\u5185\u5bb9\u3002"], "group": "daily", "icon": "fa-shield-heart", "key": "wgusage", "method": "post", "name": "\u8bfb\u53d6 WireGuard \u7528\u91cf", "note": "", "ok": "\u662f\u7684\uff0c\u8bfb\u53d6", "tag": "\u5b89\u5168", "tag_kind": "safe", "tone": "cyan", "url": ""}};
        var TXT = {"copied": "\u65e5\u5fd7\u5df2\u590d\u5236\u3002", "copyFail": "\u65e5\u5fd7\u590d\u5236\u5931\u8d25\u3002", "goOn": "\u7ee7\u7eed", "lastRead": "\u4e0a\u6b21\u8bfb\u53d6\u4e8e", "levels": {"error": "\u9519\u8bef", "info": "\u4fe1\u606f", "ok": "\u6b63\u5e38", "warn": "\u8b66\u544a"}, "logEmpty": "\u6b64\u65e5\u5fd7\u6587\u4ef6\u4ecd\u4e3a\u7a7a\u3002", "logFail": "\u5f53\u524d\u65e0\u6cd5\u8bfb\u53d6\u65e5\u5fd7\u3002", "noFiles": "\u5c1a\u65e0\u65e5\u5fd7\u6587\u4ef6\u3002", "nothingToCopy": "\u8fd8\u6ca1\u6709\u53ef\u590d\u5236\u7684\u5185\u5bb9\u3002", "probeFail": "\u65e0\u6cd5\u5b8c\u6210\u6d4b\u8bd5\u3002", "probing": "\u6b63\u5728\u6d4b\u8bd5\u7f51\u7ad9\uff0c\u6700\u957f\u9700\u8981\u4e8c\u5341\u79d2\u2026", "starting": "\u6b63\u5728\u542f\u52a8\u2026", "tgCopied": "\u542f\u52a8\u94fe\u63a5\u5df2\u590d\u5236\u3002", "tgCopyFail": "\u542f\u52a8\u94fe\u63a5\u590d\u5236\u5931\u8d25\u3002"};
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
    var words = {"start": "正在启动…", "done": "完成。", "failed": "That did not work. Try again."};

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
