import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import PublicShell from '@/components/layout/PublicShell';
import { AuthProvider } from '@/lib/auth/AuthContext';
import { siteConfig } from '@/config/site';
import { featureFlags } from '@/config/featureFlags';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Resale Flats in Kolkata | Confirmed Listings | Leadoosia',
  description:
    'Resale flats in Kolkata, confirmed and checked. Tell us what you need and our team will get back to you quickly.',
  keywords: [
    'resale flats in kolkata',
    'kolkata apartments',
    'buy flat kolkata',
    'salt lake flats',
    'newtown resale property',
    'south kolkata flats',
    'kolkata property brokers',
    'kolkata real estate',
  ],
  authors: [{ name: 'Leadoosia Operations' }],
  metadataBase: new URL(siteConfig.url),
  robots: {
    index: featureFlags.publicLaunch,
    follow: featureFlags.publicLaunch,
    nocache: !featureFlags.publicLaunch,
  },
  openGraph: {
    title: 'Resale Flats in Kolkata | Confirmed Listings | Leadoosia',
    description:
      'Resale flats in Kolkata, confirmed and checked. Tell us what you need and our team will get back to you quickly.',
    url: siteConfig.url,
    siteName: 'Leadoosia',
    images: [
      {
        url: `${siteConfig.url}/images/hero-skyline.jpg`,
        width: 1200,
        height: 630,
        alt: 'Leadoosia Kolkata Resale Property',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resale Flats in Kolkata | Confirmed Listings | Leadoosia',
    description:
      'Resale flats in Kolkata, confirmed and checked. Tell us what you need and our team will get back to you quickly.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-sans antialiased text-brand-ink selection:bg-blue-600 selection:text-white min-h-screen flex flex-col">
        <AuthProvider>
          <PublicShell>{children}</PublicShell>
        </AuthProvider>
      </body>
    </html>
  );
}
