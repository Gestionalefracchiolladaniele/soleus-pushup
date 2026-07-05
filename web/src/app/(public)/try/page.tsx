import type { Metadata } from 'next';
import { TryClient } from './TryClient';

/**
 * Public, no-login "Soleus Snack": anyone can do one guided heel-raise right in
 * the browser. Top-of-funnel + SEO + shareable. The metadata/OG below make the
 * link look good when shared on Slack/WhatsApp/X (the viral multiplier).
 */
export const metadata: Metadata = {
  title: 'Try a 30-second soleus push-up',
  description:
    'A free, guided desk break: lift your heels for 30 seconds and beat sitting. No sign-up needed — try the soleus push-up right in your browser.',
  alternates: { canonical: '/try' },
  openGraph: {
    title: 'Try a 30-second soleus push-up',
    description:
      'Lift your heels at your desk for 30 seconds. The desk break that keeps you energized — try it free, no sign-up.',
    url: 'https://soleup.app/try',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Try a 30-second soleus push-up',
    description: 'The desk break that keeps you energized. Try it free in your browser.',
  },
};

export default function TryPage() {
  return <TryClient />;
}
