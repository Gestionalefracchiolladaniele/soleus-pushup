import { StatsView } from '@/components/StatsView';
import { getAppData } from '@/lib/appData';
import { isPro } from '@/lib/pro';

export default async function StatsPage() {
  const { profile, sessions, settings } = await getAppData();
  return (
    <StatsView
      sessions={sessions}
      isPro={isPro(profile)}
      intervalMinutes={settings.intervalMinutes}
    />
  );
}
