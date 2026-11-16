'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Sparkles,
  MapPin,
  Calendar,
  DollarSign,
  Globe,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronLeft,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { IVF_SERVICES, ConsultationMode, SupportedLanguage } from '@/types/ivfProvider';
import { IvfRequirement } from '@/types/ivfRequirement';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

const CITIES = [
  'Kolkata',
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Other',
];

const CONSULTATION_MODES: { label: string; value: ConsultationMode; desc: string }[] = [
  { label: 'In-Person Consultation', value: 'in_person', desc: 'Visit the clinic facility for face-to-face discussion' },
  { label: 'Video Consultation', value: 'video', desc: 'Secure telemedicine session with fertility specialists' },
  { label: 'Phone Consultation', value: 'phone', desc: 'Direct telephonic coordination and service inquiry' },
];

const LANGUAGES: SupportedLanguage[] = [
  'English',
  'Hindi',
  'Bengali',
  'Tamil',
  'Telugu',
  'Kannada',
  'Marathi',
  'Gujarati',
  'Other',
];

const BUDGET_RANGES = [
  '₹50,000 - ₹1,50,000',
  '₹1,50,000 - ₹2,50,000',
  '₹2,50,000 - ₹4,00,000',
  '₹4,00,000+',
  'Prefer to discuss with provider',
];

const TIMELINES = [
  'Immediate (Within 2 weeks)',
  'Within 1-3 months',
  'Within 3-6 months',
  'Exploring options / Flexible',
];

