'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Sparkles,
  Heart,
  Search,
  CheckCircle2,
  Clock,
  MapPin,
  Building2,
  Calendar,
  Lock,
  ArrowRight,
  HelpCircle,
  Activity,
  Users,
} from 'lucide-react';
import { IVF_SERVICES } from '@/types/ivfProvider';

export default function IvfLandingPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 flex flex-col antialiased">
      {/* 1. HEALTHCARE SAFETY NOTICE BANNER */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-emerald-100 py-3 px-4 sm:px-6 text-xs text-center border-b border-emerald-800/40">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong>Healthcare Advisory:</strong> Leadosia helps you discover and connect with verified providers. Final treatment suitability and medical decisions are determined by the treating healthcare professional.
          </span>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-[#0A1128] text-white pt-20 pb-28">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>Verified Fertility Marketplace</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading leading-tight max-w-4xl mx-auto">
            Find an IVF &amp; Fertility Provider That Fits{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-200">
              Your Needs
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Confidential, deterministic preference matchmaking. Connect with verified IVF clinics and fertility specialists in your preferred city, consultation mode, and language.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/ivf/find-provider"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Check Preference Match</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/ivf/providers"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4 text-teal-300" />
              <span>Browse Verified Clinics</span>
            </Link>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-teal-400" />
              <span>Strict Privacy (Contact Masked)</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Independent Leadosia Verification</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-400" />
              <span>Coordinated Consultations</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW THE TWO-SIDED MARKETPLACE WORKS */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            How Leadosia Fertility Matching Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            Deterministic matching based solely on user-provided logistical preferences, verified provider capabilities, and service availability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Preference Intake</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Share your preferred location, consultation mode, language, and service interests without submitting private medical diagnostic files.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Deterministic Matching</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our versioned algorithm (v1-ivf) scores compatibility across location, services, language, and availability. No clinical superiority claims.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Admin Verification</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every match is human-audited by Leadosia staff before qualified introduction. Contact numbers remain securely masked by default.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-sm">
              4
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Controlled Consultation</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Coordinate an initial in-person or video consultation with verified clinic specialists with transparent status tracking.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SERVICE TAXONOMY SHOWCASE */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-bold text-teal-600">
                Service Interests &amp; Care Areas
              </span>
              <h2 className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
                Fertility Services Supported
              </h2>
              <p className="text-xs text-slate-500 max-w-lg mt-1">
                These represent service interests and provider offerings, not medical diagnoses or treatment eligibility.
              </p>
            </div>
            <Link
              href="/ivf/find-provider"
              className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1.5"
            >
              <span>Explore All in Questionnaire</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {IVF_SERVICES.map((service) => (
              <div
                key={service}
                className="p-4 rounded-xl bg-white border border-slate-200/70 shadow-soft-xs hover:border-teal-400/50 hover:shadow-soft-sm transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center mb-2">
                  <Activity className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-xs text-slate-900 leading-snug">{service}</h4>
                <p className="text-[10px] text-slate-400 mt-1">Verified clinic service</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRIVACY & COMPLIANCE PLEDGE */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-[#0A1128] text-white border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading">
                Confidentiality &amp; Medical Non-Intervention Pledge
              </h3>
              <p className="text-xs text-slate-400">
                How Leadosia safeguards patient privacy and maintains medical neutrality.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>
                <strong>Zero Diagnostic Data Collection:</strong> We do not ask for or store medical history, diagnostic reports, medication records, or lab outcomes.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>
                <strong>No Clinical Superiority Claims:</strong> We never declare any clinic as &ldquo;medically best&rdquo; or promise IVF success or pregnancy rates.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>
                <strong>Contact Coordinates Protected:</strong> Your direct phone and email coordinates remain masked until authorized consultation coordination.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>
                <strong>Doctor-Led Medical Decisions:</strong> All final medical evaluations, treatment protocols, and suitability tests remain strictly between you and your chosen healthcare provider.
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <span className="text-slate-400">Ready to explore compatible providers confidentially?</span>
            <Link
              href="/ivf/find-provider"
              className="px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-colors"
            >
              Start Intake Questionnaire
            </Link>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM HEALTHCARE DISCLAIMER */}
      <div className="bg-slate-900 text-slate-400 py-6 px-4 text-xs text-center border-t border-slate-800">
        <div className="max-w-4xl mx-auto space-y-1">
          <p className="font-semibold text-slate-300">
            &ldquo;Leadosia helps you discover and connect with verified providers. Final treatment suitability and medical decisions are determined by the treating healthcare professional.&rdquo;
          </p>
          <p className="text-[11px] text-slate-500">
            Leadosia is a technological matchmaking and lead-qualification marketplace, not a clinic or medical diagnosis entity.
          </p>
        </div>
      </div>
    </div>
  );
}
