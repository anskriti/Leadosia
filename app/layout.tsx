import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import WhatsAppWidget from '@/components/public/WhatsAppWidget';
import BackToTop from '@/components/public/BackToTop';
import CookieBanner from '@/components/public/CookieBanner';
import Preloader from '@/components/public/Preloader';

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
  title: 'Leadoosia — Lead Today. Grow Tomorrow. | Performance Marketing Agency',
  description:
    'Full-stack performance customer acquisition agency. We scale qualified customer pipeline for Real Estate, Healthcare, and B2B enterprises using algorithmic 0–100 lead scoring, high-converting creative, and Meta/Google CAPI funnels.',
  keywords: [
    'performance marketing agency',
    'lead acquisition platform',
    'real estate lead generation',
    'healthcare patient acquisition',
    'b2b demand generation',
    'lead scoring engine',
    'meta ads conversion api',
    'google ads performance max',
  ],
  authors: [{ name: 'Leadoosia Growth Architects' }],
  metadataBase: new URL('https://leadoosia.com'),
  openGraph: {
    title: 'Leadoosia — Customer Acquisition & Lead Intelligence Platform',
    description:
      'Lead Today. Grow Tomorrow. Algorithmic lead qualification and multi-channel acquisition that scales revenue, not just clicks.',
    url: 'https://leadoosia.com',
    siteName: 'Leadoosia',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Leadoosia Growth Engine',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leadoosia — Performance Marketing & Lead Intelligence',
    description: 'Lead Today. Grow Tomorrow. Closed-loop customer acquisition systems.',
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
      <body className="font-sans antialiased bg-brand-bg text-brand-ink selection:bg-blue-600 selection:text-white min-h-screen flex flex-col">
        <Preloader />
        <Header />
        <main className="flex-grow pt-[72px]">{children}</main>
        <Footer />
        <WhatsAppWidget />
        <BackToTop />
        <CookieBanner />
      </body>
    </html>
  );
}
