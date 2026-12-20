import { useEffect } from 'react';

type PageKey = 'dashboard' | 'monitoring' | 'usage' | 'users' | 'admins' | 'account' | 'domains' | 'proxies' | 'health' | 'tunnels' | 'nodes' | 'settings' | 'actions' | 'backup' | 'cores' | 'api' | 'personalize' | 'userpage' | 'bot' | 'quicksetup' | 'inbounds' | 'outbounds' | 'routing';

interface PageDef {
  fragment: string;
  live: string;
  title: string;
  /** menu hrefs that belong to this page */
  links: string[];
}

const LANGS = ['fa', 'en', 'ru', 'zh'] as const;
type Lang = (typeof LANGS)[number];

let serverLang: Lang | null = null;

function currentLang(): Lang {
  try {
    const saved = localStorage.getItem('watashi-lang') as Lang | null;
    if (saved && LANGS.includes(saved)) return saved;
  } catch { /* keep for this view only */ }
  // no local choice yet: the panel's own language wins, so a panel set to
  // English does not open in Persian on a fresh browser. The cookie and the
  // page language are known before the shell answer arrives, so the very
  // first loader already speaks the panel's language.
  if (serverLang) return serverLang;
  try {
    const m = document.cookie.match(/(?:^|;\s*)watashi_lang=([a-z]{2})/i);
    if (m && LANGS.includes(m[1].toLowerCase() as Lang)) return m[1].toLowerCase() as Lang;
  } catch { /* keep for this view only */ }
  try {
    const html = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase() as Lang;
    if (LANGS.includes(html)) return html;
  } catch { /* keep for this view only */ }
  return 'fa';
}

/** Fragment paths are suffixed per language (fa is the unsuffixed default). */
function langPath(path: string, lang: Lang): string {
  if (lang === 'fa') return path;
  if (path.includes('-live.')) return path.replace('-live.', `-${lang}-live.`);
  return path.replace(/\.html$/, `-${lang}.html`);
}

/** The address the panel serves this build from (…/admin/), or '' when the
 *  build was opened on its own with no panel behind it. */
const PANEL_BASE = (() => {
  const at = location.pathname.indexOf('/admin');
  if (at < 0) return '';
  const base = location.pathname.slice(0, at + 6);
  return base.endsWith('/') ? base : base + '/';
})();

/** One page as this server renders it right now. */
interface RealPage {
  html: string;
  path: string;
  scripts: string[];
  srcs: string[];
  links: string[];
  styles: string[];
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
  bot: { fragment: 'panel/bot.html', live: 'panel/bot-live.js', title: 'ربات تلگرام', links: ['#bot'] },
  quicksetup: { fragment: 'panel/quicksetup.html', live: 'panel/quicksetup-live.js', title: 'راه‌اندازی سریع', links: ['#quicksetup'] },
  inbounds: { fragment: 'panel/inbounds.html', live: 'panel/inbounds-live.js', title: 'اینباندها', links: ['#inbounds'] },
  outbounds: { fragment: 'panel/outbounds.html', live: 'panel/outbounds-live.js', title: 'اوتباندها', links: ['#outbounds'] },
  routing: { fragment: 'panel/routing.html', live: 'panel/routing-live.js', title: 'مسیریابی', links: ['#routing'] },
};

/** Menu links that map to a page ported into the SPA. Everything else inert. */
const ROUTES: Record<string, PageKey> = { '#dashboard': 'dashboard', '#monitoring': 'monitoring', '#usage': 'usage', '#users': 'users', '#admins': 'admins', '#account': 'account', '#domains': 'domains', '#proxies': 'proxies', '#health': 'health', '#tunnel': 'tunnels', '#tunnels': 'tunnels', '#nodes': 'nodes', '#settings': 'settings', '#actions': 'actions', '#backup': 'backup', '#cores': 'cores', '#api': 'api', '#personalize': 'personalize', '#userpage': 'userpage', '#bot': 'bot', '#quicksetup': 'quicksetup', '#inbounds': 'inbounds', '#outbounds': 'outbounds', '#routing': 'routing' };

interface PageScope {
  timers: Set<number>;
  timeouts: Set<number>;
  listeners: { target: EventTarget; type: string; fn: any; opts?: any }[];
  ready: ((this: Document, ev: Event) => void)[];
  load: ((this: Window, ev: Event) => void)[];
  bodyNodes: Set<Element>;
  bodyOverflow: string;
}

/** Names a page script declares at top level. A page is run inside a function
 *  scope so visiting it twice cannot collide with the first visit's
 *  declarations (the monitoring page declares `class DeviceTable`); the names
 *  its markup calls from inline onclick attributes are put back on window. */
function pageExports(code: string, markup: string) {
  const all = new Set<string>();
  const found: Array<{ name: string; indent: number }> = [];
  const re = /^[ \t]*(?:var|let|const|function|class)\s+([A-Za-z_$][A-Za-z0-9_$]*)/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    all.add(m[1]);
    found.push({ name: m[1], indent: (m[0].match(/^[ \t]*/) || [''])[0].length });
  }
  // scripts are often indented inside the template: the shallowest
  // declarations are the script's top level, whatever their column is
  const minIndent = found.reduce((min, d) => Math.min(min, d.indent), Infinity);
  const top = new Set(found.filter((d) => d.indent === minIndent).map((d) => d.name));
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

/** A panel answer that is really the sign in page: the session ended while the
 *  page was open, and the server sent the fetch to the login form. */
function isLoginAnswer(url: string, html: string) {
  try {
    const path = new URL(url, location.href).pathname;
    if (/(^|\/)login\/?$/i.test(path)) return true;
  } catch { /* a path we cannot parse falls through to the markup check */ }
  return html.includes('id="lg-pw"') || html.includes('name="password_textbox"') || html.includes('id="lg-go"');
}

let loginHop = false;

/** Send the tab to the panel's own sign in page (with its next= so the admin
 *  lands back on the page they asked for), instead of drawing the failed page. */
