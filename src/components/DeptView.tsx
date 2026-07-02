'use client';

import { useState } from 'react';
import { Dept } from '@/lib/data';
import { AreaChart } from '@/components/Charts';
import { TrendingUp, Calendar } from 'lucide-react';

export default function DeptView({ dept }: { dept: Dept }) {
  const [tab, setTab] = useState(0);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const tabs = ['Дашборд', 'Детализация'];

  const dateInput: React.CSSProperties = {
    padding: '9px 12px 9px 34px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.9)',
    background: 'rgba(255,255,255,0.75)', fontSize: 14, outline: 'none', fontFamily: 'inherit', color: 'var(--text)',
  };

  return (
    <div>
      <div className="rise" style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.3 }}>{dept.title}</h1>
        <p style={{ fontSize: 13, color: 'var(--text-soft)', marginTop: 4 }}>{dept.desc}</p>
      </div>

      <div className="rise" style={{ display: 'flex', gap: 8, marginBottom: 16, animationDelay: '0.05s' }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            style={{
              padding: '9px 18px', borderRadius: 11, border: 'none', cursor: 'pointer', fontFamily: 'inherit',
              fontSize: 14, fontWeight: 600,
              color: tab === i ? '#fff' : 'var(--text-soft)',
              background: tab === i ? 'linear-gradient(135deg,#5a9788,#6ca396)' : 'rgba(255,255,255,0.6)',
              transition: 'all 0.2s',
            }}>{t}</button>
        ))}
      </div>

      <div className="card rise" style={{ padding: 16, marginBottom: 18, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end', animationDelay: '0.1s' }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-soft)', marginBottom: 6, fontWeight: 600 }}>Период с</label>
          <div style={{ position: 'relative' }}>
            <Calendar size={15} style={{ position: 'absolute', left: 11, top: 11, color: 'var(--text-soft)' }} />
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} style={dateInput} />
          </div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-soft)', marginBottom: 6, fontWeight: 600 }}>Период по</label>
          <div style={{ position: 'relative' }}>
            <Calendar size={15} style={{ position: 'absolute', left: 11, top: 11, color: 'var(--text-soft)' }} />
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} style={dateInput} />
          </div>
        </div>
        <button style={{ padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer', color: '#fff', fontWeight: 600, fontSize: 14, background: 'linear-gradient(135deg,#5a9788,#6ca396)', fontFamily: 'inherit' }}>
          Применить
        </button>
      </div>

      {tab === 0 ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 18 }}>
            {dept.metrics.map((m, i) => (
              <div key={m.label} className="card rise" style={{ padding: 20, animationDelay: `${0.15 + i * 0.07}s` }}>
                <div style={{ fontSize: 13, color: 'var(--text-soft)', marginBottom: 10 }}>{m.label}</div>
                <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{m.value}</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>
                  <TrendingUp size={14} /> {m.change}
                </div>
              </div>
            ))}
          </div>

          <div className="card rise" style={{ padding: 22, animationDelay: '0.45s' }}>
            <div style={{ fontWeight: 700, marginBottom: 18 }}>Динамика за период</div>
            <AreaChart data={dept.chart} height={220} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-mut)', marginTop: 8 }}>
              <span>Неделя 1</span><span>Неделя 5</span><span>Неделя 10</span>
            </div>
          </div>
        </>
      ) : (
        <div className="card rise" style={{ padding: 22, animationDelay: '0.15s' }}>
          <div style={{ fontWeight: 700, marginBottom: 16 }}>Детализация</div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(108,163,150,0.2)' }}>
                  {['Дата', 'Показатель', 'Значение', 'Изменение'].map((h) => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px 8px', color: 'var(--text-soft)', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dept.metrics.map((m, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(108,163,150,0.12)' }}>
                    <td style={{ padding: '12px 8px' }}>2026-06-{String(28 - i).padStart(2, '0')}</td>
                    <td style={{ padding: '12px 8px' }}>{m.label}</td>
                    <td style={{ padding: '12px 8px', fontWeight: 600 }}>{m.value}</td>
                    <td style={{ padding: '12px 8px', color: 'var(--accent)' }}>{m.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16, fontSize: 13, color: 'var(--text-soft)' }}>
            Здесь появятся реальные данные из Google Sheets после подключения сервисного аккаунта.
          </p>
        </div>
      )}
    </div>
  );
}
