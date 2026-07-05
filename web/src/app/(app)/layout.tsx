import { AppSidebar } from '@/components/AppSidebar';
import { AppTopbar } from '@/components/AppTopbar';
import { AuroraBackground } from '@/components/AuroraBackground';
import { getAppData } from '@/lib/appData';
import { getTheme, getWorld, nextUnlock, themeRoster } from '@soleup/shared';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { profile, settings, worldState, totalCompleted, isDemo } = await getAppData();
  // per-world progress drives the next-unlock hint, scoped to the active biome
  const total = totalCompleted;
  const world = getWorld(settings.activeWorld);
  const theme = getTheme(world, worldState.activeTheme);
  const next = nextUnlock({ ...world, inhabitants: themeRoster(world, theme.id) }, total);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-deep)' }}>
      <AppSidebar
        total={total}
        nextLabel={next?.inhabitant.label ?? null}
        nextRemaining={next?.remaining ?? null}
        nextThreshold={next?.inhabitant.threshold ?? null}
      />
      <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
        {/* same warm aurora background as the landing, behind the content */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <AuroraBackground />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <AppTopbar profile={profile} isDemo={isDemo} />
          <main style={{ padding: 'clamp(20px,3vw,36px)' }}>{children}</main>
        </div>
      </div>
    </div>
  );
}