function hopToLogin(url: string) {
  if (loginHop) return;
  loginHop = true;
  try { location.href = new URL(url, location.href).href; } catch { location.href = url; }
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
  // a panel behind this build serves the real pages: nothing is made up here,
  // whatever the host looks like
  if (PANEL_BASE) return false;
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
      /* the Telegram bot page: the preview has no bot behind it, so the
         connection and every action answer a small demo */
      if (url.includes('bot/state')) {
        return JSON.stringify({ ok: true, url: 'https://bot.example.com', token_set: true, token_hint: 'a1b2…9f0e' });
      }
      if (url.includes('bot/status') || url.includes('bot/test')) {
        return JSON.stringify({ ok: true, msg: 'Connected.', obj: {
          bot: { id: 7000000000, username: 'watashi_demo_bot', first_name: 'Watashi Bot' },
          version: '1.0.0', time: '2026-12-16 10:20:00',
          counts: { users: 248, panels: 4, products: 12, services: 63 },
        } });
      }
      if (url.includes('bot/panels')) {
        return JSON.stringify({ ok: true, msg: '', obj: { panels: [
          { id: 1, name_panel: 'Germany', type: 'watashi', url_panel: 'https://de.example.com/AbCdEf123456/admin/', status: 'active', api_key_hint: '3f7c…b2a7' },
          { id: 2, name_panel: 'Marzban', type: 'marzban', url_panel: 'https://mz.example.com', status: 'active', api_key_hint: '91de…44c1' },
        ] } });
      }
      if (url.includes('bot/users')) {
        return JSON.stringify({ ok: true, msg: '', obj: { total: 248, users: [
          { id: 1, username: 'sara', number: '989121112233', Balance: '150000', User_Status: 'active' },
          { id: 2, username: 'reza', number: '989351112244', Balance: '0', User_Status: 'blocked' },
        ] } });
      }
      if (url.includes('bot/save')) {
        return JSON.stringify({ ok: true, msg: 'Saved.', url: 'https://bot.example.com', token_set: true, token_hint: 'a1b2…9f0e' });
      }
      if (url.includes('bot/disconnect')) {
        return JSON.stringify({ ok: true, msg: 'Disconnected.', url: '', token_set: false, token_hint: '' });
      }
      if (url.includes('bot/send')) {
        return JSON.stringify({ ok: true, msg: 'The message was sent.', obj: {} });
      }
      if (url.includes('bot/install-status')) {
        return JSON.stringify({ ok: true, local: {
          installed: true, running: true, dir: '/opt/watashi-manager/watashi-bot', port: 8089,
        }, state: { ok: true, url: '', token_set: false, token_hint: '' } });
      }
      if (url.includes('bot/install')) {
        return JSON.stringify({ ok: true, msg: 'Installed and connected.', local: {
          installed: true, running: true, dir: '/opt/watashi-manager/watashi-bot', port: 8089,
        }, state: { ok: true, url: 'https://bot.example.com', token_set: true, token_hint: 'a1b2…9f0e' } });
      }
      if (url.includes('bot/uninstall')) {
        return JSON.stringify({ ok: true, msg: 'Removed.', local: {
          installed: false, running: false, dir: '/opt/watashi-manager/watashi-bot', port: 8089,
        }, state: { ok: true, url: 'https://bot.example.com', token_set: true, token_hint: 'a1b2…9f0e' } });
      }
      if (url.includes('bot/action')) {
        let req: any = {};
        try { req = JSON.parse(String((init && init.body) || '{}')); } catch { req = {}; }
        const action = req.action || '';
        const done = JSON.stringify({ status: true, msg: 'Done', obj: {} });
        if (action === 'status') {
          return JSON.stringify({ status: true, msg: 'ok', obj: {
            bot: { id: 7000000000, username: 'watashi_demo_bot', first_name: 'Watashi Bot' },
            version: '1.0.0', time: '2026-12-16 10:20:00',
            counts: { users: 248, panels: 2, products: 2, services: 63, payments_pending: 3, discounts: 1, admins: 2 },
          } });
        }
        if (action === 'users') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { total: 2, has_more: false, users: [
            { id: 1, username: 'sara', number: '989121112233', Balance: '150000', User_Status: 'active' },
            { id: 2, username: 'reza', number: '989351112244', Balance: '0', User_Status: 'block' },
          ] } });
        }
        if (action === 'user') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { user: {
            id: Number(req.id) || 1, username: 'sara', number: '989121112233', Balance: '150000', User_Status: 'active',
            agent: 'f', register: '2026-11-02 08:00:00', affiliatescount: 4, verify: '1', cardpayment: '1',
            expire: '', maxbuyagent: '0', orders: 3,
          } } });
        }
        if (action === 'panels') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { panels: [
            { id: 1, name_panel: 'Germany', type: 'watashi', url_panel: 'https://de.example.com/AbCdEf123456/admin/', status: 'active', api_key_hint: '3f7c…b2a7' },
            { id: 2, name_panel: 'Marzban', type: 'marzban', url_panel: 'https://mz.example.com', status: 'active', api_key_hint: '91de…44c1' },
          ] } });
        }
        if (action === 'services') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { total: 2, columns: ['id', 'username', 'name_product', 'Service_location', 'Service_time', 'expire'], services: [
            { id: 501, username: 'sara', name_product: '30 days · 50 GB', Service_location: 'Germany', Service_time: '30', expire: '2027-01-15' },
            { id: 502, username: 'reza', name_product: '90 days · 200 GB', Service_location: 'Netherlands', Service_time: '90', expire: '2027-03-18' },
          ] } });
        }
        if (action === 'cancel_services') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { total: 1, items: [
            { id: 12, username: 'reza', name_product: '90 days · 200 GB', reason: 'wrong location', time: '2026-12-16 08:30:00' },
          ] } });
        }
        if (action === 'inbounds') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { inbounds: [
            { id: 1, remark: 'vless-germany', protocol: 'vless', port: 443, network: 'ws' },
            { id: 2, remark: 'trojan-nl', protocol: 'trojan', port: 8443, network: 'tcp' },
          ] } });
        }
        if (action === 'texts') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { exists: true, texts: JSON.stringify({
            start: 'Welcome to Watashi Bot', buy: 'Buy service', wallet: 'Wallet', support: 'Support',
          }, null, 2) } });
        }
        if (action === 'keyboard_get') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { keyboard: [
            [{ text: '🛒 Buy' }, { text: '👤 Account' }],
            [{ text: '🎧 Support' }],
          ] } });
        }
        if (action === 'categories') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { categories: [
            { id: 1, remark: 'vpn' }, { id: 2, remark: 'test' },
          ] } });
        }
        if (action === 'xui_list') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { rows: [
            { codepanel: 'xui-de', protocol: 'vless', setting: '{"port":443,"network":"ws"}' },
          ] } });
        }
        if (action === 'server_info') {
          return JSON.stringify({ status: true, msg: 'ok', obj: {
            install_path: '/opt/watashi-manager/watashi-bot', domain: 'bot.example.com', db_name: 'watashibot',
            php_version: '8.3.6', disk_free: 41875931136, backup_count: 3, cron_count: 6, backup_task: true,
            writable: true, config_writable: true, root: true, zip: true, shell: true, schedule: { freq: 'day', keep: 10 },
          } });
        }
        if (action === 'domains') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { domain: 'bot.example.com', sites: [
            { file: '/etc/nginx/sites-available/watashi-bot.conf', enabled: true },
          ] } });
        }
        if (action === 'backups') {
          return JSON.stringify({ status: true, msg: 'ok', obj: {
            schedule: { freq: 'day', keep: 10 },
            backups: [
              { name: 'backup-2026-12-16-030000.sql', size: 4182016, time: '2026-12-16T03:00:00' },
              { name: 'backup-2026-12-15-030000.sql', size: 4101120, time: '2026-12-15T03:00:00' },
            ],
          } });
        }
        if (action === 'backup_create') {
          return JSON.stringify({ status: true, msg: 'Backup created.', obj: { sent: !!req.send } });
        }
        if (action === 'backup_download') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { name: req.name || 'backup.sql', content: '-- Watashi Bot demo backup\nSELECT 1;\n' } });
        }
        if (action === 'crons') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { available: true, crons: [
            '* * * * * php /opt/watashi-manager/watashi-bot/cron/cron.php >/dev/null 2>&1',
            '0 3 * * * php /opt/watashi-manager/watashi-bot/cronbot/backupbot.php >/dev/null 2>&1',
          ] } });
        }
        if (action === 'products') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { products: [
            { id: 1, name_product: '30 days · 50 GB', price_product: '120000', Volume_constraint: '50', Location: 'Germany', Service_time: '30', category: 'vpn', status: 'active', agent: 'f', note: '' },
            { id: 2, name_product: '90 days · 200 GB', price_product: '320000', Volume_constraint: '200', Location: 'Netherlands', Service_time: '90', category: 'vpn', status: 'active', agent: 't', note: '' },
          ] } });
        }
        if (action === 'invoices') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { invoices: [
            { id_invoice: 1024, id_user: 1, username: 'sara', name_product: '30 days · 50 GB', price_product: '120000', Volume: '50', Service_location: 'Germany', Service_time: '30', time_sell: '2026-12-16 09:10:00' },
          ] } });
        }
        if (action === 'payments') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { total: 1, payments: [
            { id: 71, id_user: 1, id_order: 1024, time: '2026-12-16 09:12:00', price: '120000', Payment_Method: 'card', payment_Status: 'waiting', id_invoice: 1024 },
          ] } });
        }
        if (action === 'discounts') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { discounts: [
            { id: 1, code: 'WELCOME10', price: '10', limituse: '100', limitused: '14' },
          ] } });
        }
        if (action === 'settings') {
          return JSON.stringify({ status: true, msg: 'ok', obj: { settings: {
            id: 1, bot_token: '••••••••', admin_id: '7000000000', support: '@watashi_support', card_number: '6037••••••••1234',
          } } });
        }
        return done;
      }
      /* the proxies page: the preview has no config table behind it, so saving
         answers the panel's own shape instead of failing on a 404 */
      if (url.includes('proxy-admin/ws_save')) return '{"ok":true,"saved":true,"logs":[]}';
      /* the domains page: "check all" asks the panel for each domain's health;
         the preview has no DNS behind it, so the answer keeps the card the page
         was rendered with instead of a POST the static server answers with 501 */
      if (url.includes('domain/ws_health')) {
        return JSON.stringify({
          data: {
            health: {
              state: 'ok', title: 'این دامنه به همین سرور اشاره می‌کند', hint: '',
              ips: [], ip_state: 'match', behind_cdn: false, notes: [], note_tones: [],
              cert: { days: 74, issuer: "Let's Encrypt", trusted: true, self_signed: false, where: '' },
              age: 0, checked_at: 0,
            },
          },
        });
      }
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
      /* the advanced mode pages: the preview has no panel backend behind the
         switch, the API keys or the four advanced pages */
      if (url.includes('advmode/set')) {
        let req: any = {};
        try { req = JSON.parse(String((init && init.body) || '{}')); } catch { req = {}; }
        return JSON.stringify({ ok: true, mode: req.mode === 'advanced' ? 'advanced' : 'simple',
          message: 'The mode was switched.', go: '' });
      }
      if (url.includes('advkeys/list')) {
        return JSON.stringify({ ok: true, keys: [
          { id: 1, name: 'CI deploy', prefix: 'wtk_3f7c…', scopes: ['read', 'configs'], enable: true, last_used_at: '2026-12-18 09:12:00' },
          { id: 2, name: 'Old desk', prefix: 'wtk_91de…', scopes: ['read'], enable: false, last_used_at: '' },
        ] });
      }
      if (url.includes('advkeys/create')) {
        return JSON.stringify({ ok: true, token: 'wtk_demo_00000000000000000000000000000000',
          message: 'The key was created. Copy it now: it will not be shown again.' });
      }
      if (url.includes('advkeys/revoke') || url.includes('advkeys/toggle')) {
        return JSON.stringify({ ok: true, message: 'Done' });
      }
      if (url.includes('inbounds/state')) {
        return JSON.stringify({ ok: true, state: { rows: [], rev: 'demo', running: true,
          status: { state: 'ok', rejected: [], held: [], lines: [] }, log: '', applied: true,
          mode: { advanced: true, keep: true, on: true } }, error: '' });
      }
      if (url.includes('outbounds/')) {
        return JSON.stringify({ ok: true, rows: [], error: '', message: 'Done', log: '' });
      }
      if (url.includes('routing/')) {
        return JSON.stringify({ ok: true, rows: [], error: '', message: 'Done', log: '' });
      }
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
      /* no panel behind this build: a known demo endpoint is answered here, not
         sent to the static server where every poll would land as a 404 */
      return Promise.resolve(new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } }));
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
    dashboard: 'Dashboard', monitoring: 'Monitoring', usage: 'Usage', users: 'Users', admins: 'Admins', account: 'My Account', domains: 'Domains', proxies: 'Proxies', health: 'Config Health', tunnels: 'Tunnels', nodes: 'Nodes', settings: 'Settings', actions: 'Actions', backup: 'Backup & Restore', cores: 'Cores', api: 'API', personalize: 'Personalization', userpage: 'User Page', bot: 'Telegram Bot', quicksetup: 'Quick Setup', inbounds: 'Inbounds', outbounds: 'Outbounds', routing: 'Routing',
  },
  ru: {
    dashboard: 'Панель', monitoring: 'Мониторинг', usage: 'Трафик', users: 'Пользователи', admins: 'Админы', account: 'Мой аккаунт', domains: 'Домены', proxies: 'Прокси', health: 'Проверка конфигов', tunnels: 'Туннели', nodes: 'Узлы', settings: 'Настройки', actions: 'Действия', backup: 'Резервная копия', cores: 'Ядра', api: 'API', personalize: 'Персонализация', userpage: 'Страница пользователя', bot: 'Телеграм-бот', quicksetup: 'Быстрая настройка', inbounds: 'Инбаунды', outbounds: 'Аутбаунды', routing: 'Маршрутизация',
  },
  zh: {
    dashboard: '仪表板', monitoring: '监控', usage: '用量', users: '用户', admins: '管理员', account: '我的账户', domains: '域名', proxies: '代理', health: '配置健康', tunnels: '隧道', nodes: '节点', settings: '设置', actions: '操作', backup: '备份与恢复', cores: '内核', api: 'API', personalize: '个性化', userpage: '用户页面', bot: 'Telegram 机器人', quicksetup: '快速设置', inbounds: '入站', outbounds: '出站', routing: '路由',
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

function loaderMarkup() {
  const lang = currentLang();
  return `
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
  <span dir="${lang === 'fa' ? 'rtl' : 'ltr'}">${LOADER_TEXT[lang]}</span>`;
}

const FAILED_TEXT: Record<Lang, { title: string; body: string; retry: string }> = {
  fa: { title: 'این صفحه از پنل نیامد', body: 'پنل در این لحظه جواب این صفحه را نداد. داده‌ای جایگزین نمایش داده نمی‌شود، چون عدد ساختگی با عدد واقعی اشتباه می‌شود.', retry: 'تلاش دوباره' },
  en: { title: 'The panel did not send this page', body: 'The panel did not answer for this page just now. No stand-in data is shown, because a made up number reads like a real one.', retry: 'Try again' },
  ru: { title: 'Панель не прислала эту страницу', body: 'Панель сейчас не ответила на запрос этой страницы. Заменяющие данные не показываются: выдуманное число читается как настоящее.', retry: 'Повторить' },
  zh: { title: '面板没有返回此页面', body: '面板此刻没有响应此页面。这里不显示替代数据，因为编造的数字看起来和真实数字一样。', retry: '重试' },
};

/** The page on a real panel that could not be fetched: say so, never fake it. */
function failedMarkup(path: string) {
  const t = FAILED_TEXT[currentLang()];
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
    const router: { key: PageKey | null; search: string; path: string; scope: PageScope | null; token: number } = {
      key: null,
      search: '',
      path: '',
      scope: null,
      token: 0,
    };
    // a route asked for before the shell is in place (a hash change while the
    // boot is still fetching it) is kept and used once #ws-page exists
    let pending: { key: PageKey; search: string } | null = null;
    /** A page answered its own form with the next step drawn in the body (the
     *  quick setup wizard does): draw that answer once instead of asking the
     *  panel for the page again, because a fresh GET would start at step one. */
    let postedPage: { key: PageKey; html: string } | null = null;
    let gone = false;
    /** Pages already drawn once, with the moment their copy arrived. Coming
     *  back to one of them draws the kept copy at once instead of waiting for
     *  the panel to render the page again; the copy is refreshed in the
     *  background so the next visit is not older than one hop. */
    const pageCache = new Map<string, { at: number; page: RealPage }>();
    const PAGE_TTL = 30000;
    const cacheKey = (key: PageKey, search: string) => key + '|' + search + '|' + currentLang();
    const dropPage = (key: PageKey) => {
      Array.from(pageCache.keys()).forEach((k) => {
        if (k.indexOf(key + '|') === 0) pageCache.delete(k);
      });
    };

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
     *  running, so leaving the page stops it. A page that ships more than one
     *  script block passes the same scope in again. */
    function newScope(): PageScope {
      const scope: PageScope = { timers: new Set(), timeouts: new Set(), listeners: [], ready: [], load: [], bodyNodes: new Set(Array.from(document.body.children)), bodyOverflow: document.body.style.overflow };
      router.scope = scope;
      return scope;
    }

    /** `location.reload()` after a save used to throw the visitor out of the SPA
     *  and back to the dashboard on a full load; inside a page it redraws that
     *  page instead, which is what the save meant. The page also sees its own
     *  address (…/admin/monitoring-admin/), because the panel's scripts build
     *  their API base from location.pathname. */
    function pageLocation(): Location {
      const real = window.location;
      return new Proxy(real, {
        get(target, prop) {
          if (prop === 'reload') {
            return () => {
              const key = router.key;
              if (key) void renderPage(key, true);
              else target.reload();
            };
          }
          if (prop === 'pathname') return router.path || target.pathname;
          if (prop === 'search') return router.search || '';
          const value = (target as any)[prop];
          return typeof value === 'function' ? value.bind(target) : value;
        },
        set(target, prop, value) {
          try { (target as any)[prop] = value; } catch { /* a read only part of the address */ }
          return true;
        },
      }) as Location;
    }

    function runPage(live: string, markup: string, reuse?: PageScope, boot = true) {
      const scope: PageScope = reuse || newScope();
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
        // the load event already happened on this document; a page that places
        // its bar on window load would otherwise wait for it forever
        if (type === 'load') { scope.load.push(fn); return; }
        scope.listeners.push({ target: window, type, fn, opts });
        return winAdd.call(window, type, fn, opts);
      };

      try {
        const names = pageExports(live, markup);
        const tail = names.length
          ? '\n;return {' + names.map((n) => JSON.stringify(n) + ": typeof " + n + " !== 'undefined' ? " + n + ' : undefined').join(',') + '};'
          : '';
        const exported = new Function('location', live + tail).call(window, pageLocation()) || {};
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

      if (boot) bootScope(scope);
    }

    function bootScope(scope: PageScope) {
      const boot = new Event('DOMContentLoaded');
      scope.ready.forEach((fn) => {
        try { fn.call(document, boot); } catch (e) { console.warn('page init', e); }
      });
      const loaded = new Event('load');
      scope.load.forEach((fn) => {
        try { fn.call(window, loaded); } catch (e) { console.warn('page load', e); }
      });
    }

    // the shell template (sidebar, profile menu, header) ships with Persian
    // labels; rewrite them from the per-language dictionaries so every ported
    // page stays fully translated after a language switch
    const CHROME_STRINGS: Record<Lang, Record<string, string>> = {
      fa: {},
      en: {
        'نمای کلی': 'Overview', 'داشبورد': 'Dashboard', 'مانیتورینگ': 'Monitoring', 'مصرف': 'Usage',
        'دسترسی‌ها': 'Access', 'کاربران': 'Users', 'ادمین ها': 'Admins', 'ادمین‌ها': 'Admins', 'حساب من': 'My Account',
        'شبکه': 'Network', 'دامنه‌ها': 'Domains', 'پروکسی‌ها': 'Proxies', 'سلامت کانفیگ‌ها': 'Config Health',
        'تانل': 'Tunnel', 'نودها': 'Nodes', 'تنظیمات': 'Settings', 'عملیات': 'Actions',
        'پشتیبان‌گیری': 'Backup', 'هسته‌ها': 'Cores', 'API': 'API', 'شخصی‌سازی': 'Personalize',
        'صفحهٔ کاربر': 'User Page', 'منوی کناری دستی': 'Manual Sidebar', 'چیدمان صفحه': 'Page Layout',
        'زبان': 'Language', 'خروج از حساب': 'Sign Out', 'روشن': 'On', 'خاموش': 'Off',
        'راست‌چین': 'RTL', 'چپ‌چین': 'LTR', 'ساده': 'Simple', 'پیشرفته': 'Advanced',
        'حالت ساده یا پیشرفته': 'Simple or advanced mode',
        'سیستم': 'System', 'ربات تلگرام': 'Telegram Bot', 'مانیتورینگ ': 'Monitoring',
        'حالت پیشرفته': 'Advanced mode', 'اینباندها': 'Inbounds', 'اوتباندها': 'Outbounds',
        'مسیریابی': 'Routing', 'تنظیمات پیشرفته': 'Advanced settings',
      },
      ru: {
        'نمای کلی': 'Обзор', 'داشبورد': 'Панель', 'مانیتورینگ': 'Мониторинг', 'مصرف': 'Трафик',
        'دسترسی‌ها': 'Доступ', 'کاربران': 'Пользователи', 'ادمین ها': 'Админы', 'ادمین‌ها': 'Админы', 'حساب من': 'Мой аккаунт',
        'شبکه': 'Сеть', 'دامنه‌ها': 'Домены', 'پروکسی‌ها': 'Прокси', 'سلامت کانفیگ‌ها': 'Здоровье конфигов',
        'تانل': 'Туннель', 'نودها': 'Ноды', 'تنظیمات': 'Настройки', 'عملیات': 'Действия',
        'پشتیبان‌گیری': 'Резервные копии', 'هسته‌ها': 'Ядра', 'API': 'API', 'شخصی‌سازی': 'Персонализация',
        'صفحهٔ کاربر': 'Страница пользователя', 'منوی کناری دستی': 'Ручная панель', 'چیدمان صفحه': 'Раскладка',
        'زبان': 'Язык', 'خروج از حساب': 'Выйти', 'روشن': 'Вкл', 'خاموش': 'Выкл',
        'راست‌چین': 'RTL', 'چپ‌چین': 'LTR', 'ساده': 'Простой', 'پیشرفته': 'Расширенный',
        'حالت ساده یا پیشرفته': 'Простой или расширенный режим',
        'سیستم': 'Система', 'ربات تلگرام': 'Телеграм-бот',
        'حالت پیشرفته': 'Расширенный режим', 'اینباندها': 'Инбаунды', 'اوتباندها': 'Аутбаунды',
        'مسیریابی': 'Маршрутизация', 'تنظیمات پیشرفته': 'Расширенные настройки',
      },
      zh: {
        'نمای کلی': '总览', 'داشبورد': '仪表板', 'مانیتورینگ': '监控', 'مصرف': '用量',
        'دسترسی‌ها': '访问权限', 'کاربران': '用户', 'ادمین ها': '管理员', 'ادمین‌ها': '管理员', 'حساب من': '我的账户',
        'شبکه': '网络', 'دامنه‌ها': '域名', 'پروکسی‌ها': '代理', 'سلامت کانفیگ‌ها': '配置健康',
        'تانل': '隧道', 'نودها': '节点', 'تنظیمات': '设置', 'عملیات': '操作',
        'پشتیبان‌گیری': '备份', 'هسته‌ها': '内核', 'API': 'API', 'شخصی‌سازی': '个性化',
        'صفحهٔ کاربر': '用户页面', 'منوی کناری دستی': '手动侧边栏', 'چیدمان صفحه': '页面布局',
        'زبان': '语言', 'خروج از حساب': '退出登录', 'روشن': '开', 'خاموش': '关',
        'راست‌چین': 'RTL', 'چپ‌چین': 'LTR', 'ساده': '简单', 'پیشرفته': '高级',
        'حالت ساده یا پیشرفته': '简单或高级模式',
        'سیستم': '系统', 'ربات تلگرام': 'Telegram 机器人',
        'حالت پیشرفته': '高级模式', 'اینباندها': '入站', 'اوتباندها': '出站',
        'مسیریابی': '路由', 'تنظیمات پیشرفته': '高级设置',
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
      const langDir = lang === 'fa' ? 'rtl' : 'ltr';
      const chosenDir = document.documentElement.getAttribute('data-ws-dir') || 'auto';
      const nextDir = chosenDir === 'rtl' || chosenDir === 'ltr' ? chosenDir : langDir;
      if (document.documentElement.getAttribute('dir') !== nextDir) {
        document.documentElement.setAttribute('dir', nextDir);
        document.dispatchEvent(new CustomEvent('ws:dir', { detail: nextDir }));
      }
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

    /** Where each page lives on this panel. null means there is no panel behind
     *  this build (it was opened as a folder), and the saved fragments are all
     *  there is. A panel that did not answer is not remembered, so the next
     *  visit asks again instead of settling on the saved rows. */
    let panelPages: Record<string, string> | null | undefined;
    async function panelRoutes(): Promise<Record<string, string> | null> {
      if (panelPages !== undefined) return panelPages;
      if (!PANEL_BASE) {
        panelPages = null;
        return null;
      }
      try {
        const res = await fetch(PANEL_BASE + 'spa/routes.json', { cache: 'no-store', credentials: 'same-origin' });
        if (!res.ok) return null;
        const body = await res.text();
        if (isLoginAnswer(res.url, body)) { hopToLogin(res.url); return null; }
        let json: any = null;
        try { json = JSON.parse(body); } catch { json = null; }
        if (json && json.pages) {
          panelPages = json.pages as Record<string, string>;
          applyCaps(json.caps || {});
          return panelPages;
        }
      } catch { /* the panel stayed silent: retry on the next visit */ }
      return null;
    }

    /** The name, picture and menu doors of the admin who is signed in, from the
     *  panel itself: the shell markup only carries the ones from build time. */
    let shellInfo: any;
    let shellInfoWait: Promise<any> | null = null;
    async function readShellInfo(): Promise<any> {
      if (shellInfo !== undefined) return shellInfo;
      if (!shellInfoWait) {
        shellInfoWait = (async () => {
          shellInfo = null;
          if (!PANEL_BASE) return null;
          try {
            const res = await fetch(PANEL_BASE + 'spa/shell.json', { cache: 'no-store', credentials: 'same-origin' });
            if (res.ok) {
              const body = await res.text();
              if (isLoginAnswer(res.url, body)) { hopToLogin(res.url); shellInfo = null; return null; }
              try { shellInfo = JSON.parse(body); } catch { shellInfo = null; }
            }
          } catch { /* keep the shell as it came */ }
          if (shellInfo && typeof shellInfo.lang === 'string' && (LANGS as readonly string[]).includes(shellInfo.lang)) {
            serverLang = shellInfo.lang as Lang;
          }
          return shellInfo;
        })();
      }
      return shellInfoWait;
    }

    async function applyShell() {
      if (!PANEL_BASE) return;
      // the build carries a stand-in name; on a real panel it must never be
      // read as the signed-in admin, so it goes blank until the panel answers
      document.querySelectorAll('#ws-root .ws-prof-name, #ws-root .ws-prof-head-name').forEach((el) => {
        el.textContent = '…';
      });
      const seed = document.querySelector('#ws-root .ws-prof-head-note');
      if (seed) seed.textContent = '';
      try {
        const info = await readShellInfo();
        if (!info) return;
        if (typeof info.mode === 'string') advMode = info.mode === 'advanced';
        if (typeof info.can_advanced === 'boolean') advAllowed = info.can_advanced;
        applyModeChrome();
        hideForbiddenDoors();
        const curKey = hashKey(location.hash).key;
        if (curKey && advBlocked(curKey)) {
          history.replaceState(null, '', '#dashboard');
          void renderPage('dashboard', false, '');
        }
        const name = String(info.name || info.username || '');
        if (!name) return;
        document.querySelectorAll('#ws-root .ws-prof-name, #ws-root .ws-prof-head-name').forEach((el) => {
          el.textContent = name;
        });
        const note = document.querySelector('#ws-root .ws-prof-head-note');
        if (note && info.username) note.textContent = '@' + String(info.username);
        const btn = document.querySelector('#ws-root .ws-prof-btn');
        if (!btn) return;
        const img = btn.querySelector('img');
        const letter = btn.querySelector('.ws-prof-letter, .avatar-letter, .av-initial');
        if (info.photo) {
          if (img) img.setAttribute('src', String(info.photo));
          else if (letter) {
            const el = document.createElement('img');
            el.className = 'ws-prof-img';
            el.src = String(info.photo);
            el.alt = name;
            letter.replaceWith(el);
          }
        } else if (letter) {
          letter.classList.add('ws-prof-empty');
          letter.textContent = '';
          letter.innerHTML = '<i class="fa-solid fa-user"></i>';
          if (typeof info.avatar === 'number') {
            letter.className = (letter.className || '').replace(/\bav-\d+\b/g, '').trim() + ' av-' + info.avatar;
          }
        }
      } catch { /* keep the shell as it came */ }
    }

    /** The doors answer of the panel, kept so the hiding can be applied again
     *  once the sidebar is really in the document: the caps arrive while the
     *  shell is still being fetched, before this DOM exists. */
    let capFlags: Record<string, boolean> | null = null;

    /** A menu door the signed in admin may not open is hidden, exactly as the
     *  panel's own menu would hide it. */
    function applyCaps(caps: Record<string, boolean>) {
      capFlags = caps;
      hideForbiddenDoors();
    }

    function hideForbiddenDoors() {
      const caps = capFlags;
      if (!caps) return;
      Object.keys(caps).forEach((key) => {
        if (caps[key]) return;
        const def = PAGES[key as PageKey];
        if (!def) return;
        def.links.forEach((hash) => {
          document.querySelectorAll('#sidebar a[href="' + hash + '"]').forEach((el) => {
            (el as HTMLElement).style.display = 'none';
          });
        });
      });
      document.querySelectorAll('#sidebar .nav-accordion, #sidebar .nav-item-group').forEach((group) => {
        if (group.id === 'navAdvGroup') return;
        const items = group.querySelectorAll('a[href^="#"]');
        const shown = Array.from(items).filter((el) => (el as HTMLElement).style.display !== 'none');
        if (items.length && !shown.length) (group as HTMLElement).style.display = 'none';
      });
    }

    const ADV_PAGES: PageKey[] = ['inbounds', 'outbounds', 'routing'];
    let advMode = true;
    let advAllowed = true;

    /** The advanced mode group and the header pill follow this admin's own
     *  mode; the group stays hidden in the simple mode and for accounts that
     *  may not enter the advanced pages. */
    function applyModeChrome() {
      const group = document.getElementById('navAdvGroup');
      if (group) (group as HTMLElement).style.display = (advAllowed && advMode) ? '' : 'none';
      const pill = document.getElementById('wsModePill');
      if (pill) {
        (pill as HTMLElement).style.display = advAllowed ? '' : 'none';
        pill.classList.toggle('adv', advMode);
        const span = pill.querySelector('span');
        if (span) span.textContent = advMode ? 'پیشرفته' : 'ساده';
        const icon = pill.querySelector('i');
        if (icon) icon.className = 'fa-solid ' + (advMode ? 'fa-sliders' : 'fa-wand-magic-sparkles');
        pill.setAttribute('onclick', 'wsModeAsk(' + (advMode ? "'simple'" : "'advanced'") + ')');
        const btn = pill as HTMLButtonElement;
        btn.setAttribute('aria-pressed', advMode ? 'true' : 'false');
      }
      translateChrome();
    }

    function advBlocked(key: PageKey): boolean {
      return ADV_PAGES.indexOf(key) !== -1 && (!advAllowed || !advMode);
    }

    async function askMode(target: string) {
      const want = target === 'advanced' ? 'advanced' : 'simple';
      const w = window as any;
      if (!PANEL_BASE) {
        advMode = want === 'advanced';
        applyModeChrome();
        const cur = hashKey(location.hash).key;
        if (!advMode && cur && ADV_PAGES.indexOf(cur) !== -1) location.hash = '#dashboard';
        else if (advMode && (!cur || cur === 'dashboard')) location.hash = '#inbounds';
        return;
      }
      try {
        const info = await readShellInfo();
        const csrf = (info && info.csrf) || '';
        const res = await fetch(PANEL_BASE + 'advmode/set', {
          method: 'POST', credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-CSRFToken': csrf },
          body: JSON.stringify({ mode: want, csrf_token: csrf }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.ok === false) {
          const err = (data.errors && data.errors[0]) || (data.message || 'Error');
          if (typeof w.wsToast === 'function') w.wsToast(String(err), 'error');
          return;
        }
        advMode = want === 'advanced';
        if (info) info.mode = want;
        applyModeChrome();
        const cur = hashKey(location.hash).key;
        if (!advMode && cur && ADV_PAGES.indexOf(cur) !== -1) location.hash = '#dashboard';
        else if (advMode && (!cur || cur === 'dashboard')) location.hash = '#inbounds';
        if (typeof w.wsToast === 'function' && data.message) w.wsToast(String(data.message), 'success');
      } catch {
        if (typeof w.wsToast === 'function') w.wsToast('Error', 'error');
      }
    }

    /** A page asked for twice before the first answer arrives (the boot starts
     *  the first page while the shell is still coming) shares the one request. */
    const inflight = new Map<string, Promise<RealPage | null>>();

    /** The page as the server renders it now, with this server's own rows. */
    async function realPage(key: PageKey, search: string): Promise<RealPage | null> {
      const ck = cacheKey(key, search);
      const asked = inflight.get(ck);
      if (asked) return asked;
      const job = (async () => {
        // the shell answer carries the panel's own language; it must be known
        // before the first page is asked for, or that page goes out with ?lang=
        // of the fallback while the panel speaks something else
        const [, routes] = await Promise.all([PANEL_BASE ? readShellInfo() : null, panelRoutes()]);
        const url = routes && routes[key];
        if (!url) return null;
        const query = new URLSearchParams(search.replace(/^\?/, ''));
        query.set('ws_spa', '1');
        query.set('lang', currentLang());
        let res: Response;
        try {
          res = await fetch(url + (url.includes('?') ? '&' : '?') + query.toString(), {
            cache: 'no-store',
            credentials: 'same-origin',
          });
        } catch { return null; }
        if (!res.ok) return null;
        const html = await res.text();
        if (isLoginAnswer(res.url || url, html)) { hopToLogin(res.url || url); return null; }
        const page = parsePage(html, url);
        if (page) pageCache.set(ck, { at: Date.now(), page });
        return page;
      })();
      inflight.set(ck, job);
      try { return await job; } finally { inflight.delete(ck); }
    }

    /** The page body, its styles and scripts, taken out of the panel's HTML. */
    function parsePage(html: string, url: string): RealPage | null {
      // an answer that is not the bare page (a sign in redirect, an error page)
      // is no page: the saved fragment is the safer thing to draw
      if (html.indexOf('ws-spa-body') < 0) return null;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      // the page's own buttons (Check all, Add Domain and the like) come as the
      // ``page-head`` box the frame renders above the body; lift them to the top
      const head = doc.body.querySelector('.page-head');
      if (head) {
        head.remove();
        head.setAttribute('data-ws-page-head', '1');
        doc.body.insertBefore(head, doc.body.firstChild);
      }
      // routes.json holds url_for() paths (``/<proxy>/admin/users/``), not full
      // addresses: a path cannot be a URL base, so resolve the page address
      // against the origin first and use that as the base for its assets
      let pageUrl: URL;
      try { pageUrl = new URL(url, location.origin); } catch { return null; }
      const assetUrl = (ref: string): URL | null => {
        try { return new URL(ref, pageUrl.href); } catch { return null; }
      };
      const scripts: string[] = [];
      const srcs: string[] = [];
      doc.body.querySelectorAll('script').forEach((s) => {
        const src = s.getAttribute('src');
        if (src) {
          const u = assetUrl(src);
          if (u) srcs.push(u.pathname + u.search);
        } else if ((s.textContent || '').trim()) scripts.push(s.textContent as string);
        s.remove();
      });
      const links: string[] = [];
      const styles: string[] = [];
      doc.querySelectorAll('link[rel="stylesheet"], style').forEach((el) => {
        if (el.tagName === 'STYLE') styles.push(el.textContent || '');
        else {
          const href = (el as HTMLLinkElement).getAttribute('href') || '';
          const u = href ? assetUrl(href) : null;
          if (u) links.push(u.pathname + u.search);
        }
        el.remove();
      });
      return { html: doc.body.innerHTML, path: pageUrl.pathname, scripts, srcs, links, styles };
    }

    function installPageAssets(links: string[], styles: string[]) {
      document.querySelectorAll('head [data-ws-page]').forEach((el) => el.remove());
      links.forEach((href) => {
        const el = document.createElement('link');
        el.rel = 'stylesheet';
        el.href = href;
        el.dataset.wsPage = '1';
        document.head.appendChild(el);
      });
      styles.forEach((css) => {
        const el = document.createElement('style');
        el.textContent = css;
        el.dataset.wsPage = '1';
        document.head.appendChild(el);
      });
    }

    const loadedSrc = new Set<string>();
    function loadScriptSrc(src: string): Promise<void> {
      if (loadedSrc.has(src)) return Promise.resolve();
      loadedSrc.add(src);
      return new Promise((resolve) => {
        const el = document.createElement('script');
        el.src = src;
        el.onload = () => resolve();
        el.onerror = () => resolve();
        document.head.appendChild(el);
      });
    }

    async function renderPage(key: PageKey, force = false, search = '') {
      const container = document.getElementById('ws-page');
      if (!container) { pending = { key, search }; return; }
      if (advBlocked(key)) {
        history.replaceState(null, '', '#dashboard');
        key = 'dashboard';
      }
      if (router.key === key && router.search === search && !force) { syncChrome(key); return; }
      const token = ++router.token;
      const startedAt = performance.now();
      // a page kept from a moment ago draws at once and is refreshed behind
      // the scenes; only a page that was never drawn waits for the panel
      const ck = cacheKey(key, search);
      const kept = pageCache.get(ck);
      const fresh = !force && kept && Date.now() - kept.at < PAGE_TTL ? kept.page : null;
      let loaderShownAt = 0;
      let loaderTimer = 0;
      bar(true);
      if (router.key && !fresh) {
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
        container.innerHTML = '<div id="ws-loader" role="status" aria-live="polite">' + loaderMarkup() + '</div>';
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
      // the panel answers with its own page for this server, rows and numbers
      // included; the saved fragment is only for a build with no panel behind it
      // (a page that cannot be parsed falls back the same way instead of
      // leaving the frame empty)
      let real: RealPage | null = null;
      const posted = postedPage;
      postedPage = null;
      try {
        if (posted && posted.key === key) {
          real = parsePage(posted.html, (panelPages && panelPages[key]) || location.href);
          if (real) pageCache.set(ck, { at: Date.now(), page: real });
        } else if (fresh) {
          real = fresh;
          // the copy on screen is a moment old: ask for today's version so the
          // next visit to this page has it (a failed refresh keeps the copy)
          void realPage(key, search).catch(() => {});
        } else {
          real = await realPage(key, search);
        }
      } catch (err) { console.warn('page fetch', err); }
      if (!real && PANEL_BASE) {
        // a real panel that did not answer: say so rather than draw rows that
        // would be mistaken for this server's own (the saved fragments carry
        // build-time rows and are only for a build opened as a folder)
        const where = (panelPages && panelPages[key]) || (location.pathname + PAGES[key].links[0]);
        teardown();
        container.classList.remove('ws-entering');
        container.innerHTML = failedMarkup(where);
        router.key = key;
        router.search = search;
        router.path = panelPages && panelPages[key] ? new URL(panelPages[key], location.origin).pathname : '';
        syncChrome(key);
        return;
      }
      let frag = '';
      let live = '';
      router.path = real ? real.path : '';
      if (real) frag = real.html;
      else [frag, live] = await Promise.all([text(fragPath), text(langPath(PAGES[key].live, lang))]);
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
      // the page's own styles go in before its markup: a popup hidden only by
      // those styles (opacity/visibility with a transition) would otherwise be
      // drawn for a frame and then fade away on the first paint
      if (real) installPageAssets(real.links, real.styles);
      container.innerHTML = frag;
      router.key = key;
      router.search = search;
      (window as any).__wsPageSearch = search;
      syncChrome(key);
      container.scrollTop = 0;
      // scheduled before the page script runs: a script that throws must not
      // leave the page at the entering opacity, which reads as a blank frame
      requestAnimationFrame(() => { if (!gone) container.classList.remove('ws-entering'); });
      if (real) {
        for (const src of real.srcs) await loadScriptSrc(src);
        if (token !== router.token || gone) return;
        const scope = newScope();
        if (real.scripts.length) {
          real.scripts.forEach((code) => {
            try { runPage(code, frag, scope, false); } catch (err) { console.warn('page script', err); }
          });
          bootScope(scope);
        } else {
          runPage('', frag, scope);
        }
      } else {
        try { runPage(live, frag); } catch (err) { console.warn('page script', err); }
      }
      const main = root.querySelector('.main-content') as HTMLElement | null;
      if (main) main.scrollTop = 0;
      window.scrollTo(0, 0);
      // keep the strip long enough to be seen, then let it go (not when the
      // page came from the kept copy: there was nothing to wait for)
      const left = fresh ? 0 : 380 - (performance.now() - startedAt);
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

    /** #users?page_size=10 → the users page with that filter. */
    function hashKey(hash: string): { key: PageKey | null; search: string } {
      const at = hash.indexOf('?');
      const path = at >= 0 ? hash.slice(0, at) : hash;
      return { key: ROUTES[path] || null, search: at >= 0 ? hash.slice(at) : '' };
    }

    /** The page a real panel address belongs to, if the SPA has that page.
     *  A sub-address of a page (actions/apply_configs, actions/log_key) belongs
     *  to that page, so posting it from another page lands on that page's own
     *  address instead of staying on the page the form was sent from. */
    function pageForUrl(url: URL): PageKey | null {
      if (!panelPages) return null;
      const path = url.pathname.replace(/\/+$/, '');
      let best: PageKey | null = null;
      let bestLen = -1;
      (Object.keys(panelPages) as PageKey[]).forEach((key) => {
        const target = panelPages![key];
        if (!target) return;
        const own = new URL(target, location.origin).pathname.replace(/\/+$/, '');
        if ((own === path || path.startsWith(own + '/')) && own.length > bestLen) {
          best = key;
          bestLen = own.length;
        }
      });
      return best as PageKey | null;
    }

    /** The panel address of the page on screen, which is the base every
     *  relative address of that page (a form action, a pager link) belongs to.
     *  The SPA document sits at ``/<proxy>/admin/``, so the browser's own base
     *  would answer for the wrong page. */
    function pageAddress(): string {
      if (!router.path) return location.origin + '/';
      try { return new URL(router.path + router.search, location.origin).href; } catch { return location.href; }
    }

    function panelBase(): string {
      const at = location.pathname.indexOf('/admin/');
      return location.origin + (at >= 0 ? location.pathname.slice(0, at + '/admin/'.length) : '/admin/');
    }

    /** The notes the panel flashed are written into the old page it answers with;
     *  the SPA has no other way to read them, so the script is replayed here. */
    function replayFlash(html: string) {
      let doc: Document;
      try { doc = new DOMParser().parseFromString(html, 'text/html'); } catch { return; }
      doc.querySelectorAll('script#watashi-flash').forEach((node) => {
        try { new Function(node.textContent || '').call(window); } catch { /* a note is not worth a page */ }
      });
    }

    const posting = new WeakSet<HTMLFormElement>();

    /** A page submits its own form (save, delete, search, an action) with a plain
     *  post, and the panel answers with a redirect to a real panel page — which
     *  used to load the old template over the SPA. The post is made here instead
     *  and the page is drawn again inside the SPA, with the panel's own note. */
    async function submitInSpa(form: HTMLFormElement, sender?: HTMLButtonElement | HTMLInputElement | null): Promise<void> {
      if (posting.has(form)) return;
      let url: URL | null = null;
      try { url = new URL((form.getAttribute('action') || '').trim() || pageAddress(), pageAddress()); } catch { url = null; }
      if (!url || url.origin !== location.origin) return;
      const here = router.key;
      const method = ((form.getAttribute('method') || 'get') + '').toUpperCase();
      // a plain browser post sends the button that was pressed along with the
      // fields, and pages read it (the quick setup wizard's «back» is that
      // button); FormData(form) alone leaves it out
      const sent = new FormData(form);
      if (sender && sender.name) sent.append(sender.name, sender.value);

      if (method !== 'POST') {
        const params = new URLSearchParams();
        sent.forEach((value, key) => {
          if (typeof value === 'string') params.append(key, value);
        });
        const search = params.toString() ? '?' + params.toString() : '';
        const page = pageForUrl(url);
        // a page the SPA does not have (inbounds, outbounds, routing) still opens
        if (!page) { window.location.href = url.href; return; }
        if (page === here) void renderPage(page, true, search);
        else go((PAGES[page].links[0] || '#' + page) + search);
        return;
      }

      posting.add(form);
      form.classList.add('ws-posting');
      try {
        // the body only, the way the SPA draws every page; the picture of the
        // answer is what keeps a multi-step page on the step it just reached
        url.searchParams.set('ws_spa', '1');
        const res = await fetch(url.href, {
          method: 'POST',
          body: sent,
          credentials: 'same-origin',
          redirect: 'follow',
        });
        const disposition = res.headers.get('Content-Disposition') || '';
        if (/attachment/i.test(disposition)) {
          // a file answer (a backup, a key, a log): hand it to the browser
          const blob = await res.blob();
          const found = /filename\*?=(?:UTF-8'')?"?([^";]+)/i.exec(disposition);
          const link = document.createElement('a');
          const href = URL.createObjectURL(blob);
          link.href = href;
          link.download = found ? decodeURIComponent(found[1]) : 'download';
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.setTimeout(() => URL.revokeObjectURL(href), 4000);
          return;
        }
        const type = (res.headers.get('Content-Type') || '').toLowerCase();
        let html = '';
        if (type.includes('html')) {
          html = await res.text();
          if (isLoginAnswer(res.url || url.href, html)) { hopToLogin(res.url || url.href); return; }
        }
        else if (type.includes('json')) {
          const data = await res.json().catch(() => null) as any;
          const toast = (window as any).wsToast;
          // a job answers with what it did; that belongs on the page, not over it
          const said = data && (data.log || data.text || data.html);
          if (said) {
            const over = document.getElementById('ac-res');
            const box = document.getElementById('ac-res-b');
            if (over && box) {
              box.innerHTML = '';
              const line = document.createElement('div');
              line.className = 'ac-busy';
              line.textContent = String(said);
              box.appendChild(line);
              over.classList.add('ac-show');
              return;
            }
          }
          const note = data && (data.message || data.msg || data.error);
          if (note && typeof toast === 'function') toast(String(note), data.error ? 'error' : 'success');
        }
        if (html) replayFlash(html);
        // where the panel wanted to send the admin next, when it said so
        let page: PageKey | null = null;
        let search = '';
        if (res.redirected && res.url) {
          try {
            const final = new URL(res.url);
            page = pageForUrl(final);
            search = final.search;
            if (!page && final.hash) {
              const read = hashKey(final.hash.replace(/^#/, ''));
              page = read.key;
              search = read.search;
            }
          } catch { page = null; }
        }
        if (!page) { page = pageForUrl(url) || here; search = ''; }
        const key = page || here;
        if (!key) return;
        // the panel drew the answer itself (a wizard step, the apply result):
        // draw that under its own page, because asking for the page again
        // would start it over or show a different page than the answer
        if (html && !res.redirected && key) postedPage = { key, html };
        // the post changed rows, a setting or the session: the kept copies of
        // these pages would draw the old answer over it
        dropPage(key);
        if (here) dropPage(here);
        if (key === here) void renderPage(key, true, search);
        else go((PAGES[key].links[0] || '#' + key) + search);
      } catch (err) {
        console.warn('post', err);
      } finally {
        posting.delete(form);
        form.classList.remove('ws-posting');
      }
    }

    const onSubmitEvent = (ev: Event) => {
      const form = ev.target as HTMLFormElement | null;
      if (!form || form.tagName !== 'FORM' || !root.contains(form)) return;
      // a page that answered the post itself keeps it (it stopped the event)
      if (ev.defaultPrevented) return;
      const sender = (ev as SubmitEvent).submitter;
      ev.preventDefault();
      void submitInSpa(form, sender instanceof HTMLElement && 'name' in sender ? sender as HTMLButtonElement : null);
    };
    window.addEventListener('submit', onSubmitEvent);

    // a page that sends its form by script's own submit() call fires no submit
    // event at all (the actions page does exactly this)
    const nativeSubmit = HTMLFormElement.prototype.submit;
    HTMLFormElement.prototype.submit = function (this: HTMLFormElement) {
      if (root && root.contains(this)) { void submitInSpa(this); return; }
      nativeSubmit.call(this);
    };

    // a page that walks off to a panel address with window.location = ... would
    // load the old template; the browser's own navigation event takes that walk
    // over before it leaves (Chromium; the panel's redirect covers the rest)
    const nav = (window as any).navigation;
    const onNavigate = (ev: any) => {
      if (!ev || !ev.destination) return;
      const { navigationType } = ev;
      if (navigationType === 'reload' || navigationType === 'traverse') return;
      let url: URL;
      try { url = new URL(ev.destination.url); } catch { return; }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.hash) return;
      const page = pageForUrl(url);
      if (!page) return;
      ev.preventDefault();
      if (page === router.key) void renderPage(page, true, url.search);
      else go((PAGES[page].links[0] || '#' + page) + url.search);
    };
    if (nav && typeof nav.addEventListener === 'function') nav.addEventListener('navigate', onNavigate);

    // the pages that keep a list place read the search from the browser address;
    // inside the SPA that address is the shell, so the page's own is offered
    (window as any).wsApi = (path: string) => panelBase() + String(path || '').replace(/^\/+/, '');
    (window as any).wsPanelApi = (window as any).wsApi;

    function go(hash: string) {
      if (location.hash !== hash) history.pushState(null, '', hash);
      closeDrawer();
      watchTries = 0;
      const { key, search } = hashKey(hash);
      if (key) void renderPage(key, false, search);
    }

    const onClick = (ev: MouseEvent) => {
      const target = ev.target as Element | null;
      const retry = target && target.closest ? target.closest('[data-ws-retry]') : null;
      if (retry) {
        ev.preventDefault();
        textCache.clear();
        const here = hashKey(location.hash);
        void renderPage(here.key || 'dashboard', true, here.search);
        return;
      }
      const a = target && target.closest ? (target.closest('a') as HTMLAnchorElement | null) : null;
      if (!a || !root.contains(a)) return;
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('#')) {
        // a page rendered by the panel links to real panel addresses (a page
        // number, a filter, another page). Keep the visitor inside the SPA.
        if (!panelPages) return;
        if ((a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-no-spa')) return;
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button) return;
        let url: URL;
        try { url = new URL(href, pageAddress()); } catch { return; }
        if (url.origin !== location.origin) return;
        const page = pageForUrl(url);
        if (!page) return;
        ev.preventDefault();
        if (page === router.key) void renderPage(page, true, url.search);
        else go((PAGES[page].links[0] || '#' + page) + url.search);
        return;
      }
      // menu links are routes; pages that are not ported yet do nothing
      ev.preventDefault();
      const key = ROUTES[href];
      if (key) go(href);
    };

    const onLocation = () => {
      const { key, search } = hashKey(location.hash);
      if (key) { watchTries = 0; void renderPage(key, false, search); }
    };
    (window as any).__wsReturnHash = location.hash || '#dashboard';
    // the shell's language picker calls this to re-render the current page in
    // the newly chosen language (the hash itself did not change)
    (window as any).__wsRerender = () => {
      const { key, search } = hashKey(location.hash);
      if (key) { watchTries = 0; void renderPage(key, true, search); }
    };

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onLocation);
    window.addEventListener('hashchange', onLocation);

    // the manual-rail toggle and its pinned state are wired inside
    // watashi-shell.js now — the SPA must not bind a second handler to the
    // same button (the two used to fight over `expanded` on every click).

    (async () => {
      // the first page is asked for while the shell is still coming: the two
      // waits then overlap instead of adding up (realPage keeps the answer and
      // the render below picks it up)
      const early = pending || hashKey(location.hash);
      const firstKey: PageKey = early.key || (document.body.dataset.page === 'monitoring' ? 'monitoring' : 'dashboard');
      void realPage(firstKey, early.search).catch(() => {});
      const [shell, shellJs, ui, selectJs, firstInfo] = await Promise.all([
        text('panel/shell.html'),
        text('panel/js/watashi-shell.js'),
        text('panel/js/watashi-ui.js'),
        text('panel/js/ws-select.js'),
        readShellInfo(),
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
      // the caps answer arrived while the shell was still coming: now that the
      // sidebar exists, the doors this admin may not open are hidden
      hideForbiddenDoors();

      // the panel template defines these globals before its shell script runs
      const w = window as any;
      w.WS_PROF_ON = 'روشن';
      w.WS_PROF_OFF = 'خاموش';
      w.WS_DIR_RTL = 'راست‌چین';
      w.WS_DIR_LTR = 'چپ‌چین';
      w.wsDemoTick = demoStats;
      w.wsModeAsk = askMode;
      if (!PANEL_BASE) applyModeChrome();

      // the shell's own scripts run once and stay for the whole session; the
      // page scripts are a different matter and are stopped on every switch
      for (const code of [shellJs, ui, selectJs]) {
        try { new Function(code).call(window); } catch (e) { console.warn('panel script', e); }
      }

      // the look picked on the Personalization page (direction, palette, cursor,
      // scrollbar, motion, light or dark): the server sends it with the shell
      // and the static SPA index carries the browser copy as a fallback
      if (w.wsUI) {
        document.documentElement.setAttribute('data-lang-dir', currentLang() === 'fa' ? 'rtl' : 'ltr');
        const ui = firstInfo && firstInfo.ui;
        w.wsUI.apply(ui && typeof ui === 'object' ? ui : {});
      }

      // a panel whose first setup was never finished opens the wizard: the
      // panel's own page can no longer redirect to it (that redirect came back
      // to this URL and the browser gave up with ERR_TOO_MANY_REDIRECTS)
      const info = firstInfo;
      if (info && info.setup && (!location.hash || location.hash === '#dashboard')) {
        history.replaceState(null, '', '#quicksetup');
      }
      // the hash may have changed while the shell was being fetched, so the
      // route is read here, not at the top of the boot
      const start = pending || hashKey(location.hash);
      const initial: PageKey = start.key || (document.body.dataset.page === 'monitoring' ? 'monitoring' : 'dashboard');
      pending = null;
      if (!start.key) history.replaceState(null, '', '#' + initial);
      // the real admin behind this session replaces the name and picture that
      // were saved into the shell while the build was made
      void applyShell();
      await renderPage(initial, false, start.search);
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
      window.removeEventListener('submit', onSubmitEvent);
      HTMLFormElement.prototype.submit = nativeSubmit;
      if (nav && typeof nav.removeEventListener === 'function') nav.removeEventListener('navigate', onNavigate);
      delete (window as any).wsApi;
      delete (window as any).wsPanelApi;
      teardown();
    };
  }, []);

  return <div id="ws-root" />;
}
