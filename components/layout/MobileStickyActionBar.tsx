'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';

export default function MobileStickyActionBar() {
  const pathname = usePathname();

  // Hide on admin/portal routes
  if (
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/dashboard') ||
    pathname?.startsWith('/client')
  ) {
    return null;
  }

  const waUrl = getWhatsAppUrl("Hi, I'm looking for a flat in Kolkata.");

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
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

        {/* 3. WhatsApp Direct */}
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
