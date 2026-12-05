import { useEffect, useState } from 'react';
import { loadDashboard, demoDashboard, type DashboardData } from './dashboardData';
import { useCountUp, fmtBytes } from './hooks';
import './dashboard.css';

const HIST = 60;

function Gauge({ pct, color }: { pct: number; color: string }) {
  const r = 20, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 46 46" aria-hidden>
      <circle className="b" cx="23" cy="23" r={r} />
      <circle className="f" cx="23" cy="23" r={r} stroke={color}
        strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(100, pct) / 100)} />
      <text x="23" y="26" textAnchor="middle" fontSize="9" fill="currentColor"
        style={{ transform: 'rotate(90deg)', transformOrigin: '23px 23px' }}>
        {Math.round(pct)}٪
      </text>
    </svg>
  );
}

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const w = 100, h = 32;
  const max = Math.max(...values, 1);
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`);
  const line = 'M' + pts.join(' L');
  return (
    <div className="chart-container">
      <svg className="sparkline" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <path className="area" d={`${line} L${w},${h} L0,${h} Z`} />
        <path className="line" d={line} stroke={color} strokeWidth="1.6" fill="none" />
      </svg>
    </div>
  );
}

function LiveChartLink({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="card-link" onClick={onClick}>
      نمودار زنده <i className="fas fa-chart-line" style={{ fontSize: 10 }} />
    </button>
  );
}

/* the live-chart popup: same behaviour as the old dashboard's metric-modal —
   a big streaming chart of the card's history with the scale on the side,
   the current reading in the header and live data since the page opened */
function MetricModal({ metric, onClose }: {
  metric: { title: string; icon: string; color: string; unit: string; fmt: (v: number) => string; data: number[] } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!metric) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [metric, onClose]);
  if (!metric) return null;
  const w = 700, h = 300, pad = 38;
  const max = metric.data.length ? Math.max(...metric.data, 1) : 1;
  const pts = metric.data.map((v, i) => `${pad + (i / (metric.data.length - 1)) * (w - pad - 6)},${h - (v / max) * (h - 24) - 12}`);
  const line = 'M' + pts.join(' L');
  const gridVals = [0, .25, .5, .75, 1];
  return (
    <div className="modal-overlay show" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" style={{ maxWidth: 760 }}>
        <div className="modal-header">
          <div className="modal-title">
            <i className={metric.icon} style={{ color: metric.color }} /> {metric.title}
          </div>
          <button className="modal-close" onClick={onClose}><i className="fas fa-times" /></button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 14 }}>
            <span style={{ fontSize: 30, fontWeight: 700, color: metric.color }}>
              {metric.fmt(metric.data[metric.data.length - 1] ?? 0)}
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{metric.unit}</span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 300, direction: 'ltr' }} preserveAspectRatio="none">
            {gridVals.map((g) => {
              const y = 12 + (1 - g) * (h - 24);
              return (
                <g key={g}>
                  <line x1={pad} x2={w - 6} y1={y} y2={y} stroke="var(--border-color)" strokeWidth="1" />
                  <text x={4} y={y + 3} fontSize="9" fill="var(--text-muted)">{metric.fmt(g * max)}</text>
                </g>
              );
            })}
            <path d={`${line} L${w - 6},${h} L${pad},${h} Z`} fill={metric.color} opacity="0.1" />
            <path d={line} stroke={metric.color} strokeWidth="2" fill="none" />
          </svg>
          <div style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 12 }}>
            <i className="fas fa-circle-info" /> دادهٔ زنده از لحظهٔ باز شدن صفحه
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, icon, value, cls, sub, bgIcon, gauge }: {
  title: string; icon: string; value: string; cls?: string; sub?: React.ReactNode;
  bgIcon?: string; gauge?: React.ReactNode;
}) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title"><i className={icon} /> {title}</div>
        {gauge}
      </div>
      {bgIcon && <i className={`bg-icon ${bgIcon}`} />}
      <div className={`card-value ${cls ?? ''}`}>{value}</div>
      {sub}
    </div>
  );
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [cpuHist, setCpuHist] = useState<number[]>(Array(HIST).fill(0));
  const [netHist, setNetHist] = useState<number[]>(Array(HIST).fill(0));
  const [memHist, setMemHist] = useState<number[]>(Array(HIST).fill(0));
  const [metric, setMetric] = useState<null | { title: string; icon: string; color: string; unit: string; fmt: (v: number) => string; data: number[] }>(null);

  useEffect(() => {
    let alive = true;
    const pull = async () => {
      const d = await loadDashboard();
      if (!alive) return;
      setData(d);
      setCpuHist((h) => [...h.slice(1), d.status.cpu]);
      const mbps = (d.status.inSpeed + d.status.outSpeed) / 1024 / 1024;
      setNetHist((h) => [...h.slice(1), mbps]);
      setMemHist((h) => [...h.slice(1), d.status.mem]);
    };
    pull();
    const t = setInterval(pull, 5000);
    return () => { alive = false; clearInterval(t); };
  }, []);

  const k = data?.kpis ?? demoDashboard.kpis;
  const st = data?.status ?? demoDashboard.status;

  const totalUsers = useCountUp(k.totalUsers);
  const activeUsers = useCountUp(k.activeUsers);
  const today = useCountUp(Math.round(k.today));
  const monthly = useCountUp(Math.round(k.monthly));
  const total = useCountUp(Math.round(k.total));

  const load1 = st.loadAvg[0];
  const memPct = st.memTotal ? (st.memUsed / st.memTotal) * 100 : st.mem;

  const metrics = {
    cpu: { title: 'مصرف پردازنده', icon: 'fas fa-microchip', color: '#3b82f6', unit: '٪', data: cpuHist, fmt: (v: number) => v.toFixed(1) },
    mem: { title: 'مصرف حافظه', icon: 'fas fa-memory', color: '#a855f7', unit: '٪', data: memHist, fmt: (v: number) => v.toFixed(1) },
    net: { title: 'تاریخچه شبکه', icon: 'fas fa-chart-line', color: '#10b981', unit: 'MB/s', data: netHist, fmt: (v: number) => v.toFixed(2) },
  };

  return (
    <div className="ws-page">
      {/* ============ هدر: کل کاربران + uptimes ============ */}
      <div className="section-header">
        <h3>بررسی اجمالی</h3>
        <span className="running-badge">● زنده — به‌روزرسانی هر ۵ ثانیه</span>
      </div>

      <MetricModal metric={metric} onClose={() => setMetric(null)} />

      <div className="grid-4">
        <Card title="کل کاربران" icon="fas fa-users" cls="val-lg"
          value={totalUsers.toLocaleString('fa-IR')}
          sub={<div className="status-active"><span className="dot" /> {activeUsers.toLocaleString('fa-IR')} کاربر فعال</div>} />
        <Card title="مصرف امروز" icon="fas fa-bolt"
          value={fmtBytes(today)}
          sub={<div className="usage-sub">دیروز: {fmtBytes(k.yesterday)}</div>} />
        <Card title="مصرف این ماه" icon="far fa-calendar"
          value={fmtBytes(monthly)} />
        <Card title="مصرف کل" icon="fas fa-database" cls="val-purple"
          value={fmtBytes(total)} />
      </div>

      {/* uptimes badges */}
      <div className="uptimes">
        <span className="uptime-badge">⏱ UP TIME: {st.uptime}</span>
        <span className="uptime-badge">📊 بار سیستم (۱ دقیقه): {load1.toFixed(2)}</span>
        <span className="uptime-badge">🧠 حافظه: {st.memUsed.toFixed(1)} از {st.memTotal} GB</span>
        <span className="uptime-badge">💾 دیسک: {st.disk}٪</span>
      </div>

      {/* ============ سرور ============ */}
      <div className="section-header"><h3>سرور</h3></div>
      <div className="grid-3">
        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="fas fa-microchip" /> پردازنده (CPU)</div>
            <div className="ws-ga"><Gauge pct={st.cpu} color="#3b82f6" /></div>
          </div>
          <div className="card-value">{Math.round(st.cpu)}٪</div>
          <Sparkline values={cpuHist} color="#3b82f6" />
          <div style={{ textAlign: 'center', marginTop: 8 }}><LiveChartLink onClick={() => setMetric(metrics.cpu)} /></div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="fas fa-memory" /> حافظه (RAM)</div>
            <div className="ws-ga"><Gauge pct={memPct} color="#a855f7" /></div>
          </div>
          <div className="card-value">{Math.round(st.mem)}٪</div>
          <div className="ws-why">{st.memUsed.toFixed(1)} GB از {st.memTotal} GB در حال استفاده</div>
          <div style={{ textAlign: 'center', marginTop: 8 }}><LiveChartLink onClick={() => setMetric(metrics.mem)} /></div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="fas fa-signal" /> ترافیک لحظه‌ای</div>
          </div>
          <div className="card-value">
            {(netHist[netHist.length - 1] ?? 0).toFixed(1)} <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>MB/s</span>
          </div>
          <Sparkline values={netHist} color="var(--primary-green)" />
          <div style={{ textAlign: 'center', marginTop: 8 }}><LiveChartLink onClick={() => setMetric(metrics.net)} /></div>
        </div>
      </div>

      {/* ============ شبکه + دیسک ============ */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="fas fa-exchange-alt" /> سرعت شبکه</div>
          </div>
          <div className="card-speed">
            <div className="ws-dirs">
              <span className="speed-icon" style={{ fontSize: 13 }}>⬇</span>
              ورودی: <b>{fmtBytes(st.inSpeed / 1024 / 1024 / 60)}</b>
            </div>
          </div>
          <div className="card-speed" style={{ marginTop: 10 }}>
            <div className="ws-dirs">
              <span className="speed-icon" style={{ fontSize: 13 }}>⬆</span>
              خروجی: <b>{fmtBytes(st.outSpeed / 1024 / 1024 / 60)}</b>
            </div>
          </div>
          <div className="ws-why">داده زنده از لحظه باز شدن صفحه — هر ۵ ثانیه تازه می‌شود</div>
        </div>

        <div className="card storage-card">
          <div>
            <div className="card-header" style={{ marginBottom: 4 }}>
              <div className="card-title"><i className="fas fa-hdd" /> فضای دیسک</div>
            </div>
            <div className="card-value">{st.disk}٪</div>
            <div className="usage-sub"><span className="dot" /> سالم — فضای کافی موجود است</div>
          </div>
          <div className="ws-ga"><Gauge pct={st.disk} color="#f97316" /></div>
        </div>
      </div>
    </div>
  );
}
