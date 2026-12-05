import { useEffect } from 'react';

type PageKey = 'dashboard' | 'monitoring' | 'usage' | 'users' | 'admins' | 'account' | 'domains' | 'proxies' | 'health' | 'tunnels' | 'nodes' | 'settings' | 'actions' | 'backup' | 'cores' | 'api' | 'personalize' | 'userpage';

interface PageDef {
  fragment: string;
  live: string;
  title: string;
  /** menu hrefs that belong to this page */
  links: string[];
}

const LANGS = ['fa', 'en', 'ru', 'zh'] as const;
type Lang = (typeof LANGS)[number];

function currentLang(): Lang {
  try {
    const saved = localStorage.getItem('watashi-lang') as Lang | null;
    return saved && LANGS.includes(saved) ? saved : 'fa';
  } catch { return 'fa'; }
}

/** Fragment paths are suffixed per language (fa is the unsuffixed default). */
function langPath(path: string, lang: Lang): string {
  if (lang === 'fa') return path;
  if (path.includes('-live.')) return path.replace('-live.', `-${lang}-live.`);
  return path.replace(/\.html$/, `-${lang}.html`);
}

const PAGES: Record<PageKey, PageDef> = {
  dashboard: { fragment: 'panel/dashboard.html', live: 'panel/dashboard-live.js', title: 'داشبورد', links: ['#dashboard'] },
  monitoring: { fragment: 'panel/monitoring.html', live: 'panel/monitoring-live.js', title: 'مانیتورینگ', links: ['#monitoring'] },
  usage: { fragment: 'panel/usage.html', live: 'panel/usage-live.js', title: 'مصرف', links: ['#usage'] },
  users: { fragment: 'panel/users.html', live: 'panel/users-live.js', title: 'کاربران', links: ['#users'] },
  admins: { fragment: 'panel/admins.html', live: 'panel/admins-live.js', title: 'ادمین‌ها', links: ['#admins'] },
  account: { fragment: 'panel/account.html', live: 'panel/account-live.js', title: 'حساب من', links: ['#account'] },
  domains: { fragment: 'panel/domains.html', live: 'panel/domains-live.js', title: 'دامنه‌ها', links: ['#domains'] },
  proxies: { fragment: 'panel/proxy.html', live: 'panel/proxy-live.js', title: 'پروکسی‌ها', links: ['#proxies'] },
  health: { fragment: 'panel/config-health.html', live: 'panel/config-health-live.js', title: 'سلامت کانفیگ‌ها', links: ['#health'] },
  tunnels: { fragment: 'panel/tunnels.html', live: 'panel/tunnels-live.js', title: 'تانل', links: ['#tunnel'] },
  nodes: { fragment: 'panel/nodes.html', live: 'panel/nodes-live.js', title: 'نودها', links: ['#nodes'] },
  settings: { fragment: 'panel/settings.html', live: 'panel/settings-live.js', title: 'تنظیمات', links: ['#settings'] },
  actions: { fragment: 'panel/actions.html', live: 'panel/actions-live.js', title: 'عملیات', links: ['#actions'] },
  backup: { fragment: 'panel/backup.html', live: 'panel/backup-live.js', title: 'پشتیبان‌گیری', links: ['#backup'] },
  cores: { fragment: 'panel/cores.html', live: 'panel/cores-live.js', title: 'هسته‌ها', links: ['#cores'] },
  api: { fragment: 'panel/api.html', live: 'panel/api-live.js', title: 'API', links: ['#api'] },
  personalize: { fragment: 'panel/personalize.html', live: 'panel/personalize-live.js', title: 'شخصی‌سازی', links: ['#personalize'] },
  userpage: { fragment: 'panel/userpage.html', live: 'panel/userpage-live.js', title: 'صفحهٔ کاربر', links: ['#userpage'] },
};

/** Menu links that map to a page ported into the SPA. Everything else inert. */
const ROUTES: Record<string, PageKey> = { '#dashboard': 'dashboard', '#monitoring': 'monitoring', '#usage': 'usage', '#users': 'users', '#admins': 'admins', '#account': 'account', '#domains': 'domains', '#proxies': 'proxies', '#health': 'health', '#tunnel': 'tunnels', '#tunnels': 'tunnels', '#nodes': 'nodes', '#settings': 'settings', '#actions': 'actions', '#backup': 'backup', '#cores': 'cores', '#api': 'api', '#personalize': 'personalize', '#userpage': 'userpage' };

interface PageScope {
  timers: Set<number>;
  timeouts: Set<number>;
  listeners: { target: EventTarget; type: string; fn: any; opts?: any }[];
  ready: ((this: Document, ev: Event) => void)[];
  bodyNodes: Set<Element>;
  bodyOverflow: string;
}

/** Names a page script declares at top level. A page is run inside a function
 *  scope so visiting it twice cannot collide with the first visit's
 *  declarations (the monitoring page declares `class DeviceTable`); the names
 *  its markup calls from inline onclick attributes are put back on window. */
function pageExports(code: string, markup: string) {
  const all = new Set<string>();
  const top = new Set<string>();
  const re = /^[ \t]*(?:var|let|const|function|class)\s+([A-Za-z_$][A-Za-z0-9_$]*)/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    all.add(m[1]);
    if (/^[ \t]{0,4}\S/.test(m[0])) top.add(m[1]);
  }
  const wanted = new Set<string>(top);
  const handlers = /on[a-z]+\s*=\s*\\?["'`]([^"'`]*)/gi;
  for (const src of [markup, code]) {
    let h: RegExpExecArray | null;
    handlers.lastIndex = 0;
    while ((h = handlers.exec(src))) {
      (h[1].match(/[A-Za-z_$][A-Za-z0-9_$]*/g) || []).forEach((id) => {
        if (all.has(id)) wanted.add(id);
      });
    }
  }
  return Array.from(wanted);
}

const textCache = new Map<string, Promise<string>>();

/** Page fragments are fetched once; navigating back re-uses the same text. */
function text(path: string) {
  let hit = textCache.get(path);
  if (!hit) {
    hit = fetch(path, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : '')).catch(() => '');
    textCache.set(path, hit);
  }
  return hit;
}

