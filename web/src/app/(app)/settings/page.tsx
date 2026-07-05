import { SettingsForm } from '@/components/SettingsForm';
import { getAppData } from '@/lib/appData';
import { isPro, proLabel } from '@/lib/pro';

export default async function SettingsPage() {
  const { profile, settings, isDemo } = await getAppData();
  return (
    <SettingsForm
      initial={settings}
      isPro={isPro(profile)}
      proLabel={proLabel(profile)}
      isDemo={isDemo}
    />
  );
}
