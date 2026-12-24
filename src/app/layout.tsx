import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { AppShell } from '@/components/AppShell';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

function resolveSiteUrl(): URL {
  if (process.env.NEXT_PUBLIC_SITE_URL) return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  if (process.env.VERCEL_URL) return new URL(`https://${process.env.VERCEL_URL}`);
  if (process.env.URL) return new URL(process.env.URL);
  return new URL('http://localhost:3001');
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: resolveSiteUrl(),
  title: {
    default: 'Keerthi Hospitals — Compassionate Multispeciality Care in Sangareddy',
    template: '%s | Keerthi Hospitals, Sangareddy',
  },
  description:
    'Keerthi Hospitals in Fasalwadi, Sangareddy offers 24x7 emergency care, general medicine, surgery, maternity & child care, orthopedics, and diagnostics.',
  keywords: [
    'Keerthi Hospitals',
    'hospital in Fasalwadi',
    'Sangareddy hospital',
    '24x7 emergency care Sangareddy',
    'multispeciality hospital Sangareddy',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Keerthi Hospitals',
    title: 'Keerthi Hospitals — Sangareddy, Telangana',
    description:
      '24x7 Multispeciality Care in Fasalwadi, Sangareddy. Emergency & Trauma, General Medicine, General Surgery, Maternity & Child Care, Orthopedics, Diagnostics.',
    images: [{ url: '/images/facility/hospital-building.webp', width: 1200, height: 675, alt: 'Keerthi Hospitals campus in Fasalwadi, Sangareddy' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
