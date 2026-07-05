import { OnboardingFlow } from '@/components/OnboardingFlow';
import { getAppData } from '@/lib/appData';
import { redirect } from 'next/navigation';

/**
 * Onboarding shows ONLY on the first login (CLAUDE.md D17). Once the user has
 * completed it (their profile has `disclaimerAccepted`), we send them straight to
 * the dashboard — returning users never see the intro again. In preview/demo
 * (no backend) we always show it so the flow stays viewable.
 */
export default async function OnboardingPage() {
  const { profile, isDemo } = await getAppData();
  if (!isDemo && profile.disclaimerAccepted) {
    redirect('/dashboard');
  }
  return <OnboardingFlow />;
}
