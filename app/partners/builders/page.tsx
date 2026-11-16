'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  Users,
  Sparkles,
  ArrowRight,
  Lock,
  Phone,
  Mail,
  MapPin,
  Globe,
  Award,
  AlertCircle,
  Clock,
  Layers,
  Scale,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function BuilderPartnerPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    brandName: '',
    contactPerson: '',
    designation: '',
    businessEmail: '',
    businessPhone: '',
    website: '',
    city: 'Kolkata',
    operatingMarkets: 'Kolkata, New Town, Rajarhat',
    yearsInBusiness: '',
    registrationDetails: '',
    companyDescription: '',
    termsAgreed: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedPartner, setSubmittedPartner] = useState<any | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.companyName.trim()) {
      setError('Legal Company Name is required');
      return;
    }
    if (!formData.contactPerson.trim()) {
      setError('Contact Person name is required');
      return;
    }
    if (!formData.businessEmail.trim() || !formData.businessEmail.includes('@')) {
      setError('A valid business email address is required');
      return;
    }
    if (!formData.businessPhone.trim() || formData.businessPhone.length < 10) {
      setError('A valid direct phone number (min 10 digits) is required');
      return;
    }
    if (!formData.city.trim()) {
      setError('Operating City is required');
      return;
    }
    if (!formData.termsAgreed) {
      setError('Please agree to the Leadosia Partner Onboarding Terms to proceed');
      return;
    }

    setLoading(true);
    try {
      const marketsList = formData.operatingMarkets
        ? formData.operatingMarkets.split(',').map((s) => s.trim()).filter(Boolean)
        : [formData.city.trim()];

      const partner = await DataService.createBuilder({
        companyName: formData.companyName.trim(),
        brandName: formData.brandName.trim() || formData.companyName.trim(),
        contactPerson: formData.contactPerson.trim(),
        designation: formData.designation.trim() || 'Director',
        businessEmail: formData.businessEmail.trim().toLowerCase(),
        businessPhone: formData.businessPhone.trim(),
        website: formData.website.trim() || undefined,
        city: formData.city.trim(),
        operatingMarkets: marketsList,
        companyDescription: formData.companyDescription.trim(),
        yearsInBusiness: formData.yearsInBusiness
          ? parseInt(formData.yearsInBusiness, 10)
          : undefined,
        registrationDetails: formData.registrationDetails.trim() || undefined,
      });

      fireSubmissionConfetti();
      setSubmittedPartner(partner);
    } catch (err: any) {
      console.error('Builder submission error:', err);
      setError(err?.message || 'Failed to submit partner application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-24 space-y-16">
      {/* 1. HERO SECTION */}
      <div className="bg-[#0A1128] text-white pt-20 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-indigo-900/20 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold backdrop-blur-sm">
            <Building2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Builder &amp; Developer Partnership Network</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            Partner With Leadosia for{' '}
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
              Verified Buyer Matching
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Onboard new projects, publish verified unit inventory, receive qualified buyer enquiries, manage leads, and track outcomes through our centralized operations layer.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>RERA Verification</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-400" />
              <span>Pre-Screened Buyers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>SLA Performance Tracking</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. VALUE PROPOSITION PILLARS */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-blue-600 font-heading">01. Project Onboarding</div>
            <h3 className="text-sm font-bold text-slate-900">Showcase Approved Units</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Upload project specifications, RERA sanctions, floor plans, and unit pricing directly.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-blue-600 font-heading">02. Qualified Enquiries</div>
            <h3 className="text-sm font-bold text-slate-900">Budget-Screened Buyers</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every matched buyer is screened for budget readiness, financing type, and timeline.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-blue-600 font-heading">03. Lead Management</div>
            <h3 className="text-sm font-bold text-slate-900">Controlled Routing</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Contact authorization ensures buyers agree to communication before direct handoff.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-blue-600 font-heading">04. Outcome Tracking</div>
            <h3 className="text-sm font-bold text-slate-900">Site Visits &amp; SLAs</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Track site visits, follow-up timelines, active negotiations, and deal outcomes.
            </p>
          </div>
        </div>
      </div>

      {/* 3. INTAKE FORM OR SUCCESS STATE */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {submittedPartner ? (
          <div className="bg-white p-8 rounded-3xl border border-emerald-200 shadow-soft-sm text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-heading text-slate-900">
                Partner Application Received
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-slate-800">{submittedPartner.contactPerson}</span>. Your application for <span className="font-semibold text-slate-800">{submittedPartner.companyName}</span> has been registered under reference <span className="font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded font-bold">{submittedPartner.id}</span>.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 max-w-md mx-auto text-left space-y-1.5">
              <div className="font-bold text-slate-800">Next Verification Steps:</div>
              <div>1. Leadosia Developer Desk conducts initial corporate verification.</div>
              <div>2. We verify your RERA registration and project sanctions.</div>
              <div>3. Once approved, you receive access to list live inventory and receive qualified buyer referrals.</div>
            </div>
            <div className="pt-2">
              <Link
                href="/real-estate/projects"
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors inline-block"
              >
                Browse Current Verified Projects
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-soft-sm space-y-6">
            <div className="space-y-1 pb-4 border-b border-slate-100">
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Register as a Builder Partner
              </h2>
              <p className="text-xs text-slate-500">
                Submit company details for Leadosia administrative review and project onboarding.
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Legal Company Name *
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="e.g. Mani Square Ltd"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Brand Name / Developer Flagship
                  </label>
                  <input
                    type="text"
                    name="brandName"
                    value={formData.brandName}
                    onChange={handleChange}
                    placeholder="e.g. Mani Group"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Authorized Contact Person *
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="e.g. Head of Sales, Director"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Business Email Address *
                  </label>
                  <input
                    type="email"
                    name="businessEmail"
                    value={formData.businessEmail}
                    onChange={handleChange}
                    placeholder="contact@developer.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Direct Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="businessPhone"
                    value={formData.businessPhone}
                    onChange={handleChange}
                    placeholder="+91 98300 00000"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Operating City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Kolkata"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Operating Micro-Markets
                  </label>
                  <input
                    type="text"
                    name="operatingMarkets"
                    value={formData.operatingMarkets}
                    onChange={handleChange}
                    placeholder="e.g. New Town, Rajarhat"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Years in Business
                  </label>
                  <input
                    type="number"
                    name="yearsInBusiness"
                    value={formData.yearsInBusiness}
                    onChange={handleChange}
                    placeholder="e.g. 12"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  RERA Registration or Incorporation Number
                </label>
                <input
                  type="text"
                  name="registrationDetails"
                  value={formData.registrationDetails}
                  onChange={handleChange}
                  placeholder="e.g. WBRERA/P/KOL/2026/00100"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Brief Overview of Portfolio &amp; Active Projects
                </label>
                <textarea
                  name="companyDescription"
                  rows={3}
                  value={formData.companyDescription}
                  onChange={handleChange}
                  placeholder="Describe your current residential projects, target ticket sizes, and construction milestones..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600">
                  <input
                    type="checkbox"
                    name="termsAgreed"
                    checked={formData.termsAgreed}
                    onChange={handleChange}
                    className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    required
                  />
                  <span>
                    I confirm that the developer information provided is accurate. I understand that formal marketing facilitation, lead SLA agreements, and commercial terms are subject to separate formal agreements.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm hover:shadow-glow-blue btn-interactive btn-gleam flex items-center justify-center gap-2 transition-all mt-4 disabled:opacity-60"
              >
                <span>{loading ? 'Submitting Application...' : 'Partner With Leadosia'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* 4. LEGAL DISCLAIMER */}
      <div className="max-w-4xl mx-auto px-4 text-center text-xs text-slate-500 leading-relaxed">
        <Scale className="w-4 h-4 mx-auto mb-1 text-slate-400" />
        <p>
          Leadosia operates as an independent matchmaking marketplace. We do not claim guaranteed sales volume or deal conversion rates. Project onboarding establishes eligibility for algorithmic matching against qualified buyer demand.
        </p>
      </div>
    </div>
  );
}
