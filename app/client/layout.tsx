'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import BrandLogo from '@/components/public/BrandLogo';
import { ClientAuthProvider, useClientAuth } from '@/lib/auth/ClientAuthContext';
import {
  Building2,
  LogOut,
  ShieldCheck,
  Lock,
} from 'lucide-react';

function ClientPortalLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { clientUser, isAuthenticated, isLoading, logout } = useClientAuth();

  const isLoginPage = pathname === '/client/login';

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !isLoginPage) {
      router.replace('/client/login');
    }
  }, [isAuthenticated, isLoading, isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center text-slate-700 font-sans">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 tracking-wider uppercase font-heading">
          <Lock className="w-3.5 h-3.5 text-blue-600" />
          <span>Verifying Partner Session...</span>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    router.replace('/client/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col antialiased font-sans">
      {/* Client Header */}
      <header className="h-16 bg-white border-b border-slate-200/90 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-soft-sm">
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

        {/* Client Identity & Logout */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="w-6 h-6 rounded-lg bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">
              <Building2 className="w-3.5 h-3.5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-900 leading-tight">
                {clientUser?.companyName}
              </div>
              <div className="text-[10px] text-slate-400 font-medium">
                {clientUser?.representativeEmail}
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-xs font-semibold text-slate-600 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}

export default function ClientPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClientAuthProvider>
      <ClientPortalLayoutContent>{children}</ClientPortalLayoutContent>
    </ClientAuthProvider>
  );
}
