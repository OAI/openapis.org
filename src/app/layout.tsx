import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@/components/Analytics';
import { CookieBadge, CookieBanner } from '@/components/CookieBanner';
import { Footer } from '@/components/Footer';
import { LfBar } from '@/components/LfBar';
import { Navbar } from '@/components/Navbar';
import { getNav, getSocial } from '@/lib/content';
import { ICONS, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME } from '@/lib/metadata';
import { isProduction, siteUrl } from '@/lib/site';
import '@/app/fonts.css';
import '@/app/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_NAME,
    template: `%s – ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  icons: ICONS,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: `${siteUrl}/`,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [nav, social] = await Promise.all([getNav(), getSocial()]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <CookieBanner />
        <LfBar />
        <Navbar nav={nav} social={social} />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBadge />
        <Analytics enabled={isProduction} />
      </body>
    </html>
  );
}
