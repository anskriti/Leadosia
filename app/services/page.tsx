import React from 'react';
import Link from 'next/link';
import {
  Cpu,
  Target,
  Zap,
  Building2,
  Stethoscope,
  Briefcase,
  Network,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  Search,
  CheckCircle,
} from 'lucide-react';
import { servicesPillarsNavigation } from '@/config/navigation';
import { servicesData } from '@/config/services';

export const metadata = {
  title: 'Services & Acquisition Systems | Leadosia',
  description: 'AI-Ready Websites, Performance Acquisition, and WhatsApp Commerce. Specialized customer acquisition systems connecting discovery, qualification, conversation, and conversion.',
};

export default function ServicesHubPage() {
  const aiSearch = servicesData['ai-search-geo'];
  const perfAcquisition = servicesData['performance-acquisition'];
  const whatsappCommerce = servicesData['whatsapp-commerce'];

  const resaleProperty = servicesData['resale-property'];
  const ivfFertility = servicesData['ivf-fertility'];
  const studyAbroad = servicesData['study-abroad'];
  const corporateEvents = servicesData['corporate-events'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-24">
      {/* 1. HERO HEADER */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-soft-xs">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Customer Acquisition Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-navy-900 tracking-tight leading-[1.15]">
          AI-Ready Websites.{' '}
          <span className="block mt-1 sm:mt-2 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Performance Acquisition. WhatsApp Commerce.
          </span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
          We don’t just build websites or run ads. We build customer acquisition systems connecting discovery, qualification, conversation, and conversion.
        </p>
      </div>

      {/* 2. PILLAR 01: AI SEARCH & GEO */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-soft-md space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading block">
              Pillar 01 — Discovery
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-navy-900">
              Build a Website That AI Search Can Understand.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm sm:text-base leading-relaxed">
              Leadosia builds technically strong, conversion-focused websites structured for modern search — including traditional search engines and emerging AI-powered discovery experiences.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 flex-shrink-0">
            <Link
              href="/book-a-call"
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Build My AI-Ready Website</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/services/ai-search-geo"
              className="px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 font-semibold text-xs transition-colors"
            >
              Explore AI Search & GEO
            </Link>
          </div>
        </div>

        {/* 4 Core Foundations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 mb-1">
              AI-Ready Websites
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sub-second Next.js architecture with clean semantic DOM designed for seamless machine ingestion.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 mb-1">
              Technical SEO
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Crawl budget optimization, schema validation, zero render-blocking JS, and Core Web Vitals excellence.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 mb-1">
              Structured Content
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Explicit entity definitions and JSON-LD schema linking your brand to known knowledge graphs.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-sm text-slate-900 mb-1">
              Search Visibility
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Service and location authority pages engineered for machine and human-readable discovery.
            </p>
          </div>
        </div>

        {/* Measurable Foundations Banner (No false guarantees) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 border border-blue-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-blue-900">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Measurable Foundations, Not Vanity Claims:</span>
              <p className="text-blue-800 text-[11px] mt-0.5">
                We do not make unsupported promises of guaranteed ChatGPT or Google AI rankings. We build the verified technical, structural, schema, and entity foundations that maximize indexability across modern search experiences.
              </p>
            </div>
          </div>
          <Link
            href="/services/ai-search-geo"
            className="text-blue-700 font-bold hover:underline flex-shrink-0 inline-flex items-center gap-1"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* 3. PILLAR 02: PERFORMANCE ACQUISITION & 4 VERTICALS */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-soft-md space-y-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading block">
              Pillar 02 — Acquisition
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-navy-900">
              Turn Ad Spend Into Qualified Customer Opportunities.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm sm:text-base leading-relaxed">
              Specialized customer acquisition rather than generic ad management. We build full-funnel systems connecting paid media directly to verified commercial pipeline.
            </p>
          </div>

          <Link
            href="/services/performance-acquisition"
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 flex-shrink-0 self-start"
          >
            <span>Explore Performance Acquisition</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 7-Step Acquisition System Banner */}
        <div className="p-5 rounded-2xl bg-navy-950 text-white space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-400 font-heading">
            The Performance Acquisition System
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-xs">
            {[
              'Paid Traffic',
              'Landing Experience',
              'Lead Capture',
              'Qualification',
              'Lead Score',
              'Sales Delivery',
              'Conversion Tracking',
            ].map((step, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-navy-900/90 border border-navy-800 flex flex-col justify-center">
                <span className="text-[10px] text-blue-400 font-bold block mb-1">0{idx + 1}</span>
                <span className="font-semibold text-[11px] leading-tight text-white">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Specialized Verticals */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading block">
              Specialized Industry Verticals
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-navy-900 mt-1">
              Engineered For High-Value Commercial Decisions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vertical A: Resale Property */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold">
                    Real Estate
                  </span>
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <h4 className="text-lg font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                  {resaleProperty.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {resaleProperty.summary}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-200/70 text-xs text-slate-600 space-y-1.5">
                  <div className="font-semibold text-slate-700 text-[11px] uppercase tracking-wide">
                    Property Funnel:
                  </div>
                  <div className="text-[11px] text-blue-700 font-medium">
                    Property Ad → Landing Page → Buyer Qualification → Lead Score → WhatsApp/Call → Site Visit → Conversion
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">
                  Target: <strong className="text-slate-800">Confirmed Site Visits</strong>
                </span>
                <Link
                  href="/services/resale-property"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>{resaleProperty.ctaLabel || 'Generate Property Buyers'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Vertical B: IVF Clinics */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 font-bold">
                    Healthcare
                  </span>
                  <Stethoscope className="w-5 h-5 text-cyan-600" />
                </div>
                <h4 className="text-lg font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                  {ivfFertility.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {ivfFertility.summary}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-200/70 text-xs text-slate-600 space-y-1.5">
                  <div className="font-semibold text-slate-700 text-[11px] uppercase tracking-wide">
                    Clinic Funnel:
                  </div>
                  <div className="text-[11px] text-cyan-700 font-medium">
                    Search/Social → Clinic Page → Enquiry → Qualification → Consultation Booking → Follow-up → Conversion
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">
                  Target: <strong className="text-slate-800">Doctor Consultations</strong>
                </span>
                <Link
                  href="/services/ivf-fertility"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>{ivfFertility.ctaLabel || 'Build Patient Funnel'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Vertical C: Study Abroad */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                    Education
                  </span>
                  <Briefcase className="w-5 h-5 text-amber-600" />
                </div>
                <h4 className="text-lg font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                  {studyAbroad.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {studyAbroad.summary}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-200/70 text-xs text-slate-600 space-y-1.5">
                  <div className="font-semibold text-slate-700 text-[11px] uppercase tracking-wide">
                    Student Funnel:
                  </div>
                  <div className="text-[11px] text-amber-700 font-medium">
                    Search/Social → Country Page → Student Qualification → Lead Score → Counselling → Application Journey
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">
                  Target: <strong className="text-slate-800">Verified Counselling Slots</strong>
                </span>
                <Link
                  href="/services/study-abroad"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>{studyAbroad.ctaLabel || 'Generate Student Leads'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Vertical D: Corporate Events */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-all group">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 font-bold">
                    Corporate & MICE
                  </span>
                  <Network className="w-5 h-5 text-purple-600" />
                </div>
                <h4 className="text-lg font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                  {corporateEvents.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {corporateEvents.summary}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-200/70 text-xs text-slate-600 space-y-1.5">
                  <div className="font-semibold text-slate-700 text-[11px] uppercase tracking-wide">
                    Event Funnel:
                  </div>
                  <div className="text-[11px] text-purple-700 font-medium">
                    Campaign → Event Enquiry → Requirement Qualification → Sales Consultation → Proposal → Booking
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">
                  Target: <strong className="text-slate-800">Corporate RFP Proposals</strong>
                </span>
                <Link
                  href="/services/corporate-events"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>{corporateEvents.ctaLabel || 'Generate Event Enquiries'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PILLAR 03: WHATSAPP COMMERCE */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-soft-md space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 font-heading block">
              Pillar 03 — Conversation
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-navy-900">
              Turn Website Visitors Into WhatsApp Conversations.
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm sm:text-base leading-relaxed">
              Positioned as Website + WhatsApp Commerce Infrastructure, not just isolated marketing. We connect: Website → WhatsApp → Qualification → Follow-up → Conversion.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 flex-shrink-0">
            <Link
              href="/book-a-call"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Set Up WhatsApp Commerce</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/services/whatsapp-commerce"
              className="px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 font-semibold text-xs transition-colors"
            >
              Explore Infrastructure
            </Link>
          </div>
        </div>

        {/* One-Time vs Recurring Services Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* One-Time Services */}
          <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-200/60">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                  Implementation Sprint
                </span>
                <h3 className="text-lg font-bold font-heading text-slate-900">
                  One-Time Setup Services
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                Foundation
              </span>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>WhatsApp Commerce Setup:</strong> Official API integration & verified profile</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Website-to-WhatsApp Funnels:</strong> Contextual click-to-chat triggers</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Product/Service Catalogue:</strong> Interactive in-chat browsing menus</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Lead Capture & Qualification:</strong> Automated intake questions before human handoff</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>CRM & Firebase Tracking:</strong> Two-way lead sync and attribution</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/book-a-call"
                className="text-xs font-bold text-emerald-700 hover:text-emerald-900 inline-flex items-center gap-1"
              >
                <span>Set Up WhatsApp Commerce →</span>
              </Link>
            </div>
          </div>

          {/* Recurring Services */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">
                  Continuous Growth
                </span>
                <h3 className="text-lg font-bold font-heading text-slate-900">
                  Recurring Management Services
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-bold">
                Retainer
              </span>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span><strong>WhatsApp Campaign Management:</strong> Broadcast copy & segmented messaging</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span><strong>Lead Follow-up Workflows:</strong> Automated 24h, 48h, and 7-day conversational drip</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span><strong>Retargeting & Abandonment:</strong> Re-engaging visitors who started chat</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span><strong>Conversation Analytics:</strong> Response velocity, read rates, and close rates</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span><strong>Ongoing Acquisition:</strong> Managing click-to-WhatsApp paid campaigns</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/book-a-call"
                className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
              >
                <span>Manage My WhatsApp Growth →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSED-LOOP GROWTH ENGINE CONNECTION */}
      <section className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 border border-navy-800 space-y-8 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 font-heading block">
            End-To-End Growth Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white">
            How The Three Systems Form One Growth Engine
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Disconnected marketing creates lead leakage. Leadosia connects every touchpoint from organic machine discovery to conversation and closed revenue.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center text-xs">
          <div className="p-4 rounded-2xl bg-navy-900 border border-navy-800 space-y-1">
            <span className="text-blue-400 font-bold text-[10px] uppercase block">Pillar 01</span>
            <div className="font-bold text-white text-sm">AI Search & GEO</div>
            <div className="text-[11px] text-slate-400">Discovery</div>
          </div>

          <div className="p-4 rounded-2xl bg-navy-900 border border-navy-800 space-y-1">
            <span className="text-blue-400 font-bold text-[10px] uppercase block">Pillar 02</span>
            <div className="font-bold text-white text-sm">Performance Ads</div>
            <div className="text-[11px] text-slate-400">Qualified Traffic</div>
          </div>

          <div className="p-4 rounded-2xl bg-navy-900 border border-navy-800 space-y-1">
            <span className="text-purple-400 font-bold text-[10px] uppercase block">Engine</span>
            <div className="font-bold text-white text-sm">0–100 Scoring</div>
            <div className="text-[11px] text-slate-400">Lead Intelligence</div>
          </div>

          <div className="p-4 rounded-2xl bg-navy-900 border border-navy-800 space-y-1">
            <span className="text-emerald-400 font-bold text-[10px] uppercase block">Pillar 03</span>
            <div className="font-bold text-white text-sm">WhatsApp Commerce</div>
            <div className="text-[11px] text-slate-400">Conversation</div>
          </div>

          <div className="p-4 rounded-2xl bg-navy-900 border border-navy-800 space-y-1">
            <span className="text-blue-400 font-bold text-[10px] uppercase block">Hand-off</span>
            <div className="font-bold text-white text-sm">Sales Delivery</div>
            <div className="text-[11px] text-slate-400">Conversion</div>
          </div>

          <div className="p-4 rounded-2xl bg-navy-900 border border-navy-800 space-y-1">
            <span className="text-emerald-400 font-bold text-[10px] uppercase block">Loop</span>
            <div className="font-bold text-white text-sm">Revenue Feedback</div>
            <div className="text-[11px] text-slate-400">Closed Loop Growth</div>
          </div>
        </div>

        <div className="text-center pt-2">
          <Link
            href="/process"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
          >
            <span>Review Full 5-Step Process Timeline</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 6. BOTTOM CALL TO ACTION */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-navy-900 text-white p-8 sm:p-12 text-center shadow-xl space-y-4 max-w-4xl mx-auto">
        <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
          Ready to Build Your Customer Acquisition System?
        </h3>
        <p className="text-blue-100 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Book a 45-minute Growth Strategy Session. We will assess your website readiness, review your unit economics, and design your AI Search, Performance, and WhatsApp acquisition roadmap.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/book-a-call"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white text-navy-900 font-bold text-xs shadow-md hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-blue-600" />
            <span>Book a Strategy Call</span>
          </Link>
          <Link
            href="/growth-audit"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold text-xs text-white transition-all flex items-center justify-center gap-2"
          >
            <span>Take 3-Min Growth Audit</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
