
(function(){
  const DAILY = [{"date": "11/03", "online": 40, "usage_gb": 38.0}, {"date": "11/04", "online": 45, "usage_gb": 47.4}, {"date": "11/05", "online": 50, "usage_gb": 56.8}, {"date": "11/06", "online": 55, "usage_gb": 66.2}, {"date": "11/07", "online": 60, "usage_gb": 52.6}, {"date": "11/08", "online": 65, "usage_gb": 62.0}, {"date": "11/09", "online": 43, "usage_gb": 57.0}, {"date": "11/10", "online": 48, "usage_gb": 43.4}, {"date": "11/11", "online": 53, "usage_gb": 52.8}, {"date": "11/12", "online": 58, "usage_gb": 74.2}, {"date": "11/13", "online": 63, "usage_gb": 48.6}, {"date": "11/14", "online": 41, "usage_gb": 58.0}, {"date": "11/15", "online": 46, "usage_gb": 53.0}, {"date": "11/16", "online": 51, "usage_gb": 62.4}, {"date": "11/17", "online": 56, "usage_gb": 48.8}, {"date": "11/18", "online": 61, "usage_gb": 58.2}, {"date": "11/19", "online": 66, "usage_gb": 67.6}, {"date": "11/20", "online": 44, "usage_gb": 54.0}, {"date": "11/21", "online": 49, "usage_gb": 49.0}, {"date": "11/22", "online": 54, "usage_gb": 58.4}, {"date": "11/23", "online": 59, "usage_gb": 44.8}, {"date": "11/24", "online": 64, "usage_gb": 66.2}, {"date": "11/25", "online": 42, "usage_gb": 63.6}, {"date": "11/26", "online": 47, "usage_gb": 50.0}, {"date": "11/27", "online": 52, "usage_gb": 45.0}, {"date": "11/28", "online": 57, "usage_gb": 54.4}, {"date": "11/29", "online": 62, "usage_gb": 63.8}, {"date": "11/30", "online": 40, "usage_gb": 50.2}, {"date": "12/01", "online": 45, "usage_gb": 59.6}, {"date": "12/02", "online": 50, "usage_gb": 69.0}];
  const FORECAST = [{"date": "12/03", "usage_gb": 56.0}, {"date": "12/04", "usage_gb": 56.0}, {"date": "12/05", "usage_gb": 56.0}, {"date": "12/06", "usage_gb": 56.0}, {"date": "12/07", "usage_gb": 56.0}, {"date": "12/08", "usage_gb": 56.0}, {"date": "12/09", "usage_gb": 56.0}];
  const TOPU = [{"limit_gb": 0, "name": "\u0639\u0644\u06cc", "usage_gb": 96.0}, {"limit_gb": 100, "name": "\u0645\u0631\u06cc\u0645", "usage_gb": 85.5}, {"limit_gb": 100, "name": "\u0631\u0636\u0627", "usage_gb": 75.0}, {"limit_gb": 0, "name": "\u0633\u0627\u0631\u0627", "usage_gb": 64.5}, {"limit_gb": 100, "name": "\u0627\u0645\u06cc\u0631", "usage_gb": 54.0}, {"limit_gb": 100, "name": "\u0646\u06af\u0627\u0631", "usage_gb": 43.5}, {"limit_gb": 0, "name": "\u062d\u0633\u06cc\u0646", "usage_gb": 33.0}, {"limit_gb": 100, "name": "\u0644\u06cc\u0644\u0627", "usage_gb": 22.5}];
  if (typeof Chart === 'undefined') { return; }

  const css = getComputedStyle(document.documentElement);
  const val = (n, fb) => { const x = css.getPropertyValue(n); return (x && x.trim()) || fb; };
  const textColor = val('--text-secondary', '#94a3b8');
  const gridColor = val('--border-color', 'rgba(148,163,184,.15)');
  Chart.defaults.color = textColor;
  const bodyFont = getComputedStyle(document.body).fontFamily;
  if (bodyFont) { Chart.defaults.font.family = bodyFont; }

  const mkGrad = (ctx, color) => {
    const g = ctx.createLinearGradient(0, 0, 0, 320);
    g.addColorStop(0, color + '55');
    g.addColorStop(1, color + '00');
    return g;
  };
  const palette = ['#3b82f6', '#a855f7', '#10b981', '#f97316', '#ec4899', '#64748b'];

  // daily traffic + 7-day forecast continuation
  const allLabels = DAILY.map(d => d.date).concat(FORECAST.map(d => d.date));
  const actualData = DAILY.map(d => d.usage_gb).concat(FORECAST.map(() => null));
  const fcData = DAILY.map(() => null);
  if (DAILY.length) { fcData[DAILY.length - 1] = DAILY[DAILY.length - 1].usage_gb; }
  FORECAST.forEach(d => fcData.push(d.usage_gb));

  const c1 = document.getElementById('dailyTrafficChart').getContext('2d');
  new Chart(c1, {
    type: 'line',
    data: { labels: allLabels, datasets: [
      { label: 'GB', data: actualData, borderColor: '#3b82f6', backgroundColor: mkGrad(c1, '#3b82f6'), fill: true, tension: .4, pointRadius: 0, borderWidth: 2 },
      { label: 'Forecast', data: fcData, borderColor: '#f97316', borderDash: [6, 4], fill: false, tension: .4, pointRadius: 0, borderWidth: 2 }
    ] },
    options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (i) => ' ' + (i.parsed.y === null ? '-' : i.parsed.y + ' GB') } } }, scales: { y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: textColor } }, x: { grid: { display: false }, ticks: { color: textColor, maxTicksLimit: 12 } } } }
  });

  const c2 = document.getElementById('onlineUsersChart').getContext('2d');
  new Chart(c2, {
    type: 'line',
    data: { labels: DAILY.map(d => d.date), datasets: [{ label: '', data: DAILY.map(d => d.online), borderColor: '#10b981', backgroundColor: mkGrad(c2, '#10b981'), fill: true, tension: .4, pointRadius: 0, borderWidth: 2 }] },
    options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: textColor, precision: 0 } }, x: { grid: { display: false }, ticks: { color: textColor, maxTicksLimit: 10 } } } }
  });

  const shareCanvas = document.getElementById('usageShareChart');
  const OTHERS_LABEL = (shareCanvas && shareCanvas.dataset.others) || 'Others';
  const shareLabels = [], shareData = [];
  if (TOPU.length) {
    TOPU.slice(0, 5).forEach(u => { shareLabels.push(u.name); shareData.push(u.usage_gb); });
    const others = TOPU.slice(5).reduce((s, u) => s + u.usage_gb, 0);
    if (others > 0) { shareLabels.push(OTHERS_LABEL); shareData.push(Math.round(others * 100) / 100); }
  }
  const c3 = shareCanvas.getContext('2d');
  new Chart(c3, {
    type: 'doughnut',
    data: { labels: shareLabels, datasets: [{ data: shareData, backgroundColor: palette, borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { color: textColor, boxWidth: 12, padding: 12 } }, tooltip: { callbacks: { label: (i) => ' ' + i.label + ': ' + i.parsed + ' GB' } } } }
  });

  const c4 = document.getElementById('topUsersChart').getContext('2d');
  new Chart(c4, {
    type: 'bar',
    data: { labels: TOPU.map(u => u.name), datasets: [{ label: 'GB', data: TOPU.map(u => u.usage_gb), backgroundColor: wsHex('i', '#6366f1'), borderRadius: 6, maxBarThickness: 26 }] },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (i) => ' ' + i.parsed.x + ' GB' } } }, scales: { x: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: textColor } }, y: { grid: { display: false }, ticks: { color: textColor } } } }
  });

  // client-side CSV export (zero server load)
  const btn = document.getElementById('csvBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      const rows = [['date', 'usage_gb', 'online']];
      DAILY.forEach(d => rows.push([d.date, d.usage_gb, d.online]));
      const csv = rows.map(r => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'panel-usage-30d.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }
})();

