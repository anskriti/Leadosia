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
} from 'lucide-react';

export default function PartnersLandingPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 space-y-20 md:space-y-28">
      {/* 1. HERO */}
      <section className="relative pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 via-blue-50/20 to-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-soft-xs">
            <HeartHandshake className="w-3.5 h-3.5 text-blue-600" />
            <span>Verified Supply &amp; Provider Partnerships</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 tracking-tight leading-[1.15]">
            Get Qualified Opportunities,{' '}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Not Random Enquiries.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Leadosia matches verified supply with pre-screened demand. Connect with buyers and patients whose stated preferences, location, and budgets align directly with your inventory or services.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <Link
              href="/partners/builders"
              className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm flex items-center gap-2 transition-all"
            >
              <Building2 className="w-4 h-4" />
              <span>For Builders &amp; Developers</span>
            </Link>

            <Link
              href="/partners/ivf"
              className="px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-soft-sm flex items-center gap-2 transition-all"
            >
              <Stethoscope className="w-4 h-4" />
              <span>For IVF Clinics</span>
            </Link>

            <Link
              href="/real-estate/sell"
              className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-soft-sm flex items-center gap-2 transition-all"
            >
              <Key className="w-4 h-4" />
              <span>For Property Owners</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THREE PARTNER CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category 1: Builders */}
          <div className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-soft-xs">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  New Construction
                </span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Builders &amp; Developers
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Publish RERA-registered projects, manage unit inventories, and receive qualified buyer referrals with verified budgets and high intent.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Onboard residential projects</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Budget-screened buyer referrals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>SLA-monitored follow-up tracking</span>
                </li>
              </ul>
            </div>

            <Link
              href="/partners/builders"
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs text-center flex items-center justify-center gap-2 transition-colors"
            >
              <span>Explore Builder Onboarding</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Category 2: IVF Clinics */}
          <div className="p-8 rounded-3xl bg-teal-50/50 border border-teal-100 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-soft-xs">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">
                  Fertility Healthcare
                </span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  IVF Clinics &amp; Specialists
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Join our audited fertility clinic directory. Connect with individuals whose logistical preferences (city, format, language) align with your practice.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Verified facility listing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Masked patient confidentiality</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Direct consultation scheduling</span>
                </li>
              </ul>
            </div>

            <Link
              href="/partners/ivf"
              className="w-full py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs text-center flex items-center justify-center gap-2 transition-colors"
            >
              <span>Explore Clinic Partnership</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Category 3: Resale Owners */}
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-soft-xs">
                <Key className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  Resale Property
                </span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Property Owners
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sell your residential resale property. We help verify your title documentation and coordinate site visits exclusively with screened buyers.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 shrink-0" />
                  <span>Documentation review checklist</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 shrink-0" />
                  <span>Targeted buyer matching</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-800 shrink-0" />
                  <span>Owner contact privacy protection</span>
                </li>
              </ul>
            </div>

            <Link
              href="/real-estate/sell"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs text-center flex items-center justify-center gap-2 transition-colors"
            >
              <span>List Resale Flat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PARTNERSHIP PRINCIPLES */}
      <section className="bg-slate-50 py-16 sm:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Our Commitment
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              Partnership Standards
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              We do not sell raw, unqualified lead lists. We maintain a curated, verified marketplace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900">Verified Onboarding</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Every partner is audited for legal registration, operational history, and capacity before live activation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
              <Users className="w-6 h-6 text-teal-600" />
              <h4 className="text-sm font-bold text-slate-900">Pre-Screened Demand</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Requirements are validated for timeline, budget, and specific criteria before referral matching occurs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
              <Clock className="w-6 h-6 text-indigo-600" />
              <h4 className="text-sm font-bold text-slate-900">Operational SLAs</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Structured response deadlines and consultation coordination keep opportunities progressing smoothly.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
              <Scale className="w-6 h-6 text-emerald-600" />
              <h4 className="text-sm font-bold text-slate-900">Fair Commercials</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Transparent agreements and clear terms. No surprise commissions or hidden fee structures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LEGAL NOTICE */}
      <section className="max-w-4xl mx-auto px-4 text-center text-xs text-slate-500 leading-relaxed">
        <p>
          Leadosia does not guarantee sales volume, closing transactions, or clinical outcomes. Partner onboarding establishes eligibility for algorithmic matching based on consumer requirements. Commercial arrangements are governed by separate, mutually executed agreements.
        </p>
      </section>
    </div>
  );
}
