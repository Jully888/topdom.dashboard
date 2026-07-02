'use client';

export function AreaChart({ data, height = 120 }: { data: number[]; height?: number }) {
  const w = 300;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const pts = data.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * (height - 16) - 8;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const line = pts.join(' ');
  const area = `${line} ${w},${height} 0,${height}`;
  const gid = `ag${Math.random().toString(36).slice(2, 8)}`;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" style={{ width: '100%', height, display: 'block' }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7bb3a4" stopOpacity="0.4" />
          <stop offset="1" stopColor="#7bb3a4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon className="area-fade" points={area} fill={`url(#${gid})`} style={{ animationDelay: '1s' }} />
      <polyline className="line-draw" points={line} fill="none" stroke="var(--accent-deep)" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function BarChart({ data, height = 60 }: { data: number[]; height?: number }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height }}>
      {data.map((v, i) => {
        const h = (v / max) * 100;
        const shades = ['#a8ccc1', '#93c0b3', '#7eb4a5', '#69a798', '#549a8a'];
        const color = shades[Math.floor((i / data.length) * shades.length)] || '#6ca396';
        return (
          <div key={i} className="gbar-fill" style={{ flex: 1, borderRadius: '3px 3px 0 0', background: color, ['--h' as string]: `${h}%`, animationDelay: `${0.5 + i * 0.07}s` }} />
        );
      })}
    </div>
  );
}

export function Donut({ percent, size = 54, label }: { percent: number; size?: number; label?: string }) {
  const r = 24;
  const circ = 2 * Math.PI * r;
  const off = circ - (percent / 100) * circ;
  return (
    <svg viewBox="0 0 60 60" style={{ width: size, height: size }}>
      <circle cx="30" cy="30" r={r} fill="none" stroke="var(--ring-track)" strokeWidth="8" />
      <circle className="ring-fill" cx="30" cy="30" r={r} fill="none" stroke="var(--accent)" strokeWidth="8"
        strokeLinecap="round" transform="rotate(-90 30 30)"
        strokeDasharray={circ} strokeDashoffset={circ}
        style={{ ['--off' as string]: off, animationDelay: '0.5s' }} />
      <text x="30" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">{label ?? `${percent}%`}</text>
    </svg>
  );
}
