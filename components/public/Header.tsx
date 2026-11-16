'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from './BrandLogo';
import {
  ChevronDown,
  Menu,
  X,
  Building2,
  Stethoscope,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Phone,
  Compass,
  FileCheck2,
  Users,
  Home,
  Layers,
  HeartHandshake,
  Search,
  LayoutDashboard,
  LogOut,
  User,
} from 'lucide-react';
import {
  marketplaceSolutionsNavigation,
  marketplacePartnersNavigation,
  resourcesNavigation,
} from '@/config/navigation';
import { useAuth } from '@/lib/auth/AuthContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const [mobilePartnersOpen, setMobilePartnersOpen] = useState(false);
  const pathname = usePathname();
  const { user, profile, isAuthenticated, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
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

  // Close desktop dropdowns on mobile resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isCurrentPage = (href: string) => pathname === href || pathname.startsWith(href + '/');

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
        {/* Left Section: Brand Logo & Marketplace Badge */}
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
              Verified Marketplace
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* Home Link */}
          <Link
            href="/"
            className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
              pathname === '/'
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
            }`}
          >
            <span>Home</span>
            <span
              className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                pathname === '/'
                  ? 'bg-blue-600 scale-x-100 opacity-100'
                  : 'bg-blue-600 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>

          {/* Solutions Mega Menu Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isCurrentPage('/real-estate') || isCurrentPage('/ivf')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                  activeDropdown === 'solutions' ? 'rotate-180 text-blue-600' : 'text-slate-400 group-hover:text-blue-600'
                }`}
              />
              <span
                className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                  isCurrentPage('/real-estate') || isCurrentPage('/ivf')
                    ? 'bg-blue-600 scale-x-100 opacity-100'
                    : 'bg-blue-600 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                }`}
              />
            </button>

            {activeDropdown === 'solutions' && (
              <div className="absolute top-full left-0 -translate-x-12 w-[740px] max-w-[90vw] bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.18)] border border-slate-200/90 p-6 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 z-50">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                  <span className="flex items-center gap-1.5 text-blue-600">
                    <Sparkles className="w-3.5 h-3.5" />
                    Two-Sided Verified Matchmaking Marketplaces
                  </span>
                  <Link
                    href="/get-started"
                    className="text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-1"
                  >
                    <span>Find a Match</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {/* Real Estate Column */}
                  <div className="space-y-3 p-4 rounded-2xl bg-gradient-to-br from-blue-50/50 to-indigo-50/20 border border-blue-100/70">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
                          <Building2 className="w-4 h-4" />
                        </div>
                        <div>
                          <Link href="/real-estate" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                            Real Estate
                          </Link>
                          <div className="text-[10px] text-slate-500">Resale &amp; New Projects</div>
                        </div>
                      </div>
                      <Link href="/real-estate" className="text-[11px] font-semibold text-blue-600 hover:underline">
                        Overview →
                      </Link>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-blue-100/60">
                      {marketplaceSolutionsNavigation.realEstate.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block p-2 rounded-xl hover:bg-white hover:shadow-xs transition-all group"
                        >
                          <div className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 flex items-center justify-between">
                            <span>{item.label}</span>
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">{item.description}</div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* IVF & Fertility Column */}
                  <div className="space-y-3 p-4 rounded-2xl bg-gradient-to-br from-teal-50/50 to-emerald-50/20 border border-teal-100/70">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
                          <Stethoscope className="w-4 h-4" />
                        </div>
                        <div>
                          <Link href="/ivf" className="text-sm font-bold text-slate-900 hover:text-teal-600 transition-colors">
                            IVF &amp; Fertility
                          </Link>
                          <div className="text-[10px] text-slate-500">Preference Matchmaking</div>
                        </div>
                      </div>
                      <Link href="/ivf" className="text-[11px] font-semibold text-teal-600 hover:underline">
                        Overview →
                      </Link>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-teal-100/60">
                      {marketplaceSolutionsNavigation.ivf.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block p-2 rounded-xl hover:bg-white hover:shadow-xs transition-all group"
                        >
                          <div className="text-xs font-semibold text-slate-800 group-hover:text-teal-600 flex items-center justify-between">
                            <span>{item.label}</span>
                            <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">{item.description}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Trust Tag */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Structured Requirements • Title &amp; Clinic Clearance • Controlled Contact Routing
                  </span>
                  <Link href="/process" className="text-blue-600 font-semibold hover:underline">
                    How Verification Works →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* How It Works Link */}
          <Link
            href="/process"
            className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
              isCurrentPage('/process')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
            }`}
          >
            <span>How It Works</span>
            <span
              className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                isCurrentPage('/process')
                  ? 'bg-blue-600 scale-x-100 opacity-100'
                  : 'bg-blue-600 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>

          {/* For Partners Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('partners')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isCurrentPage('/partners') || isCurrentPage('/partner')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
              }`}
            >
              <span>For Partners</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                  activeDropdown === 'partners' ? 'rotate-180 text-blue-600' : 'text-slate-400 group-hover:text-blue-600'
                }`}
              />
              <span
                className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                  isCurrentPage('/partners') || isCurrentPage('/partner')
                    ? 'bg-blue-600 scale-x-100 opacity-100'
                    : 'bg-blue-600 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                }`}
              />
            </button>

            {activeDropdown === 'partners' && (
              <div className="absolute top-full left-0 w-80 bg-white rounded-3xl shadow-[0_20px_50px_-15px_rgba(15,23,42,0.18)] border border-slate-200 p-4 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 z-50">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-2">
                  Partner Ecosystem
                </div>
                <div className="space-y-1">
                  {marketplacePartnersNavigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group"
                    >
                      <div className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 flex items-center justify-between">
                        <span>{item.label}</span>
                        <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {item.description}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('resources')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isCurrentPage('/resources') || isCurrentPage('/blog') || isCurrentPage('/growth-audit')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
              }`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                  activeDropdown === 'resources' ? 'rotate-180 text-blue-600' : 'text-slate-400 group-hover:text-blue-600'
                }`}
              />
            </button>

            {activeDropdown === 'resources' && (
              <div className="absolute top-full left-0 w-72 bg-white rounded-3xl shadow-[0_20px_50px_-15px_rgba(15,23,42,0.18)] border border-slate-200 p-3 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 z-50">
                <div className="space-y-1">
                  {resourcesNavigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block p-2.5 rounded-2xl hover:bg-slate-50 transition-colors group"
                    >
                      <div className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 flex items-center justify-between">
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">{item.description}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact Link */}
          <Link
            href="/contact"
            className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
              isCurrentPage('/contact')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
            }`}
          >
            <span>Contact</span>
            <span
              className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                isCurrentPage('/contact')
                  ? 'bg-blue-600 scale-x-100 opacity-100'
                  : 'bg-blue-600 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>
        </nav>

        {/* Right Section: Support Phone, Sign In, Sign Up & Primary 'Get Started' CTA */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href="tel:+919051707811"
            className="hidden xl:flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors px-2 py-1.5 rounded-xl hover:bg-slate-50"
            title="Helpline: +91 90517 07811"
          >
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span>+91 90517 07811</span>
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
            href="/get-started"
            className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl font-heading font-semibold text-xs tracking-wide text-white bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:from-navy-800 hover:via-blue-500 hover:to-blue-600 shadow-[0_4px_16px_rgba(30,79,216,0.28)] hover:shadow-[0_8px_25px_rgba(30,79,216,0.42)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 overflow-hidden group btn-interactive btn-gleam"
          >
            <Sparkles className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
            <span className="relative z-10 font-bold">Get Started</span>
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
            href="/get-started"
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 shadow-sm"
          >
            Get Started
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
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 bg-white/98 backdrop-blur-2xl z-40 overflow-y-auto px-4 py-6 space-y-6 animate-in slide-in-from-top-4 duration-200 border-t border-slate-100">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 hover:bg-blue-50"
            >
              Home
            </Link>

            {/* Mobile Solutions Accordion */}
            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50">
              <button
                onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-slate-900 text-left"
              >
                <span className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-blue-600" />
                  Solutions
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileSolutionsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileSolutionsOpen && (
                <div className="px-4 pb-3 space-y-3 bg-white pt-2 border-t border-slate-100">
                  <div>
                    <div className="text-[10px] font-bold text-blue-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <Building2 className="w-3 h-3" /> Real Estate
                    </div>
                    <div className="space-y-1 pl-1">
                      {marketplaceSolutionsNavigation.realEstate.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-1 text-xs text-slate-700 hover:text-blue-600"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-[10px] font-bold text-teal-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                      <Stethoscope className="w-3 h-3" /> IVF &amp; Fertility
                    </div>
                    <div className="space-y-1 pl-1">
                      {marketplaceSolutionsNavigation.ivf.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-1 text-xs text-slate-700 hover:text-teal-600"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/process"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 hover:bg-blue-50"
            >
              How It Works
            </Link>

            {/* Mobile Partners Accordion */}
            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50">
              <button
                onClick={() => setMobilePartnersOpen(!mobilePartnersOpen)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-slate-900 text-left"
              >
                <span className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-emerald-600" />
                  For Partners
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobilePartnersOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobilePartnersOpen && (
                <div className="px-4 pb-3 space-y-1.5 bg-white pt-2 border-t border-slate-100">
                  {marketplacePartnersNavigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-1 text-xs text-slate-700 hover:text-blue-600"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/resources"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 hover:bg-blue-50"
            >
              Resources
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-800 hover:bg-blue-50"
            >
              Contact
            </Link>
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
              href="/get-started"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 text-white font-bold text-xs text-center block shadow-soft-sm"
            >
              Get Started — Find a Match
            </Link>

            <a
              href="tel:+919051707811"
              className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 font-semibold text-xs text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>Call Helpline: +91 90517 07811</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
