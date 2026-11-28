'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import WhatsAppWidget from '@/components/public/WhatsAppWidget';
import BackToTop from '@/components/public/BackToTop';
import CookieBanner from '@/components/public/CookieBanner';
import Preloader from '@/components/public/Preloader';
import PageBackground from '@/components/public/PageBackground';
import MobileStickyActionBar from '@/components/layout/MobileStickyActionBar';

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPortal =
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/client') ||
    pathname?.startsWith('/dashboard');

  if (isPortal) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      <Preloader />
      <Header />
      <PageBackground />
      <main className="flex-grow pt-16 sm:pt-[70px] lg:pt-[76px] pb-20 sm:pb-0 relative z-10">
        {children}
      </main>
      <Footer />
      <WhatsAppWidget />
      <MobileStickyActionBar />
      <BackToTop />
      <CookieBanner />
    </div>
  );
}
