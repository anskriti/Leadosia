'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Home,
  Building2,
  FileCheck2,
  Inbox,
  User,
  Settings,
  Shield,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Lock,
  Compass,
  Handshake,
} from 'lucide-react';
import BrandLogo from '@/components/public/BrandLogo';
import { useAuth } from '@/lib/auth/AuthContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, isAuthenticated, loading, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Authentication Guard
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname || '/dashboard')}`);
    }
  }, [loading, isAuthenticated, router, pathname]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-heading">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const isBuyer = profile?.primaryAccountType === 'buyer';
  const isSeller = profile?.primaryAccountType === 'seller';
  const isBroker = profile?.primaryAccountType === 'broker' || profile?.role === 'broker';

  const navLinks = [
    {
      label: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
      active: pathname === '/dashboard',
    },
    // Broker-specific
    ...(isBroker
      ? [
          {
            label: 'My Listed Inventory',
            href: '/dashboard/properties',
            icon: Building2,
            active: pathname.startsWith('/dashboard/properties'),
          },
          {
            label: 'Assigned Leads',
            href: '/dashboard/enquiries',
            icon: Inbox,
            active: pathname.startsWith('/dashboard/enquiries'),
          },
        ]
      : []),
    // Buyer-specific
    ...(isBuyer
      ? [
          {
            label: 'My Requirements',
            href: '/dashboard/requirements',
            icon: Compass,
            active: pathname.startsWith('/dashboard/requirements'),
          },
          {
            label: 'My Enquiries',
            href: '/dashboard/enquiries',
            icon: Inbox,
            active: pathname.startsWith('/dashboard/enquiries'),
          },
        ]
      : []),
    // Seller-specific
    ...(isSeller
      ? [
          {
            label: 'My Properties',
            href: '/dashboard/properties',
            icon: Building2,
            active: pathname.startsWith('/dashboard/properties'),
          },
          {
            label: 'My Enquiries',
            href: '/dashboard/enquiries',
            icon: Inbox,
            active: pathname.startsWith('/dashboard/enquiries'),
          },
        ]
      : []),
    ...(!isBuyer && !isSeller && !isBroker
      ? [
          {
            label: 'My Enquiries',
            href: '/dashboard/enquiries',
            icon: Inbox,
            active: pathname.startsWith('/dashboard/enquiries'),
          },
        ]
      : []),
    {
      label: 'Property Marketplace',
      href: '/real-estate/properties',
      icon: Home,
      external: true,
    },
    {
      label: 'Profile & Preferences',
      href: '/dashboard/profile',
      icon: User,
      active: pathname === '/dashboard/profile',
    },
    {
      label: 'Account Security',
      href: '/dashboard/security',
      icon: Shield,
      active: pathname === '/dashboard/security',
    },
    {
      label: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
      active: pathname === '/dashboard/settings',
    },
  ];

  const handleLogout = async () => {
    await signOut();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-900 flex flex-col lg:flex-row antialiased font-sans">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-white border-r border-slate-200/90 shrink-0 sticky top-0 h-screen z-20">
        {/* Brand / Logo */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-100">
          <Link href="/" className="flex items-center">
            <BrandLogo variant="full" size="sm" />
          </Link>
        </div>

        {/* User Card Pill */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-navy-900 to-blue-600 text-white flex items-center justify-center font-bold text-sm font-heading shadow-soft-xs">
              {(profile?.displayName || user.displayName || user.email || 'U').charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">
                {profile?.displayName || user.displayName || 'Leadosia Member'}
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`inline-block w-2 h-2 rounded-full ${
                    isBroker ? 'bg-indigo-500' : isBuyer ? 'bg-blue-500' : isSeller ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}
                />
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider font-heading">
                  {isBroker
                    ? profile?.status === 'pending'
                      ? 'Broker (Pending Review)'
                      : 'Broker Partner'
                    : isBuyer
                    ? 'Verified Buyer'
                    : isSeller
                    ? 'Verified Seller'
                    : 'Member Account'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50/60 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                  <span>{item.label}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 opacity-60 group-hover:opacity-100" />
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  item.active
                    ? 'bg-blue-50 text-blue-700 font-bold shadow-soft-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      item.active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.active && <ChevronRight className="w-3.5 h-3.5 text-blue-600" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Sign-out button */}
        <div className="p-3 border-t border-slate-100">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Top Mobile Bar */}
      <header className="lg:hidden h-16 bg-white border-b border-slate-200 px-4 flex items-center justify-between sticky top-0 z-30 shadow-soft-xs">
        <Link href="/" className="flex items-center">
          <BrandLogo variant="full" size="sm" />
        </Link>

        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              isBroker
                ? 'bg-indigo-50 text-indigo-700'
                : isBuyer
                ? 'bg-blue-50 text-blue-700'
                : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {isBroker ? 'Broker' : isBuyer ? 'Buyer' : isSeller ? 'Seller' : 'Member'}
          </span>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Dashboard Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-40 overflow-y-auto p-4 space-y-4 animate-in slide-in-from-top-2 duration-200 border-t border-slate-100">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
            <div className="font-bold text-slate-900">{profile?.displayName || user.displayName}</div>
            <div className="text-slate-500 text-[11px] truncate">{user.email}</div>
          </div>

          <nav className="space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{item.label}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between p-3 rounded-xl text-xs font-semibold ${
                    item.active ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{item.label}</span>
                  </div>
                  {item.active && <ChevronRight className="w-3.5 h-3.5 text-blue-600" />}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl text-xs font-bold text-rose-600 bg-rose-50"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">{children}</div>
      </main>
    </div>
  );
}
