'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import BrandLogo from '@/components/public/BrandLogo';
import { AdminAuthProvider, useAdminAuth, AdminRole } from '@/lib/auth/AdminAuthContext';
import {
  LayoutDashboard,
  Users,
  Building2,
  TrendingUp,
  Calendar,
  Sparkles,
  FileText,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  Shield,
  ChevronDown,
  LogOut,
  ExternalLink,
  ShieldAlert,
  Lock,
  Menu,
  X,
  Home,
  UserCheck,
  Compass,
  CalendarCheck,
  Layers,
  Award,
  Activity,
  Clock,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { adminUser, isAuthenticated, isLoading, logout, switchRole } = useAdminAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (!globalSearchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const results = await DataService.searchOperations(globalSearchQuery, { limit: 8 });
        setSearchResults(results);
      } catch (err) {
        console.error('Operational search failed:', err);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [globalSearchQuery]);

  // If on login page, render children directly (no sidebar/header)
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !isLoginPage) {
      router.replace('/admin/login');
    }
  }, [isAuthenticated, isLoading, isLoginPage, router]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileNavOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape key & manage body scroll lock
  useEffect(() => {
    if (!mobileNavOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileNavOpen]);

  // Close mobile drawer on resize to desktop (md breakpoint: 768px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isLoginPage) {
    return <>{children}</>;
  }

  // Loading state while verifying credentials from localStorage
  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#070D1D] flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 tracking-wider uppercase font-heading">
          <Lock className="w-3.5 h-3.5 text-blue-400" />
          <span>Verifying Security Clearance...</span>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'SLA Dashboard', href: '/admin/operations/sla', icon: Clock, badge: 'SLA' },
    { label: 'Visits & Calendar', href: '/admin/operations/calendar', icon: CalendarCheck, badge: 'Ops' },
    { label: 'Disputes Queue', href: '/admin/disputes', icon: ShieldAlert, badge: 'Ops' },
    { label: 'Partner Ops', href: '/admin/operations/partners', icon: Building2, badge: 'Ops' },
    { label: 'Operational Reports', href: '/admin/reports', icon: TrendingUp, badge: 'Reports' },
    { label: 'Leads & Scoring', href: '/admin/leads', icon: Users, badge: 'Live' },
    { label: 'Properties', href: '/admin/properties', icon: Home, badge: 'New' },
    { label: 'Brokers', href: '/admin/brokers', icon: Building2, badge: 'Partners' },
    { label: 'Legal Documents', href: '/admin/legal', icon: FileText, badge: 'Legal' },
    { label: 'Projects', href: '/admin/projects', icon: Layers, badge: 'Phase 7' },
    { label: 'Builders', href: '/admin/builders', icon: Building2, badge: 'Phase 7' },
    { label: 'IVF Clinics', href: '/admin/ivf-providers', icon: Activity, badge: 'Phase 8' },
    { label: 'Sellers', href: '/admin/sellers', icon: UserCheck },
    { label: 'Buyers', href: '/admin/buyers', icon: Compass, badge: 'Phase 4' },
    { label: 'Matches', href: '/admin/matches', icon: Sparkles, badge: 'Phase 5' },
    { label: 'Site Visits', href: '/admin/site-visits', icon: CalendarCheck, badge: 'Phase 6' },
    { label: 'Deals & Outcomes', href: '/admin/deals', icon: Award, badge: 'Phase 6' },
    { label: 'Clients & Capacity', href: '/admin/clients', icon: Building2 },
    { label: 'Ad Campaigns', href: '/admin/campaigns', icon: TrendingUp },
    { label: 'Appointments', href: '/admin/appointments', icon: Calendar },
    { label: 'AI SEO Suite', href: '/admin/seo', icon: Sparkles, badge: 'AI' },
    { label: 'Blog & Content', href: '/admin/blog', icon: FileText },
    { label: 'Settings & Tracking', href: '/admin/settings', icon: Settings },
  ];

  const notifications = [
    { title: 'New High-Intent Lead', desc: 'Rajesh Mukherjee scored 88/100 (Real Estate)', time: '10m ago' },
    { title: 'Appointment Booked', desc: 'Ananya Roy confirmed CBCT Scan for Sep 11', time: '1h ago' },
    { title: 'Campaign Alert', desc: 'New Town Luxury Residences pacing at 3.8x ROAS', time: '3h ago' },
  ];

  const handleLogout = async () => {
    await logout();
    router.replace('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col antialiased">
      {/* Mobile Drawer Navigation (Overlay + Panel) */}
      {mobileNavOpen && (
        <div
          id="admin-mobile-drawer"
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation Menu"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              {/* Drawer Header: Logo + Close Button */}
              <div className="p-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
                <Link
                  href="/admin"
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <BrandLogo variant="full" size="sm" />
                  <div className="border-l border-slate-200 pl-2.5">
                    <div className="text-[11px] font-bold text-slate-800 uppercase tracking-wider leading-tight">
                      Control Room
                    </div>
                    <div className="text-[9px] text-blue-600 font-semibold tracking-wide">
                      Internal System
                    </div>
                  </div>
                </Link>

                {/* Close Button (X) */}
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Nav Menu */}
              <nav className="p-3 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileNavOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100 shadow-soft-sm'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                            item.badge === 'Live'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer: Clearance Role Switcher & Account Details */}
            <div className="p-4 border-t border-slate-100 space-y-3 bg-slate-50/60">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Active Clearance Role
                </label>
                <select
                  value={adminUser?.role || 'superAdmin'}
                  onChange={(e) => switchRole(e.target.value as AdminRole)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 font-medium focus:outline-none"
                >
                  <option value="superAdmin">Super Admin (Full Access)</option>
                  <option value="marketing">Marketing Director</option>
                  <option value="sales">Sales & Lead Qualifier</option>
                  <option value="seo">SEO & Content Manager</option>
                </select>
              </div>

              {/* Current Account Details */}
              <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white font-bold text-[11px] flex items-center justify-center flex-shrink-0">
                    {adminUser?.name?.charAt(0) || 'A'}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-800 truncate">{adminUser?.name}</div>
                    <div className="text-[10px] text-slate-400 truncate">{adminUser?.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setMobileNavOpen(false);
                    handleLogout();
                  }}
                  title="Sign Out"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  aria-label="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => {
                  setMobileNavOpen(false);
                  handleLogout();
                }}
                className="w-full py-1.5 px-3 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-xs font-semibold text-slate-600 transition-colors flex items-center justify-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-1">
        {/* Left Sidebar (Desktop only) */}
        <aside className="w-64 bg-white border-r border-slate-200/90 flex flex-col justify-between hidden md:flex sticky top-0 h-screen z-30 flex-shrink-0">
          <div>
            {/* Logo */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <Link href="/admin" className="flex items-center gap-2.5">
                <BrandLogo variant="full" size="sm" />
                <div className="border-l border-slate-200 pl-2.5">
                  <div className="text-[11px] font-bold text-slate-800 uppercase tracking-wider leading-tight">
                    Control Room
                  </div>
                  <div className="text-[9px] text-blue-600 font-semibold tracking-wide">
                    Internal System
                  </div>
                </div>
              </Link>
            </div>

            {/* Nav Menu */}
            <nav className="p-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-bold border border-blue-100 shadow-soft-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                          item.badge === 'Live'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User Profile & Role Switcher & Logout */}
          <div className="p-4 border-t border-slate-100 space-y-3 bg-slate-50/60">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Active Clearance Role
              </label>
              <select
                value={adminUser?.role || 'superAdmin'}
                onChange={(e) => switchRole(e.target.value as AdminRole)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 font-medium focus:outline-none"
              >
                <option value="superAdmin">Super Admin (Full Access)</option>
                <option value="marketing">Marketing Director</option>
                <option value="sales">Sales & Lead Qualifier</option>
                <option value="seo">SEO & Content Manager</option>
              </select>
            </div>

            {/* Current Account Details */}
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-blue-600 text-white font-bold text-[11px] flex items-center justify-center flex-shrink-0">
                  {adminUser?.name?.charAt(0) || 'A'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 truncate">{adminUser?.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">{adminUser?.email}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                title="Sign Out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                aria-label="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-1.5 px-3 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-xs font-semibold text-slate-600 transition-colors flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <header className="h-16 bg-white border-b border-slate-200/90 px-3 sm:px-6 flex items-center justify-between sticky top-0 z-20 gap-2">
            {/* Left: Mobile hamburger + Mobile Brand Mark + Search */}
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 max-w-xs sm:max-w-md">
              {/* Hamburger Button (Mobile Only) */}
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-shrink-0"
                aria-label="Open navigation menu"
                aria-expanded={mobileNavOpen}
                aria-controls="admin-mobile-drawer"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Mobile Brand Mark */}
              <Link href="/admin" className="md:hidden flex items-center gap-1.5 flex-shrink-0" aria-label="Control Room">
                <BrandLogo variant="mark" size="sm" />
              </Link>

              {/* Search */}
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={globalSearchQuery}
                  onChange={(e) => {
                    setGlobalSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  placeholder="Search leads, matches, properties, partners, disputes..."
                  className="w-full pl-8 sm:pl-9 pr-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 truncate"
                />

                {/* Search Results Dropdown */}
                {searchOpen && globalSearchQuery.trim().length > 0 && (
                  <>
                    <div 
                      className="fixed inset-0 z-30" 
                      onClick={() => setSearchOpen(false)} 
                    />
                    <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-xl border border-slate-200/80 p-2 z-40 max-h-80 overflow-y-auto">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
                        Operational Search Results ({searchResults.length})
                      </div>
                      {searchResults.length === 0 ? (
                        <div className="text-xs text-slate-500 p-3 text-center">
                          No matching records found.
                        </div>
                      ) : (
                        <div className="space-y-1">
                          {searchResults.map((res) => (
                            <Link
                              key={`${res.entityType}-${res.id}`}
                              href={res.link}
                              onClick={() => {
                                setSearchOpen(false);
                                setGlobalSearchQuery('');
                              }}
                              className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors group"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                    res.entityType === 'lead' ? 'bg-blue-50 text-blue-700' :
                                    res.entityType === 'dispute' ? 'bg-amber-50 text-amber-700' :
                                    res.entityType === 'partner' ? 'bg-purple-50 text-purple-700' :
                                    res.entityType === 'match' ? 'bg-emerald-50 text-emerald-700' :
                                    'bg-slate-100 text-slate-700'
                                  }`}>
                                    {res.entityType}
                                  </span>
                                  <span className="text-xs font-semibold text-slate-800 truncate group-hover:text-blue-600">
                                    {res.title}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-500 truncate mt-0.5">
                                  {res.subtitle}
                                </div>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 ml-2 flex-shrink-0" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right widgets */}
            <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
              {/* Notification Popover */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 relative focus:outline-none"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600" />
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-soft-lg border border-slate-200 p-3 z-30 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs font-bold text-slate-800">
                      <span>Notifications Center</span>
                      <span className="text-[10px] text-blue-600">3 New</span>
                    </div>
                    <div className="divide-y divide-slate-50">
                      {notifications.map((n, i) => (
                        <div key={i} className="py-2.5">
                          <div className="text-xs font-bold text-slate-900">{n.title}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{n.desc}</div>
                          <div className="text-[10px] text-slate-400 mt-1">{n.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="h-6 w-px bg-slate-200" />

              {/* User Avatar & Logout */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-white font-bold text-xs flex items-center justify-center shadow-sm flex-shrink-0">
                    {adminUser?.name?.charAt(0) || 'A'}
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-bold text-slate-900 leading-tight">{adminUser?.name}</div>
                    <div className="text-[10px] text-slate-400 font-medium capitalize">{adminUser?.roleTitle}</div>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 text-xs font-medium transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </header>

          {/* Page Body */}
          <main className="flex-1 w-full min-w-0 p-4 sm:p-6 md:p-8 overflow-y-auto">{children}</main>
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </AdminAuthProvider>
  );
}
