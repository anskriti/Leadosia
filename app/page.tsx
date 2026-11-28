'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
  Lock,
  UserCheck,
  Home,
  CheckCircle2,
  GraduationCap,
  Sunset,
  TrendingUp,
  HeartHandshake,
  Compass,
  FileCheck2,
  Phone,
  Sparkles,
} from 'lucide-react';
import HeroSlider from '@/components/public/HeroSlider';
import { approvedClaims } from '@/config/claims';
import { siteConfig } from '@/config/site';

export default function HomePage() {
  const trustIndicators = [
    {
      icon: CalendarCheck,
      label: 'Confirmed Availability',
      color: 'text-blue-600',
    },
    {
      icon: Lock,
      label: 'Zero Unsolicited Spam',
      color: 'text-emerald-600',
    },
    {
      icon: ShieldCheck,
      label: 'Help from Visit to Closing',
      color: 'text-indigo-600',
    },
  ];

  return (
    <div className="flex flex-col space-y-20 md:space-y-28 pb-24 overflow-hidden bg-transparent text-slate-900">
      {/* =========================================================================
          1. HERO SECTION (Slider stays, updated property copy, subtle animations)
         ========================================================================= */}
      <section className="relative isolate pt-6 sm:pt-10 lg:pt-14 pb-14 sm:pb-20 overflow-hidden">
        {/* Background photo & soft gradient overlays */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
          <Image
            src="/images/hero-skyline.jpg"
            alt="Leadoosia Kolkata Resale Property"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-white/80 sm:bg-white/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/50 to-white" />
        </div>

        {/* Ambient glow effects */}
        <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[440px] bg-gradient-to-tr from-blue-600/12 via-indigo-500/10 to-cyan-400/12 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[340px] bg-gradient-to-br from-indigo-500/8 via-blue-500/8 to-cyan-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-14">
            {/* LEFT COLUMN: Hero Photo Slider (Component, slide count, images strictly preserved) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[46%] xl:w-[45%] shrink-0"
            >
              <HeroSlider autoPlay autoplayDuration={4500} />
            </motion.div>

            {/* RIGHT COLUMN: Approved Property Headline, CTAs & Micro-Trust Indicators */}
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
                <span>{approvedClaims.hero.badge}</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl xl:text-[46px] font-extrabold text-slate-900 tracking-tight font-heading leading-[1.15]"
              >
                Resale flats in Kolkata,{' '}
                <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  matched to your requirements.
                </span>
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                {approvedClaims.hero.subheadline}
              </motion.p>

              {/* Two Primary Action Buttons + Quieter Broker Link */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-3.5 pt-1"
              >
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                  <Link
                    href="/real-estate/buy"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-[0_4px_16px_rgba(30,79,216,0.3)] hover:shadow-[0_8px_25px_rgba(30,79,216,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group"
                  >
                    <Home className="w-4 h-4" />
                    <span>{approvedClaims.hero.findButton}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href="/real-estate/sell"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-soft-xs hover:border-slate-300 hover:shadow-soft-sm hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 group"
                  >
                    <span>{approvedClaims.hero.sellButton}</span>
                    <span className="text-xs font-normal text-slate-400"> (Free Valuation)</span>
                  </Link>
                </div>

                {/* Quieter Broker / Promoter Link */}
                <div className="text-center lg:text-left pt-1">
                  <Link
                    href="/partners"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors group"
                  >
                    <span>{approvedClaims.hero.brokerLink}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </div>
              </motion.div>

              {/* Trust Micro-Badges */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs text-slate-600">
                {trustIndicators.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50/90 border border-slate-200/80 shadow-soft-2xs"
                  >
                    <item.icon className={`w-3.5 h-3.5 ${item.color} shrink-0`} />
                    <span className="font-semibold text-slate-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. WHY LEADOOSIA (Deliverable points only)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-navy-950 via-slate-900 to-navy-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-soft-lg">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 font-heading">
              Deliverable Quality
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading tracking-tight">
              Why Home Buyers &amp; Sellers Choose Leadoosia
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              We replace cold call lists and duplicate online listings with confirmed availability, privacy protection, and hands-on closing support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approvedClaims.whyLeadoosia.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/40 hover:bg-white/[0.08] transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold text-sm">
                  0{idx + 1}
                </div>
                <h4 className="text-base font-bold text-white font-heading">{item.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Privacy Guarantee Line */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <Lock className="w-4 h-4 shrink-0" />
              <span>{approvedClaims.privacyGuarantee.text}</span>
            </div>
            <Link
              href="/real-estate/buy"
              className="px-4 py-2 rounded-xl bg-white text-navy-900 font-bold hover:bg-slate-100 transition-colors"
            >
              Start Flat Intake
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. BUYING FROM ABROAD OR ANOTHER CITY? (NRI & Interstate Buyers)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>NRI &amp; Outstation Home Seekers</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            {approvedClaims.nriSection.headline}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {approvedClaims.nriSection.subheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {approvedClaims.nriSection.cards.map((card, idx) => {
            const icons = [GraduationCap, Sunset, TrendingUp, Home];
            const Icon = icons[idx] || Home;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-blue-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href={`/real-estate/buy?purpose=${encodeURIComponent(card.title)}`}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center justify-between"
                  >
                    <span>Specify Criteria</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          4. HOW IT WORKS (Plain language 6-step connected journey)
         ========================================================================= */}
      <section className="relative isolate py-20 sm:py-24 border-y border-slate-200/80 bg-gradient-to-b from-slate-50 via-blue-50/25 to-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1E4FD8_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.035] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center max-w-2xl mx-auto mb-14 sm:mb-16 space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-soft-2xs backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Transparent Matchmaking</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              How Leadoosia Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
              We match your budget, area, and BHK to confirmed resale flats in Kolkata without spam or guesswork.
            </p>
          </motion.div>

          {/* Connected 6-Step Cards Grid */}
          <div className="relative">
            {/* Desktop Connecting Rail */}
            <div className="hidden lg:block absolute top-[52px] left-[5%] right-[5%] pointer-events-none -z-0">
              <div className="h-[2px] w-full bg-slate-200/80" />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-[2px] bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 origin-left"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-4.5 relative z-10">
              {approvedClaims.howItWorksSteps.map((step, idx) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  className="relative group bg-white/95 backdrop-blur-sm p-5 rounded-2xl border border-slate-200/90 shadow-soft-xs hover:border-blue-300 hover:shadow-[0_16px_36px_rgba(30,79,216,0.12),0_4px_12px_rgba(15,23,42,0.06)] transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-2xl opacity-90" />

                  <div>
                    <div className="flex items-center justify-between mb-3.5 pt-1">
                      <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-soft-xs">
                        {step.step}
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/80">
                        {step.badge}
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 font-heading leading-snug group-hover:text-blue-700 transition-colors">
                      {step.title}
                    </h4>

                    <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                    <span>Phase 0{idx + 1}</span>
                    <span className="font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                      Next →
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WHO WE ARE BLOCK (Authentic founder narrative)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-soft-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-heading">
              Our Mission in Kolkata
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              Built by Kolkata Property Professionals
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We started Leadoosia because finding a resale flat in Kolkata should not involve dozens of spam calls, outdated portal listings, and endless broker haggling. We confirm every flat directly, keep your phone number confidential, and help you every step of the way to closing.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Headquarters in Kolkata</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Listing Fees for Brokers</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>100% Privacy-Protected Buyers</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/about"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-soft-sm text-center transition-all"
            >
              Meet the Founders
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 text-center transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. FOR BROKERS & PROMOTERS (Supply Side Callout)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-50 via-indigo-50 to-emerald-50 border border-blue-200/80 shadow-soft-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <HeartHandshake className="w-4 h-4" />
              <span>Broker &amp; Promoter Partner Network</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              Have Kolkata Resale Flats to List?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              List for free with zero listing fees. We connect you with pre-screened buyers looking for flats in your localities. A share is payable only when a deal closes through a Leadoosia lead. Your clients stay yours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/partners"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm text-center flex items-center justify-center gap-2 group transition-all"
            >
              <span>Partner as a Broker</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/real-estate/sell"
              className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 text-center transition-all"
            >
              Sell Property Directly
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
