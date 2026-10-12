import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  Users,
  Scale,
  Sparkles,
  ArrowRight,
  Lock,
  Phone,
} from 'lucide-react';
import SellPropertyForm from '@/components/forms/SellPropertyForm';

export const metadata: Metadata = {
  title: 'Sell Your Property | Verified Resale Property Matching | Leadosia',
  description:
    'Submit your resale property for Leadosia verification, legal document assistance, and targeted matching with qualified property buyers.',
};

export default function SellPropertyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* 1. HERO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-800 text-xs font-semibold shadow-soft-xs">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Resale Property Supply & Verification Engine</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          Sell Your Property With{' '}
          <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Verified Buyer Matching
          </span>
        </h1>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          Tell us about your property. We verify the information, help coordinate the required legal process, market the property to relevant buyers, and connect you with qualified demand.
        </p>

        {/* Value Prop Micro-Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2 text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Document Verification Support</span>
          </div>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-blue-600" />
            <span>Pre-Screened Active Buyers</span>
          </div>
          <span className="text-slate-300 hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-indigo-600" />
            <span>Confidential Seller Privacy</span>
          </div>
        </div>
      </div>

      {/* 2. THE 4-PILLAR VALUE PROPOSITION FOR SELLERS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
            01
          </div>
          <h4 className="text-sm font-bold text-slate-900 font-heading">
            Accurate Valuation & Screening
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            We evaluate micro-market property pricing to align your resale flat with genuine demand.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
            02
          </div>
          <h4 className="text-sm font-bold text-slate-900 font-heading">
            Legal Support & Document Audit
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Assistance coordinating title deed, mutation, and clearance certificates required by banks.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
            03
          </div>
          <h4 className="text-sm font-bold text-slate-900 font-heading">
            Targeted Performance Marketing
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            We deploy targeted campaigns specifically showcasing your property to local buyers.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
            04
          </div>
          <h4 className="text-sm font-bold text-slate-900 font-heading">
            Controlled Buyer Matching
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            No casual tyre-kickers. We screen buyers for verified budgets before scheduling site visits.
          </p>
        </div>
      </div>

      {/* 3. MULTI-STEP INTAKE FORM */}
      <SellPropertyForm />

      {/* 4. TRANSPARENCY & SAFEGUARDS ACCORDION / BAND */}
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-4 max-w-4xl mx-auto">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <h3 className="text-base font-bold font-heading text-slate-900">
            Transparency & Legal Safeguards
          </h3>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Leadosia acts as an intermediary demand-matching and property verification facilitator. Submission of this form initiates an administrative review process. Properties undergo verification before marketing deployment. Any exclusive lead facilitation or brokerage arrangement is governed by separate, mutually executed agreements with approved terms.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 border-t border-slate-200">
          <span>Need assistance filling out this dossier?</span>
          <div className="flex items-center gap-4">
            <a
              href="tel:+919051707811"
              className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Seller Desk: +91 90517 07811</span>
            </a>
            <Link href="/contact" className="text-slate-600 hover:text-slate-900 underline">
              Help Center
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
