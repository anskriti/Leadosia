'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ShieldCheck,
  Search,
  Building2,
  FileCheck2,
  Lock,
  ArrowRight,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import BuyerRequirementForm from '@/components/forms/BuyerRequirementForm';

function BuyerRequirementContent() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('propertyId') || undefined;
  const propertyTitle = searchParams.get('title') || undefined;

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-4 shadow-soft-xs">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Buyer Discovery & Verification Network</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-heading leading-[1.15]">
            {propertyId ? (
              <>
                Register Interest in <br />
                <span className="text-blue-600">{propertyTitle || propertyId}</span>
              </>
            ) : (
              <>
                Find Your Ideal Property with <br />
                <span className="text-blue-600">Verified Legal Clearances</span>
              </>
            )}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {propertyId ? (
              'Submit your verified buyer interest below. Our real estate desk will review your details, coordinate with the authorized representative, and arrange an official viewing.'
            ) : (
              'Tell us about your property requirements. We verify legal documents, evaluate fair market pricing, and connect you with qualified resale opportunities across Kolkata micro-markets.'
            )}
          </p>

          {/* Value Highlights */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left">
            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-200 shadow-soft-xs flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-slate-800">Title-Checked Properties</div>
                <div className="text-[11px] text-slate-500">Deed & tax record review</div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-200 shadow-soft-xs flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-slate-800">Confidential Buyer Privacy</div>
                <div className="text-[11px] text-slate-500">No broker spam or cold calls</div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-200 shadow-soft-xs flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-slate-800">Verified Sellers</div>
                <div className="text-[11px] text-slate-500">Authentic owners & POAs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Intake Form Container */}
      <section className="px-4 sm:px-6 lg:px-8 -mt-4">
        <div className="max-w-3xl mx-auto">
          <BuyerRequirementForm
            initialPropertyId={propertyId}
            initialPropertyTitle={propertyTitle}
          />
        </div>
      </section>

      {/* Browse Alternative Properties CTA */}
      <section className="mt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-soft-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs uppercase font-bold text-blue-400 tracking-wider mb-1">
              Prefer to browse first?
            </div>
            <h3 className="text-lg font-bold font-heading">
              Explore Available Verified Properties
            </h3>
            <p className="text-xs text-slate-300 mt-1 max-w-md">
              Check our curated portfolio of legal-checked apartments and homes currently ready for review in Kolkata.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/real-estate/properties"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-soft-sm"
            >
              <Compass className="w-4 h-4" />
              <span>Browse Catalog</span>
            </Link>
            <Link
              href="/real-estate/sell"
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-medium text-slate-200 transition-colors"
            >
              Selling Property?
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BuyerRequirementPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-8">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
          <div className="text-xs text-slate-500">Loading Buyer Requirement Portal...</div>
        </div>
      }
    >
      <BuyerRequirementContent />
    </Suspense>
  );
}
