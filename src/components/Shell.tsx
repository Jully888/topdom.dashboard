'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { isAuthed, logout } from '@/lib/auth';
import { deptOrder, departments } from '@/lib/data';
import Logo from '@/components/Logo';
import {
  LayoutGrid, LogOut, Menu, Radio, ShoppingBag, UserCheck,
  PhoneCall, CalendarCheck, FolderKanban, Wallet, HardHat,
} from 'lucide-react';

const icons: Record<string, React.ReactNode> = {
  content: <Radio size={19} />,
  avito: <ShoppingBag size={19} />,
  agents: <UserCheck size={19} />,
  'call-center': <PhoneCall size={19} />,
  sales: <CalendarCheck size={19} />,
  projects: <FolderKanban size={19} />,
  deals: <Wallet size={19} />,
  construction: <HardHat size={19} />,
};

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthed()) router.replace('/login');
    else setReady(true);
  }, [router]);

  if (!ready) return null;

  const go = (href: string) => { router.push(href); if (window.innerWidth < 1024) setOpen(false); };

  const item = (href: string, label: string, icon: React.ReactNode) => {
    const active = pathname === href;
    return (
      <button key={href} onClick={() => go(href)}
        style={{
          display: 'flex', alignItems: 'center', gap: 14, width: '100%',
          padding: '11px 8px', borderRadius: 11, border: 'none', cursor: 'pointer',
          textAlign: 'left', fontFamily: 'inherit', minWidth: 210,
          color: active ? 'var(--accent)' : 'var(--text-soft)',
          background: active ? 'rgba(108,163,150,0.14)' : 'transparent',
          transition: 'background 0.2s',
        }}>
        <span style={{ width: 24, flexShrink: 0, display: 'flex', justifyContent: 'center' }}>{icon}</span>
        <span style={{ fontSize: 13, fontWeight: active ? 600 : 500, whiteSpace: 'nowrap', opacity: open ? 1 : 0, transition: 'opacity 0.2s' }}>{label}</span>
      </button>
    );
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside
        style={{
          position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 50,
          width: open ? 234 : 74, padding: '16px 12px',
          display: 'flex', flexDirection: 'column', gap: 5,
          background: 'linear-gradient(160deg, rgba(255,255,255,0.72), rgba(255,255,255,0.42))',
          backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255,255,255,0.7)',
          boxShadow: '0 8px 30px rgba(90,130,120,0.10)',
          transition: 'width 0.28s cubic-bezier(0.4,0,0.2,1)', overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, minWidth: 210, padding: '0 4px' }}>
          <Logo size={42} />
          <div style={{ opacity: open ? 1 : 0, transition: 'opacity 0.2s' }}>
            <div style={{ fontWeight: 800, fontSize: 15, whiteSpace: 'nowrap' }}>ТопДом</div>
            <div style={{ fontSize: 10, color: 'var(--text-soft)', whiteSpace: 'nowrap' }}>Кабинет руководителя</div>
          </div>
        </div>

        <button onClick={() => setOpen(!open)}
          style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '11px 8px', borderRadius: 11, border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-soft)', minWidth: 210, fontFamily: 'inherit' }}>
          <span style={{ width: 24, flexShrink: 0, display: 'flex', justifyContent: 'center' }}><Menu size={19} /></span>
          <span style={{ fontSize: 13, whiteSpace: 'nowrap', opacity: open ? 1 : 0, transition: 'opacity 0.2s' }}>Свернуть меню</span>
        </button>

        <div style={{ height: 1, background: 'rgba(108,163,150,0.14)', margin: '4px 6px 8px' }} />

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          {item('/dashboard', 'Воронка продаж', <LayoutGrid size={19} />)}
          {deptOrder.map((s) => item(`/dashboard/${s}`, departments[s].title, icons[s]))}
        </nav>

        <button onClick={() => { logout(); router.push('/login'); }}
          style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '11px 8px', borderRadius: 11, border: 'none', background: 'transparent', cursor: 'pointer', color: '#c0574f', minWidth: 210, fontFamily: 'inherit', marginTop: 6 }}>
          <span style={{ width: 24, flexShrink: 0, display: 'flex', justifyContent: 'center' }}><LogOut size={19} /></span>
          <span style={{ fontSize: 13, whiteSpace: 'nowrap', opacity: open ? 1 : 0, transition: 'opacity 0.2s' }}>Выход</span>
        </button>
      </aside>

      {open && (
        <div onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(40,60,55,0.15)', zIndex: 40 }} data-overlay />
      )}

      <div style={{ flex: 1, marginLeft: 74, display: 'flex', flexDirection: 'column', minWidth: 0 }} data-main>
        <header className="card" style={{ position: 'sticky', top: 12, zIndex: 30, margin: '12px 16px 0', padding: '13px 18px', display: 'flex', alignItems: 'center', gap: 14, borderRadius: 14 }}>
          <button onClick={() => setOpen(!open)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text)', display: 'flex', padding: 0 }} aria-label="Меню">
            <Menu size={22} />
          </button>
          <div style={{ fontWeight: 600, fontSize: 15 }}>Кабинет руководителя</div>
          <div style={{ marginLeft: 'auto', width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#5a9788,#8bbcae)' }} />
        </header>

        <main style={{ padding: '18px 16px 32px', flex: 1 }}>{children}</main>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          [data-main] { margin-left: 74px; }
          [data-overlay] { display: none; }
        }
        @media (max-width: 1023px) {
          [data-main] { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  );
}
