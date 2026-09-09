'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
          <Link href="/client" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              L
            </div>
            <div>
              <div className="font-heading font-extrabold text-sm text-slate-900 leading-none">
                Customer Opportunity Portal
              </div>
              <div className="text-[10px] text-slate-400 font-medium mt-0.5">
                Powered by Leadoosia Lead Engine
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
