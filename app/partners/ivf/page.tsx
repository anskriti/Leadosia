'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Stethoscope,
  ShieldCheck,
  CheckCircle2,
  Users,
  Sparkles,
  ArrowRight,
  Lock,
  Phone,
  Mail,
  MapPin,
  Clock,
  AlertCircle,
  Scale,
  CalendarCheck,
  Layers,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function IvfPartnerPage() {
  const [formData, setFormData] = useState({
    organizationName: '',
    clinicName: '',
    contactPerson: '',
    designation: '',
    email: '',
    phone: '',
    city: 'Kolkata',
    serviceLocations: 'Kolkata, Salt Lake',
    services: 'IVF, ICSI, IUI, Fertility Consultation',
    consultationModes: ['in_person', 'video'],
    languagesSupported: 'English, Bengali, Hindi',
    registrationNumber: '',
    description: '',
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

  const handleModeChange = (mode: string) => {
    setFormData((prev) => {
      const exists = prev.consultationModes.includes(mode);
      return {
        ...prev,
        consultationModes: exists
          ? prev.consultationModes.filter((m) => m !== mode)
          : [...prev.consultationModes, mode],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.organizationName.trim()) {
      setError('Legal Clinic / Organization Name is required');
      return;
    }
    if (!formData.contactPerson.trim()) {
      setError('Coordinator or Medical Director name is required');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('A valid clinic email address is required');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setError('A valid direct phone number (min 10 digits) is required');
      return;
    }
    if (!formData.city.trim()) {
      setError('Primary Operating City is required');
      return;
    }
    if (!formData.termsAgreed) {
      setError('Please agree to the Leadosia Healthcare Partner Terms to proceed');
      return;
    }

    setLoading(true);
    try {
      const locList = formData.serviceLocations
        ? formData.serviceLocations.split(',').map((s) => s.trim()).filter(Boolean)
        : [formData.city.trim()];

      const servicesList = formData.services
        ? formData.services.split(',').map((s) => s.trim()).filter(Boolean)
        : ['IVF', 'ICSI'];

      const langList = formData.languagesSupported
        ? formData.languagesSupported.split(',').map((s) => s.trim()).filter(Boolean)
        : ['English', 'Hindi'];

      const partner = await DataService.createPartner({
        organizationName: formData.organizationName.trim(),
        companyName: formData.organizationName.trim(),
        brandName: formData.clinicName.trim() || formData.organizationName.trim(),
        vertical: 'ivf',
        partnerType: 'ivf-clinic',
        contactPerson: formData.contactPerson.trim(),
        designation: formData.designation.trim() || 'Center Head',
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        serviceLocations: locList,
        operatingLocations: locList,
        services: servicesList,
        consultationModes: formData.consultationModes as any,
        languagesSupported: langList,
        registrationNumber: formData.registrationNumber.trim() || undefined,
        description: formData.description.trim() || undefined,
        partnershipStatus: 'pending',
        verificationStatus: 'submitted',
        monthlyLeadQuota: 50,
      });

      fireSubmissionConfetti();
      setSubmittedPartner(partner);
    } catch (err: any) {
      console.error('IVF partner submission error:', err);
      setError(err?.message || 'Failed to submit partner application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-24 space-y-16">
      {/* 1. HERO */}
      <div className="bg-[#0A1128] text-white pt-20 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/30 via-transparent to-slate-900/40 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/20 text-teal-300 text-xs font-semibold backdrop-blur-sm">
            <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
            <span>Fertility Clinic Partner Network</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            Partner With Leadosia for{' '}
            <span className="bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-200 bg-clip-text text-transparent">
              Coordinated Consultations
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Connect with individuals seeking fertility care matched strictly on non-medical logistical criteria — city location, consultation mode, language, and budget transparency.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Verified Facility Onboarding</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Masked Patient Confidentiality</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Scheduled Consultation Routing</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. VALUE PROPOSITION */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-teal-600 font-heading">01. Verified Onboarding</div>
            <h3 className="text-sm font-bold text-slate-900">Audited Clinic Profiles</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Showcase operating hours, in-house laboratory capabilities, and supported consultation formats.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-teal-600 font-heading">02. Qualified Enquiries</div>
            <h3 className="text-sm font-bold text-slate-900">Logistical Alignment</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Matched on stated location, preferred language, and consultation format — not clinical guesswork.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-teal-600 font-heading">03. Controlled Routing</div>
            <h3 className="text-sm font-bold text-slate-900">Strict Patient Privacy</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Patient contact details remain confidential and masked until consultation coordination is authorized.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-2">
            <div className="text-xs font-bold text-teal-600 font-heading">04. Outcome Tracking</div>
            <h3 className="text-sm font-bold text-slate-900">Consultation Operations</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Dedicated operational support tracks appointment scheduling, reschedules, and completion status.
            </p>
          </div>
        </div>
      </div>

      {/* 3. INTAKE FORM OR SUCCESS STATE */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {submittedPartner ? (
          <div className="bg-white p-8 rounded-3xl border border-teal-200 shadow-soft-sm text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-heading text-slate-900">
                Clinic Partnership Application Received
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-slate-800">{submittedPartner.contactPerson}</span>. Your application for <span className="font-semibold text-slate-800">{submittedPartner.organizationName}</span> has been logged under reference <span className="font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-bold">{submittedPartner.id}</span>.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 max-w-md mx-auto text-left space-y-1.5">
              <div className="font-bold text-slate-800">Verification Process:</div>
              <div>1. Leadosia Healthcare Desk verifies clinic registration and clinical coordinator contacts.</div>
              <div>2. We verify supported consultation formats (in-person, video) and operating schedules.</div>
              <div>3. Once approved, your clinic becomes active for preference-based consultation routing.</div>
            </div>
            <div className="pt-2">
              <Link
                href="/ivf/providers"
                className="px-6 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition-colors inline-block"
              >
                View Clinic Directory
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-soft-sm space-y-6">
            <div className="space-y-1 pb-4 border-b border-slate-100">
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Register as an IVF Clinic Partner
              </h2>
              <p className="text-xs text-slate-500">
                Submit center information for Leadosia verification and consultation coordination onboarding.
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
                    Legal Organization / Hospital Name *
                  </label>
                  <input
                    type="text"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleChange}
                    placeholder="e.g. Care Fertility Healthcare Ltd"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinic Brand / Center Name
                  </label>
                  <input
                    type="text"
                    name="clinicName"
                    value={formData.clinicName}
                    onChange={handleChange}
                    placeholder="e.g. Care IVF Center"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Coordinator / Medical Lead Name *
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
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
                    placeholder="e.g. Clinic Administrator, Medical Director"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinic Business Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="intake@clinic.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinic Desk Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98300 00000"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Clinic Localities / Branches
                  </label>
                  <input
                    type="text"
                    name="serviceLocations"
                    value={formData.serviceLocations}
                    onChange={handleChange}
                    placeholder="e.g. Salt Lake, Park Street"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Supported Consultation Modes
                </label>
                <div className="flex flex-wrap gap-3 pt-1">
                  {[
                    { label: 'In-Person Consultation', value: 'in_person' },
                    { label: 'Video Telehealth', value: 'video' },
                    { label: 'Telephone Coordination', value: 'phone' },
                  ].map((mode) => (
                    <label key={mode.value} className="flex items-center gap-2 cursor-pointer text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={formData.consultationModes.includes(mode.value)}
                        onChange={() => handleModeChange(mode.value)}
                        className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                      />
                      <span>{mode.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Clinical Services Offered (Comma-separated)
                </label>
                <input
                  type="text"
                  name="services"
                  value={formData.services}
                  onChange={handleChange}
                  placeholder="e.g. IVF, ICSI, IUI, Blastocyst Culture, Egg Freezing"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Clinical Establishment Registration Number
                </label>
                <input
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  placeholder="e.g. WB/CEA/2026/0045"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600">
                  <input
                    type="checkbox"
                    name="termsAgreed"
                    checked={formData.termsAgreed}
                    onChange={handleChange}
                    className="mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                    required
                  />
                  <span>
                    I confirm that the clinic details provided are accurate and that medical decisions remain the responsibility of treating clinicians. I understand that formal partnership terms are subject to separate formal agreements.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-soft-sm hover:shadow-soft-md btn-interactive btn-gleam flex items-center justify-center gap-2 transition-all mt-4 disabled:opacity-60"
              >
                <span>{loading ? 'Submitting Application...' : 'Partner With Leadosia'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* 4. HEALTHCARE SAFETY NOTICE */}
      <div className="max-w-4xl mx-auto px-4 text-center text-xs text-slate-500 leading-relaxed">
        <Scale className="w-4 h-4 mx-auto mb-1 text-slate-400" />
        <p>
          Leadosia does not guarantee patient enquiry volume, treatment outcomes, or pregnancy success rates. We operate strictly as an administrative matchmaking facilitator evaluating non-medical preferences. Clinical evaluations and diagnosis are exclusively conducted by licensed medical practitioners.
        </p>
      </div>
    </div>
  );
}
