import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

type Point = { x: number; y: number };

const COLOR_FALLBACK: Record<string, string> = {
  'var(--primary-green)': '#10b981',
  'var(--primary-blue)': '#3b82f6',
  'var(--primary-purple)': '#8b5cf6',
  'var(--primary-orange)': '#f59e0b',
  'var(--primary-red)': '#ef4444',
};

function solidColor(c: string): string {
  return COLOR_FALLBACK[c] ?? c;
}

/** Smooth gradient area line chart used by the live metric widgets. */
export function AreaChart({ points, color, height = 120, suffix = '' }: {
  points: Point[]; color: string; height?: number; suffix?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = ref.current.getContext('2d');
    if (!ctx) return;
    const col = solidColor(color);
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, col + '55');
    grad.addColorStop(1, col + '00');

    chartRef.current?.destroy();
    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        datasets: [{
          data: points,
          borderColor: col,
          backgroundColor: grad,
          fill: true,
          tension: 0.45,
          pointRadius: 0,
          borderWidth: 2,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 420, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,12,20,0.92)',
            borderColor: col + '66', borderWidth: 1,
            titleFont: { family: 'Vazir' }, bodyFont: { family: 'Vazir' },
            callbacks: { label: (c) => `${Math.round((c.parsed.y ?? 0) * 10) / 10}${suffix}` },
          },
        },
        scales: {
          x: { type: 'linear', display: false },
          y: { display: false, beginAtZero: true },
        },
      },
    });
    return () => { chartRef.current?.destroy(); chartRef.current = null; };
  }, [points, color, height, suffix]);

  return <div style={{ height }}><canvas ref={ref} /></div>;
}

/** Fills an SVG arc (0..100) — used by the donut-style percentage rings. */
export function Ring({ percent, color, size = 92, label }: {
  percent: number; color: string; size?: number; label?: string;
}) {
  const stroke = 8, r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const shown = Math.max(0, Math.min(100, percent));
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke="var(--border-color)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={solidColor(color)} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - shown / 100)}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        <b style={{ fontSize: 17 }}>{Math.round(shown)}٪</b>
        {label && <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{label}</span>}
      </div>
    </div>
  );
}
