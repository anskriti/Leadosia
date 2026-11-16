'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  Building2,
  Stethoscope,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Lock,
  Key,
  Home,
  CheckCircle2,
  HeartHandshake,
  Clock,
  Layers,
  User,
} from 'lucide-react';

export default function GetStartedUniversalEntryPage() {
  const [selectedVertical, setSelectedVertical] = useState<'real-estate' | 'ivf' | 'partner'>('real-estate');

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold shadow-soft-xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Universal Matchmaking Entry</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 tracking-tight">
            Tell Us What You&apos;re Looking For
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Select your category below. We route you directly to the verified intake desk to capture your specific requirements without spam.
          </p>

          {/* Vertical Toggle Pills */}
          <div className="flex items-center justify-center gap-2 pt-3">
            <button
              onClick={() => setSelectedVertical('real-estate')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedVertical === 'real-estate'
                  ? 'bg-blue-600 text-white shadow-soft-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Real Estate</span>
            </button>

            <button
              onClick={() => setSelectedVertical('ivf')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedVertical === 'ivf'
                  ? 'bg-teal-600 text-white shadow-soft-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>IVF &amp; Fertility</span>
            </button>

            <button
              onClick={() => setSelectedVertical('partner')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedVertical === 'partner'
                  ? 'bg-slate-900 text-white shadow-soft-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Partner With Us</span>
            </button>
          </div>
        </div>

        {/* Account Access Gateway Banner */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-soft-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-slate-600">
            <User className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Looking to manage your property submissions or buyer requirements?</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/login"
              className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Dynamic Route Options */}
        <div className="space-y-4">
          {selectedVertical === 'real-estate' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Option 1: Buy Resale */}
              <Link
                href="/real-estate/buy"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-blue-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                      Resale Buyers
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">
                      Buy a Resale Property
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Submit your budget, desired localities, and BHK preferences for title-checked resale matching.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Start Buyer Intake</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              {/* Option 2: Explore New Projects */}
              <Link
                href="/real-estate/projects"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-blue-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      New Construction
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">
                      Explore Builder Projects
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Browse RERA-approved developments by leading builders with direct developer pricing and inventory status.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>Browse Projects</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              {/* Option 3: Sell Resale */}
              <Link
                href="/real-estate/sell"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-blue-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Key className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                      Property Owners
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">
                      Sell Your Property
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Register your property for verification, legal review assistance, and targeted pre-screened buyer site visits.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
                  <span>List Property</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          )}

          {selectedVertical === 'ivf' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {/* IVF Option 1: Find Provider */}
              <Link
                href="/ivf/find-provider"
                className="p-7 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-teal-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600">
                      Preference Matchmaking
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      Find an IVF Provider
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Complete our 4-step non-medical logistical intake to connect with audited clinics in your preferred city, consultation mode, and language.
                  </p>
                  <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                    Strict Confidentiality • No Clinical Diagnostic Data Requested
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-700">
                  <span>Start Preference Intake</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              {/* IVF Option 2: Clinic Directory */}
              <Link
                href="/ivf/providers"
                className="p-7 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-teal-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Verified Directory
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      Browse Clinic Directory
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Review public profiles of audited fertility partner centers, locations, available facilities, and supported consultation formats.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>View Verified Clinics</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          )}

          {selectedVertical === 'partner' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link
                href="/partners/builders"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-indigo-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <Building2 className="w-8 h-8 text-indigo-600" />
                  <h3 className="text-base font-bold text-slate-900">Builders &amp; Developers</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Onboard new project inventory for high-intent, budget-screened buyer referrals.
                  </p>
                </div>
                <div className="text-xs font-bold text-indigo-600 flex items-center justify-between">
                  <span>Builder Onboarding</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/partners/ivf"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-teal-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <Stethoscope className="w-8 h-8 text-teal-600" />
                  <h3 className="text-base font-bold text-slate-900">IVF &amp; Fertility Clinics</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Partner for structured, verified consultation enquiries aligned with clinic capacity.
                  </p>
                </div>
                <div className="text-xs font-bold text-teal-600 flex items-center justify-between">
                  <span>Clinic Onboarding</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/real-estate/sell"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-emerald-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <Key className="w-8 h-8 text-emerald-600" />
                  <h3 className="text-base font-bold text-slate-900">Resale Property Owners</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Submit resale flats for legal documentation review and screened buyer matching.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-600 flex items-center justify-between">
                  <span>Owner Onboarding</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Future Vertical Architecture & Privacy Assurance */}
        <div className="p-6 rounded-3xl bg-slate-100/70 border border-slate-200 text-xs text-slate-600 space-y-2">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Zero Broker Spam Guarantee</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500">
            Leadosia is not a lead-selling directory. Your contact details remain confidential and masked until administrative verification is complete and you authorize communication.
          </p>
          <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-200 flex items-center gap-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Upcoming Expansion: Higher Education &amp; Corporate B2B Service matching entering pilot phase.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
