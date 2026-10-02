'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from './BrandLogo';
import {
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
  Phone,
  Mail,
  MapPin,
  Cpu,
  MessageSquare,
  GraduationCap,
  Layers,
} from 'lucide-react';
import {
  servicesPillarsNavigation,
  industriesNavigation,
} from '@/config/navigation';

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
  Cpu,
  MessageSquare,
  GraduationCap,
  Layers,
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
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

  const aiPillar = servicesPillarsNavigation.find((p) => p.id === 'ai-search-geo')!;
  const perfPillar = servicesPillarsNavigation.find((p) => p.id === 'performance-acquisition')!;
  const waPillar = servicesPillarsNavigation.find((p) => p.id === 'whatsapp-commerce')!;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isMobileMenuOpen
          ? 'bg-white border-b border-slate-200 shadow-sm'
          : isScrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.08)]'
          : 'bg-white/85 backdrop-blur-lg border-b border-slate-200/60 shadow-[0_2px_15px_rgba(15,23,42,0.04)]'
      }`}
    >
      {/* Animated Top Flowing Gradient Stream */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-600 via-cyan-400 via-indigo-600 to-blue-500 animate-header-gradient" />

      <div className="w-full h-16 sm:h-[70px] lg:h-[76px] px-3 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between">
        {/* Left Section: Brand Logo & Live Engine Status */}
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <Link href="/" className="flex items-center group relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <BrandLogo
              variant="full"
              size="md"
              className="transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Live Engine Indicator */}
          <div className="hidden 2xl:flex items-center gap-2 pl-4 border-l border-slate-200/60">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase font-heading">
              Acquisition Engine
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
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
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>

          {/* Services Mega Menu Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isCurrentPage('/services')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                  activeDropdown === 'services' ? 'rotate-180 text-blue-600' : 'text-slate-400 group-hover:text-blue-600'
                }`}
              />
              <span
                className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                  isCurrentPage('/services')
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                }`}
              />
            </Link>

            {activeDropdown === 'services' && (
              <div className="absolute top-full left-0 w-[840px] max-w-[88vw] bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.16)] border border-blue-100/90 p-6 animate-in fade-in zoom-in-95 slide-in-from-top-3 duration-200 z-50">
                {/* Header Tag */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                  <span className="flex items-center gap-1.5 text-blue-600">
                    <Sparkles className="w-3.5 h-3.5" />
                    Three Systems. One Customer Acquisition Engine.
                  </span>
                  <Link
                    href="/services"
                    className="text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-1"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-12 gap-5">
                  {/* Left Column: AI Search & WhatsApp Commerce */}
                  <div className="col-span-5 space-y-3">
                    {/* Pillar 01: AI Search & GEO */}
                    <Link
                      href={aiPillar.href}
                      className="block p-4 rounded-2xl bg-gradient-to-br from-blue-50/70 to-indigo-50/40 hover:from-blue-100/80 hover:to-indigo-100/60 border border-blue-100/90 hover:border-blue-300 transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                            <Cpu className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block">
                              Pillar 01 — Discovery
                            </span>
                            <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                              {aiPillar.label}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-blue-600 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        {aiPillar.description}
                      </p>
                      <div className="mt-2 text-[11px] font-semibold text-blue-600 flex items-center gap-1">
                        <span>AI-Ready Websites</span>
                        <span>•</span>
                        <span>Technical SEO</span>
                        <span>•</span>
                        <span>Schema</span>
                      </div>
                    </Link>

                    {/* Pillar 03: WhatsApp Commerce */}
                    <Link
                      href={waPillar.href}
                      className="block p-4 rounded-2xl bg-gradient-to-br from-emerald-50/60 to-teal-50/30 hover:from-emerald-100/70 hover:to-teal-100/50 border border-emerald-100/90 hover:border-emerald-300 transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                            <Zap className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                              Pillar 03 — Conversation
                            </span>
                            <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                              {waPillar.label}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-emerald-600 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        {waPillar.description}
                      </p>
                      <div className="mt-2 text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                        <span>Commerce Setup</span>
                        <span>•</span>
                        <span>Catalogues</span>
                        <span>•</span>
                        <span>Growth Workflows</span>
                      </div>
                    </Link>
                  </div>

                  {/* Right Column: Performance Acquisition & 4 Verticals */}
                  <div className="col-span-7 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      {/* Pillar 02 Header */}
                      <Link
                        href={perfPillar.href}
                        className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/80 group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                            <Target className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">
                              Pillar 02 — Acquisition
                            </span>
                            <span className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                              {perfPillar.label}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-blue-600 inline-flex items-center gap-1">
                          Overview <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Link>

                      {/* 4 Specialized Verticals Grid */}
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-heading">
                        Specialized Verticals
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {perfPillar.verticals?.map((vert) => {
                          const Icon = iconMap[vert.icon] || Target;
                          return (
                            <Link
                              key={vert.href}
                              href={vert.href}
                              className="p-2.5 rounded-xl bg-white hover:bg-blue-50/70 border border-slate-200/70 hover:border-blue-200 transition-all duration-200 group"
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                  <Icon className="w-3.5 h-3.5" />
                                </div>
                                <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                                  {vert.label.replace(' Acquisition', '')}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 line-clamp-1">
                                {vert.description}
                              </p>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                      <span>Paid Media → 0–100 Scoring → Verified Opportunities</span>
                      <Link href="/services/performance-acquisition" className="text-blue-600 font-semibold hover:underline">
                        Learn More →
                      </Link>
                    </div>
                  </div>
                </div>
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
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isCurrentPage('/industries')
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
              }`}
            >
              <span>Industries</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                  activeDropdown === 'industries' ? 'rotate-180 text-blue-600' : 'text-slate-400 group-hover:text-blue-600'
                }`}
              />
              <span
                className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                  isCurrentPage('/industries')
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                }`}
              />
            </Link>

            {activeDropdown === 'industries' && (
              <div className="absolute top-full left-0 w-88 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.14)] border border-blue-100/90 p-4 space-y-2 animate-in fade-in zoom-in-95 slide-in-from-top-3 duration-200">
                <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading border-b border-slate-100 pb-2 flex items-center justify-between">
                  <span>Specialized Verticals</span>
                  <Link href="/industries" className="text-blue-600 hover:underline">
                    Hub
                  </Link>
                </div>
                {industriesNavigation.map((ind) => {
                  const Icon = ind.icon ? iconMap[ind.icon] || Building2 : Building2;
                  return (
                    <Link
                      key={ind.href}
                      href={ind.href}
                      className="p-3 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50/90 hover:to-indigo-50/50 border border-transparent hover:border-blue-100 hover:shadow-soft-sm transition-all duration-200 group flex items-start gap-3.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-200 flex-shrink-0 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {ind.label}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-blue-600 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {ind.description}
                        </p>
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
            className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
              isCurrentPage('/results') || isCurrentPage('/case-studies')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
            }`}
          >
            <span>Results</span>
            <span
              className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                isCurrentPage('/results') || isCurrentPage('/case-studies')
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>

          {/* Process Link */}
          <Link
            href="/process"
            className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
              isCurrentPage('/process')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
            }`}
          >
            <span>Process</span>
            <span
              className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                isCurrentPage('/process')
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>

          {/* About Link */}
          <Link
            href="/about"
            className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
              isCurrentPage('/about')
                ? 'text-blue-600 font-semibold'
                : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/60'
            }`}
          >
            <span>About</span>
            <span
              className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                isCurrentPage('/about')
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>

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
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
              }`}
            />
          </Link>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('resources')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isCurrentPage('/blog') || isCurrentPage('/growth-audit') || isCurrentPage('/resources')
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
              <span
                className={`absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full transition-all duration-300 ${
                  isCurrentPage('/blog') || isCurrentPage('/growth-audit') || isCurrentPage('/resources')
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 scale-x-100 opacity-100'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-500 scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                }`}
              />
            </button>

            {activeDropdown === 'resources' && (
              <div className="absolute top-full right-0 w-80 bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.14)] border border-blue-100/90 p-3 space-y-1.5 animate-in fade-in zoom-in-95 slide-in-from-top-3 duration-200">
                <Link
                  href="/blog"
                  className="p-3 rounded-2xl hover:bg-blue-50/70 flex items-center justify-between text-xs font-semibold text-slate-800 hover:text-blue-600 transition-colors group"
                >
                  <div>
                    <span className="block font-bold">Blog & Insights</span>
                    <span className="text-[11px] text-slate-500 font-normal">Customer acquisition essays</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </Link>
                <Link
                  href="/resources/guides"
                  className="p-3 rounded-2xl hover:bg-blue-50/70 flex items-center justify-between text-xs font-semibold text-slate-800 hover:text-blue-600 transition-colors group"
                >
                  <div>
                    <span className="block font-bold">Playbooks & Guides</span>
                    <span className="text-[11px] text-slate-500 font-normal">Lead intelligence frameworks</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </Link>
                <Link
                  href="/growth-audit"
                  className="p-3 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-cyan-50 hover:from-blue-100 hover:to-indigo-100 flex items-center justify-between text-xs font-bold text-blue-700 transition-all border border-blue-100/80 shadow-soft-sm group"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
                    Interactive Growth Audit
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-600 text-white font-bold shadow-xs">
                    Free
                  </span>
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Right Section: Direct Call & CTA */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Kolkata Phone Button */}
          <div className="hidden xl:flex items-center gap-2.5 text-xs font-semibold text-slate-700 py-1.5 px-3 rounded-2xl bg-blue-50/40 border border-blue-100/70 group">
            <div className="w-7 h-7 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <Phone className="w-3.5 h-3.5 animate-phone-ring group-hover:animate-none" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[9px] text-slate-400 font-normal leading-none">Office: Kolkata</span>
              <a
                href="tel:+919051707811"
                className="leading-tight font-bold text-slate-800 hover:text-blue-600 transition-colors"
                title="Primary Contact Line"
              >
                +91 90517 07811
              </a>
              <a
                href="tel:+918250341835"
                className="text-[10px] font-medium text-slate-500 hover:text-blue-600 transition-colors leading-tight mt-0.5"
                title="Alternative Contact Line"
              >
                Alt: +91 82503 41835
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            href="/book-a-call"
            className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-heading font-semibold text-xs tracking-wide text-white bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:from-navy-800 hover:via-blue-500 hover:to-blue-600 shadow-[0_4px_16px_rgba(30,79,216,0.32)] hover:shadow-[0_8px_25px_rgba(30,79,216,0.48)] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 overflow-hidden group"
          >
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none animate-shimmer-sweep" />
            <PhoneCall className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
            <span className="relative z-10">Book a Strategy Call</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <a
            href="tel:+919051707811"
            className="p-1.5 sm:p-2 rounded-xl text-blue-600 hover:bg-blue-50 focus:outline-none transition-colors"
            title="Call Kolkata Office: +91 90517 07811"
            aria-label="Call Kolkata Office"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 animate-phone-ring" />
          </a>
          <Link
            href="/book-a-call"
            className="relative overflow-hidden px-2.5 sm:px-3.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold text-white bg-gradient-to-r from-navy-900 to-blue-600 shadow-sm whitespace-nowrap flex-shrink-0"
          >
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none animate-shimmer-sweep" />
            <span className="relative z-10">Book Call</span>
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 sm:p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none transition-colors flex-shrink-0"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 sm:top-[70px] bottom-0 bg-white z-50 overflow-y-auto px-4 sm:px-6 py-5 flex flex-col justify-between border-t border-slate-200 shadow-2xl animate-in fade-in duration-200">
          <div className="space-y-4">
            <div className="flex flex-col space-y-1.5 font-heading font-semibold text-sm sm:text-base text-slate-900">
              <Link
                href="/"
                className={`py-2 px-3 rounded-xl transition-colors ${
                  pathname === '/' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-slate-50'
                }`}
              >
                Home
              </Link>

              {/* Services Section with Accordion */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-2 space-y-1">
                <div className="flex items-center justify-between px-2 py-1.5">
                  <Link
                    href="/services"
                    className={`font-bold text-sm ${
                      pathname.startsWith('/services') ? 'text-blue-600' : 'text-slate-900'
                    }`}
                  >
                    Services (3 Pillars)
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="p-1 text-slate-500 hover:text-blue-600"
                    aria-label="Toggle services list"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {mobileServicesOpen && (
                  <div className="pl-2 pt-1 pb-1 space-y-1 border-t border-slate-200/60 text-xs font-medium">
                    <Link
                      href="/services/ai-search-geo"
                      className={`block py-1.5 px-2.5 rounded-lg ${
                        pathname === '/services/ai-search-geo' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-bold text-blue-600 block text-[10px] uppercase">Pillar 01</span>
                      AI Search & GEO
                    </Link>

                    <Link
                      href="/services/performance-acquisition"
                      className={`block py-1.5 px-2.5 rounded-lg ${
                        pathname === '/services/performance-acquisition' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-bold text-blue-600 block text-[10px] uppercase">Pillar 02</span>
                      Performance Acquisition
                    </Link>

                    {/* 4 Verticals nested */}
                    <div className="pl-3 space-y-1 py-1 border-l-2 border-blue-200 ml-2">
                      <Link
                        href="/services/resale-property"
                        className="block py-1 px-2 text-slate-600 hover:text-blue-600 rounded text-[11px]"
                      >
                        • Resale Property
                      </Link>
                      <Link
                        href="/services/ivf-fertility"
                        className="block py-1 px-2 text-slate-600 hover:text-blue-600 rounded text-[11px]"
                      >
                        • IVF & Fertility
                      </Link>
                      <Link
                        href="/services/study-abroad"
                        className="block py-1 px-2 text-slate-600 hover:text-blue-600 rounded text-[11px]"
                      >
                        • Study Abroad
                      </Link>
                      <Link
                        href="/services/corporate-events"
                        className="block py-1 px-2 text-slate-600 hover:text-blue-600 rounded text-[11px]"
                      >
                        • Corporate Events
                      </Link>
                    </div>

                    <Link
                      href="/services/whatsapp-commerce"
                      className={`block py-1.5 px-2.5 rounded-lg ${
                        pathname === '/services/whatsapp-commerce' ? 'bg-emerald-100 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-bold text-emerald-700 block text-[10px] uppercase">Pillar 03</span>
                      WhatsApp Commerce
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className={`py-2 px-3 rounded-xl transition-colors ${
                  pathname.startsWith('/industries') ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-slate-50'
                }`}
              >
                Industries (Real Estate, Healthcare, B2B)
              </Link>
              <Link
                href="/results"
                className={`py-2 px-3 rounded-xl transition-colors ${
                  pathname === '/results' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-slate-50'
                }`}
              >
                Results & Metrics
              </Link>
              <Link
                href="/process"
                className={`py-2 px-3 rounded-xl transition-colors ${
                  pathname === '/process' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-slate-50'
                }`}
              >
                Our 5-Step Process
              </Link>
              <Link
                href="/about"
                className={`py-2 px-3 rounded-xl transition-colors ${
                  pathname === '/about' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-slate-50'
                }`}
              >
                About leadosia
              </Link>
              <Link
                href="/contact"
                className={`py-2 px-3 rounded-xl transition-colors ${
                  pathname === '/contact' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-slate-50'
                }`}
              >
                Contact Us (Kolkata Office)
              </Link>
              <Link
                href="/growth-audit"
                className="text-blue-600 font-bold py-2 px-3 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-between border border-blue-100"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  Interactive Growth Diagnostic
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-600 text-white">Free</span>
              </Link>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="text-xs text-slate-600 space-y-1.5 bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-200/80">
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 rounded bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-3 h-3" />
                </div>
                <div className="flex flex-col">
                  <a href="tel:+919051707811" className="font-bold text-slate-900 hover:text-blue-600">
                    +91 90517 07811
                  </a>
                  <a href="tel:+918250341835" className="text-[11px] text-slate-500 hover:text-blue-600">
                    Alt: +91 82503 41835
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                <span>Office: Kolkata, West Bengal</span>
              </div>
            </div>
            <Link
              href="/book-a-call"
              className="relative overflow-hidden w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-heading font-semibold text-white bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 shadow-lg text-xs sm:text-sm"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none animate-shimmer-sweep" />
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Book a Strategy Call</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
