/* Real panel endpoints for the ported pages.
 *
 * The SPA is served from inside the panel's admin area, whose path carries the
 * proxy path and, for child accounts, a child id: /<proxy>/admin/ or
 * /<proxy>/<child_id>/admin/. Nothing here may hard-code that prefix, so the
 * admin base is derived from the address the page was loaded from, and every
 * call goes out as a same-origin request with the visitor's session.
 *
 * window.WS_ADMIN_BASE overrides the guess when the SPA is mounted elsewhere,
 * e.g. <script>window.WS_ADMIN_BASE='/abc123/admin/'</script> before this file.
 */
(function () {
    'use strict';

    function withSlash(path) {
        var value = String(path || '/').trim();
        if (value.charAt(0) !== '/') {
            value = '/' + value;
        }
        return value.replace(/\/+$/, '') + '/';
    }

    function adminBase() {
        if (window.WS_ADMIN_BASE) {
            return withSlash(window.WS_ADMIN_BASE);
        }
        var pathname = window.location.pathname || '/';
        var at = pathname.indexOf('/admin/');
        if (at !== -1) {
            return pathname.slice(0, at + '/admin/'.length);
        }
        /* a mount outside /admin/ still keeps the proxy path as its first
           segment, which is where the panel's own blueprints live */
        var first = pathname.split('/').filter(Boolean)[0] || '';
        return first ? '/' + first + '/admin/' : '/admin/';
    }

    function join(base, path) {
        return base + String(path || '').replace(/^\/+/, '');
    }

    window.wsAdminBase = adminBase;

    /* everything registered under the admin blueprint */
    window.wsApi = function (path) {
        return join(adminBase(), path);
    };

    /* the v2 API blueprint sits next to admin, not under it */
    window.wsPanelApi = function (path) {
        return join(adminBase().replace(/admin\/$/, ''), path);
    };

    var csrfToken = null;

    /* The account page writes with a form token the panel mints per session, so
       the token is fetched from the panel itself instead of being embedded. */
    window.wsCsrf = function (fresh) {
        if (csrfToken && !fresh) {
            return Promise.resolve(csrfToken);
        }
        return fetch(wsApi('account-admin/csrf'), {
            credentials: 'same-origin',
            headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' },
        }).then(function (res) {
            if (!res.ok) {
                throw new Error('HTTP ' + res.status);
            }
            return res.json();
        }).then(function (body) {
            csrfToken = body && body.csrf_token;
            if (!csrfToken) {
                throw new Error('no csrf token');
            }
            return csrfToken;
        });
    };

    /* POST with the token attached; a stale token is replaced and retried once,
       which is what the panel page does by reloading. */
    window.wsPost = function (url, options) {
        var init = options || {};
        init.credentials = 'same-origin';

        function send(token) {
            var headers = {};
            var given = init.headers || {};
            Object.keys(given).forEach(function (key) {
                headers[key] = given[key];
            });
            headers['X-CSRFToken'] = token;
            init.headers = headers;
            return fetch(url, init);
        }

        return wsCsrf().then(send).then(function (res) {
            if (res.status !== 400) {
                return res;
            }
            return wsCsrf(true).then(send);
        });
    };

    /* The door out. Under the panel a page lives at /<proxy>/admin/, so the
       sign-out route is one level up; the static preview has no panel behind it
       and sends the visitor to the entrance page instead. */
    window.wsLogoutHref = function () {
        var under = (window.location.pathname || '/').match(/^(.*\/admin\/)/);
        if (under) {
            return under[1].replace(/admin\/$/, '') + 'logout';
        }
        return 'panel/login.html';
    };

    /* A link the preview draws as "#" (the profile menu, the account card) only
       gets the real address here, so the panel's own rendering is left alone. */
    document.addEventListener('click', function (ev) {
        var node = ev.target;
        while (node && node.getAttribute) {
            if (node.hasAttribute('data-ws-logout') && node.getAttribute('href') === '#') {
                window.location.href = window.wsLogoutHref();
                return;
            }
            node = node.parentNode;
        }
    });
})();
