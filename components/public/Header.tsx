'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  TrendingUp,
  ChevronDown,
  Menu,
  X,
  Target,
  Search,
  Share2,
  Briefcase,
  Video,
  Palette,
  Sliders,
  CheckCircle,
  Zap,
  Building2,
  Stethoscope,
  Network,
  ArrowRight,
  Sparkles,
  PhoneCall,
} from 'lucide-react';
import { servicesNavigation, industriesNavigation } from '@/config/navigation';

const iconMap: Record<string, React.ElementType> = {
  Target,
  Search,
  Share2,
  Briefcase,
  Video,
  Palette,
  Sliders,
  CheckCircle,
  Zap,
  Building2,
  Stethoscope,
  Network,
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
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

  const isCurrentPage = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft-md border-b border-slate-200/80 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-900 via-blue-600 to-blue-400 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
            <span className="relative flex items-center">
              L
              <TrendingUp className="w-3.5 h-3.5 text-blue-200 absolute -top-1 -right-2 transform -rotate-12" />
            </span>
          </div>
          <div className="flex flex-col">
            <span
              className={`font-heading font-extrabold text-xl tracking-tight leading-none ${
                isScrolled ? 'text-navy-900' : 'text-navy-900'
              }`}
            >
              Leadoosia
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 leading-tight">
              Growth Engine
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link
            href="/"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === '/'
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/60'
            }`}
          >
            Home
          </Link>

          {/* Services Mega Menu Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isCurrentPage('/services')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/60'
              }`}
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeDropdown === 'services' ? 'rotate-180 text-blue-600' : 'text-slate-400'
                }`}
              />
            </Link>

            {activeDropdown === 'services' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[780px] bg-white rounded-2xl shadow-soft-lg border border-slate-200/90 p-6 grid grid-cols-3 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                {servicesNavigation.map((item) => {
                  const Icon = item.icon ? iconMap[item.icon] || Target : Target;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="p-3 rounded-xl hover:bg-blue-50/70 border border-transparent hover:border-blue-100 transition-all group flex flex-col justify-start"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('industries')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/industries"
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isCurrentPage('/industries')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/60'
              }`}
            >
              Industries
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeDropdown === 'industries' ? 'rotate-180 text-blue-600' : 'text-slate-400'
                }`}
              />
            </Link>

            {activeDropdown === 'industries' && (
              <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-soft-lg border border-slate-200/90 p-3 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
                {industriesNavigation.map((ind) => {
                  const Icon = ind.icon ? iconMap[ind.icon] || Building2 : Building2;
                  return (
                    <Link
                      key={ind.href}
                      href={ind.href}
                      className="p-3 rounded-xl hover:bg-blue-50/70 border border-transparent hover:border-blue-100 transition-all group flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {ind.label}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {ind.description}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Results Link */}
          <Link
            href="/results"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isCurrentPage('/results') || isCurrentPage('/case-studies')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/60'
            }`}
          >
            Results
          </Link>

          {/* Process Link */}
          <Link
            href="/process"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isCurrentPage('/process')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/60'
            }`}
          >
            Process
          </Link>

          {/* About Link */}
          <Link
            href="/about"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isCurrentPage('/about')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/60'
            }`}
          >
            About
          </Link>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('resources')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isCurrentPage('/blog') || isCurrentPage('/growth-audit') || isCurrentPage('/resources')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/60'
              }`}
            >
              Resources
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  activeDropdown === 'resources' ? 'rotate-180 text-blue-600' : 'text-slate-400'
                }`}
              />
            </button>

            {activeDropdown === 'resources' && (
              <div className="absolute top-full right-0 w-72 bg-white rounded-2xl shadow-soft-lg border border-slate-200/90 p-2.5 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
                <Link
                  href="/blog"
                  className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between text-xs font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                >
                  <span>Blog & Insights</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
                <Link
                  href="/resources/guides"
                  className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between text-xs font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                >
                  <span>Playbooks & Guides</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
                <Link
                  href="/growth-audit"
                  className="p-2.5 rounded-xl bg-blue-50/70 hover:bg-blue-100/80 flex items-center justify-between text-xs font-bold text-blue-700 transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Interactive Growth Audit
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-600 text-white font-semibold">
                    Free
                  </span>
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Right Action & Portal Links */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/client"
            className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Client Portal
          </Link>
          <Link
            href="/admin"
            className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Admin Room
          </Link>
          <Link
            href="/book-a-call"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs tracking-wide text-white bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:opacity-95 shadow-md hover:shadow-glow-blue transition-all active:scale-95"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Book a Strategy Call
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/book-a-call"
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-600 shadow-sm"
          >
            Book Call
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[65px] bg-white z-40 overflow-y-auto px-6 py-8 flex flex-col justify-between border-t border-slate-200">
          <div className="space-y-6">
            <div className="flex flex-col space-y-3 font-heading font-semibold text-base text-slate-900">
              <Link href="/" className="hover:text-blue-600 py-1">
                Home
              </Link>
              <Link href="/services" className="hover:text-blue-600 py-1">
                Services (All 9)
              </Link>
              <Link href="/industries" className="hover:text-blue-600 py-1">
                Industries (Real Estate, Healthcare, B2B)
              </Link>
              <Link href="/results" className="hover:text-blue-600 py-1">
                Results & Metrics
              </Link>
              <Link href="/process" className="hover:text-blue-600 py-1">
                Our 6-Step Process
              </Link>
              <Link href="/about" className="hover:text-blue-600 py-1">
                About Leadoosia
              </Link>
              <Link href="/growth-audit" className="text-blue-600 font-bold py-1 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Interactive Growth Audit
              </Link>
              <Link href="/blog" className="hover:text-blue-600 py-1">
                Blog & Insights
              </Link>
              <Link href="/pricing" className="hover:text-blue-600 py-1">
                Engagement Models
              </Link>
              <Link href="/faqs" className="hover:text-blue-600 py-1">
                FAQs
              </Link>
              <Link href="/contact" className="hover:text-blue-600 py-1">
                Contact Us
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-2">
              <Link
                href="/client"
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center font-semibold text-xs text-slate-700"
              >
                Client Portal
              </Link>
              <Link
                href="/admin"
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center font-semibold text-xs text-slate-700"
              >
                Admin Control Room
              </Link>
            </div>
          </div>

          <div className="pt-6">
            <Link
              href="/book-a-call"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-heading font-semibold text-white bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 shadow-md text-sm"
            >
              <PhoneCall className="w-4 h-4" />
              Book a Strategy Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
