import { PublicFooter } from '@/components/PublicFooter';
import { PublicNav } from '@/components/PublicNav';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', color: 'var(--text-high)', background: 'var(--bg-deep)' }}>
      <PublicNav />
      {children}
      <PublicFooter />
    </div>
  );
}
