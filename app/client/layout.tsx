'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/public/BrandLogo';
import {
  TrendingUp,
  Users,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  Building2,
} from 'lucide-react';

export default function ClientPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col antialiased">
      {/* Client Header */}
      <header className="h-16 bg-white border-b border-slate-200/90 px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link href="/client" className="flex items-center gap-3">
            <BrandLogo variant="full" size="sm" />
            <div className="border-l border-slate-200 pl-3">
              <div className="font-heading font-bold text-xs text-slate-800 leading-none">
                Opportunity Portal
              </div>
              <div className="text-[10px] text-blue-600 font-medium mt-1">
                Client Workspace
              </div>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
          <Link
            href="/admin"
            className="hover:text-blue-600 py-1 flex items-center gap-1"
          >
            <span>Admin Control Room</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/"
            className="hover:text-blue-600 py-1 flex items-center gap-1"
          >
            <span>Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
