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
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function BuilderPartnerOnboardingPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    brandName: '',
    contactPerson: '',
    designation: '',
    businessEmail: '',
    businessPhone: '',
    website: '',
    city: '',
    operatingMarkets: '',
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
      setError('Headquarters / Primary Operating City is required');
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
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* 1. HERO SECTION */}
      <div className="bg-[#0A1128] text-white pt-16 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-indigo-900/20 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Developer & Builder Partner Intake</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            Partner With Leadosia for{' '}
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
              Verified Buyer Matchmaking
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Leadosia is not a classified listing site. We are a managed marketplace connecting verified property developers with pre-qualified buyers whose budgets, timelines, and configurations strictly match your inventory.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-3 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Project Verification Workflow</span>
            </div>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-400" />
              <span>High-Intent Matched Demand</span>
            </div>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-indigo-400" />
              <span>Controlled Buyer & Lead Privacy</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ONBOARDING WORKFLOW BANNER */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-md">
          <div className="p-3 text-center border-b sm:border-b-0 sm:border-r border-slate-100">
            <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Step 1</div>
            <div className="text-xs font-bold text-slate-800 mt-0.5">Partner Intake</div>
            <div className="text-[11px] text-slate-500 mt-1">Submit company details</div>
          </div>
          <div className="p-3 text-center border-b sm:border-b-0 sm:border-r border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Step 2</div>
            <div className="text-xs font-bold text-slate-800 mt-0.5">Verification</div>
            <div className="text-[11px] text-slate-500 mt-1">Compliance & credentials</div>
          </div>
          <div className="p-3 text-center border-b sm:border-b-0 sm:border-r border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Step 3</div>
            <div className="text-xs font-bold text-slate-800 mt-0.5">Project Approval</div>
            <div className="text-[11px] text-slate-500 mt-1">Inventory & showcase live</div>
          </div>
          <div className="p-3 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Step 4</div>
            <div className="text-xs font-bold text-slate-800 mt-0.5">Matched Leads</div>
            <div className="text-[11px] text-slate-500 mt-1">Controlled routing & visits</div>
          </div>
        </div>
      </div>

      {/* 3. APPLICATION FORM OR SUCCESS STATE */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {submittedPartner ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-soft-sm text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-soft-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Application Submitted Successfully
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you for applying to join Leadosia. Your developer partner profile has been registered in our review queue.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-5 text-left border border-slate-200/80 space-y-2 max-w-md mx-auto text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Partner Reference ID:</span>
                <span className="font-mono font-bold text-slate-900">{submittedPartner.id}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Company Name:</span>
                <span className="font-semibold text-slate-900">{submittedPartner.companyName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Verification Status:</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold border border-amber-200/80 uppercase tracking-wider text-[10px]">
                  Submitted
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Partnership Status:</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold border border-slate-200 uppercase tracking-wider text-[10px]">
                  Pending Review
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Our partner relations team reviews company credentials and will contact you via email or phone within 24 to 48 business hours to discuss onboarding and project onboarding.
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              <Link
                href="/real-estate/projects"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-soft-xs"
              >
                Browse Projects Showcase
              </Link>
              <Link
                href="/"
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs transition-colors"
              >
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-sm overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-xl font-extrabold text-slate-900 font-heading">
                Builder / Developer Partner Application
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Please complete the form below. Once submitted, your profile will be assigned to a partner manager for verification.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
              {error && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Section 1: Company Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
                  1. Corporate Identity
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Legal Company Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Neotia Real Estate Ltd."
                      required
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Brand / Developer Name
                    </label>
                    <input
                      type="text"
                      name="brandName"
                      value={formData.brandName}
                      onChange={handleChange}
                      placeholder="e.g. Ambuja Neotia"
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Headquarters / Primary City <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Kolkata, Bengaluru"
                      required
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Operating Markets / Regions
                    </label>
                    <input
                      type="text"
                      name="operatingMarkets"
                      value={formData.operatingMarkets}
                      onChange={handleChange}
                      placeholder="e.g. New Town, Rajarhat, South Kolkata"
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Years in Business
                    </label>
                    <input
                      type="number"
                      name="yearsInBusiness"
                      value={formData.yearsInBusiness}
                      onChange={handleChange}
                      placeholder="e.g. 15"
                      min="0"
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Official Website
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://www.example.com"
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Corporate / RERA Promoter Registration Details
                  </label>
                  <input
                    type="text"
                    name="registrationDetails"
                    value={formData.registrationDetails}
                    onChange={handleChange}
                    placeholder="CIN, GSTIN, or State RERA Promoter Registration No."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                  />
                </div>
              </div>

              {/* Section 2: Primary Contact Person */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
                  2. Authorized Contact Person
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Contact Person Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleChange}
                      placeholder="e.g. Suman Sen"
                      required
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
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
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Business Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="businessEmail"
                      value={formData.businessEmail}
                      onChange={handleChange}
                      placeholder="contact@developer.com"
                      required
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Direct Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="businessPhone"
                      value={formData.businessPhone}
                      onChange={handleChange}
                      placeholder="+91 98300 00000"
                      required
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Company Profile */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
                  3. Portfolio & Company Profile
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Overview & Development Track Record
                  </label>
                  <textarea
                    name="companyDescription"
                    rows={3}
                    value={formData.companyDescription}
                    onChange={handleChange}
                    placeholder="Briefly describe your flagship projects, target customer segments, and delivery track record..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
                  />
                </div>
              </div>

              {/* Section 4: Privacy & Terms */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="termsAgreed"
                    name="termsAgreed"
                    checked={formData.termsAgreed}
                    onChange={handleChange}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="termsAgreed" className="text-xs text-slate-600 leading-relaxed">
                    I confirm that I am an authorized representative of the developer entity. I understand that project listings, verification, and lead routing are subject to Leadosia&apos;s verification and partnership guidelines.
                  </label>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                    <Lock className="w-3.5 h-3.5 text-blue-600" />
                    <span>Privacy & Operational Notice</span>
                  </div>
                  <p>
                    Developer contact information is strictly confidential and is never displayed publicly on public project discovery cards or search listings.
                  </p>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-soft-sm hover:shadow-soft-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 btn-interactive btn-gleam"
                >
                  {loading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Partner Application</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
