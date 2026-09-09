'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [role, setRole] = useState<'superAdmin' | 'marketing' | 'sales' | 'seo'>('superAdmin');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const navItems = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard },
    { label: 'Leads & Scoring', href: '/admin/leads', icon: Users, badge: 'Live' },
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

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col antialiased">
      <div className="flex flex-1">
        {/* Left Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200/90 flex flex-col justify-between hidden md:flex sticky top-0 h-screen z-30">
          <div>
            {/* Logo */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <Link href="/admin" className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-navy-900 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                  L
                </div>
                <div>
                  <div className="font-heading font-extrabold text-sm text-slate-900 leading-none">
                    Growth Control Room
                  </div>
                  <div className="text-[10px] text-blue-600 font-semibold uppercase tracking-wider mt-0.5">
                    Internal Mission Control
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

          {/* Quick Cross-links & Role switcher */}
          <div className="p-4 border-t border-slate-100 space-y-3 bg-slate-50/60">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Active Simulation Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 font-medium focus:outline-none"
              >
                <option value="superAdmin">Super Admin (Full Access)</option>
                <option value="marketing">Marketing Director</option>
                <option value="sales">Sales & Lead Qualifier</option>
                <option value="seo">SEO & Content Manager</option>
              </select>
            </div>

            <div className="flex flex-col space-y-1 text-xs">
              <Link
                href="/client"
                className="flex items-center justify-between py-1 text-slate-600 hover:text-blue-600 font-medium"
              >
                <span>Switch to Client Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/"
                className="flex items-center justify-between py-1 text-slate-600 hover:text-blue-600 font-medium"
              >
                <span>View Public Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <header className="h-16 bg-white border-b border-slate-200/90 px-6 flex items-center justify-between sticky top-0 z-20">
            {/* Left search */}
            <div className="flex items-center gap-3 w-72 sm:w-96">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Global search (leads, clients, campaigns)..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Right widgets */}
            <div className="flex items-center gap-3">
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
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-soft-lg border border-slate-200 p-3 z-30 animate-in fade-in duration-150">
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

              {/* User Avatar */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-white font-bold text-xs flex items-center justify-center">
                  AR
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-slate-900 leading-tight">Aditya Roy</div>
                  <div className="text-[10px] text-slate-400 font-medium capitalize">{role}</div>
                </div>
              </div>
            </div>
          </header>

          {/* Page Body */}
          <main className="flex-1 p-6 md:p-8 overflow-y-auto">{children}</main>
        </div>
      </div>
    </div>
  );
}
