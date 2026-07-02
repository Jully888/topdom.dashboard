'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { login, isAuthed } from '@/lib/auth';
import Logo from '@/components/Logo';
import { Lock, Mail, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isAuthed()) router.replace('/dashboard');
  }, [router]);

  if (!mounted) return null;

  const submit = () => {
    setError('');
    if (login(email, password)) router.push('/dashboard');
    else setError('Неверный email или пароль');
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '14px 16px 14px 46px', borderRadius: 14,
    border: '1px solid rgba(255,255,255,0.9)', background: 'rgba(255,255,255,0.75)',
    fontSize: 15, outline: 'none', fontFamily: 'inherit', color: 'var(--text)',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div className="card rise" style={{ width: '100%', maxWidth: 420, borderRadius: 26, padding: 40 }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{ display: 'inline-flex', marginBottom: 16 }}><Logo size={60} /></div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text)' }}>ТопДом</h1>
          <p style={{ color: 'var(--text-soft)', fontSize: 14, marginTop: 4 }}>Кабинет руководителя</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: 16, top: 15, color: 'var(--text-soft)' }} />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()} placeholder="director@topdom.ru" style={inputStyle} />
          </div>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: 16, top: 15, color: 'var(--text-soft)' }} />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()} placeholder="••••••••" style={inputStyle} />
          </div>

          {error && (
            <div style={{ padding: 12, borderRadius: 12, background: 'rgba(224,120,120,0.12)', color: '#c0574f', fontSize: 14, textAlign: 'center' }}>{error}</div>
          )}

          <div style={{ padding: 12, borderRadius: 12, background: 'rgba(108,163,150,0.12)', color: 'var(--accent-deep)', fontSize: 13, textAlign: 'center' }}>
            Демо-доступ: director@topdom.ru / topdom2024
          </div>

          <button onClick={submit}
            style={{ width: '100%', padding: 15, borderRadius: 14, border: 'none', cursor: 'pointer', color: '#fff', fontSize: 15, fontWeight: 600, background: 'linear-gradient(135deg,#5a9788,#6ca396)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'inherit' }}>
            Войти <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