export default function IvfFindProviderPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReq, setSubmittedReq] = useState<IvfRequirement | null>(null);

  // Form State
  const [cityPreference, setCityPreference] = useState('Kolkata');
  const [preferredLocationsInput, setPreferredLocationsInput] = useState('');
  const [serviceInterest, setServiceInterest] = useState<string>(IVF_SERVICES[0]);
  const [consultationMode, setConsultationMode] = useState<ConsultationMode>('in_person');
  const [preferredLanguage, setPreferredLanguage] = useState<string>('English');
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_RANGES[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);

  // Optional Fields
  const [ageRangeOptional, setAgeRangeOptional] = useState<string>('30-35');
  const [donorProgramInterestOptional, setDonorProgramInterestOptional] = useState<boolean>(false);
  const [insuranceInterestOptional, setInsuranceInterestOptional] = useState<boolean>(false);
  const [additionalPreferences, setAdditionalPreferences] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const locList = preferredLocationsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const req = await DataService.createIvfRequirement({
        cityPreference,
        preferredLocations: locList.length > 0 ? locList : [cityPreference],
        serviceInterest,
        consultationMode,
        preferredLanguage,
        budgetRange,
        timeline,
        ageRangeOptional: ageRangeOptional || undefined,
        donorProgramInterestOptional,
        insuranceInterestOptional,
        additionalPreferences: additionalPreferences || undefined,
      });

      fireSubmissionConfetti();
      setSubmittedReq(req);
    } catch (err: any) {
      alert(`Submission failed: ${err?.message || 'Please try again'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedReq) {
    return (
      <div className="min-h-screen bg-slate-50/80 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-10 space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-teal-600 uppercase tracking-wider">
              Preference Intake Confirmed
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              Your Requirement Has Been Registered
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Your fertility care preferences have been securely registered. Leadosia&apos;s internal care advisory team will review and evaluate compatibility against verified, accredited clinic providers.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200">
              <div>
                <span className="text-slate-500 font-medium block">Confidential Reference:</span>
                <span className="text-[10px] text-slate-400">Intake Reference: {submittedReq.patientReference}</span>
              </div>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {submittedReq.patientReference}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Preferred City:</span>
              <span className="font-semibold text-slate-800">{submittedReq.cityPreference}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Service Interest:</span>
              <span className="font-semibold text-slate-800">{submittedReq.serviceInterest}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Consultation Preference:</span>
              <span className="font-semibold text-slate-800 uppercase">
                {submittedReq.consultationMode.replace('_', ' ')}
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-50/80 rounded-xl border border-emerald-200 text-[11px] text-emerald-800 text-left flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>Healthcare Reminder:</strong> Leadosia does not provide medical diagnosis or treatment advice. Your responses are used to help connect you with relevant providers. Please discuss medical suitability with a qualified healthcare professional.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/ivf/providers"
              className="flex-1 py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md transition-all text-center"
            >
              Browse Verified Providers
            </Link>
            <Link
              href="/ivf"
              className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors text-center"
            >
              Return to IVF Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pb-20">
      {/* Top Disclaimer */}
      <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-teal-100 py-3 px-4 text-xs text-center border-b border-teal-800/40">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
          <span>
            <strong>Healthcare Boundary:</strong> Leadosia does not provide medical diagnosis or treatment advice. Your responses are used solely to connect you with verified clinics based on logistical and service preferences.
          </span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Confidential Fertility Intake Questionnaire</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            Tell Us Your Clinic &amp; Care Preferences
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
            Answer a few simple preference questions. We never request intimate diagnostic files, laboratory reports, or confidential medical histories.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-8 max-w-md mx-auto">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === s
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-500/30'
                    : step > s
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {step > s ? '✓' : s}
              </div>
              <span className="text-[11px] font-semibold text-slate-600 hidden sm:inline">
                {s === 1 ? 'Location & Service' : s === 2 ? 'Consultation & Logistics' : 'Preferences'}
              </span>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: Location & Service Interest */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">
                    Step 1: Preferred Location &amp; Service Interest
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select where you would like to consult and what service you are looking for.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Primary City Preference *
                    </label>
                    <select
                      value={cityPreference}
                      onChange={(e) => setCityPreference(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Preferred Localities / Areas (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Salt Lake, Park Street, New Town"
                      value={preferredLocationsInput}
                      onChange={(e) => setPreferredLocationsInput(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <p className="text-[11px] text-slate-400 mt-1">Comma-separated preferred localities within the city.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Primary Service / Treatment Interest *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {IVF_SERVICES.map((s) => (
                        <label
                          key={s}
                          onClick={() => setServiceInterest(s)}
                          className={`p-3.5 rounded-xl border cursor-pointer text-xs font-semibold flex items-center gap-2.5 transition-all ${
                            serviceInterest === s
                              ? 'border-teal-500 bg-teal-50/70 text-teal-900 ring-2 ring-teal-500/20'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="serviceInterest"
                            checked={serviceInterest === s}
                            onChange={() => setServiceInterest(s)}
                            className="text-teal-600 focus:ring-teal-500"
                          />
                          <span>{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <span>Next: Logistics &amp; Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Consultation & Logistics */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">
                    Step 2: Consultation Mode &amp; Logistics
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    How and when would you prefer to connect with specialists?
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Consultation Mode Preference *
                    </label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {CONSULTATION_MODES.map((mode) => (
                        <label
                          key={mode.value}
                          onClick={() => setConsultationMode(mode.value)}
                          className={`p-3.5 rounded-xl border cursor-pointer text-xs flex items-center justify-between transition-all ${
                            consultationMode === mode.value
                              ? 'border-teal-500 bg-teal-50/70 text-teal-900 ring-2 ring-teal-500/20'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <div className="font-bold">{mode.label}</div>
                            <div className="text-[11px] text-slate-500">{mode.desc}</div>
                          </div>
                          <input
                            type="radio"
                            name="consultationMode"
                            checked={consultationMode === mode.value}
                            onChange={() => setConsultationMode(mode.value)}
                            className="text-teal-600 focus:ring-teal-500"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Preferred Language
                      </label>
                      <select
                        value={preferredLanguage}
                        onChange={(e) => setPreferredLanguage(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        {LANGUAGES.map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Approximate Budget Preference
                      </label>
                      <select
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Timeline Preference
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      {TIMELINES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <span>Next: Additional Preferences</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Optional Preferences & Final Review */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">
                    Step 3: Optional Logistical Preferences
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    These optional filters assist in provider compatibility without diagnosing medical conditions.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Age Range (Voluntary &amp; Optional)
                      </label>
                      <select
                        value={ageRangeOptional}
                        onChange={(e) => setAgeRangeOptional(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="">Prefer not to say</option>
                        <option value="Under 25">Under 25</option>
                        <option value="25-29">25 - 29</option>
                        <option value="30-34">30 - 34</option>
                        <option value="35-39">35 - 39</option>
                        <option value="40+">40+</option>
                      </select>
                    </div>

                    <div className="space-y-2 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                        <input
                          type="checkbox"
                          checked={donorProgramInterestOptional}
                          onChange={(e) => setDonorProgramInterestOptional(e.target.checked)}
                          className="rounded text-teal-600 focus:ring-teal-500"
                        />
                        <span>Check clinic donor-program capability</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                        <input
                          type="checkbox"
                          checked={insuranceInterestOptional}
                          onChange={(e) => setInsuranceInterestOptional(e.target.checked)}
                          className="rounded text-teal-600 focus:ring-teal-500"
                        />
                        <span>Check EMI / Financing assistance availability</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Additional Facility or Timing Preferences
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Weekend appointment preference, woman doctor preference if available, parking facilities"
                      value={additionalPreferences}
                      onChange={(e) => setAdditionalPreferences(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                {/* Statutory Healthcare Disclaimer Box */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <ShieldCheck className="w-4 h-4 text-teal-600" />
                    <span>Privacy &amp; Healthcare Disclaimer</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    &ldquo;Leadosia does not provide medical diagnosis or treatment advice. Your responses are used to help connect you with relevant providers. Please discuss medical suitability with a qualified healthcare professional.&rdquo;
                  </p>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-teal-600/20 transition-all disabled:opacity-50 btn-interactive btn-gleam"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Finding Compatible Clinics...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Submit &amp; Match Preferences</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
