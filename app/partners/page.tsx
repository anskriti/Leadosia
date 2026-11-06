'use client';

import React from 'react';
import Link from 'next/link';
import {
  HeartHandshake,
  Building2,
  Stethoscope,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Key,
  Users,
  Clock,
  Layers,
  Scale,
  Sparkles,
  TrendingUp,
  Target,
  Globe,
  Share2,
  Search,
  Palette,
  FileCode,
  Check,
  Zap,
  ChevronRight,
  Lock,
  PhoneCall,
  Laptop,
  HelpCircle,
  AlertCircle,
  Megaphone,
  Code2,
  Briefcase,
  Sliders,
  Compass,
} from 'lucide-react';

export default function PartnersLandingPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 space-y-20 md:space-y-28">
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 via-blue-50/25 to-white border-b border-slate-100 overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-blue-500/5 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-soft-xs">
            <HeartHandshake className="w-3.5 h-3.5 text-blue-600" />
            <span>Leadosia Partner Growth Network</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 tracking-tight leading-[1.15]">
            Your Business Deserves{' '}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Better Opportunities.
            </span>
          </h1>

          <p className="text-base sm:text-xl font-medium text-slate-700 max-w-2xl mx-auto">
            Grow Your Brand. Reach the Right Customers. Unlock New Opportunities.
          </p>

          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Leadosia helps businesses strengthen their digital presence, increase brand visibility and discover relevant customer opportunities through dedicated partner profiles, targeted promotion and a structured business growth network.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <a
              href="#membership"
              className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-soft-sm flex items-center gap-2 transition-all hover:shadow-md"
            >
              <span>Become a Partner</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#divisions"
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 shadow-soft-xs flex items-center gap-2 transition-all"
            >
              <span>Explore Growth Services</span>
            </a>

            <Link
              href="/book-a-call"
              className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-soft-sm flex items-center gap-2 transition-all"
            >
              <PhoneCall className="w-4 h-4 text-blue-300" />
              <span>Schedule Strategy Call</span>
            </Link>
          </div>

          {/* Quick Category Badges */}
          <div className="pt-6 border-t border-slate-200/60 max-w-xl mx-auto">
            <p className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-2.5">
              Direct Onboarding Portals for Verified Verticals:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <Link
                href="/partners/builders"
                className="px-3.5 py-1.5 rounded-xl bg-blue-50/80 hover:bg-blue-100 text-blue-700 font-semibold border border-blue-200/80 flex items-center gap-1.5 transition-colors"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Builders &amp; Developers Onboarding</span>
              </Link>
              <Link
                href="/partners/ivf"
                className="px-3.5 py-1.5 rounded-xl bg-teal-50/80 hover:bg-teal-100 text-teal-700 font-semibold border border-teal-200/80 flex items-center gap-1.5 transition-colors"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>IVF Clinics &amp; Specialists Onboarding</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE PRIMARY PARTNER BENEFITS (VALUE PROPOSITION) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Why Join the Leadosia Growth Network</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Built to Deliver Opportunity, Not Unqualified Noise
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Leadosia is a dedicated business growth and matchmaking partner, not simply an open listing directory. We combine algorithmic qualification, targeted promotion, and verified partner delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Benefit A: Qualified Business Opportunities */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shadow-soft-xs">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Pillar 01 — Demand Matching
                </span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Qualified Business Opportunities
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Receive pre-screened enquiries where prospective customers have already specified budget, timeline, and exact requirements before handoff.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Requirement-based customer enquiries</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Relevant opportunity matching</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Exclusive allocation within agreed categories and scope</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Lead tracking and follow-up coordination</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <a
                href="#allocation"
                className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Learn how allocation works</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Benefit B: Brand Visibility and Promotion */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shadow-soft-xs">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  Pillar 02 — Visibility &amp; Reach
                </span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Brand Visibility and Promotion
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Elevate your organization's credibility with dedicated platform presence, search discovery, and collaborative promotional campaigns.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Dedicated verified business profile</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Prominent platform and website visibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Social media promotion opportunities</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Paid campaign opportunities</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Featured promotional placements (subject to plan &amp; availability)</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <a
                href="#divisions"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Explore advertising divisions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Benefit C: Digital Growth Support */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 text-teal-600 flex items-center justify-center shadow-soft-xs">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">
                  Pillar 03 — Full-Stack Enablement
                </span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Digital Growth Support
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Access specialized agency services designed to convert traffic into real customer relationships across web, search, and social channels.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>Social media management</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>Targeted digital advertising</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>High-speed website design and development</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>Search Engine Optimization (SEO) &amp; branding</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>Creative design and conversion content services</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <Link
                href="/contact"
                className="text-xs font-bold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Request growth consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXCLUSIVE OPPORTUNITY ALLOCATION SECTION */}
      <section id="allocation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white relative overflow-hidden shadow-xl">
          {/* Subtle glow effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>Structured Distribution Model</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              The Right Opportunity. The Right Partner.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Leadosia follows a structured opportunity allocation model. When a customer requirement matches an eligible partner, the opportunity can be assigned exclusively to one selected partner within the agreed scope.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-8 relative z-10">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">
                01
              </div>
              <h4 className="text-sm font-bold text-white">Requirement-Based Matching</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Requirements are validated for location, budget, timeline, and exact scope before any matching takes place.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs font-bold">
                02
              </div>
              <h4 className="text-sm font-bold text-white">One Selected Partner</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                When an opportunity is matched within an agreed vertical, it is allocated exclusively to one partner to eliminate price-cutting wars.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">
                03
              </div>
              <h4 className="text-sm font-bold text-white">Transparent Allocation &amp; Follow-Up</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Clean handoff protocols with logged timestamps, requirement notes, and transparent milestone tracking.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-bold">
                04
              </div>
              <h4 className="text-sm font-bold text-white">Opportunity Tracking</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Direct coordination tools ensure structured client status tracking and operational visibility throughout the cycle.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-sm sm:col-span-2 lg:col-span-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">
                05
              </div>
              <h4 className="text-sm font-bold text-white">Rule-Based Reassignment</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                To guarantee responsiveness to clients, agreed operational SLAs apply. When agreed follow-up rules are not met, opportunities can be reallocated under transparent conditions.
              </p>
            </div>
          </div>

          {/* Allocation Disclaimer */}
          <div className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-400 leading-relaxed flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-200">Allocation Notice:</strong> Exclusive allocation applies to an agreed opportunity and scope. Membership establishes eligibility for matched allocation under agreed criteria and does not promise guaranteed leads, fixed conversion rates, or sales volume.
            </p>
          </div>
        </div>
      </section>

      {/* 4. PAID PARTNER MEMBERSHIP SECTION */}
      <section id="membership" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Lock className="w-3.5 h-3.5 text-blue-600" />
            <span>Membership Plans – Pricing Coming Soon</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Structured Partner Membership Plans
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            All active Leadosia business partners participate through paid membership. Formal pricing tiers and final package benefits are customized to specific verticals and will be published soon.
          </p>
        </div>

        {/* Pricing Coming Soon Notice Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-900 text-xs sm:text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-soft-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Notice:</strong> All partner memberships are paid. Official package rates and inclusions are currently in active rollout. Speak with our team for early partner access.
            </span>
          </div>
          <Link
            href="/contact"
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs whitespace-nowrap transition-colors"
          >
            Request Custom Quote
          </Link>
        </div>

        {/* Membership Tier Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {/* Plan 1: Starter */}
          <div className="rounded-3xl p-8 bg-white text-slate-900 border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Tier 01
                </span>
                <h3 className="text-2xl font-extrabold font-heading text-slate-900 mt-0.5">
                  Starter
                </h3>
              </div>

              <div className="py-2 border-y border-slate-100">
                <div className="text-lg font-bold text-blue-700">
                  Pricing Coming Soon
                </div>
                <div className="text-[11px] text-slate-500">
                  Paid monthly membership • Quotation on request
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Foundational partner presence, verified profile directory placement, and eligibility for relevant incoming opportunity matching.
              </p>

              <div className="space-y-2.5 pt-2">
                <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider block">
                  Included In Starter:
                </span>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Dedicated partner profile</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Standard platform visibility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Eligibility for relevant opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Basic enquiry tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Standard support</span>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              href="/contact"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs text-center flex items-center justify-center gap-2 transition-colors"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Plan 2: Growth (Featured) */}
          <div className="rounded-3xl p-8 bg-blue-50/50 text-slate-900 border-2 border-blue-500 shadow-soft-md hover:shadow-soft-lg transition-all flex flex-col justify-between space-y-6 relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold shadow-soft-xs">
              Recommended for Scaling Businesses
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Tier 02
                </span>
                <h3 className="text-2xl font-extrabold font-heading text-slate-900 mt-0.5">
                  Growth
                </h3>
              </div>

              <div className="py-2 border-y border-blue-100">
                <div className="text-lg font-bold text-blue-700">
                  Pricing Coming Soon
                </div>
                <div className="text-[11px] text-slate-500">
                  Paid monthly membership • Quotation on request
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Enhanced profile presentation, priority consideration for promotional placements, and structured performance reviews.
              </p>

              <div className="space-y-2.5 pt-2">
                <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider block">
                  Everything in Starter, plus:
                </span>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Enhanced profile presentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Additional promotional opportunities, subject to availability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Monthly performance summary</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Priority consideration for relevant promotional placements</span>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              href="/contact"
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs text-center flex items-center justify-center gap-2 transition-colors shadow-soft-sm"
            >
              <span>Enquire for Growth Plan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Plan 3: Premium */}
          <div className="rounded-3xl p-8 bg-white text-slate-900 border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Tier 03
                </span>
                <h3 className="text-2xl font-extrabold font-heading text-slate-900 mt-0.5">
                  Premium
                </h3>
              </div>

              <div className="py-2 border-y border-slate-100">
                <div className="text-lg font-bold text-blue-700">
                  Pricing Coming Soon
                </div>
                <div className="text-[11px] text-slate-500">
                  Paid monthly membership • Quotation on request
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Featured platform exposure, customized multi-channel campaign planning, and priority executive partner support.
              </p>

              <div className="space-y-2.5 pt-2">
                <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider block">
                  Everything in Growth, plus:
                </span>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Featured profile opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Enhanced promotional planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Priority partner support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>Detailed performance reporting</span>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              href="/contact"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs text-center flex items-center justify-center gap-2 transition-colors"
            >
              <span>Enquire for Premium Plan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Important Membership Conditions Box */}
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
            <Scale className="w-4 h-4 text-blue-600" />
            <span>Important Membership Conditions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600 leading-relaxed">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span>
                <strong>Paid Membership Required:</strong> All active business partners require a paid membership tier to maintain active partner status and directory visibility.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span>
                <strong>No Guaranteed Conversion Volume:</strong> Membership establishes eligibility for matched allocation under agreed criteria and does not guarantee a fixed number of enquiries, sales, or conversions.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span>
                <strong>Separate Advertising Budgets:</strong> Additional paid advertising, creative campaigns, and third-party media ad spend are charged separately.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
              <span>
                <strong>Agreement Governed:</strong> Final benefits, operational SLAs, and service deliverables are governed by the executed partnership agreement.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOUR SERVICE DIVISIONS */}
      <section id="divisions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5 text-blue-600" />
            <span>Operational Structure</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Four Specialized Service Divisions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Leadosia operates four dedicated service divisions structured around our core operating priorities: partner matching, performance advertising, technical web development, and digital expansion.
          </p>
        </div>

        <div className="space-y-6">
          {/* Division 1: Partner Growth Network */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold uppercase tracking-wider">
                  Division 01 — Core Growth Network
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                  Partner Growth Network
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  Our structured matchmaking and visibility ecosystem connecting verified supply with pre-screened client demand.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href="/partners/builders"
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Builder Onboarding</span>
                </Link>
                <Link
                  href="/partners/ivf"
                  className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Clinic Onboarding</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Paid Partner Membership</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Active directory profile, verification badges, and standard platform presence.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Dedicated Business Profile</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Structured company landing listing detailing capabilities, locations, and offerings.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Brand Visibility</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Search-optimized placement and category discovery across our vertical portals.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Relevant Customer Opportunities</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Enquiries pre-filtered for budget, geographical match, and specific timeline.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Exclusive Opportunity Allocation</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Assignment to one selected partner within agreed scope to maintain healthy economics.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Lead Tracking &amp; Partner Support</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Operational coordination, SLA tracking, and ongoing account support.
                </p>
              </div>
            </div>
          </div>

          {/* Division 2: Social Media and Digital Advertising */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-bold uppercase tracking-wider">
                  Division 02 — Acquisition &amp; Media
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                  Social Media and Digital Advertising
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  Targeted performance media buying and brand management designed to attract qualified audience attention across social and search platforms.
                </p>
              </div>

              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shrink-0 flex items-center gap-1.5 transition-colors"
              >
                <span>Request Advertising Proposal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <Megaphone className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Monthly Social Media Management</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Consistent scheduling, audience engagement, and strategic positioning across brand profiles.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <Share2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Instagram, Facebook &amp; LinkedIn</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Targeted campaign execution tailored to consumer and professional decision-makers.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>YouTube Promotional Campaigns</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Long-form video placement and video discovery ads (production and publishing charged separately).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <Target className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Google Ads &amp; Meta Ads Management</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  High-intent search keyword bidding, retargeting funnels, and algorithmic lookalike audiences.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1 sm:col-span-2">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Campaign Planning &amp; Reporting</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Continuous multi-variant creative testing, lead qualification checkpoints, and transparent monthly performance reporting.
                </p>
              </div>
            </div>

            {/* Division 2 Pricing / Budget Notice */}
            <div className="mt-6 p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-900 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span>
                <strong>Commercial Notice:</strong> Paid advertising expenditure (direct media ad spend paid to Google, Meta, or third-party networks) is billed separately from Leadosia campaign management fees. Production charges for custom YouTube videos or studio shoots are quoted separately based on project scope.
              </span>
            </div>
          </div>

          {/* Division 3: Website Design and Development */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-teal-50 text-teal-700 text-[11px] font-bold uppercase tracking-wider">
                  Division 03 — Digital Infrastructure
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                  Website Design and Development
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  Fast, conversion-focused websites and web applications built with modern frameworks to capture high-intent enquiries and showcase your brand.
                </p>
              </div>

              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shrink-0 flex items-center gap-1.5 transition-colors"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Development Categories (Pricing on Request) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Tier A
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Basic Website</h4>
                  <div className="text-xs font-bold text-teal-700">Custom Quotation</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Clean, mobile-optimized landing site for emerging businesses needing immediate online credibility.
                  </p>
                </div>
                <ul className="text-[11px] text-slate-600 space-y-1 pt-2 border-t border-slate-200">
                  <li>• Responsive design</li>
                  <li>• Enquiry capture forms</li>
                  <li>• Fast page load times</li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-teal-50/40 border border-teal-200 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Tier B
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Professional Website</h4>
                  <div className="text-xs font-bold text-teal-700">Custom Quotation</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Multi-page corporate website with dedicated service architectures and search engine schema.
                  </p>
                </div>
                <ul className="text-[11px] text-slate-600 space-y-1 pt-2 border-t border-teal-100">
                  <li>• Multi-page architecture</li>
                  <li>• Lead qualification forms</li>
                  <li>• Structured SEO metadata</li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Tier C
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Advanced Website</h4>
                  <div className="text-xs font-bold text-teal-700">Custom Quotation</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Interactive project catalogs, filter engines, high-speed conversion funnels, and CRM integration.
                  </p>
                </div>
                <ul className="text-[11px] text-slate-600 space-y-1 pt-2 border-t border-slate-200">
                  <li>• Dynamic catalog &amp; filters</li>
                  <li>• Sub-second funnel CRO</li>
                  <li>• CRM lead routing hooks</li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Custom Web Apps
                  </div>
                  <h4 className="text-base font-bold text-slate-900">Web Applications</h4>
                  <div className="text-xs font-bold text-teal-700">Custom Quotation</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Custom client dashboards, booking engines, inventory tracking, and bespoke operational tools.
                  </p>
                </div>
                <ul className="text-[11px] text-slate-600 space-y-1 pt-2 border-t border-slate-200">
                  <li>• Dedicated dashboards</li>
                  <li>• Role-based portals</li>
                  <li>• Scalable cloud backend</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Division 4: Additional Digital Growth Services */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold uppercase tracking-wider">
                  Division 04 — Expansion &amp; Creative
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                  Additional Digital Growth Services
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  Complementary specialized creative, technical, and marketing capabilities to strengthen your digital presence and improve inbound conversion.
                </p>
              </div>

              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shrink-0 flex items-center gap-1.5 transition-colors"
              >
                <span>Enquire for Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pt-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <Palette className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-slate-900">Logo &amp; Brand Identity</h4>
                <p className="text-[11px] text-slate-500">Visual style guides, brand assets, and collateral design.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <Search className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-slate-900">Search Engine Optimization</h4>
                <p className="text-[11px] text-slate-500">Technical SEO, local maps optimization, and schema.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <Sliders className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-slate-900">Conversion Landing Pages</h4>
                <p className="text-[11px] text-slate-500">Dedicated high-converting offer funnels.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <Code2 className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-slate-900">Creative Graphic Design</h4>
                <p className="text-[11px] text-slate-500">Social creatives, display banners, and presentation decks.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <FileCode className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-slate-900">Content Writing &amp; Copy</h4>
                <p className="text-[11px] text-slate-500">Website copy, informative articles, and sales scripts.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <Zap className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-slate-900">Email Marketing</h4>
                <p className="text-[11px] text-slate-500">Automated drip workflows and newsletter outreach.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1 sm:col-span-2">
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <h4 className="text-xs font-bold text-slate-900">Website Maintenance (Optional)</h4>
                <p className="text-[11px] text-slate-500">Security monitoring, monthly backups, plugin updates, and bug fixes.</p>
              </div>
            </div>

            {/* Explicit Maintenance Separation Callout */}
            <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>
                <strong>Maintenance Separation Notice:</strong> Website maintenance is a separate, optional monthly service and is not automatically included in website development packages. Ongoing technical maintenance, hosting administration, and content updates are contracted under a separate maintenance arrangement.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PARTNER JOURNEY SECTION (7-STEP WORKFLOW) */}
      <section id="journey" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>Structured Process</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            Your Journey as a Leadosia Partner
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We follow a transparent, verified 7-step process to onboard and support partners. Matching begins only after verification and onboarding are complete.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
              01
            </div>
            <h4 className="text-sm font-bold text-slate-900">Apply to Become a Partner</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Submit your company details, operational locations, primary offerings, and verified contact person.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
              02
            </div>
            <h4 className="text-sm font-bold text-slate-900">Business Verification</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our operations team audits your registration details, licenses, operational track record, and delivery capacity.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
              03
            </div>
            <h4 className="text-sm font-bold text-slate-900">Select a Membership Plan</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Choose the monthly paid membership tier that matches your business scale and visibility ambitions.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
              04
            </div>
            <h4 className="text-sm font-bold text-slate-900">Complete Onboarding</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Finalize the formal partnership agreement, operational response SLAs, and direct notification routing.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
              05
            </div>
            <h4 className="text-sm font-bold text-slate-900">Activate Your Profile</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your verified organization profile goes live across our specialized discovery directories and search systems.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3 relative">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
              06
            </div>
            <h4 className="text-sm font-bold text-slate-900">Receive Opportunities</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Receive pre-screened client opportunities matched specifically to your scope, criteria, and location.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3 relative sm:col-span-2">
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
              07
            </div>
            <h4 className="text-sm font-bold text-slate-900">Grow Through Digital Services</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Expand your reach with optional digital advertising, website engineering, search engine optimization, and creative brand content.
            </p>
          </div>
        </div>

        {/* Realism Notice */}
        <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 text-xs text-blue-900 text-center max-w-2xl mx-auto">
          <strong>Process Notice:</strong> Partners do not automatically receive customer opportunities immediately upon registration. Opportunities are allocated only after verification, onboarding, and qualification criteria are satisfied.
        </div>
      </section>

      {/* 7. INDIVIDUAL RESALE PROPERTY OWNERS (SEPARATE SERVICE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 text-[10px] font-bold uppercase tracking-wider">
              Individual Homeowners
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-900">
              Are You an Individual Property Owner Looking to Sell?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Individual residential property sellers follow a dedicated title verification and buyer matching journey, separate from our commercial business partner growth network.
            </p>
          </div>

          <Link
            href="/real-estate/sell"
            className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shrink-0 flex items-center gap-2 transition-colors shadow-soft-xs"
          >
            <Key className="w-3.5 h-3.5 text-blue-300" />
            <span>Go to Property Seller Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 8. STRONG CLOSING CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white text-center space-y-6 relative overflow-hidden shadow-2xl border border-navy-800">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-500/10 blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-3 relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block font-heading">
              Take the Next Step
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
              Ready to Grow With Leadosia?
            </h2>
            <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Join our business growth network and build stronger visibility, meaningful connections and better opportunities for your business.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 relative z-10">
            <a
              href="#membership"
              className="px-7 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-soft-sm flex items-center gap-2 transition-all hover:shadow-md"
            >
              <span>Become a Partner</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#divisions"
              className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 backdrop-blur-sm flex items-center gap-2 transition-all"
            >
              <span>Explore Growth Services</span>
            </a>

            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs sm:text-sm shadow-soft-sm flex items-center gap-2 transition-all"
            >
              <span>Request a Custom Quote</span>
            </Link>
          </div>

          {/* Quick Route Links */}
          <div className="pt-8 border-t border-white/10 max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs text-slate-300 relative z-10">
            <Link
              href="/partners/builders"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex flex-col items-center gap-1.5"
            >
              <Building2 className="w-4 h-4 text-blue-400" />
              <span>Builders Portal</span>
            </Link>
            <Link
              href="/partners/ivf"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex flex-col items-center gap-1.5"
            >
              <Stethoscope className="w-4 h-4 text-teal-400" />
              <span>IVF Portal</span>
            </Link>
            <Link
              href="/book-a-call"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex flex-col items-center gap-1.5"
            >
              <PhoneCall className="w-4 h-4 text-indigo-400" />
              <span>Book Strategy Call</span>
            </Link>
            <Link
              href="/contact"
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex flex-col items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>General Enquiry</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. PARTNERSHIP STANDARDS & ACCURACY NOTICES */}
      <section className="bg-slate-50 py-16 sm:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Our Operating Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              Partnership Commitments
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              We do not sell raw, unqualified lead lists. We maintain a curated, verified business growth network.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2 shadow-soft-xs">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900">Verified Onboarding</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Every partner is audited for legal registration, operational history, and capacity before live activation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2 shadow-soft-xs">
              <Users className="w-6 h-6 text-teal-600" />
              <h4 className="text-sm font-bold text-slate-900">Pre-Screened Demand</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Requirements are validated for timeline, budget, and specific criteria before referral matching occurs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2 shadow-soft-xs">
              <Clock className="w-6 h-6 text-indigo-600" />
              <h4 className="text-sm font-bold text-slate-900">Operational SLAs</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Structured response deadlines and consultation coordination keep opportunities progressing smoothly.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2 shadow-soft-xs">
              <Scale className="w-6 h-6 text-emerald-600" />
              <h4 className="text-sm font-bold text-slate-900">Fair Commercials</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Transparent agreements and clear terms. No surprise commissions or hidden fee structures.
              </p>
            </div>
          </div>

          {/* Legal / Accuracy Disclaimers */}
          <div className="max-w-4xl mx-auto text-center text-xs text-slate-500 leading-relaxed pt-6 border-t border-slate-200/80 space-y-2">
            <p>
              <strong>Regulatory &amp; Commercial Notice:</strong> Leadosia helps businesses strengthen their digital presence, increase brand visibility, and discover relevant customer opportunities. All partner memberships are paid. Membership does not guarantee a fixed volume of leads, closing transactions, or clinical outcomes.
            </p>
            <p>
              Exclusive allocation applies to an agreed opportunity and scope under established rules. Paid advertising expenditure is separate from campaign management fees. YouTube video production and publishing fees are quoted separately. Website development and website maintenance are separate, independent services. All commercial arrangements are governed by separate, mutually executed agreements.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
