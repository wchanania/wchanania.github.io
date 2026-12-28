import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Link from '@/components/Link';
import type { ReactNode } from 'react';
import { AskProvider } from '@/components/Ask';
import { Nav } from '@/components/Nav';
import { site } from '@/lib/content';
import './globals.css';

const description = `${site.name} is a ${site.role} at VTS who works with enterprise clients and builds the integrations, automation, and AI that support them.`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description,
  openGraph: { siteName: site.name, type: 'website', images: ['/share.png'] },
  twitter: { card: 'summary_large_image' },
  icons: '/icon.svg',
};
export const viewport: Viewport = { themeColor: '#0a0a0b', colorScheme: 'dark' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <AskProvider>
          <Nav />
          <main id="main">{children}</main>
        </AskProvider>
        <footer className="foot"><div>
          <p>Have an integration problem or a project in mind? <Link href="/contact/">Send me a message</Link></p>
          <p><a href={site.linkedin}>LinkedIn</a><a href={site.github}>GitHub</a></p>
        </div></footer>
      </body>
    </html>
  );
}
