'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import HeroSlider, { type IndustryKey } from '@/components/public/HeroSlider';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Target,
  Search,
  Building2,
  Stethoscope,
  Briefcase,
  Network,
  Clock,
  Activity,
  Cpu,
  MessageSquare,
} from 'lucide-react';
import GrowthEngine from '@/components/growth-engine/GrowthEngine';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import { IndustryType } from '@/types/lead';

export default function HomePage() {
  const [heroIndustryTab, setHeroIndustryTab] = useState<IndustryKey>('real-estate');
  const [intakeIndustryTab, setIntakeIndustryTab] = useState<IndustryType>('real-estate');

  const industryLabels: Record<IndustryKey, string> = {
    'real-estate': 'Resale Property Developers',
    healthcare: 'IVF & Healthcare Clinics',
    b2b: 'Study Abroad & B2B Events',
  };

  return (
    <div className="flex flex-col space-y-20 md:space-y-28 pb-24 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative isolate pt-6 sm:pt-10 lg:pt-14 pb-12 sm:pb-18 overflow-hidden">
        {/* Background Skyline Image with Light Protective Overlay */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
          <Image
            src="/images/hero-skyline.jpg"
            alt="Leadosia Enterprise Modern Architecture"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-white/75 sm:bg-white/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/35 to-white sm:from-white/20 sm:via-transparent sm:to-white" />
        </div>

        {/* Ambient background glow & tech grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1E4FD8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none -z-10" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[1100px] max-w-full h-[500px] bg-gradient-to-b from-blue-500/15 via-blue-400/5 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/4 left-5 w-80 max-w-full h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-5 w-80 max-w-full h-80 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start pt-1 md:pt-2">
            {/* Visual element on the LEFT: Industry Sliders Carousel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 order-2 lg:order-1 flex justify-center w-full lg:pt-0"
            >
              <HeroSlider
                activeIndustry={heroIndustryTab}
                onIndustryChange={(ind) => setHeroIndustryTab(ind)}
                autoPlay={false}
              />
            </motion.div>

            {/* Main Headline & Conversion Engine on the RIGHT */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-6 order-1 lg:order-2 text-center lg:text-left"
            >
              {/* Tagline & Live Indicator Badge */}
              <div className="flex items-center justify-center lg:justify-start mb-3 sm:mb-4">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-blue-900 text-[11px] sm:text-xs font-semibold shadow-soft-xs backdrop-blur-sm max-w-full">
                  <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-blue-600"></span>
                  </span>
                  <span className="font-bold tracking-wide truncate">Customer Acquisition Systems</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-blue-700 font-bold truncate">{industryLabels[heroIndustryTab]}</span>
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-[#0A1B3D] tracking-tight leading-[1.15] sm:leading-[1.1]">
                AI-Ready Websites.{' '}
                <span className="block mt-1 sm:mt-2 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Performance Acquisition. WhatsApp Commerce.
                </span>
              </h1>

              {/* Core Positioning Subheadline */}
              <div className="mt-4 sm:mt-5 text-slate-600">
                <p className="text-xs sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium text-slate-800">
                  We don’t just build websites or run ads. We build customer acquisition systems connecting discovery, qualification, conversation and conversion.
                </p>
                <div className="mt-2 text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto lg:mx-0">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={heroIndustryTab}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      {heroIndustryTab === 'real-estate' &&
                        'Engineered for resale property acquisition: micro-location targeting, interactive floorplan funnels, 0–100 budget qualification, and confirmed site visits.'}
                      {heroIndustryTab === 'healthcare' &&
                        'Engineered for IVF & fertility clinics: doctor credibility funnels, empathetic pre-screening, priority scheduling, and >85% consultation attendance.'}
                      {heroIndustryTab === 'b2b' &&
                        'Engineered for study abroad & corporate events: destination & intake qualification, headcount screening, and rapid sales proposal routing.'}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full max-w-md mx-auto lg:mx-0">
                <Link
                  href="/book-a-call"
                  onClick={() => {
                    try {
                      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
                    } catch (e) {}
                  }}
                  className="w-full sm:w-auto px-5 sm:px-7 py-3 sm:py-3.5 rounded-2xl bg-[#0A1B3D] hover:bg-blue-900 text-white font-heading font-bold text-xs sm:text-sm shadow-soft-lg hover:shadow-glow-blue transition-all flex items-center justify-center gap-2 group text-center"
                >
                  <PhoneCall className="w-4 h-4 text-blue-400 group-hover:rotate-12 transition-transform flex-shrink-0" />
                  <span>Book a Strategy Call</span>
                  <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                </Link>

                <Link
                  href="/services"
                  className="w-full sm:w-auto px-5 sm:px-7 py-3 sm:py-3.5 rounded-2xl bg-white hover:bg-blue-50/50 text-slate-800 font-heading font-bold text-xs sm:text-sm border-2 border-slate-200 hover:border-blue-400 shadow-soft-sm transition-all flex items-center justify-center gap-2 group text-center"
                >
                  <Sparkles className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform flex-shrink-0" />
                  <span>Explore 3 Systems</span>
                </Link>
              </div>

              {/* Customer Guarantees Micro-Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 sm:gap-6 text-[11px] sm:text-xs text-slate-600 font-medium">
                <span className="inline-flex items-center gap-1.5 flex-shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 flex-shrink-0" />
                  <span>Zero-Spam SLA Guarantee</span>
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 flex-shrink-0">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500 flex-shrink-0" />
                  <span>48-Hour Rapid Launch</span>
                </span>
                <span className="text-slate-300 hidden sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 flex-shrink-0" />
                  <span>No Long-Term Lock-in</span>
                </span>
              </div>
            </motion.div>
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

      {/* 3. THREE SYSTEMS. ONE GROWTH ENGINE. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block font-heading">
            Our Core Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900 tracking-tight">
            Three Systems. One Growth Engine.
          </h2>
          <p className="mt-3 text-slate-600 text-xs sm:text-sm sm:text-base leading-relaxed">
            We don’t sell disconnected marketing tactics. We engineer three integrated systems that connect discovery, qualification, conversation, and conversion.
          </p>
        </div>

        {/* 3 Major Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* CARD 01: AI Search & GEO */}
          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-soft-sm hover:shadow-soft-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-sm">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-100">
                  Pillar 01 — Discovery
                </span>
              </div>

              <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                AI Search & GEO
              </h3>

              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Make your business discoverable across modern search experiences.
              </p>

              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Leadosia builds technically strong, conversion-focused websites structured for modern search — including traditional search engines and emerging AI-powered discovery experiences.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Technical SEO & Schema Data</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Structured Entity Architecture</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">AI-Search-Ready Next.js Websites</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400">
                Focus: <strong className="text-blue-700">Machine Discovery</strong>
              </span>
              <Link
                href="/services/ai-search-geo"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors group-hover:translate-x-1 transform"
              >
                <span>Explore AI Search</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* CARD 02: Performance Acquisition */}
          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-soft-sm hover:shadow-soft-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-sm">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-100">
                  Pillar 02 — Acquisition
                </span>
              </div>

              <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                Performance Acquisition
              </h3>

              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Generate, qualify and convert high-intent customer opportunities.
              </p>

              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Specialized customer acquisition rather than generic ad management. We turn paid media budget into verified commercial pipeline with algorithmic lead qualification.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Multi-Channel Intent Campaigns</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">0–100 Algorithmic Lead Scoring</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Server-Side CAPI & Closed-Loop Sync</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400">
                Focus: <strong className="text-blue-700">Qualified Pipeline</strong>
              </span>
              <Link
                href="/services/performance-acquisition"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors group-hover:translate-x-1 transform"
              >
                <span>Explore Performance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* CARD 03: WhatsApp Commerce */}
          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-soft-sm hover:shadow-soft-lg hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-200 shadow-sm">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-100">
                  Pillar 03 — Conversation
                </span>
              </div>

              <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-emerald-700 transition-colors">
                WhatsApp Commerce
              </h3>

              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Turn website traffic and campaigns into measurable conversations.
              </p>

              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Website + WhatsApp Commerce Infrastructure connecting website discovery, instant qualification, interactive catalogue browsing, and automated conversation funnels.
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Website-to-WhatsApp Funnels</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Interactive Product Catalogues</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">Automated Multi-Touch Follow-up</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400">
                Focus: <strong className="text-emerald-700">Conversational Revenue</strong>
              </span>
              <Link
                href="/services/whatsapp-commerce"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 transition-colors group-hover:translate-x-1 transform"
              >
                <span>Explore WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4. BUILT AROUND YOUR BUSINESS (FOUR VERTICALS) */}
        <div className="mt-16 sm:mt-20">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading block">
              Specialized Industry Playbooks
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-navy-900 mt-1">
              Built Around Your Business.
            </h3>
            <p className="mt-2 text-slate-600 text-xs sm:text-sm">
              We do not treat a high-ticket property buyer the same as a medical patient or corporate planner. Every vertical has its own qualification engine.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Vertical 1: Resale Property */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">
                  Real Estate
                </span>
                <h4 className="text-base font-bold font-heading text-slate-900 mt-0.5 group-hover:text-blue-600 transition-colors">
                  Resale Property
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Buyer-intent campaigns, micro-location radius targeting, and budget qualification for confirmed site visits.
                </p>
                <div className="mt-3 text-[11px] text-blue-700 font-medium">
                  Ad → Landing Page → 0–100 Score → WhatsApp → Site Visit
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <Link
                  href="/services/resale-property"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>Generate Property Buyers</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Vertical 2: IVF & Fertility */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-3 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-700 block">
                  Healthcare
                </span>
                <h4 className="text-base font-bold font-heading text-slate-900 mt-0.5 group-hover:text-blue-600 transition-colors">
                  IVF & Fertility
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  High-intent search, clinic credibility funnels, and empathetic qualification for doctor consultations.
                </p>
                <div className="mt-3 text-[11px] text-cyan-700 font-medium">
                  Search → Clinic Page → Qualification → Booking → Follow-up
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <Link
                  href="/services/ivf-fertility"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>Build Patient Funnel</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Vertical 3: Study Abroad */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                  Education
                </span>
                <h4 className="text-base font-bold font-heading text-slate-900 mt-0.5 group-hover:text-blue-600 transition-colors">
                  Study Abroad
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Country & course-intent funnels, academic readiness screening, and verified counselling bookings.
                </p>
                <div className="mt-3 text-[11px] text-amber-700 font-medium">
                  Intent → Country Page → Student Score → Counselling Session
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <Link
                  href="/services/study-abroad"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>Generate Student Leads</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Vertical 4: Corporate Events */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Network className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 block">
                  B2B Events
                </span>
                <h4 className="text-base font-bold font-heading text-slate-900 mt-0.5 group-hover:text-blue-600 transition-colors">
                  Corporate Events
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  Corporate planner intent, guest headcount & budget qualification, and rapid proposal generation.
                </p>
                <div className="mt-3 text-[11px] text-purple-700 font-medium">
                  Campaign → Requirement Intake → Proposal Brief → Booking
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <Link
                  href="/services/corporate-events"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                >
                  <span>Generate Event Enquiries</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES STRIP & DYNAMIC INTAKE */}
      <section className="bg-navy-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2 block font-heading">
              Live Qualification Engine
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading tracking-tight">
              Configured for High-Value Vertical Markets
            </h2>
            <p className="mt-2.5 text-slate-300 text-xs sm:text-sm sm:text-base leading-relaxed">
              Witness real-time 0–100 algorithmic intent scoring. Our system evaluates budget match, geographic proximity, and purchase horizon before sales delivery.
            </p>
          </div>

          {/* Industry Switcher Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive Industry Cards */}
            <div className="lg:col-span-6 space-y-3.5">
              {/* Real Estate */}
              <div
                onClick={() => setIntakeIndustryTab('real-estate')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  intakeIndustryTab === 'real-estate'
                    ? 'bg-navy-800 border-blue-400 shadow-glow-blue'
                    : 'bg-navy-900/60 border-navy-700/60 hover:bg-navy-800/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-white">
                      Resale Property & New Project Acquisition
                    </h3>
                    <p className="text-[11px] text-blue-300">
                      Reach, qualify and connect high-intent buyers with resale properties and new real-estate projects.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  Ad → Property Interest → Enquiry → 0–100 Qualification → Site Visit → Sales Opportunity.
                </p>
                <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-400">
                  <span>Pre-screened buyer budgets</span>
                  <span>•</span>
                  <span>Buyer qualification & acquisition</span>
                </div>
              </div>

              {/* IVF & Fertility */}
              <div
                onClick={() => setIntakeIndustryTab('ivf-fertility')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  intakeIndustryTab === 'ivf-fertility' || (intakeIndustryTab as string) === 'healthcare'
                    ? 'bg-navy-800 border-blue-400 shadow-glow-blue'
                    : 'bg-navy-900/60 border-navy-700/60 hover:bg-navy-800/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-9 h-9 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-white">
                      IVF & Fertility
                    </h3>
                    <p className="text-[11px] text-cyan-300">
                      Specialized patient acquisition connecting high-intent inquiries with reproductive clinics.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  Ad → Clinical Intent → Procedure Screen → Urgency Check → Consultation Opportunity.
                </p>
                <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-400">
                  <span>Fertility specialist routing</span>
                  <span>•</span>
                  <span>Verified consultation intent</span>
                </div>
              </div>

              {/* Study Abroad & Corporate Events */}
              <div
                onClick={() => setIntakeIndustryTab('study-abroad-events')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  intakeIndustryTab === 'study-abroad-events' || (intakeIndustryTab as string) === 'b2b'
                    ? 'bg-navy-800 border-blue-400 shadow-glow-blue'
                    : 'bg-navy-900/60 border-navy-700/60 hover:bg-navy-800/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center flex-shrink-0">
                    <Network className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-white">
                      Study Abroad & Corporate Events
                    </h3>
                    <p className="text-[11px] text-purple-300">
                      Screening student candidates and corporate decision-makers for enterprise events.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  Ad → Requirement Intake → Segment Qualification → MQL/SQL Scoring → Sales Opportunity.
                </p>
                <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-400">
                  <span>Admissions & event gating</span>
                  <span>•</span>
                  <span>Direct CRM lead routing</span>
                </div>
              </div>
            </div>

            {/* Right: Live Dynamic Qualification Form */}
            <div className="lg:col-span-6">
              <div className="text-left mb-3">
                <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider">
                  Test Live Intake
                </span>
                <h4 className="text-lg font-bold font-heading text-white">
                  Dynamic Lead Qualification Engine
                </h4>
                <p className="text-xs text-slate-400">
                  Submit a requirement to witness real-time 0–100 algorithmic intent scoring.
                </p>
              </div>
              <DynamicLeadForm
                initialIndustry={intakeIndustryTab}
                onIndustryChange={(ind) => setIntakeIndustryTab(ind)}
                sourceLabel="Homepage Industry Dynamic Form"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. OPERATIONAL STANDARDS & BENCHMARKS BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 lg:p-12 shadow-soft-md">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading">
              Engineering Rigor
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900 mt-1">
              Our Core Operational Delivery Standards
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            <div className="p-3 sm:p-4 border-r border-slate-100 last:border-r-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                0–100
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Intent Scoring
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Algorithmic pre-screening on budget, timeline, and location
              </p>
            </div>

            <div className="p-3 sm:p-4 border-r border-slate-100 last:border-r-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                &lt; 60s
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Speed to Lead
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Automated WhatsApp confirmation and instant sales alerts
              </p>
            </div>

            <div className="p-3 sm:p-4 border-r border-slate-100 last:border-r-0">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                Multi-Step
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Form Qualification
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Pre-screening buyer budget, location, and purchase timeline
              </p>
            </div>

            <div className="p-3 sm:p-4">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                Closed-Loop
              </div>
              <div className="text-xs font-bold uppercase text-slate-800 mt-2">
                Attribution
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Tracking every marketing rupee through to closed pipeline
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. METHODOLOGY PREVIEW (5-STEP PROCESS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1.5 block font-heading">
              Our Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-navy-900 tracking-tight">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { step: '01', title: 'Discover', desc: 'Forensic audit of your unit economics, margins, and historical ad spend.' },
            { step: '02', title: 'Strategise', desc: 'Custom creative angles, landing page wireframes, and intent scoring rules.' },
            { step: '03', title: 'Launch', desc: 'Deploying Meta CAPI, Google Ads, and custom Next.js conversion funnels.' },
            { step: '04', title: 'Optimise', desc: 'Weekly creative drops and statistical split-testing on winning hooks.' },
            { step: '05', title: 'Scale', desc: 'Aggressively ramping budget on verified ROAS while maintaining low CAC.' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-sm hover:border-blue-400 transition-all"
            >
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1.5">
                Step {item.step}
              </span>
              <h4 className="font-heading font-bold text-base text-slate-900 mb-1.5">
                {item.title}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. RESULT & PERFORMANCE FRAMEWORK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-850 to-navy-950 text-white p-6 sm:p-10 md:p-12 border border-navy-700 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                Our Performance Framework
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white leading-tight">
                How We Engineer Measurable Results For Your Pipeline
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm sm:text-base leading-relaxed">
                As an agile, founder-led performance agency, we eliminate marketing guesswork. Instead of dumping raw, low-intent clicks on your sales team, we build closed-loop customer acquisition systems connecting AI Search, paid performance media, and WhatsApp commerce.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-navy-800/80 border border-navy-700">
                  <div className="text-sm font-bold font-heading text-blue-400">0–100 Scoring</div>
                  <div className="text-[11px] text-slate-300 mt-1">Pre-screened on budget, timeline, and valid phone contact.</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-navy-800/80 border border-navy-700">
                  <div className="text-sm font-bold font-heading text-blue-400">&lt;60s Speed-to-Lead</div>
                  <div className="text-[11px] text-slate-300 mt-1">Instant WhatsApp prospect touchpoint & direct CRM alerts.</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-navy-800/80 border border-navy-700">
                  <div className="text-sm font-bold font-heading text-blue-400">100% Attribution</div>
                  <div className="text-[11px] text-slate-300 mt-1">Track every marketing dollar to real pipeline in your portal.</div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/results"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white transition-all shadow-md"
                >
                  <span>Explore What Results Look Like</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/book-a-call"
                  className="text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  Schedule a Strategy Call →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-navy-900/90 rounded-2xl p-6 border border-navy-700/80 space-y-3.5">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400 font-heading block">
                Our Commitment
              </span>
              <h4 className="text-base sm:text-lg font-bold font-heading text-white">
                Why High-Growth Businesses Choose Leadosia
              </h4>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Direct Founder Focus:</strong> You work directly with the growth architects building your funnels, never junior account managers.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Form Quality Control:</strong> Strict multi-step intake screening to capture genuine purchase intent and weed out casual tyre-kickers.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Total Asset Sovereignty:</strong> You own 100% of your ad accounts, pixel data, copy, and landing page funnels.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL HIGH-IMPACT CTA BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-navy-900 text-white p-8 sm:p-12 md:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl mx-auto relative z-10 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider">
              Ready To Scale?
            </span>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
              Stop Paying for Clicks. Start Scaling Qualified Customer Pipeline.
            </h2>

            <p className="text-blue-100 text-xs sm:text-sm sm:text-base leading-relaxed font-normal">
              Book a private 45-minute Growth Strategy Call with our founding growth architects. We will audit your current unit economics, uncover hidden pipeline leakage, and draft your custom acquisition blueprint.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/book-a-call"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-navy-900 font-heading font-bold text-xs sm:text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-blue-600" />
                <span>Book a Growth Strategy Call</span>
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-heading font-semibold text-xs sm:text-sm border border-white/20 transition-all flex items-center justify-center gap-2"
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
