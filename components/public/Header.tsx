'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from './BrandLogo';
import {
  Menu,
  X,
  Phone,
  LayoutDashboard,
  LogOut,
  Sparkles,
  ArrowRight,
  Home,
  PlusCircle,
  Building2,
  Users,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useAuth } from '@/lib/auth/AuthContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Buy a Flat', href: '/real-estate/buy' },
    { label: 'Sell Property', href: '/real-estate/sell' },
    { label: 'Browse Flats', href: '/real-estate/properties' },
    { label: 'For Brokers', href: '/partners' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const isCurrentPage = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMobileMenuOpen
          ? 'bg-white border-b border-slate-200 shadow-sm'
          : isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)]'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-200/60 shadow-[0_2px_15px_rgba(15,23,42,0.03)]'
      }`}
    >
      {/* Top Gradient Stripe */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-600 via-teal-400 via-indigo-600 to-blue-500 animate-header-gradient" />

      <div className="w-full h-16 sm:h-[72px] lg:h-[76px] px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between">
        {/* Left Section: Brand Logo & Verified Tag */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <Link href="/" className="flex items-center group relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <BrandLogo
              variant="full"
              size="md"
              className="transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Live Status Indicator */}
          <div className="hidden xl:flex items-center gap-2 pl-3.5 border-l border-slate-200/80">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase font-heading">
              Kolkata Resale Desk
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const active = isCurrentPage(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  active
                    ? 'text-blue-600 font-semibold'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                    active
                      ? 'bg-blue-600 scale-x-100 opacity-100'
                      : 'bg-blue-600 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Helpline, Auth & CTA */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={`tel:+${siteConfig.contact.primaryPhone}`}
            className="hidden xl:flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors px-2.5 py-1.5 rounded-xl hover:bg-slate-50"
            title={`Helpline: ${siteConfig.contact.primaryPhoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span>{siteConfig.contact.primaryPhoneDisplay}</span>
          </a>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors flex items-center gap-1.5"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </Link>

              <button
                type="button"
                onClick={async () => {
                  await signOut();
                }}
                title="Sign out of current account"
                className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                aria-label="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/login"
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          )}

          <Link
            href="/real-estate/buy"
            className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl font-heading font-semibold text-xs tracking-wide text-white bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:from-navy-800 hover:via-blue-500 hover:to-blue-600 shadow-[0_4px_16px_rgba(30,79,216,0.28)] hover:shadow-[0_8px_25px_rgba(30,79,216,0.42)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 overflow-hidden group btn-interactive btn-gleam"
          >
            <Sparkles className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
            <span className="relative z-10 font-bold">Find a Flat</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile Header Buttons */}
        <div className="flex lg:hidden items-center gap-1.5">
          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 shadow-xs"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200"
            >
              Sign In
            </Link>
          )}

          <Link
            href="/real-estate/buy"
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 shadow-sm"
          >
            Find a Flat
          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 bg-white/98 backdrop-blur-2xl z-40 overflow-y-auto px-4 py-6 space-y-6 animate-in slide-in-from-top-4 duration-200 border-t border-slate-100 pb-24">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  isCurrentPage(link.href)
                    ? 'text-blue-600 bg-blue-50/80 font-bold'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs text-center block"
              >
                Go to Dashboard
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs text-center block hover:bg-slate-50"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs text-center block shadow-sm"
                >
                  Create Account
                </Link>
              </div>
            )}

            <Link
              href="/real-estate/buy"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 text-white font-bold text-xs text-center block shadow-soft-sm"
            >
              Start Flat Intake (60s)
            </Link>

            <a
              href={`tel:+${siteConfig.contact.primaryPhone}`}
              className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 font-semibold text-xs text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>Call Helpline: {siteConfig.contact.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
