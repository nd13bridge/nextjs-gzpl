import type { Metadata, Viewport } from 'next';
import './globals.css';
import { sans, serif } from './fonts';
import { firm } from '@/lib/content';
import { jsonLd, siteSchema } from '@/lib/schema';
import SiteHeader from './components/site-header';
import ConsentManager from './components/consent/consent-manager';

export const metadata: Metadata = {
  title: firm.name,
  description: firm.description,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#171817',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteSchema())} />
        <ConsentManager />
      </body>
    </html>
  );
}
