'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Building2,
  Stethoscope,
  Sparkles,
  FileCheck2,
  Lock,
  Search,
  CheckCircle2,
  SlidersHorizontal,
  Layers,
  HeartHandshake,
  CalendarCheck,
  Award,
  Clock,
  Compass,
  FileText,
} from 'lucide-react';

import HeroSlider from '@/components/public/HeroSlider';

export default function HomePage() {
  const trustIndicators = [
    {
      icon: FileCheck2,
      label: 'Title & Credential Reviews',
      color: 'text-blue-600',
    },
    {
      icon: Lock,
      label: 'Masked Privacy Protection',
      color: 'text-emerald-600',
    },
    {
      icon: ShieldCheck,
      label: 'Deterministic Alignment',
      color: 'text-indigo-600',
    },
  ];

  const frameworkSteps = [
    {
      step: '01',
      title: 'Submit Requirement',
      description: 'Specify budget, micro-location, BHK, or consultation mode via structured forms.',
      badgeLabel: 'No Spam Calls',
      icon: FileText,
      accentGradient: 'from-blue-600 via-blue-500 to-cyan-400',
      numberGradient: 'from-blue-600 to-cyan-600',
      iconBg: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
      badgeStyle: 'text-blue-700 bg-blue-50/90 border-blue-200/80',
      glowColor: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      step: '02',
      title: 'Verify & Qualify',
      description: 'Platform review checks title records, partner approvals, and purchase intent.',
      badgeLabel: 'Title / RERA Review',
      icon: FileCheck2,
      accentGradient: 'from-teal-600 via-emerald-500 to-emerald-400',
      numberGradient: 'from-teal-600 to-emerald-600',
      iconBg: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
      badgeStyle: 'text-emerald-700 bg-emerald-50/90 border-emerald-200/80',
      glowColor: 'from-teal-500/20 to-emerald-500/20',
    },
    {
      step: '03',
      title: 'Deterministic Match',
      description: 'Transparent algorithms evaluate compatibility against verified active supply.',
      badgeLabel: 'Scored Criteria',
      icon: SlidersHorizontal,
      accentGradient: 'from-blue-600 via-indigo-600 to-violet-500',
      numberGradient: 'from-blue-600 to-indigo-600',
      iconBg: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
      badgeStyle: 'text-indigo-700 bg-indigo-50/90 border-indigo-200/80',
      glowColor: 'from-blue-500/20 to-indigo-500/20',
    },
    {
      step: '04',
      title: 'Controlled Connect',
      description: 'Contact details remain masked until mutual interest and authorization is given.',
      badgeLabel: 'Privacy First',
      icon: Lock,
      accentGradient: 'from-indigo-600 via-purple-600 to-violet-500',
      numberGradient: 'from-indigo-600 to-purple-600',
      iconBg: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
      badgeStyle: 'text-purple-700 bg-purple-50/90 border-purple-200/80',
      glowColor: 'from-indigo-500/20 to-purple-500/20',
    },
    {
      step: '05',
      title: 'Visit / Consult',
      description: 'Schedule physical site visits or telehealth consultations through operational desks.',
      badgeLabel: 'Desk Coordinated',
      icon: CalendarCheck,
      accentGradient: 'from-sky-500 via-blue-600 to-indigo-600',
      numberGradient: 'from-sky-600 to-blue-600',
      iconBg: 'bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white',
      badgeStyle: 'text-sky-700 bg-sky-50/90 border-sky-200/80',
      glowColor: 'from-sky-500/20 to-blue-500/20',
    },
    {
      step: '06',
      title: 'Track Outcome',
      description: 'Operational SLAs, follow-ups, and negotiation status are tracked to final resolution.',
      badgeLabel: 'SLA Monitored',
      icon: Award,
      accentGradient: 'from-emerald-600 via-teal-600 to-cyan-500',
      numberGradient: 'from-emerald-600 to-teal-600',
      iconBg: 'bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white',
      badgeStyle: 'text-emerald-700 bg-emerald-50/90 border-emerald-200/80',
      glowColor: 'from-emerald-500/20 to-teal-500/20',
    },
  ];

  return (
    <div className="flex flex-col space-y-20 md:space-y-28 pb-24 overflow-hidden bg-transparent text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="relative isolate pt-6 sm:pt-10 lg:pt-14 pb-14 sm:pb-20 overflow-hidden">
        {/* Background image & soft gradient overlays */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
          <Image
            src="/images/hero-skyline.jpg"
            alt="Leadosia Verified Matchmaking Marketplace"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-white/80 sm:bg-white/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/50 to-white" />
        </div>

        {/* Restrained animated blue gradient glow behind the hero */}
        <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[440px] bg-gradient-to-tr from-blue-600/12 via-indigo-500/10 to-cyan-400/12 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[340px] bg-gradient-to-br from-indigo-500/8 via-blue-500/8 to-cyan-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Ambient grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#1E4FD8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Two-Column Balanced Hero Composition */}
          <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-14">
            
            {/* LEFT COLUMN: Large Animated Photo Slider (~45% width on desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[46%] xl:w-[45%] shrink-0"
            >
              <HeroSlider autoPlay autoplayDuration={4500} />
            </motion.div>

            {/* RIGHT COLUMN: Headline, Supporting Description, CTAs, & Trust Indicators (~55% width) */}
            <div className="w-full lg:w-[54%] xl:w-[55%] flex-1 text-center lg:text-left space-y-6">
              {/* Tagline Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200 text-blue-900 text-xs font-semibold shadow-soft-xs backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
                </span>
                <span>Two-Sided Verified Lead &amp; Matchmaking Marketplace</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl xl:text-[50px] font-extrabold text-slate-900 tracking-tight font-heading leading-[1.12]"
              >
                Find the Right Match.{' '}
                <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Connect With Confidence.
                </span>
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Leadosia helps people and businesses discover, qualify, and connect through verified, structured matching across property, fertility, and specialized services.
              </motion.p>

              {/* Two Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1"
              >
                <Link
                  href="/get-started"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-[0_4px_16px_rgba(30,79,216,0.3)] hover:shadow-[0_8px_25px_rgba(30,79,216,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Tell Us What You Need</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/real-estate/properties"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-soft-xs hover:border-slate-300 hover:shadow-soft-sm hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group"
                >
                  <Search className="w-4 h-4 text-slate-500 group-hover:text-blue-600 transition-colors" />
                  <span>Explore Opportunities</span>
                </Link>
              </motion.div>

              {/* Trust Micro-Badges with Staggered Reveal Animation */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs text-slate-600">
                {trustIndicators.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50/80 border border-slate-200/70 shadow-soft-2xs"
                  >
                    <item.icon className={`w-4 h-4 ${item.color} shrink-0`} />
                    <span className="font-medium text-slate-700">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO-SIDED CTA: "WHAT BRINGS YOU TO LEADOSIA?" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            What Brings You to Leadosia?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Choose your journey. We match verified requirements with aligned opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* Side 1: I'm Looking For Something */}
          <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/40 border border-blue-100 shadow-soft-sm flex flex-col justify-between space-y-6 hover:border-blue-300 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-soft-xs">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  For Consumers &amp; Buyers
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 mt-1">
                  I&apos;m Looking for Something
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tell us what you need. We evaluate your stated criteria, review verified properties or audited clinic partners, and connect you with confidence.
              </p>
              <ul className="space-y-2 text-xs font-medium text-slate-700 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Find title-verified resale homes in prime localities</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Explore RERA-approved new projects by reputed builders</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Connect with fertility clinics based on your non-medical preferences</span>
                </li>
              </ul>
            </div>

            <Link
              href="/get-started"
              className="w-full py-3.5 px-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm flex items-center justify-center gap-2 transition-colors group"
            >
              <span>Find a Match</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Side 2: I Have Something to Offer */}
          <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/40 border border-emerald-100 shadow-soft-sm flex flex-col justify-between space-y-6 hover:border-emerald-300 transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-soft-xs">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  For Providers &amp; Sellers
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 mt-1">
                  I Have Something to Offer
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Receive pre-qualified opportunities, not random enquiries. Get connected with high-intent demand that matches your inventory or service criteria.
              </p>
              <ul className="space-y-2 text-xs font-medium text-slate-700 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Sell your resale property with verified buyer matching</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Onboard new builder developments for structured buyer demand</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Partner as an audited IVF clinic for coordinated consultations</span>
                </li>
              </ul>
            </div>

            <Link
              href="/partners"
              className="w-full py-3.5 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-soft-sm flex items-center justify-center gap-2 transition-colors group"
            >
              <span>Partner With Leadosia</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. HOW LEADOSIA WORKS (6-STEP VISUAL JOURNEY) */}
      <section className="relative isolate py-20 sm:py-24 border-y border-slate-200/80 bg-gradient-to-b from-slate-50 via-blue-50/25 to-slate-50 overflow-hidden">
        {/* Ambient background mesh & subtle grid dots */}
        <div className="absolute inset-0 bg-[radial-gradient(#1E4FD8_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.035] pointer-events-none -z-10" />

        {/* Subtle animated blue & lavender radial glow behind the heading */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[620px] h-[340px] bg-gradient-to-tr from-blue-400/15 via-indigo-300/12 to-purple-400/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

        {/* Soft ambient corner accents */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-blue-400/8 via-sky-300/6 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gradient-to-tl from-indigo-400/8 via-purple-300/6 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Animated Section Entrance: Eyebrow, Heading, Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center max-w-2xl mx-auto mb-14 sm:mb-16 space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-soft-2xs backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>The Matchmaking Framework</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              How Leadosia Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
              A structured 6-step flow ensuring transparency, verification, and privacy from first click to final outcome.
            </p>
          </motion.div>

          {/* Connected 6-Step Cards Grid */}
          <div className="relative">
            {/* Desktop Connecting Journey Rail & Glowing Markers */}
            <div className="hidden lg:block absolute top-[52px] left-[5%] right-[5%] pointer-events-none -z-0">
              {/* Base subdued track line */}
              <div className="h-[2px] w-full bg-slate-200/80" />
              {/* Animated glowing gradient reveal */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-[2px] bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 origin-left"
              />
              {/* Six glowing stage markers */}
              <div className="absolute inset-0 flex justify-between items-center -top-[3.5px] px-4">
                {frameworkSteps.map((s, i) => (
                  <motion.div
                    key={s.step}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.3 }}
                    className="w-2.5 h-2.5 rounded-full bg-white border-2 border-blue-600 shadow-[0_0_8px_rgba(30,79,216,0.5)]"
                  />
                ))}
              </div>
            </div>

            {/* Mobile Vertical Track Line */}
            <div className="block lg:hidden absolute left-7 top-10 bottom-10 w-[2px] bg-gradient-to-b from-blue-500 via-indigo-500 to-emerald-500 opacity-20 pointer-events-none -z-0" />

            {/* 6 Step Cards with Staggered Entrance & Interactive Hover States */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-4.5 relative z-10">
              {frameworkSteps.map((step, idx) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  className="relative group bg-white/95 backdrop-blur-sm p-5 rounded-2xl border border-slate-200/90 shadow-soft-xs hover:border-blue-300 hover:shadow-[0_16px_36px_rgba(30,79,216,0.12),0_4px_12px_rgba(15,23,42,0.06)] transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  {/* Soft Background Glow that appears subtly on hover */}
                  <div
                    className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${step.glowColor} opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300 -z-10 pointer-events-none`}
                  />

                  {/* Soft gradient accent along the top edge */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${step.accentGradient} rounded-t-2xl opacity-90`}
                  />

                  {/* Top: Animated Number Badge & Icon with Hover Rotation */}
                  <div>
                    <div className="flex items-center justify-between mb-3.5 pt-1">
                      {/* Animated Number Badge with subtle gradient */}
                      <div
                        className={`w-8 h-8 rounded-xl bg-gradient-to-br ${step.numberGradient} text-white flex items-center justify-center font-bold text-xs shadow-soft-xs border border-white/30 group-hover:scale-105 transition-transform duration-300`}
                      >
                        {step.step}
                      </div>

                      {/* Interactive Icon with smooth hover animation */}
                      <div
                        className={`w-8 h-8 rounded-xl ${step.iconBg} flex items-center justify-center shadow-soft-2xs transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
                      >
                        <step.icon className="w-4 h-4 transition-transform duration-300" />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 font-heading leading-snug group-hover:text-blue-700 transition-colors">
                      {step.title}
                    </h4>

                    {/* Step Description */}
                    <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Footer with Pill Badge & Step indicator */}
                  <div className="pt-2 border-t border-slate-100/90 flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${step.badgeStyle}`}>
                      {step.badgeLabel}
                    </span>
                    <span className="text-[10px] font-medium text-slate-400 group-hover:text-blue-500 transition-colors">
                      Step {step.step}
                    </span>
                  </div>

                  {/* Desktop connector chevron between cards (hidden on last card) */}
                  {idx < frameworkSteps.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center absolute -right-2.5 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                      <span className="w-5 h-5 rounded-full bg-white border border-slate-200 shadow-soft-2xs flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:border-blue-300 group-hover:scale-110 transition-all duration-200">
                        <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACTIVE MARKETPLACE VERTICALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Marketplace Verticals
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            Explore Active Marketplaces
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Specialized categories powered by deep domain verification and dedicated operations desks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Vertical 1: Real Estate */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs flex flex-col justify-between space-y-5 hover:border-blue-300 hover:shadow-soft-md transition-all">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-heading text-slate-900">
                  Real Estate Marketplace
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Live
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Title-checked resale properties and RERA-approved builder developments across Kolkata and eastern micro-markets.
              </p>
              <div className="space-y-1.5 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Resale flats with legal document review</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>New residential projects by top developers</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Budget-qualified buyer site visits</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <Link
                href="/real-estate"
                className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
              >
                <span>Enter Real Estate Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/real-estate/properties"
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                Browse Listings
              </Link>
            </div>
          </div>

          {/* Vertical 2: IVF & Fertility */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs flex flex-col justify-between space-y-5 hover:border-teal-300 hover:shadow-soft-md transition-all">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-heading text-slate-900">
                  IVF &amp; Fertility Healthcare
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Live
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect with verified fertility clinics and specialists based on non-medical logistical criteria, budget, and language.
              </p>
              <div className="space-y-1.5 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                  <span>Audited clinics &amp; qualified practitioners</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                  <span>Strict confidentiality &amp; masked patient contact</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                  <span>Zero medical advice / Logistical coordination only</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <Link
                href="/ivf"
                className="text-xs font-bold text-teal-600 hover:text-teal-800 flex items-center gap-1"
              >
                <span>Enter Fertility Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/ivf/providers"
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                Clinic Directory
              </Link>
            </div>
          </div>

          {/* Vertical 3: Future Categories */}
          <div className="p-6 rounded-3xl bg-slate-50/60 border border-dashed border-slate-300 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-heading text-slate-700">
                  Specialized B2B &amp; Education
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">
                  Coming Soon
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Extensible marketplace infrastructure prepared for study abroad consultancies and corporate enterprise service partnerships.
              </p>
              <div className="space-y-1.5 pt-2 text-xs text-slate-500">
                <div>• Study abroad university intake desks</div>
                <div>• Verified corporate service providers</div>
                <div>• Controlled partner onboarding pipeline</div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 text-xs text-slate-400">
              Architecture deployed in backend
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY LEADOSIA (5 CORE PILLARS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-navy-950 via-slate-900 to-navy-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
              The Platform Advantage
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading tracking-tight">
              Why Leadosia is Different
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We replace unverified lead lists and random broker calls with structured matchmaking, mutual verification, and disciplined operational follow-up.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="space-y-2">
              <div className="text-xs font-bold text-blue-400 uppercase tracking-wider font-heading">
                01. Structured Needs
              </div>
              <h4 className="text-sm font-bold text-white">Information First</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Detailed intake captures exact micro-location, budget ranges, and timeline before matching.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-teal-400 uppercase tracking-wider font-heading">
                02. Verified Partners
              </div>
              <h4 className="text-sm font-bold text-white">Trust Where It Matters</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Deed reviews for sellers, RERA numbers for builders, clinical registrations for clinics.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-heading">
                03. Relevant Matching
              </div>
              <h4 className="text-sm font-bold text-white">Deterministic Rules</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Mathematical scoring evaluates actual criteria alignment, preventing mismatched referrals.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-heading">
                04. Controlled Contact
              </div>
              <h4 className="text-sm font-bold text-white">Zero Broker Spam</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Consumer contact details remain masked until explicit authorization is granted.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-heading">
                05. Operational SLAs
              </div>
              <h4 className="text-sm font-bold text-white">Disciplined Follow-up</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every matched lead is monitored for timely first response, site visits, and consultations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUST & VERIFICATION STANDARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Trust &amp; Verification
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            Truthful, Verifiable Standards
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            We only claim verification where our administrative and operational processes directly evaluate it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 font-heading">
              Real Estate Legal Checks
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Resale properties undergo deed scrutiny, mutation verification, and property tax record checks before public promotion.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 font-heading">
              RERA Developer Verification
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Builder partners are vetted for active RERA registrations, verified company incorporation, and clear project sanctions.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 font-heading">
              Confidential Patient Privacy
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fertility matchmaking excludes all sensitive medical and lab data. Only stated logistical preferences are matched.
            </p>
          </div>
        </div>
      </section>

      {/* 7. FOR PARTNERS CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-50 via-indigo-50 to-teal-50 border border-blue-200/80 shadow-soft-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <HeartHandshake className="w-4 h-4" />
              <span>Partner Onboarding</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              Have Something Valuable to Offer?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Whether you are a property owner with a resale flat, a builder with new projects, or an IVF clinic with specialized care, let us connect you with verified demand.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/partners"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm text-center flex items-center justify-center gap-2 group transition-all"
            >
              <span>Become a Partner</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/real-estate/sell"
              className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 text-center transition-all"
            >
              Sell Property
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