let chartJs: Promise<void> | null = null;

function loadChartJs() {
  if (!chartJs) {
    chartJs = new Promise<void>((resolve) => {
      const el = document.createElement('script');
      el.src = 'panel/js/chart.umd.min.js';
      el.onload = () => resolve();
      el.onerror = () => resolve();
      document.head.appendChild(el);
    });
  }
  return chartJs;
}

let apiStub: Promise<void> | null = null;
let demoTick = 0;

/** No panel backend runs behind the preview, so its live figures are made up
 *  here in the panel's own payload shape and kept in motion. */
/* the cores page in the preview: the same nine rows the panel ships (the eight
   the core manager knows plus AmneziaWG, which arrives as an apt package) */
const DEMO_CORES: any[] = [
  { name: 'xray', repo: 'XTLS/Xray-core', installed: '26.3.27', tested: '26.3.27', stable: '26.3.27', unit: 'xray', state: 'active' },
  { name: 'singbox', repo: 'mn-hacker/Watashi-Custom-SingBox', installed: '1.14.0.w1', tested: '1.14.0.w1', stable: '1.14.0.w1', unit: 'singbox', state: 'active' },
  { name: 'mtproxygo', repo: '9seconds/mtg', installed: '2.1.7', tested: '2.2.8', stable: '2.2.8', unit: 'mtg', state: 'active', off_tested: true },
  { name: 'warp-plus', repo: 'mn-hacker/Watashi-Warp', installed: '1.2.6-ws2', tested: '1.2.6-ws2', stable: '1.2.6-ws2', unit: 'warp', state: 'active' },
  { name: 'watashi-masque', repo: 'mn-hacker/Watashi-Warp', installed: '1.2.6-ws2', tested: '1.2.6-ws2', stable: '1.2.6-ws2', unit: 'masque', state: 'stopped' },
  { name: 'ssh-liberty-bridge', repo: 'hiddify/ssh-liberty-bridge', installed: '1.3.0', tested: '1.3.0', stable: '1.3.0', unit: 'ssh-liberty', state: 'active' },
  { name: 'v2ray-plugin', repo: 'shadowsocks/v2ray-plugin', installed: '1.3.2', tested: '1.3.2', stable: '1.3.2', unit: '', state: 'none' },
  { name: 'mita', repo: 'enfein/mieru', installed: '3.36.1', tested: '3.37.0', stable: '3.37.0', unit: 'mita', state: 'active', off_tested: true },
  { name: 'amneziawg', repo: 'ppa:amnezia/ppa', installed: '1.0.20240925', tested: '', stable: '1.0.20240925', unit: 'amneziawg', state: 'active' },
];

function demoCores() {
  const cores = DEMO_CORES.map((core) => ({
    present: true, pre: false, source: 'download', channel: 'stable',
    optional: false, off_tested: false, ...core,
  }));
  return {
    ok: true, cores, error: '',
    counts: {
      total: cores.length,
      installed: cores.length,
      missing: 0,
      optional_missing: 0,
      off_tested: cores.filter((core) => core.off_tested).length,
    },
  };
}

function demoStats() {
  demoTick += 1;
  const wave = (base: number, amp: number, phase: number) =>
    Math.max(0, base + amp * Math.sin(phase + demoTick * 0.35));
  return {
    stats: {
      system: {
        cpu_percent: wave(14, 9, 0),
        ram_percent: 46.3, ram_used: 7.38, ram_total: 15.63,
        swap_used: 0.5, swap_total: 2.0,
        disk_used: 38.21, disk_total: 78.4,
        load_avg_1min: 0.24, load_avg_5min: 0.51, load_avg_15min: 0.42,
        num_cpus: 8, total_connections: 148,
        panel_ram: 0.215, panel_ram_share: 5.2,
        net_recv_rate: wave(3.4, 1.6, 1.2) * 1048576,
        net_sent_rate: wave(1.9, 0.9, 2.4) * 1048576,
        net_recv_cumulative_GB: 903.11 + demoTick * 0.004,
        net_sent_cumulative_GB: 381.41 + demoTick * 0.002,
        net_total_cumulative_GB: 1284.52 + demoTick * 0.006,
        uptime_seconds: 3600 * 52 + demoTick,
        panel_uptime_seconds: 3600 * 6 + demoTick,
        xray_uptime_seconds: 3600 * 5 + demoTick,
      },
    },
    usage_history: {
      total: { users: 128, usage: 2.31 * 1073741824 },
      today: { usage: 12.4 * 1073741824 },
      yesterday: { usage: 28.9 * 1073741824 },
      month: { usage: 214.7 * 1073741824 },
    },
  };
}

/** Hosts that serve this SPA with no panel behind it. Anywhere else — a real
 *  install — the demo payloads are off, so a broken endpoint shows up instead
 *  of being papered over with made-up numbers. */
const DEMO_HOSTS = /(^|\.)(vercel\.run|vercel\.app|localhost|127\.0\.0\.1)$/;

function demoAllowed() {
  return DEMO_HOSTS.test(window.location.hostname) || window.location.search.includes('ws-demo=1');
}

/** The preview has no panel backend, so its live figures are made up here in
 *  the panel's own payload shape; real endpoints are tried first. */
