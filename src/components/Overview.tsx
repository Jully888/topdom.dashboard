'use client';

import { useRouter } from 'next/navigation';
import Funnel from '@/components/Funnel';
import { AreaChart, BarChart, Donut } from '@/components/Charts';
import { departments } from '@/lib/data';

const topMetrics = [
  { label: 'Аудитория', value: '48.2K', change: '+8%' },
  { label: 'Сделки', value: '24', change: '+3' },
  { label: 'Объём', value: '18.5 млн', change: '+2.1' },
  { label: 'Конверсия', value: '0.05%', change: '+0.01' },
];

export default function Overview() {
  const router = useRouter();

  return (
    <div>
      <div className="rise" style={{ marginBottom: 16, animationDelay: '0s' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.3 }}>Обзор компании</h1>
        <p style={{ fontSize: 13, color: 'var(--text-soft)', marginTop: 4 }}>Ключевые показатели и динамика по отделам · июнь 2026</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 14 }}>
        {topMetrics.map((m, i) => (
          <div key={m.label} className="card rise" style={{ padding: 16, animationDelay: `${0.05 + i * 0.06}s` }}>
            <div style={{ fontSize: 12, color: 'var(--text-soft)', marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>{m.value}</div>
            <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600, marginTop: 3 }}>↗ {m.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)', gap: 14, marginBottom: 14 }} data-two>
        <div className="card rise" style={{ padding: 18, animationDelay: '0.3s' }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Воронка продаж</div>
          <Funnel compact />
        </div>
        <div className="card rise" style={{ padding: 18, animationDelay: '0.36s' }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Динамика сделок</div>
          <AreaChart data={departments.deals.chart} height={150} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-mut)', marginTop: 6 }}>
            <span>Янв</span><span>Мар</span><span>Май</span><span>Июн</span>
          </div>
        </div>
      </div>

      <div className="rise" style={{ fontSize: 14, fontWeight: 700, margin: '4px 0 8px', animationDelay: '0.42s' }}>Тенденции по отделам</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        <button onClick={() => router.push('/dashboard/content')} className="card card-hover rise" style={{ padding: 16, textAlign: 'left', border: 'none', cursor: 'pointer', fontFamily: 'inherit', animationDelay: '0.48s' }}>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12, color: 'var(--text)' }}>Контент</div>
          <div style={{ marginBottom: 10 }}><BarChart data={departments.content.chart.slice(5)} /></div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>48.2K</div>
          <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>↗ +8% подписчиков</div>
        </button>

        <button onClick={() => router.push('/dashboard/call-center')} className="card card-hover rise" style={{ padding: 16, textAlign: 'left', border: 'none', cursor: 'pointer', fontFamily: 'inherit', animationDelay: '0.54s' }}>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--text)' }}>Контакт-центр</div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}><Donut percent={22} /></div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>487</div>
          <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>конверсия звонков</div>
        </button>

        <button onClick={() => router.push('/dashboard/deals')} className="card card-hover rise" style={{ padding: 16, textAlign: 'left', border: 'none', cursor: 'pointer', fontFamily: 'inherit', animationDelay: '0.6s' }}>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12, color: 'var(--text)' }}>Сделки</div>
          <div style={{ marginBottom: 10 }}><AreaChart data={departments.deals.chart.slice(4)} height={46} /></div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>18.5 млн</div>
          <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600 }}>↗ +2.1 млн ₽</div>
        </button>
      </div>

      <style>{`@media (max-width: 820px) { [data-two] { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
