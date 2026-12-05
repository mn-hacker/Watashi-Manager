// Dashboard data — mirrors the widgets of the current panel dashboard
// (index.html): usage KPIs, live server status, users totals.

export type UsageKpis = {
  monthly: number; today: number; yesterday: number; total: number; // MB
  totalUsers: number; activeUsers: number; consumed: number; // consumed MB
};

export type ServerStatus = {
  cpu: number; mem: number; memUsed: number; memTotal: number;
  disk: number; loadAvg: [number, number, number];
  inSpeed: number; outSpeed: number; // bytes/s
  uptime: string;
};

export type DashboardData = { kpis: UsageKpis; status: ServerStatus };

export const demoDashboard: DashboardData = {
  kpis: {
    monthly: 862_400, today: 3_150, yesterday: 4_730, total: 12_940_000,
    totalUsers: 482, activeUsers: 361, consumed: 12_940_000,
  },
  status: {
    cpu: 17, mem: 46, memUsed: 7.2, memTotal: 15.6, disk: 38,
    loadAvg: [0.42, 0.55, 0.48], inSpeed: 1_240_000, outSpeed: 3_870_000,
    uptime: '23d 4h',
  },
};

// Real endpoint first, demo fallback so the SPA preview works standalone.
export async function loadDashboard(): Promise<DashboardData> {
  try {
    const res = await fetch('/api/admin/server/status', { credentials: 'same-origin' });
    if (res.ok) {
      const j = await res.json();
      const kpis: UsageKpis = {
        monthly: j.monthly_usage ?? demoDashboard.kpis.monthly,
        today: j.today_usage ?? demoDashboard.kpis.today,
        yesterday: j.yesterday_usage ?? demoDashboard.kpis.yesterday,
        total: j.total_usage ?? demoDashboard.kpis.total,
        totalUsers: j.total_users ?? demoDashboard.kpis.totalUsers,
        activeUsers: j.active_users ?? demoDashboard.kpis.activeUsers,
        consumed: j.consumed_data ?? demoDashboard.kpis.consumed,
      };
      const s = j.cpu ?? {};
      const status: ServerStatus = {
        cpu: s.cpu ?? demoDashboard.status.cpu,
        mem: s.mem ?? demoDashboard.status.mem,
        memUsed: s.mem_used ?? demoDashboard.status.memUsed,
        memTotal: s.mem_total ?? demoDashboard.status.memTotal,
        disk: s.disk ?? demoDashboard.status.disk,
        loadAvg: s.load_avg ?? demoDashboard.status.loadAvg,
        inSpeed: s.in_speed ?? demoDashboard.status.inSpeed,
        outSpeed: s.out_speed ?? demoDashboard.status.outSpeed,
        uptime: s.uptime ?? demoDashboard.status.uptime,
      };
      return { kpis, status };
    }
  } catch { /* standalone preview → demo data */ }
  return demoDashboard;
}
