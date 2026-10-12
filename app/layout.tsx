import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import PublicShell from '@/components/layout/PublicShell';
import { AuthProvider } from '@/lib/auth/AuthContext';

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
  title: 'Leadosia | Two-Sided Verified Lead Generation & Matchmaking Marketplace',
  description:
    'Find the right match. Connect with confidence. Leadosia helps people and businesses discover, qualify, and connect through verified, structured matching across property, fertility, and specialized services.',
  keywords: [
    'verified marketplace',
    'real estate matchmaking',
    'verified property leads',
    'ivf clinic directory',
    'fertility clinic matching',
    'builder project leads',
    'buyer requirement matching',
  ],
  authors: [{ name: 'Leadosia Operations' }],
  metadataBase: new URL('https://leadosia.com'),
  openGraph: {
    title: 'Leadosia | Verified Matchmaking & Qualified Connections',
    description:
      'Find the right match. Connect with confidence. Structured requirement collection, title & clinic verification, and deterministic matchmaking.',
    url: 'https://leadosia.com',
    siteName: 'Leadosia',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Leadosia Marketplace',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leadosia | Verified Matching & Qualified Connections',
    description: 'Find the right match. Connect with confidence across real estate and healthcare.',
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
