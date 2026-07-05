import { AuroraBackground } from '@/components/AuroraBackground';
import { LoginForm } from '@/components/LoginForm';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Log in' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-deep)',
      }}
    >
      <AuroraBackground />
      <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <LoginForm next={next ?? '/onboarding'} />
      </div>
    </main>
  );
}
