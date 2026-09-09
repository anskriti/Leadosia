'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Target,
  Search,
  Share2,
  Briefcase,
  Video,
  Palette,
  Sliders,
  CheckCircle,
  Building2,
  Stethoscope,
  Network,
  Clock,
  Award,
  ChevronRight,
  Star,
  Activity,
  Flame,
  BadgeCheck,
} from 'lucide-react';
import GrowthEngine from '@/components/growth-engine/GrowthEngine';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import { servicesData } from '@/config/services';

const serviceIcons: Record<string, React.ElementType> = {
  'performance-marketing': Target,
  'google-ads': Search,
  'meta-ads': Share2,
  'linkedin-ads': Briefcase,
  'youtube-ads': Video,
  'performance-creative': Palette,
  cro: Sliders,
  'lead-generation': CheckCircle,
  'marketing-automation': Zap,
};

export default function HomePage() {
  const [activeIndustryTab, setActiveIndustryTab] = useState<'real-estate' | 'healthcare' | 'b2b'>('real-estate');

  const industryShowcase = {
    'real-estate': {
      label: 'Real Estate Developers',
      icon: Building2,
      stat: '₹62 Cr+ Attributed Sales',
      sub: '4.2x ROAS pacing • 18 closed luxury units in 45 days',
      leadName: 'Rajesh Mukherjee',
      leadRole: 'Director, Tech Ventures',
      score: 94,
      scoreColor: 'bg-emerald-500 text-white',
      badgeText: 'Ultra High Intent Buyer',
      budget: '₹2.5 Cr+ Investment Budget',
      location: 'New Town Luxury Corridor',
      verificationTags: ['Phone OTP Verified', 'Income Range Checked', 'Site Visit Scheduled'],
      href: '/industries/real-estate',
      linkText: 'Explore Real Estate Funnels',
    },
    healthcare: {
      label: 'Healthcare & Specialized Clinics',
      icon: Stethoscope,
      stat: '92% Show-Up Consultation Rate',
      sub: '380+ high-ticket implants booked • < 90s speed-to-lead',
      leadName: 'Dr. Ananya Roy',
      leadRole: 'Elective Dental Patient',
      score: 91,
      scoreColor: 'bg-blue-600 text-white',
      badgeText: 'Pre-Screened Patient',
      budget: 'Full Mouth Implants (Private Pay)',
      location: 'South City Dental Center',
      verificationTags: ['Pre-Screened Questions Answered', 'Confirmed Timeslot', 'Direct Doctor Route'],
      href: '/industries/healthcare',
      linkText: 'Explore Healthcare Funnels',
    },
    b2b: {
      label: 'B2B & Enterprise Tech',
      icon: Briefcase,
      stat: '$1.4M Added Pipeline ARR',
      sub: '42 C-Suite ICP meetings booked • Zero junk volume',
      leadName: 'Marcus Vance',
      leadRole: 'VP of Engineering, FinScale',
      score: 89,
      scoreColor: 'bg-indigo-600 text-white',
      badgeText: 'C-Suite Decision Maker',
      budget: 'Annual Contract Value: $36,000+',
      location: 'US East / Remote Enterprise',
      verificationTags: ['Work Email Authenticated', 'Tech Stack Matched', 'Demo Slot Confirmed'],
      href: '/industries/b2b',
      linkText: 'Explore B2B ABM Funnels',
    },
  };

  const currentHighlight = industryShowcase[activeIndustryTab];

  return (
    <div className="flex flex-col space-y-24 md:space-y-32 pb-24 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 md:pt-14 pb-16 overflow-hidden">
        {/* Ambient background glow & tech grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1E4FD8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-b from-blue-500/15 via-blue-400/5 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/4 left-5 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-5 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Tagline & Live Indicator Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-6 shadow-soft-xs backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
            </span>
            <span className="font-bold tracking-wide">Proprietary 0–100 Lead Intelligence Engine</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-medium hidden sm:inline">Zero Junk SLA Guarantee</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading text-[#0A1B3D] tracking-tight leading-[1.08] max-w-5xl mx-auto">
            Stop Burning Budget On Junk Leads.{' '}
            <span className="block mt-2 sm:mt-3 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Acquire Verified Customers.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We build and operate closed-loop performance funnels, high-converting direct-response creative, and real-time algorithmic lead qualification that turn ad spend into verified commercial pipeline.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book-a-call"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#0A1B3D] hover:bg-blue-900 text-white font-heading font-bold text-sm shadow-soft-lg hover:shadow-glow-blue transition-all flex items-center justify-center gap-2.5 active:scale-95 group"
            >
              <PhoneCall className="w-4 h-4 text-blue-400 group-hover:rotate-12 transition-transform" />
              <span>Book a Growth Strategy Call</span>
              <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/growth-audit"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-blue-50/50 text-slate-800 font-heading font-bold text-sm border-2 border-slate-200 hover:border-blue-400 shadow-soft-sm transition-all flex items-center justify-center gap-2 group"
            >
              <Sparkles className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
              <span>Take Free 3-Min Growth Audit</span>
            </Link>
          </div>

          {/* Customer Guarantees Micro-Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-success flex-shrink-0" />
              <span>Zero-Spam SLA Guarantee</span>
            </span>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span>48-Hour Rapid Launch</span>
            </span>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>No Long-Term Lock-in</span>
            </span>
          </div>

          {/* Social Proof Stack (Avatars + Star Rating) */}
          <div className="mt-7 pt-6 border-t border-slate-200/60 max-w-lg mx-auto flex items-center justify-center gap-3.5">
            <div className="flex -space-x-2 overflow-hidden">
              <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                RM
              </div>
              <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-navy-800 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                AR
              </div>
              <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                MV
              </div>
              <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                SK
              </div>
              <div className="inline-flex h-8 w-8 rounded-full ring-2 ring-white bg-blue-500 text-white text-[10px] font-extrabold items-center justify-center shadow-xs">
                +80
              </div>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-slate-800 ml-1">4.9/5</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Verified by 80+ Founders & CMOs across India & US
              </p>
            </div>
          </div>

          {/* INTERACTIVE INDUSTRY PIPELINE PREVIEW (Instant Customer Relevance) */}
          <div className="mt-10 max-w-4xl mx-auto">
            {/* Industry Selector Tabs */}
            <div className="flex items-center justify-center gap-2 p-1.5 bg-slate-100/90 rounded-2xl border border-slate-200/80 mb-4 max-w-xl mx-auto">
              {(['real-estate', 'healthcare', 'b2b'] as const).map((ind) => {
                const item = industryShowcase[ind];
                const Icon = item.icon;
                const isActive = activeIndustryTab === ind;
                return (
                  <button
                    key={ind}
                    onClick={() => setActiveIndustryTab(ind)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex-1 justify-center ${
                      isActive
                        ? 'bg-white text-[#0A1B3D] shadow-soft-sm border border-slate-200/80'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span className="hidden sm:inline">{item.label}</span>
                    <span className="sm:hidden">{ind === 'real-estate' ? 'Real Estate' : ind === 'healthcare' ? 'Healthcare' : 'B2B'}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Customer Impact Showcase Card */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-soft-md text-left relative overflow-hidden transition-all duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Left Column: Track record and value proposition */}
                <div className="md:col-span-6 space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[11px] font-bold">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                    <span>Verified Acquisition Metric</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#0A1B3D] tracking-tight">
                    {currentHighlight.stat}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {currentHighlight.sub}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={currentHighlight.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 group"
                    >
                      <span>{currentHighlight.linkText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Live Verified Lead Demonstration */}
                <div className="md:col-span-6 bg-slate-50/90 border border-slate-200/80 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200/60 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                        {currentHighlight.leadName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 leading-none">
                          {currentHighlight.leadName}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {currentHighlight.leadRole}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                      <Flame className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{currentHighlight.score}/100 Intent</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-700 font-medium space-y-1">
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Commercial Scope:</span>
                      <span className="font-bold text-slate-900">{currentHighlight.budget}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Target Match:</span>
                      <span className="font-semibold text-slate-900">{currentHighlight.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-200/60">
                    {currentHighlight.verificationTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-semibold text-slate-700 shadow-soft-2xs"
                      >
                        <CheckCircle2 className="w-3 h-3 text-brand-success" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. SIGNATURE INTERACTIVE VISUAL: THE GROWTH ENGINE */}
        <div className="mt-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold">
            <Activity className="w-3.5 h-3.5 text-blue-600" />
            <span>Interactive 7-Stage Pipeline Simulator</span>
          </div>
          <GrowthEngine />
        </div>
      </section>

      {/* 3. TRUST BAR (PARTNER LOGOS) */}
      <section className="border-y border-slate-200/80 bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 font-heading">
            Trusted by Growth Leaders in Real Estate, Healthcare & B2B
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="flex items-center gap-2 font-heading font-black text-slate-700 text-lg">
              <Building2 className="w-5 h-5 text-blue-600" />
              Heritage Realty Developers
            </div>
            <div className="flex items-center gap-2 font-heading font-black text-slate-700 text-lg">
              <Stethoscope className="w-5 h-5 text-blue-600" />
              Apex Advanced Dental Centers
            </div>
            <div className="flex items-center gap-2 font-heading font-black text-slate-700 text-lg">
              <Network className="w-5 h-5 text-blue-600" />
              CloudSync Enterprise
            </div>
            <div className="flex items-center gap-2 font-heading font-black text-slate-700 text-lg">
              <Building2 className="w-5 h-5 text-blue-600" />
              Marina Bay Towers
            </div>
            <div className="flex items-center gap-2 font-heading font-black text-slate-700 text-lg">
              <Award className="w-5 h-5 text-blue-600" />
              Zenith Medical Institute
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW GRID (9 SERVICES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block font-heading">
            Our Core Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900 tracking-tight">
            Full-Funnel Acquisition Infrastructure
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Every component of your growth stack — from high-impact video hooks to server-side CAPI tracking and lead scoring — engineered under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.values(servicesData).map((service) => {
            const Icon = serviceIcons[service.slug] || Target;
            return (
              <div
                key={service.slug}
                className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-soft-sm hover:shadow-soft-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {service.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                    {service.whatsIncluded.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span className="font-medium line-clamp-1">{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-[11px] font-semibold text-slate-400">
                    Avg KPI: <span className="text-blue-700 font-bold">{service.kpis[0].value}</span>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors group-hover:translate-x-0.5 transform"
                  >
                    <span>Explore Channel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. INDUSTRIES STRIP & DYNAMIC INTAKE */}
      <section className="bg-navy-950 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2 block font-heading">
              Tailored Industry Playbooks
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight">
              Configured for High-Value Vertical Markets
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              We do not treat a ₹1.5 Cr luxury apartment buyer the same as a cosmetic surgery patient. Our platform features distinct qualification engines for every industry.
            </p>
          </div>

          {/* Industry Switcher Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Interactive Industry Cards */}
            <div className="lg:col-span-6 space-y-4">
              {/* Real Estate */}
              <div
                onClick={() => setActiveIndustryTab('real-estate')}
                className={`p-6 rounded-3xl border transition-all cursor-pointer ${
                  activeIndustryTab === 'real-estate'
                    ? 'bg-navy-800 border-blue-400 shadow-glow-blue'
                    : 'bg-navy-900/60 border-navy-700/60 hover:bg-navy-800/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white">
                      Real Estate & Property Developers
                    </h3>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-blue-600/30 text-blue-300 font-semibold">
                    ₹62 Cr+ Sales
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Ad → Property Interest → Enquiry → 0–100 Qualification → Scheduled Site Visit → Unit Booking.
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
                  <span>Verified buyer budgets (₹1Cr+)</span>
                  <span>•</span>
                  <span>74% site visit show-rate</span>
                </div>
              </div>

              {/* Healthcare */}
              <div
                onClick={() => setActiveIndustryTab('healthcare')}
                className={`p-6 rounded-3xl border transition-all cursor-pointer ${
                  activeIndustryTab === 'healthcare'
                    ? 'bg-navy-800 border-blue-400 shadow-glow-blue'
                    : 'bg-navy-900/60 border-navy-700/60 hover:bg-navy-800/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white">
                      Healthcare & Specialized Clinics
                    </h3>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-600/30 text-cyan-300 font-semibold">
                    1,280+ Consults
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Ad → Symptom / Clinical Intent → Procedure Screen → Urgency Check → Consultation Booked.
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
                  <span>Full-arch implants & cosmetic</span>
                  <span>•</span>
                  <span>&lt; 11% clinic no-show rate</span>
                </div>
              </div>

              {/* B2B */}
              <div
                onClick={() => setActiveIndustryTab('b2b')}
                className={`p-6 rounded-3xl border transition-all cursor-pointer ${
                  activeIndustryTab === 'b2b'
                    ? 'bg-navy-800 border-blue-400 shadow-glow-blue'
                    : 'bg-navy-900/60 border-navy-700/60 hover:bg-navy-800/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
                      <Network className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white">
                      B2B & Enterprise Services
                    </h3>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-purple-600/30 text-purple-300 font-semibold">
                    $18.4M Pipeline
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Ad → Executive Pain Angle → Decision-Maker Gate → MQL/SQL Scoring → Sales Opportunity.
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
                  <span>C-Suite & VP targeting</span>
                  <span>•</span>
                  <span>HubSpot & Salesforce sync</span>
                </div>
              </div>
            </div>

            {/* Right: Live Dynamic Qualification Form */}
            <div className="lg:col-span-6">
              <div className="text-left mb-4">
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                  Test Live Intake
                </span>
                <h4 className="text-xl font-bold font-heading text-white">
                  Dynamic Lead Qualification Engine
                </h4>
                <p className="text-xs text-slate-400">
                  Submit a requirement to witness real-time 0–100 algorithmic intent scoring.
                </p>
              </div>
              <DynamicLeadForm
                initialIndustry={activeIndustryTab}
                sourceLabel="Homepage Industry Dynamic Form"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED METRICS & BENCHMARKS BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 md:p-12 shadow-soft-md">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading">
              Operational Performance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900 mt-1">
              Data-Backed Client Benchmark Metrics
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-4 border-r border-slate-100 last:border-r-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                ₹62 Cr+
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Attributed Revenue
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Verified developer property transactions & contracts
              </p>
            </div>

            <div className="p-4 border-r border-slate-100 last:border-r-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                3.4x
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Average ROAS
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Across 90-day performance marketing sprints
              </p>
            </div>

            <div className="p-4 border-r border-slate-100 last:border-r-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                88%
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Lead Contact Rate
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Pre-screened phone numbers reached within 1 hour
              </p>
            </div>

            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                &lt; 2 min
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Speed to Rep
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Automated WhatsApp and CRM lead distribution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. METHODOLOGY PREVIEW (5-STEP PROCESS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block font-heading">
              Our Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900 tracking-tight">
              The 5-Step Growth Loop
            </h2>
          </div>
          <Link
            href="/process"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800"
          >
            <span>Review Full Process Timeline</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { step: '01', title: 'Discover', desc: 'Forensic audit of your unit economics, margins, and historical ad spend.' },
            { step: '02', title: 'Strategise', desc: 'Custom creative angles, landing page wireframes, and intent scoring rules.' },
            { step: '03', title: 'Launch', desc: 'Deploying Meta CAPI, Google Ads, and custom Next.js conversion funnels.' },
            { step: '04', title: 'Optimise', desc: 'Weekly creative drops and statistical split-testing on winning hooks.' },
            { step: '05', title: 'Scale', desc: 'Aggressively ramping budget on verified ROAS while maintaining low CAC.' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:border-blue-400 transition-all"
            >
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-2">
                Step {item.step}
              </span>
              <h4 className="font-heading font-bold text-base text-slate-900 mb-2">
                {item.title}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CASE STUDY SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-850 to-navy-950 text-white p-8 md:p-14 border border-navy-700 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                Featured Case Study
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white">
                How Marina Bay Luxury Towers Sold ₹62 Cr in Inventory in 45 Days
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                By replacing static single-field lead ads with 4K drone walkthroughs and an interactive floorplan budget matcher, we eliminated 82% invalid phone numbers and drove 74% site visit attendance.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-navy-800/80 border border-navy-700">
                  <div className="text-xl font-bold font-heading text-blue-400">₹62 Cr+</div>
                  <div className="text-[11px] text-slate-400">Confirmed Sales</div>
                </div>
                <div className="p-3 rounded-2xl bg-navy-800/80 border border-navy-700">
                  <div className="text-xl font-bold font-heading text-blue-400">74%</div>
                  <div className="text-[11px] text-slate-400">Visit Show Rate</div>
                </div>
                <div className="p-3 rounded-2xl bg-navy-800/80 border border-navy-700">
                  <div className="text-xl font-bold font-heading text-blue-400">-52%</div>
                  <div className="text-[11px] text-slate-400">CPL Reduction</div>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/case-studies/marina-bay-luxury-villas"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white transition-all shadow-md"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/case-studies"
                  className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Browse all case studies →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-navy-900/90 rounded-2xl p-6 border border-navy-700/80">
              <div className="text-blue-400 text-3xl font-serif mb-2">“</div>
              <p className="text-slate-200 text-xs sm:text-sm italic leading-relaxed mb-4">
                leadosia transformed our entire sales pipeline. Instead of handing our team hundreds of dead phone numbers, they delivered high-intent buyers with verified budgets. We closed 18 units in 45 days.
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-navy-800">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-sm">
                  SM
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Sanjay Mukherjee</div>
                  <div className="text-[11px] text-slate-400">Managing Director, Heritage Realty</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL HIGH-IMPACT CTA BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-navy-900 text-white p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl mx-auto relative z-10 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider">
              Ready To Scale?
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
              Stop Paying for Clicks. Start Scaling Qualified Customer Pipeline.
            </h2>

            <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-normal">
              Book a private 45-minute Growth Strategy Call with our founding growth architects. We will audit your current unit economics, uncover hidden pipeline leakage, and draft your custom acquisition blueprint.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/book-a-call"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-navy-900 font-heading font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-blue-600" />
                <span>Book a Growth Strategy Call</span>
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-heading font-semibold text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Send Business Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
