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
  Scale,
  Info,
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
            <span>Buyer Discovery &amp; Verification Network</span>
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
                <span className="text-blue-600">Confidence and Legal Support.</span>
              </>
            )}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {propertyId ? (
              'Submit your verified buyer interest below. Our real estate desk will review your details, coordinate with the authorized representative, and arrange an official viewing.'
            ) : (
              "Tell us what you're looking for. Leadoosia helps you discover suitable properties, verify seller and ownership details, locate important property documents and access legal support when needed throughout your property journey."
            )}
          </p>

          {/* Three Refined Value Highlights */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-3xl mx-auto text-left">
            {/* Card 1: Property Document Assistance */}
            <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-slate-200 shadow-soft-xs flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-slate-800">Property Document Assistance</div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Get assistance locating, collecting and reviewing relevant property documents.
                </p>
              </div>
            </div>

            {/* Card 2: Confidential Buyer Privacy */}
            <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-slate-200 shadow-soft-xs flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Lock className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-slate-800">Confidential Buyer Privacy</div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Your personal information remains confidential and is shared with authorized parties only when necessary and with your consent.
                </p>
              </div>
            </div>

            {/* Card 3: Seller & Ownership Verification */}
            <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-slate-200 shadow-soft-xs flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-slate-800">Seller &amp; Ownership Verification</div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  We help verify seller identity, ownership details and authorization documents.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Support & Verification Services Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft-md space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              <Scale className="w-3.5 h-3.5 text-blue-600" />
              <span>Comprehensive Buyer Assistance</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 tracking-tight">
              More Than Property Discovery. Support Through Your Property Journey.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Buying a property involves more than finding the right location and price. Leadoosia helps coordinate the documentation and verification process and connects buyers with appropriate legal professionals whenever legal assistance is required.
            </p>
          </div>

          {/* Highlighted Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-slate-700 font-medium">Assistance locating relevant property documents.</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-slate-700 font-medium">Coordination for collecting and reviewing property papers.</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-slate-700 font-medium">Seller identity and ownership verification.</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-slate-700 font-medium">Assistance with ownership and authorization documentation.</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-slate-700 font-medium">Coordination with qualified legal professionals.</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-slate-700 font-medium">Support during the property purchase process.</span>
            </div>
          </div>

          {/* Important Distinction Notice */}
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs text-slate-600 flex items-start gap-2.5 leading-relaxed">
            <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800 font-semibold">Important Distinction: </strong>
              Leadoosia coordinates document assistance and legal support. Formal legal opinions, legal due diligence and legal advice must be provided by qualified legal professionals.
            </div>
          </div>
        </div>
      </section>

      {/* Main Intake Form Container */}
      <section className="px-4 sm:px-6 lg:px-8">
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
              Explore Available Properties
            </h3>
            <p className="text-xs text-slate-300 mt-1 max-w-md">
              Check our curated portfolio of verified apartments and homes currently ready for review in Kolkata.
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