function ensureApiStub() {
  if (apiStub) return apiStub;
  if (!demoAllowed()) { apiStub = Promise.resolve(); return apiStub; }
  apiStub = Promise.all([
    text('panel/monitoring-demo.json'),
    text('panel/config-health-demo.json').catch(() => ''),
    text('panel/nodes-demo.json').catch(() => ''),
  ]).then(([raw, chRaw, ndRaw]) => {
    let demo: any = null;
    try { demo = JSON.parse(raw); } catch { demo = null; }
    let chDemo: any = null;
    try { chDemo = chRaw ? JSON.parse(chRaw) : null; } catch { chDemo = null; }
    let ndDemo: any = null;
    try { ndDemo = ndRaw ? JSON.parse(ndRaw) : null; } catch { ndDemo = null; }
    const realFetch = window.fetch.bind(window);
    const demoFor = (url: string, init?: any): string | null => {
      if (url.includes('/api/v2/admin/server_status')) return JSON.stringify(demoStats());
      if (url.includes('/admin/cores/list')) return JSON.stringify(demoCores());
      if (url.includes('/admin/cores/latest/')) return JSON.stringify({ ok: true, latest: '26.3.27', stable: true, pre: false });
      if (url.includes('/admin/cores/change')) return JSON.stringify({ ok: true, log: 'the core was changed', error: '' });
      if (url.includes('api/devices')) return JSON.stringify(demo ?? {});
      /* the proxies page: the preview has no config table behind it, so saving
         answers the panel's own shape instead of failing on a 404 */
      if (url.includes('proxy-admin/ws_save')) return '{"ok":true,"saved":true,"logs":[]}';
      if (url.includes('proxy-admin/ws_reset')) return '{"ok":true,"logs":[]}';
      if (url.includes('proxy-admin/ws_proxy')) {
        return JSON.stringify({
          ok: true,
          proxy: { name: 'vless-direct', enable: true, l3: 'tls', proto: 'vless', transport: 'tcp', cdn: 'direct', params: 'alpn=h2,http/1.1' },
          levels: ['', 'tls', 'reality'],
        });
      }
      /* the health page: the preview has no cores to run, so pressing the
         button answers the run it would have finished */
      if (url.includes('account-admin/csrf')) return '{"csrf_token":"preview-demo-token"}';
      if (url.includes('config-health/state') || url.includes('config-health/start')) {
        return JSON.stringify(chDemo || { ok: true, state: { running: false, rows: [] } });
      }
      /* the nodes page: the preview has no engine to read, so the state, the
         WireGuard list and every write answer the same demo the page was
         rendered with (nodes-demo.json, written by extract_nodes.py) */
      if (url.includes('nodes/state') || url.includes('nodes/change')) {
        const node = (ndDemo && ndDemo.node) || null;
        return JSON.stringify({ ok: true, node, error: '', log: node ? node.job_log : '', needs_apply: false });
      }
      if (url.includes('nodes/wg-nodes')) {
        return JSON.stringify({ ok: true, rows: (ndDemo && ndDemo.rows) || [], nodes: (ndDemo && ndDemo.rows) || [], error: '' });
      }
      if (url.includes('nodes/wg-node/routing')) {
        let route: any = {};
        try { route = JSON.parse(String((init && init.body) || '{}')); } catch { route = {}; }
        return JSON.stringify({ ok: true, settings: { wg_route: route }, log: 'The routing of this node was saved.', error: '', needs_apply: true });
      }
      if (url.includes('nodes/wg-node/speed')) {
        return JSON.stringify({ ok: true, ping_ms: 38, mbps: 88.2, log: 'Ping 38 ms, download 88.2 Mbit/s through this node.', error: '' });
      }
      if (url.includes('nodes/wg-node/types')) {
        return JSON.stringify({ ok: true, rows: [
          { proto: 'vless', network: 'ws', security: 'tls', count: 3, label: 'VLESS · ws · tls' },
          { proto: 'vless', network: 'grpc', security: 'reality', count: 1, label: 'VLESS · grpc · reality' },
          { proto: 'vmess', network: 'ws', security: 'none', count: 2, label: 'VMESS · ws · none' },
          { proto: 'trojan', network: 'tcp', security: 'tls', count: 1, label: 'TROJAN · tcp · tls' },
        ] });
      }
      if (url.includes('nodes/wg-node/config/save')) {
        return JSON.stringify({ ok: true, log: 'The config was saved. Apply it when you are ready.', error: '', needs_apply: true });
      }
      if (url.includes('nodes/wg-node/')) return JSON.stringify({ ok: true, log: 'The node answered in 84 ms.', error: '' });
      if (url.includes('api-guide/facts/')) {
        return JSON.stringify({
          root: 'https://demo.watashi-panel.net/GqNpzzps9wiLJ7z',
          admin_base: 'https://demo.watashi-panel.net/GqNpzzps9wiLJ7z/admin/',
          user_base: 'https://demo.watashi-panel.net/GqNpzzps9wiLJ7z/{USER-UUID}/',
          key: '3f7c1a90-4d2b-4e61-9ab8-6c5d0e14b2a7',
          mode: 'super_admin',
          mode_word: 'Super admin',
        });
      }
      if (url.includes('backup/stats')) return JSON.stringify({ users: 184, admins: 3, domains: 98, proxies: 41, settings: 52 });
      if (url.includes('backup/ws_restore')) return '{"success":true,"message":""}';
      if (url.includes('actions/apply_configs')) return '{"success":true}';
      if (url.includes('actions/log_key')) return JSON.stringify({ api_key: 'demo-log-key' });
      if (url.includes('actions/status')) {
        return '<table><tr><th>service</th><th>state</th></tr>'
          + '<tr><td>xray</td><td>running</td></tr>'
          + '<tr><td>sing-box</td><td>running</td></tr>'
          + '<tr><td>nginx</td><td>running</td></tr></table>';
      }
      if (url.includes('actions/')) return JSON.stringify({ ok: true, log: 'The job finished on this demo server.' });
      if (url.includes('api/v2/admin/log/')) {
        return '<div style="background-color:black;color:white;padding:10px">'
          + '2026-12-04 09:41:02 INFO  panel: the panel is up on port 443\n'
          + '2026-12-04 09:41:04 INFO  xray: 3 inbounds loaded, 1 outbound\n'
          + '2026-12-04 09:42:11 INFO  usage: 184 accounts read from the database\n'
          + '2026-12-04 09:45:00 WARN  node: wg-node-frankfurt did not answer in 900 ms\n'
          + '2026-12-04 09:47:23 INFO  backup: a json snapshot was written\n'
          + '2026-12-04 09:50:18 INFO  panel: config applied, cores reloaded'
          + '</div>';
      }
      /* the tunnel page: the preview has no rathole behind it, so its cards and
         their status polls answer from the same demo list the page was rendered with */
      if (url.includes('tunnel/api/tunnels')) {
        const tunnels = [
          { id: 'iran8443', type: 'iran', tunnel_port: '8443', config_ports: ['443', '2087'], token: 'musixal-7Hq2Lm', transport: 'tcp', status: 'active', boot: 'enabled', remote_addr: '' },
          { id: 'kharej8443', type: 'kharej', tunnel_port: '8443', config_ports: ['443', '2087'], token: 'musixal-7Hq2Lm', transport: 'tcp', status: 'active', boot: 'enabled', remote_addr: 'iran.example.net:8443' },
          { id: 'kharej9000', type: 'kharej', tunnel_port: '9000', config_ports: ['2096'], token: 'musixal-7Hq2Lm', transport: 'tcp', status: 'stopped', boot: 'disabled', remote_addr: 'iran.example.net:9000' },
        ];
        return JSON.stringify({
          tunnels,
          stats: { total_tunnels: 3, active_tunnels: 2, iran_tunnels: 1, kharej_tunnels: 2, core_installed: true },
        });
      }
      if (/tunnel\/(status|logs)\//.test(url)) {
        const id = url.split('?')[0].split('/').pop() || '';
        return JSON.stringify({ success: true, active: id !== 'kharej9000', logs: '' });
      }
      if (url.includes('tunnel/')) return '{"success":true}';
      if (url.includes('api/')) return '{"ok":true,"logs":[]}';
      return null;
    };
    (window as any).fetch = (input: any, init?: any) => {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      const body = demoFor(url, init);
      if (body === null) return realFetch(input, init);
      const fake = () => new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } });
      return realFetch(input, init).then((res) => {
        const type = res.headers.get('content-type') || '';
        return res.ok && type.indexOf('json') !== -1 ? res : fake();
      }).catch(fake);
    };
  });
  return apiStub;
}

