import { Building2 } from 'lucide-react';

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <div
      style={{
        width: size, height: size, flexShrink: 0, borderRadius: size * 0.28,
        background: 'linear-gradient(135deg,#5a9788,#8bbcae)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 3px 10px rgba(108,163,150,0.32)',
      }}
    >
      <Building2 size={size * 0.55} color="#fff" strokeWidth={2.2} />
    </div>
  );
}
