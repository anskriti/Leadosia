'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';

export default function MobileStickyActionBar() {
  const pathname = usePathname();
  const [isTyping, setIsTyping] = useState(false);

  // Hide on admin/portal routes and dedicated auth routes
  const isAuthOrPortal =
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/dashboard') ||
    pathname?.startsWith('/client') ||
    pathname === '/login' ||
    pathname === '/signup' ||
    pathname === '/forgot-password' ||
    pathname === '/reset-password' ||
    pathname === '/verify-email';

  // Listen for user typing in form fields to hide sticky bar and prevent keyboard overlap
  useEffect(() => {
    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        setIsTyping(true);
      }
    };

    const handleFocusOut = () => {
      setIsTyping(false);
    };

    window.addEventListener('focusin', handleFocusIn);
    window.addEventListener('focusout', handleFocusOut);
    return () => {
      window.removeEventListener('focusin', handleFocusIn);
      window.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  if (isAuthOrPortal || isTyping) {
    return null;
  }

  // Uses config number and default message from siteConfig
  const waUrl = getWhatsAppUrl();

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-transform duration-200">
      <div className="grid grid-cols-3 gap-2">
        {/* 1. Find a Flat */}
        <Link
          href="/real-estate/buy"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-blue-50/80 hover:bg-blue-100 text-blue-700 transition-colors group"
        >
          <Home className="w-4 h-4 text-blue-600 mb-0.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-bold tracking-tight">Find a Flat</span>
        </Link>

        {/* 2. Sell Property */}
        <Link
          href="/real-estate/sell"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors group"
        >
          <PlusCircle className="w-4 h-4 text-slate-700 mb-0.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-bold tracking-tight">Sell Property</span>
        </Link>

        {/* 3. WhatsApp Direct (verified to use siteConfig.whatsapp) */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] transition-colors group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366] mb-0.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-bold tracking-tight">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}