/** Chart.js keeps every live instance in a registry; a removed canvas leaks
 *  its resize listeners and its animation loop if the instance is not killed. */
function destroyCharts() {
  const Chart = (window as any).Chart;
  const map = (Chart && Chart.instances) || {};
  Object.keys(map).forEach((id) => {
    try { map[id].destroy(); } catch { /* already gone */ }
  });
}

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** The in-content loader waits this long before showing (cached pages never
 *  show it) and stays at least this long once shown, so it cannot flicker. */
const LOADER_DELAY = 140;
const LOADER_MIN = 250;

/** the loader label ships in Persian; per-language text for the other UIs */
const LOADER_TEXT: Record<Lang, string> = {
  fa: 'در حال بارگذاری…',
  en: 'Loading…',
  ru: 'Загрузка…',
  zh: '加载中…',
};

/** a page whose fragment never arrived used to leave the content area empty,
 *  which reads as "the page closes"; this names the file that is missing */
const MISSING_TEXT: Record<Lang, { title: string; body: string; retry: string }> = {
  fa: { title: 'این صفحه بارگذاری نشد', body: 'فایل صفحه از سرور نیامد:', retry: 'تلاش دوباره' },
  en: { title: 'This page did not load', body: 'The page fragment did not come from the server:', retry: 'Try again' },
  ru: { title: 'Страница не загрузилась', body: 'Фрагмент страницы не пришёл с сервера:', retry: 'Повторить' },
  zh: { title: '此页面未加载', body: '页面片段未能从服务器获取：', retry: '重试' },
};

/** header titles per language; the PAGES titles are the Persian defaults */
const TITLE_TEXT: Record<Lang, Partial<Record<PageKey, string>>> = {
  fa: {},
  en: {
    dashboard: 'Dashboard', monitoring: 'Monitoring', usage: 'Usage', users: 'Users', account: 'My Account', domains: 'Domains', proxies: 'Proxies', health: 'Config Health', tunnels: 'Tunnels', nodes: 'Nodes', settings: 'Settings', actions: 'Actions', backup: 'Backup & Restore', cores: 'Cores', api: 'API', personalize: 'Personalization', userpage: 'User Page',
  },
  ru: {
    dashboard: 'Панель', monitoring: 'Мониторинг', usage: 'Трафик', users: 'Пользователи', account: 'Мой аккаунт', domains: 'Домены', proxies: 'Прокси', health: 'Проверка конфигов', tunnels: 'Туннели', nodes: 'Узлы', settings: 'Настройки', actions: 'Действия', backup: 'Резервная копия', cores: 'Ядра', api: 'API', personalize: 'Персонализация', userpage: 'Страница пользователя',
  },
  zh: {
    dashboard: '仪表板', monitoring: '监控', usage: '用量', users: '用户', account: '我的账户', domains: '域名', proxies: '代理', health: '配置健康', tunnels: '隧道', nodes: '节点', settings: '设置', actions: '操作', backup: '备份与恢复', cores: '内核', api: 'API', personalize: '个性化', userpage: '用户页面',
  },
};
function installStyles() {
  if (document.getElementById('ws-router-style')) return;
  const st = document.createElement('style');
  st.id = 'ws-router-style';
  st.textContent = `
    /* the top strip shows a page is on its way in; the shell does not move */
    #ws-progress {
      position: fixed; inset-block-start: 0; inset-inline: 0; height: 2px;
      z-index: 9999; pointer-events: none; opacity: 0;
      transition: opacity .18s ease; overflow: hidden;
    }
    #ws-progress.on { opacity: 1; }
    #ws-progress.on::after {
      content: ""; display: block; height: 100%; width: 38%;
      background: linear-gradient(90deg, transparent, #4318FF 45%, #868CFF 75%, transparent);
      animation: ws-progress-run .9s ease-in-out infinite;
    }
    @keyframes ws-progress-run {
      from { transform: translateX(-120%); }
      to   { transform: translateX(320%); }
    }
    #ws-page { transition: opacity .16s ease, transform .16s ease; }
    #ws-page.ws-leaving { opacity: 0; transform: translateY(8px); }
    #ws-page.ws-entering { opacity: 0; transform: translateY(-8px); }
    /* a page that is still downloading shows this inside the content area, so
       a slow network never looks like a frozen panel; the shell stays put */
    #ws-loader {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 14px; min-height: 56vh; padding: 24px;
      color: var(--text-secondary, #9aa3b2); font-size: 13px; letter-spacing: .2px;
      animation: ws-loader-in .2s ease both;
    }
    .ws-loader-mark { position: relative; width: 56px; height: 56px; display: grid; place-items: center; }
    .ws-loader-mark .alive-icon { width: 54px; height: 54px; }
    .ws-loader-bar { width: 132px; height: 3px; border-radius: 999px; overflow: hidden; background: rgba(134, 140, 255, .18); }
    .ws-loader-bar::after {
      content: ""; display: block; height: 100%; width: 40%; border-radius: inherit;
      background: linear-gradient(90deg, transparent, var(--primary-blue, #4318FF), transparent);
      animation: ws-loader-run 1.1s ease-in-out infinite;
    }
    @keyframes ws-loader-pulse { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
    @keyframes ws-loader-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes ws-loader-run {
      from { transform: translateX(-120%); }
      to   { transform: translateX(320%); }
    }
    @media (prefers-reduced-motion: reduce) {
      #ws-page, #ws-page.ws-leaving, #ws-page.ws-entering { transition: none; transform: none; opacity: 1; }
      #ws-progress.on::after { animation: none; width: 100%; opacity: .5; }
      #ws-loader, .ws-loader-mark svg { animation: none; }
      #ws-loader .alive-icon .gl-hex, #ws-loader .alive-icon .gl-core, #ws-loader .alive-icon .gl-w path { animation: none; }
      #ws-loader .alive-icon .gl-bar { display: none; }
      .ws-loader-bar::after { animation: none; width: 100%; }
    }
  `;
  document.head.appendChild(st);
}

