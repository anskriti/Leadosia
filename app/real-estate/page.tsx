'use client';

import React from 'react';
import Link from 'next/link';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Lock,
  ArrowRight,
  Search,
  Compass,
  Users,
  Key,
  Home,
  Sparkles,
  MapPin,
  Scale,
  Handshake,
} from 'lucide-react';

export default function RealEstateLandingPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 space-y-20 md:space-y-28">
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/60 via-slate-50/40 to-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-soft-xs">
            <Building2 className="w-3.5 h-3.5 text-blue-600" />
            <span>Kolkata Resale Residential Properties</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 tracking-tight leading-[1.15]">
            Find Genuine Resale Homes &amp;{' '}
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Connect With Verified Buyers
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Connecting title-checked resale flats and independent houses across Kolkata with qualified buyers. Transparent requirements, personal privacy, and coordinated site visits.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <Link
              href="/real-estate/buy"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm flex items-center justify-center gap-2 group transition-all"
            >
              <span>Submit Buyer Requirement</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/real-estate/properties"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-200 shadow-soft-xs flex items-center justify-center gap-2 transition-all"
            >
              <Search className="w-4 h-4 text-slate-500" />
              <span>Browse Kolkata Flats</span>
            </Link>

            <Link
              href="/real-estate/sell"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-soft-xs flex items-center justify-center gap-2 transition-all"
            >
              <span>Sell a Property</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FIND / SELL / BROKER FAST ACTION CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Buyers */}
          <div className="p-7 rounded-3xl bg-blue-50/50 border border-blue-100 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                For Property Buyers
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Specify your budget, preferred localities, BHK configuration, and financing readiness. We verify property details and ownership before visits.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                <li>• Resale flats &amp; houses across Kolkata</li>
                <li>• Ownership and seller details verified</li>
                <li>• Your number stays private until you approve</li>
              </ul>
            </div>
            <Link
              href="/real-estate/buy"
              className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
            >
              <span>Submit Buying Criteria</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2: Sellers */}
          <div className="p-7 rounded-3xl bg-emerald-50/50 border border-emerald-100 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                <Key className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                For Resale Sellers
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                List your resale property for structured buyer matching. We assist with document checklists and pre-screen buyers before visits.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                <li>• Document checklist support</li>
                <li>• Budget-screened genuine buyers</li>
                <li>• Coordinated, hassle-free visits</li>
              </ul>
            </div>
            <Link
              href="/real-estate/sell"
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
            >
              <span>List Resale Flat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Brokers & Promoters */}
          <div className="p-7 rounded-3xl bg-indigo-50/50 border border-indigo-100 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center">
                <Handshake className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                For Brokers &amp; Promoters
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Partner with Leadoosia to close deals faster. List genuine Kolkata resale inventory for free and get matched with pre-qualified buyers.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                <li>• Free listing — success-fee commission share</li>
                <li>• Genuine buyer matching</li>
                <li>• Clear co-broking terms in writing</li>
              </ul>
            </div>
            <Link
              href="/partners"
              className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. RESALE PROPERTIES OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Kolkata Resale Focus
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              Quality Resale Flats &amp; Independent Houses
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Leadoosia focuses on established resale properties in prime Kolkata neighborhoods. We match buyers with genuine properties based on locality, budget, layout, and possession timeline.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/real-estate/properties"
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-soft-xs hover:bg-blue-700 transition-colors"
              >
                Browse Resale Listings
              </Link>
              <Link
                href="/real-estate/sell"
                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition-colors"
              >
                List Your Property
              </Link>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900 font-heading">
                Verification Safeguards
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              All properties listed on Leadoosia undergo basic ownership verification. Resale listings require title deed checks, tax receipts, and direct owner confirmation before visits are scheduled.
            </p>
            <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-200">
              Formal brokerage arrangements are governed by separate, mutually agreed terms.
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW MATCHING WORKS */}
      <section className="bg-slate-50 py-16 sm:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              How Property Matching Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Direct, personal matching based on your real requirements without unsolicited calls.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-blue-600">01. Locality &amp; Area</div>
              <h4 className="text-xs font-bold text-slate-900">Neighborhood Matching</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Matches your target localities, transit connectivity, and nearby schools or workplaces across Kolkata.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-blue-600">02. Realistic Budgeting</div>
              <h4 className="text-xs font-bold text-slate-900">Budget Screening</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Aligns your budget with realistic market pricing and down payment expectations.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-blue-600">03. Layout &amp; Size</div>
              <h4 className="text-xs font-bold text-slate-900">BHK &amp; Area Sizing</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Confirms 2 BHK, 3 BHK, or 4 BHK requirements align with floor preference and dedicated parking needs.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-blue-600">04. Timeline &amp; Handover</div>
              <h4 className="text-xs font-bold text-slate-900">Possession Timeline</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Connects ready-to-move requirements with immediate resale handovers and clear documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRUST & BOTTOM CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-soft-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading">
              Looking to Buy or Sell a Flat in Kolkata?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Submit your property criteria today or register your resale flat for reviewed buyer matching.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/real-estate/buy"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white text-blue-700 font-bold text-xs shadow-soft-sm text-center hover:bg-blue-50 transition-colors"
            >
              Submit Buyer Requirement
            </Link>
            <Link
              href="/real-estate/sell"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-blue-800 text-white font-bold text-xs border border-blue-500 text-center hover:bg-blue-900 transition-colors"
            >
              Sell With Leadoosia
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
