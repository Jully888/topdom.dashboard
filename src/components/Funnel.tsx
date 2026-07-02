'use client';

import { useRouter } from 'next/navigation';
import { funnelStages } from '@/lib/data';
import { Star } from 'lucide-react';

function fmt(n: number) { return n.toLocaleString('ru-RU'); }

export default function Funnel({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const barH = compact ? 32 : 46;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? 6 : 9, alignItems: 'flex-start' }}>
      {funnelStages.map((s, i) => (
        <button key={s.id} onClick={() => router.push(s.href)}
          className="fbar-fill card-hover"
          style={{
            ['--w' as string]: `${s.width}%`,
            animationDelay: `${0.35 + i * 0.08}s`,
            height: barH, borderRadius: 12, background: s.color,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: compact ? '0 12px' : '0 18px', color: '#fff',
            border: 'none', cursor: 'pointer', fontFamily: 'inherit',
            boxShadow: '0 5px 16px rgba(90,140,125,0.22)', minWidth: compact ? 130 : 180,
          }}>
          <div style={{ textAlign: 'left', overflow: 'hidden' }}>
            <div style={{ fontWeight: 700, fontSize: compact ? 12 : 14, whiteSpace: 'nowrap' }}>{s.name}</div>
            {!compact && <div style={{ fontSize: 11, opacity: 0.85, whiteSpace: 'nowrap' }}>{s.sub}</div>}
          </div>
          <div style={{ fontWeight: 800, fontSize: compact ? 14 : 20, flexShrink: 0, marginLeft: 12 }}>
            {s.star ? <Star size={compact ? 16 : 22} fill="#fff" /> : fmt(s.count)}
          </div>
        </button>
      ))}
    </div>
  );
}