const LOADER_MARKUP = `
  <div class="ws-loader-mark" aria-hidden="true">
    <div class="alive-icon">
      <svg class="gl" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <polygon class="gl-hex out" points="50,6 88,28 88,72 50,94 12,72 12,28"></polygon>
        <polygon class="gl-hex mid" points="50,16 79,33 79,67 50,84 21,67 21,33"></polygon>
        <polygon class="gl-core" points="50,24 72,37 72,63 50,76 28,63 28,37"></polygon>
        <g class="gl-w">
          <path class="c" d="M38 44 L44 58 L50 49 L56 58 L62 44"></path>
          <path class="m" d="M38 44 L44 58 L50 49 L56 58 L62 44"></path>
          <path class="w" d="M38 44 L44 58 L50 49 L56 58 L62 44"></path>
        </g>
        <rect class="gl-bar b1" x="30" y="42" width="40" height="3"></rect>
        <rect class="gl-bar b2" x="30" y="57" width="40" height="3"></rect>
      </svg>
    </div>
  </div>
  <div class="ws-loader-bar" aria-hidden="true"></div>
  <span>${LOADER_TEXT[currentLang()]}</span>`;

function missingMarkup(path: string) {
  const t = MISSING_TEXT[currentLang()];
  const safe = path.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return `
  <div class="ws-missing" role="alert" dir="${currentLang() === 'fa' ? 'rtl' : 'ltr'}"
       style="max-width:560px;margin:12vh auto 0;padding:22px 24px;border-radius:16px;
              border:1px solid rgba(245,158,11,.35);background:rgba(245,158,11,.07);text-align:center">
    <div style="font-size:15px;font-weight:600;margin-block-end:8px;color:var(--text-main,#e5e7eb)">${t.title}</div>
    <div style="font-size:13px;color:var(--text-muted,#8b92a5);margin-block-end:10px">${t.body}</div>
    <code style="display:block;direction:ltr;text-align:center;font-size:12px;color:var(--text-main,#e5e7eb);overflow-wrap:anywhere;margin-block-end:14px">${safe}</code>
    <button type="button" data-ws-retry style="cursor:pointer;border:1px solid var(--border-color,#2d3748);
            background:var(--bg-card,#151a2a);color:var(--text-main,#e5e7eb);border-radius:10px;
            padding:8px 16px;font-size:13px">${t.retry}</button>
  </div>`;
}

function installProgress() {
  let el = document.getElementById('ws-progress');
  if (!el) {
    el = document.createElement('div');
    el.id = 'ws-progress';
    document.body.appendChild(el);
  }
  const bar = el;
  return (on: boolean) => { bar.classList.toggle('on', on); };
}

