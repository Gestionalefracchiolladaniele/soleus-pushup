import type { Metadata, Viewport } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', weight: ['700', '800'] });

const SITE = 'https://soleup.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'SoleUp — Lift your heels, beat sitting',
    template: '%s · SoleUp',
  },
  description:
    'A gentle desk break that keeps you energized. SoleUp reminds you to do the soleus push-up (heel raises) from your chair — more energy, sharper focus, less back tension.',
  keywords: [
    'soleus push-up',
    'desk break',
    'sitting',
    'office wellness',
    'heel raises',
    'energy',
    'focus',
  ],
  openGraph: {
    title: 'SoleUp — Lift your heels, beat sitting',
    description: 'The desk break that keeps you energized.',
    url: SITE,
    siteName: 'SoleUp',
    type: 'website',
  },
  icons: { icon: '/favicon.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>{children}</body>
    </html>
  );
}
