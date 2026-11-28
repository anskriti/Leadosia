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
  User,
} from 'lucide-react';
import { featureFlags } from '@/config/featureFlags';

export default function GetStartedUniversalEntryPage() {
  const [selectedVertical, setSelectedVertical] = useState<'real-estate' | 'partner'>('real-estate');

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold shadow-soft-xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Kolkata Resale Matchmaking</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 tracking-tight">
            Tell Us What You&apos;re Looking For
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Select your category below. We route you directly to our verified intake desk to capture your specific requirements without spam.
          </p>

          {/* Category Toggle Pills */}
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
              <span>Resale Flats</span>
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
              <span>Broker / Partner</span>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Option 1: Buy Resale Flat */}
              <Link
                href="/real-estate/buy"
                className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-blue-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                      Home Buyers
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      Buy a Resale Flat
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Submit your budget, desired localities, and BHK preferences for confirmed resale flat matching across Kolkata.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Start Buyer Intake (60s)</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              {/* Option 2: Sell Your Property */}
              <Link
                href="/real-estate/sell"
                className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-emerald-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Key className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                      Property Owners
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      Sell Your Property
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Register your property for a free price estimate, document review assistance, and targeted pre-screened buyer site visits.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600">
                  <span>List Property Free</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          )}

          {selectedVertical === 'partner' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Link
                href="/partners"
                className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-blue-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Brokers &amp; Promoters</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    List flats for free with zero listing fees. A share is payable only when a deal closes through a Leadoosia lead. Your clients stay yours.
                  </p>
                </div>
                <div className="text-xs font-bold text-blue-600 flex items-center justify-between pt-3 border-t border-slate-100">
                  <span>Join Broker Network</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <Link
                href="/real-estate/sell"
                className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-emerald-400 hover:shadow-soft-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Key className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Direct Property Owners</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Direct flat owners can submit properties for document assistance and qualified buyer matching.
                  </p>
                </div>
                <div className="text-xs font-bold text-emerald-600 flex items-center justify-between pt-3 border-t border-slate-100">
                  <span>Owner Onboarding</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Privacy Assurance Box */}
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span>Your number stays private until you approve a connection.</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500">
            Leadoosia is not an open directory. Your contact details remain confidential and are never sold to external call centers or shared without your explicit authorization.
          </p>
        </div>
      </div>
    </div>
  );
}