export default function App() {
  useEffect(() => {
    const root = document.getElementById('ws-root')!;
    const router: { key: PageKey | null; scope: PageScope | null; token: number } = {
      key: null,
      scope: null,
      token: 0,
    };
    let gone = false;

    installStyles();
    const bar = installProgress();

    function teardown() {
      const s = router.scope;
      if (s) {
        s.timers.forEach((id) => window.clearInterval(id));
        s.timeouts.forEach((id) => window.clearTimeout(id));
        s.listeners.forEach((l) => {
          try { l.target.removeEventListener(l.type, l.fn, l.opts); } catch { /* ignore */ }
        });
        s.ready.length = 0;
        // page scripts move popups to <body> (so they can sit above the shell)
        // and may lock page scroll; leaving the page has to take both back or
        // the next page shows the previous one's floating bits
        Array.from(document.body.children).forEach((el) => {
          if (!s.bodyNodes.has(el)) el.remove();
        });
        document.body.style.overflow = s.bodyOverflow;
      }
      router.scope = null;
      destroyCharts();
    }

    /** Nothing else owns #ws-page, so a rendered page that turns empty means
     *  something outside the router wiped it: draw it once more instead of
     *  leaving the visitor in front of an empty frame. */
    let watchdog = 0;
    let watchTries = 0;
    function watchEmpty(key: PageKey) {
      window.clearTimeout(watchdog);
      watchdog = window.setTimeout(() => {
        if (gone || router.key !== key || watchTries >= 2) return;
        const el = root.querySelector('#ws-page') as HTMLElement | null;
        if (!el || el.childElementCount > 0) return;
        watchTries += 1;
        void renderPage(key, true);
      }, 1500);
    }

    /** Runs the page script in global scope (its markup calls showLogs() and
     *  friends through inline onclick) while recording everything it leaves
     *  running, so leaving the page stops it. */
    function runPage(live: string, markup: string) {
      const scope: PageScope = { timers: new Set(), timeouts: new Set(), listeners: [], ready: [], bodyNodes: new Set(Array.from(document.body.children)), bodyOverflow: document.body.style.overflow };
      router.scope = scope;
      const w = window as any;
      const setI = w.setInterval;
      const setT = w.setTimeout;
      const docAdd = document.addEventListener;
      const winAdd = w.addEventListener;

      w.setInterval = function (fn: any, ms?: number, ...args: any[]) {
        const id = setI.call(window, fn, ms, ...args);
        scope.timers.add(id);
        return id;
      };
      w.setTimeout = function (fn: any, ms?: number, ...args: any[]) {
        const id = setT.call(window, fn, ms, ...args);
        scope.timeouts.add(id);
        return id;
      };
      (document as any).addEventListener = function (type: string, fn: any, opts?: any) {
        // the document is long loaded; the page's boot handlers are called
        // below instead of re-firing DOMContentLoaded, which would boot the
        // shell's own handlers a second time
        if (type === 'DOMContentLoaded') { scope.ready.push(fn); return; }
        scope.listeners.push({ target: document, type, fn, opts });
        return docAdd.call(document, type, fn, opts);
      };
      w.addEventListener = function (type: string, fn: any, opts?: any) {
        if (type === 'DOMContentLoaded') { scope.ready.push(fn); return; }
        scope.listeners.push({ target: window, type, fn, opts });
        return winAdd.call(window, type, fn, opts);
      };

      try {
        const names = pageExports(live, markup);
        const tail = names.length
          ? '\n;return {' + names.map((n) => JSON.stringify(n) + ": typeof " + n + " !== 'undefined' ? " + n + ' : undefined').join(',') + '};'
          : '';
        const exported = new Function(live + tail).call(window) || {};
        Object.keys(exported).forEach((name) => {
          if (exported[name] === undefined) return;
          // window.top, window.self and friends are read-only accessors: a page
          // that happens to use the same name as a local must not crash here
          const desc = Object.getOwnPropertyDescriptor(window, name);
          if (desc && !desc.writable && !desc.set) return;
          try { w[name] = exported[name]; } catch { /* a name the browser owns */ }
        });
      } finally {
        w.setInterval = setI;
        w.setTimeout = setT;
        (document as any).addEventListener = docAdd;
        w.addEventListener = winAdd;
      }

      const boot = new Event('DOMContentLoaded');
      scope.ready.forEach((fn) => {
        try { fn.call(document, boot); } catch (e) { console.warn('page init', e); }
      });
    }

    // the shell template (sidebar, profile menu, header) ships with Persian
    // labels; rewrite them from the per-language dictionaries so every ported
    // page stays fully translated after a language switch
    const CHROME_STRINGS: Record<Lang, Record<string, string>> = {
      fa: {},
      en: {
        'نمای کلی': 'Overview', 'داشبورد': 'Dashboard', 'مانیتورینگ': 'Monitoring', 'مصرف': 'Usage',
        'دسترسی‌ها': 'Access', 'کاربران': 'Users', 'ادمین ها': 'Admins', 'حساب من': 'My Account',
        'شبکه': 'Network', 'دامنه‌ها': 'Domains', 'پروکسی‌ها': 'Proxies', 'سلامت کانفیگ‌ها': 'Config Health',
        'تانل': 'Tunnel', 'نودها': 'Nodes', 'تنظیمات': 'Settings', 'عملیات': 'Actions',
        'پشتیبان‌گیری': 'Backup', 'هسته‌ها': 'Cores', 'API': 'API', 'شخصی‌سازی': 'Personalize',
        'صفحهٔ کاربر': 'User Page', 'منوی کناری دستی': 'Manual Sidebar', 'چیدمان صفحه': 'Page Layout',
        'زبان': 'Language', 'خروج از حساب': 'Sign Out', 'روشن': 'On', 'خاموش': 'Off',
        'راست‌چین': 'RTL', 'چپ‌چین': 'LTR', 'ساده': 'Simple', 'پیشرفته': 'Advanced',
        'حالت ساده یا پیشرفته': 'Simple or advanced mode',
      },
      ru: {
        'نمای کلی': 'Обзор', 'داشبورد': 'Панель', 'مانیتورینگ': 'Мониторинг', 'مصرف': 'Трафик',
        'دسترسی‌ها': 'Доступ', 'کاربران': 'Пользователи', 'ادمین ها': 'Админы', 'حساب من': 'Мой аккаунт',
        'شبکه': 'Сеть', 'دامنه‌ها': 'Домены', 'پروکسی‌ها': 'Прокси', 'سلامت کانفیگ‌ها': 'Здоровье конфигов',
        'تانل': 'Туннель', 'نودها': 'Ноды', 'تنظیمات': 'Настройки', 'عملیات': 'Действия',
        'پشتیبان‌گیری': 'Резервные копии', 'هسته‌ها': 'Ядра', 'API': 'API', 'شخصی‌سازی': 'Персонализация',
        'صفحهٔ کاربر': 'Страница пользователя', 'منوی کناری دستی': 'Ручная панель', 'چیدمان صفحه': 'Раскладка',
        'زبان': 'Язык', 'خروج از حساب': 'Выйти', 'روشن': 'Вкл', 'خاموش': 'Выкл',
        'راست‌چین': 'RTL', 'چپ‌چین': 'LTR', 'ساده': 'Простой', 'پیشرفته': 'Расширенный',
        'حالت ساده یا پیشرفته': 'Простой или расширенный режим',
      },
      zh: {
        'نمای کلی': '总览', 'داشبورد': '仪表板', 'مانیتورینگ': '监控', 'مصرف': '用量',
        'دسترسی‌ها': '访问权限', 'کاربران': '用户', 'ادمین ها': '管理员', 'حساب من': '我的账户',
        'شبکه': '网络', 'دامنه‌ها': '域名', 'پروکسی‌ها': '代理', 'سلامت کانفیگ‌ها': '配置健康',
        'تانل': '隧道', 'نودها': '节点', 'تنظیمات': '设置', 'عملیات': '操作',
        'پشتیبان‌گیری': '备份', 'هسته‌ها': '内核', 'API': 'API', 'شخصی‌سازی': '个性化',
        'صفحهٔ کاربر': '用户页面', 'منوی کناری دستی': '手动侧边栏', 'چیدمان صفحه': '页面布局',
        'زبان': '语言', 'خروج از حساب': '退出登录', 'روشن': '开', 'خاموش': '关',
        'راست‌چین': 'RTL', 'چپ‌چین': 'LTR', 'ساده': '简单', 'پیشرفته': '高级',
        'حالت ساده یا پیشرفته': '简单或高级模式',
      },
    };

    /** Labels for chrome strings shipped as one language's text: the key is
     *  whatever is on screen (the Persian source or any translation), the value
     *  is the current language, so a switch in either direction lands right. */
    function chromeMap(lang: Lang): Record<string, string> | null {
      const table = lang === 'fa' ? null : CHROME_STRINGS[lang];
      if (lang !== 'fa' && !table) return null;
      const out: Record<string, string> = {};
      for (const l of ['en', 'ru', 'zh'] as const) {
        for (const [fa, tr] of Object.entries(CHROME_STRINGS[l])) {
          const to = table ? table[fa] : fa;
          if (!to) continue;
          out[fa] = to;
          out[tr] = to;
        }
      }
      return out;
    }

    function translateChrome() {
      const lang = currentLang();
      const dic = chromeMap(lang);
      if (!dic) return;
      const swap = (el: Element) => {
        const key = (el.textContent || '').trim();
        if (dic[key]) el.textContent = dic[key];
      };
      document.querySelectorAll('.nav-text').forEach(swap);
      // the simple/advanced pill in the header is drawn from the shell's own
      // text, so it is swapped here like the menu labels
      const modeSpan = document.querySelector('#wsModePill span');
      if (modeSpan) swap(modeSpan);
      const modeBtn = document.getElementById('wsModePill');
      if (modeBtn) {
        const key = (modeBtn.getAttribute('title') || '').trim();
        if (dic[key]) modeBtn.setAttribute('title', dic[key]);
      }
      document.querySelectorAll('.ws-prof-item span:not(.ws-prof-state)').forEach(swap);
      document.querySelectorAll('.ws-prof-state').forEach(swap);
      const loader = document.querySelector('#ws-loader span:last-of-type');
      if (loader && LOADER_TEXT[currentLang()]) loader.textContent = LOADER_TEXT[currentLang()];
      document.querySelectorAll('.ws-prof-item').forEach((el) => {
        Array.from(el.childNodes).forEach((n) => {
          if (n.nodeType === Node.TEXT_NODE) {
            const key = (n.textContent || '').trim();
            if (dic[key]) n.textContent = (n.textContent || '').replace(key, dic[key]);
          }
        });
      });
      document.querySelectorAll('.nav-item-header').forEach((h) => {
        Array.from(h.childNodes).forEach((n) => {
          if (n.nodeType === Node.TEXT_NODE) {
            const key = (n.textContent || '').trim();
            if (dic[key]) n.textContent = (n.textContent || '').replace(key, dic[key]);
          }
        });
      });
      const w = window as any;
      if (typeof w.WS_PROF_ON !== 'undefined') {
        w.WS_PROF_ON = dic['روشن'] || 'روشن';
        w.WS_PROF_OFF = dic['خاموش'] || 'خاموش';
        w.WS_DIR_RTL = dic['راست‌چین'] || 'راست‌چین';
        w.WS_DIR_LTR = dic['چپ‌چین'] || 'چپ‌چین';
      }
    }

    function syncChrome(key: PageKey) {
      const def = PAGES[key];
      const lang = currentLang();
      // the language's own direction, separate from the layout direction: a
      // panel can be laid out left to right and still hold right-to-left text
      document.documentElement.lang = lang;
      document.documentElement.setAttribute('data-lang-dir', lang === 'fa' ? 'rtl' : 'ltr');
      const title = (TITLE_TEXT[lang] && TITLE_TEXT[lang][key]) || def.title;

      const titleEl = document.querySelector('.header-title');
      if (titleEl) titleEl.textContent = title;
      document.title = (lang === 'fa' ? 'واتاشی — ' : 'Watashi — ') + title;
      translateChrome();
      const links = Array.from(document.querySelectorAll('a.nav-item')) as HTMLAnchorElement[];
      links.forEach((a) => a.classList.toggle('active', def.links.indexOf(a.getAttribute('href') || '') !== -1));
      const active = links.find((a) => a.classList.contains('active'));
      document.querySelectorAll('.nav-item-header').forEach((h) => h.classList.remove('active'));
      if (active) {
        const group = active.closest('.nav-item-group');
        if (group) {
          // watashi v12.3.5xdev: the rail is an accordion. opening the group of
          // the page being entered has to shut the group that was open, or the
          // page lands with two lists standing open.
          document.querySelectorAll('.nav-item-group').forEach((g) => {
            if (g !== group) g.classList.remove('open');
          });
          group.classList.add('open');
          const head = group.querySelector('.nav-item-header');
          if (head) head.classList.add('active');
        }
      }
    }

    async function renderPage(key: PageKey, force = false) {
      const container = document.getElementById('ws-page');
      if (!container) return;
      if (router.key === key && !force) { syncChrome(key); return; }
      const token = ++router.token;
      const startedAt = performance.now();
      let loaderShownAt = 0;
      let loaderTimer = 0;
      bar(true);
      if (router.key) {
        container.classList.add('ws-leaving');
        await wait(150);
        if (token !== router.token || gone) return;
      }
      teardown();
      container.classList.remove('ws-leaving');
      container.innerHTML = '';
      // fast, cached pages finish before the loader would appear; a slow one
      // gets it after a short delay so nothing flashes on quick hops
      loaderTimer = window.setTimeout(() => {
        if (token !== router.token || gone) return;
        container.innerHTML = '<div id="ws-loader" role="status" aria-live="polite">' + LOADER_MARKUP + '</div>';
        loaderShownAt = performance.now();
      }, LOADER_DELAY);
      const hideLoader = async () => {
        window.clearTimeout(loaderTimer);
        if (!loaderShownAt) return;
        const left = LOADER_MIN - (performance.now() - loaderShownAt);
        if (left > 0) await wait(left);
      };
      if (key === 'monitoring' || key === 'usage') {
        await Promise.all([loadChartJs(), ensureApiStub()]);
      } else {
        await ensureApiStub();
      }
      const lang = currentLang();
      const fragPath = langPath(PAGES[key].fragment, lang);
      const [frag, live] = await Promise.all([text(fragPath), text(langPath(PAGES[key].live, lang))]);
      await hideLoader();
      if (token !== router.token || gone) return;
      if (!frag.trim()) {
        // the fragment never arrived: say so instead of leaving a blank frame
        container.classList.add('ws-entering');
        container.innerHTML = missingMarkup(fragPath);
        router.key = null;
        requestAnimationFrame(() => { if (!gone) container.classList.remove('ws-entering'); });
        bar(false);
        return;
      }
      container.classList.add('ws-entering');
      container.innerHTML = frag;
      router.key = key;
      syncChrome(key);
      container.scrollTop = 0;
      // scheduled before the page script runs: a script that throws must not
      // leave the page at the entering opacity, which reads as a blank frame
      requestAnimationFrame(() => { if (!gone) container.classList.remove('ws-entering'); });
      try { runPage(live, frag); } catch (err) { console.warn('page script', err); }
      const main = root.querySelector('.main-content') as HTMLElement | null;
      if (main) main.scrollTop = 0;
      window.scrollTo(0, 0);
      // keep the strip long enough to be seen, then let it go
      const left = 380 - (performance.now() - startedAt);
      if (left > 0) await wait(left);
      if (token === router.token) bar(false);
      if (token === router.token) watchEmpty(key);
    }

    /** On a phone the menu is a drawer; a full page load used to close it, so
     *  a route changed from inside the drawer has to close it here. */
    function closeDrawer() {
      const sb = document.getElementById('sidebar');
      const ov = document.getElementById('overlay');
      if (!sb || !sb.classList.contains('active')) return;
      sb.classList.remove('active');
      sb.classList.remove('expanded');
      if (ov) ov.classList.remove('active');
    }

    function go(hash: string) {
      if (location.hash !== hash) history.pushState(null, '', hash);
      closeDrawer();
      watchTries = 0;
      const key = ROUTES[hash];
      if (key) void renderPage(key);
    }

    const onClick = (ev: MouseEvent) => {
      const target = ev.target as Element | null;
      const retry = target && target.closest ? target.closest('[data-ws-retry]') : null;
      if (retry) {
        ev.preventDefault();
        textCache.clear();
        void renderPage(ROUTES[location.hash] || 'dashboard', true);
        return;
      }
      const a = target && target.closest ? (target.closest('a') as HTMLAnchorElement | null) : null;
      if (!a || !root.contains(a)) return;
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      // menu links are routes; pages that are not ported yet do nothing
      ev.preventDefault();
      const key = ROUTES[href];
      if (key) go(href);
    };

    const onLocation = () => {
      const key = ROUTES[location.hash];
      if (key) { watchTries = 0; void renderPage(key); }
    };
    (window as any).__wsReturnHash = location.hash || '#dashboard';
    // the shell's language picker calls this to re-render the current page in
    // the newly chosen language (the hash itself did not change)
    (window as any).__wsRerender = () => {
      const key = ROUTES[location.hash];
      if (key) { watchTries = 0; void renderPage(key, true); }
    };

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onLocation);
    window.addEventListener('hashchange', onLocation);

    // the manual-rail toggle and its pinned state are wired inside
    // watashi-shell.js now — the SPA must not bind a second handler to the
    // same button (the two used to fight over `expanded` on every click).

    (async () => {
      const initial: PageKey = ROUTES[location.hash] || (document.body.dataset.page === 'monitoring' ? 'monitoring' : 'dashboard');
      const [shell, shellJs, ui, selectJs] = await Promise.all([
        text('panel/shell.html'),
        text('panel/js/watashi-shell.js'),
        text('panel/js/watashi-ui.js'),
        text('panel/js/ws-select.js'),
      ]);
      if (gone) return;

      // panel order: sidebar, then main (header + the page box). The page
      // fragments are the inside of .dashboard-body, which becomes #ws-page.
      const asideEnd = shell.indexOf('</aside>') + '</aside>'.length;
      const sidebarHtml = shell.slice(0, asideEnd);
      const headerHtml = shell
        .slice(shell.indexOf('<div class="sidebar-toggle"'))
        .replace('<div class="dashboard-body">', '<div class="dashboard-body" id="ws-page">');
      root.innerHTML = sidebarHtml + '<main class="main-content">' + headerHtml + '</div></main>';

      // the panel template defines these globals before its shell script runs
      const w = window as any;
      w.WS_PROF_ON = 'روشن';
      w.WS_PROF_OFF = 'خاموش';
      w.WS_DIR_RTL = 'راست‌چین';
      w.WS_DIR_LTR = 'چپ‌چین';
      w.wsDemoTick = demoStats;

      // the shell's own scripts run once and stay for the whole session; the
      // page scripts are a different matter and are stopped on every switch
      for (const code of [shellJs, ui, selectJs]) {
        try { new Function(code).call(window); } catch (e) { console.warn('panel script', e); }
      }

      if (!ROUTES[location.hash]) history.replaceState(null, '', '#' + initial);
      await renderPage(initial);
      if (gone) return;

      // boot the shell exactly once: inside the SPA the document is already
      // loaded, so its DOMContentLoaded handlers would never run otherwise
      const boot = new Event('DOMContentLoaded');
      document.dispatchEvent(boot);
      window.dispatchEvent(boot);
    })();

    return () => {
      gone = true;
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onLocation);
      window.removeEventListener('hashchange', onLocation);
      teardown();
    };
  }, []);

  return <div id="ws-root" />;
}
