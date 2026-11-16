'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  MapPin,
  Clock,
  Building2,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Video,
  Globe,
  Activity,
  Layers,
  ChevronLeft,
  Lock,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { PublicIvfProviderDetail, ConsultationMode, IVF_SERVICES } from '@/types/ivfProvider';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function PublicIvfProviderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [provider, setProvider] = useState<PublicIvfProviderDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // Enquiry Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceInterest, setServiceInterest] = useState<string>(IVF_SERVICES[0]);
  const [consultationMode, setConsultationMode] = useState<ConsultationMode>('in_person');
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  useEffect(() => {
    async function loadDetail() {
      if (!slug) return;
      setLoading(true);
      try {
        const detail = await DataService.getPublicIvfProviderDetailBySlug(slug);
        setProvider(detail);
        if (detail?.services && detail.services.length > 0) {
          setServiceInterest(detail.services[0]);
        }
      } catch (err) {
        console.error('Failed to load clinic detail:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDetail();
  }, [slug]);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!provider) return;
    setIsSubmitting(true);
    try {
      await DataService.createIvfEnquiry({
        providerId: provider.id,
        name,
        email,
        phone,
        serviceInterest,
        consultationMode,
        preferredLanguage,
        notes,
      });
      fireSubmissionConfetti();
      setEnquirySuccess(true);
    } catch (err: any) {
      alert(`Could not submit enquiry: ${err?.message || 'Please try again'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs text-slate-500">
        <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mr-3" />
        Loading clinic details...
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
          <Building2 className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-slate-900">Clinic Profile Not Found</h2>
        <p className="text-xs text-slate-500 max-w-sm mt-1">
          This clinic profile may be pending verification, paused, or no longer publicly listed.
        </p>
        <Link
          href="/ivf/providers"
          className="mt-4 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold"
        >
          Return to Clinic Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 pb-20">
      {/* Top Disclaimer Banner */}
      <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-teal-100 py-3 px-4 text-xs text-center border-b border-teal-800/40">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
          <span>
            <strong>Healthcare Boundary:</strong> Leadosia helps you discover and connect with verified providers. Final treatment suitability and medical decisions are determined by the treating healthcare professional.
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="bg-[#0A1128] text-white pt-10 pb-16 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <Link
            href="/ivf/providers"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Back to All Clinics</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified by Leadosia</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-xs font-medium">
                  {provider.city}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight">
                {provider.clinicName}
              </h1>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">
                {provider.brandName} &bull; {provider.operatingLocations.join(', ')}
              </div>
            </div>

            <Link
              href="/ivf/find-provider"
              className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 flex items-center gap-2 shrink-0 transition-all"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Check Your Match Compatibility</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Content Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* About Clinic */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-base font-bold font-heading text-slate-900">About the Clinic</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {provider.description}
            </p>

            {provider.operatingHours && (
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Operating Hours: <strong>{provider.operatingHours}</strong></span>
              </div>
            )}
          </div>

          {/* Services & Treatment Options */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-base font-bold font-heading text-slate-900">
              Services &amp; Care Areas Offered
            </h2>
            <p className="text-xs text-slate-500">
              These indicate clinic capabilities and services, not medical diagnoses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {provider.services.map((service) => (
                <div
                  key={service}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-800 flex items-center gap-2"
                >
                  <Activity className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Facilities & Languages */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-base font-bold font-heading text-slate-900 mb-3">
                Clinic Facilities
              </h2>
              <div className="flex flex-wrap gap-2">
                {provider.facilities.map((fac) => (
                  <span
                    key={fac}
                    className="px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-100 text-xs font-medium"
                  >
                    {fac}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-bold text-slate-900 block mb-1">Supported Consultation Modes:</span>
                <span className="text-slate-600">
                  {provider.consultationModes.map((m) => m.replace('_', ' ')).join(', ')}
                </span>
              </div>
              <div>
                <span className="font-bold text-slate-900 block mb-1">Languages Supported:</span>
                <span className="text-slate-600">{provider.languagesSupported.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Controlled Consultation Enquiry Form */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm p-6 space-y-5 sticky top-8">
            <div>
              <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider block">
                Direct Clinic Lead Routing
              </span>
              <h3 className="text-base font-bold font-heading text-slate-900 mt-0.5">
                Request a Consultation
              </h3>
              <p className="text-[11px] text-slate-500 mt-1">
                Your enquiry will be securely routed. Direct contact coordinates remain protected under Leadosia&apos;s authorization policy.
              </p>
            </div>

            {enquirySuccess ? (
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-xs text-emerald-900">Enquiry Submitted</h4>
                <p className="text-[11px] text-emerald-700 leading-relaxed">
                  Your consultation request for {provider.clinicName} has been recorded. Our team will coordinate an introduction with the clinic.
                </p>
                <button
                  onClick={() => setEnquirySuccess(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number (Masked by Default) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Service Interest
                  </label>
                  <select
                    value={serviceInterest}
                    onChange={(e) => setServiceInterest(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    {provider.services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Mode
                    </label>
                    <select
                      value={consultationMode}
                      onChange={(e) => setConsultationMode(e.target.value as ConsultationMode)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="in_person">In-Person</option>
                      <option value="video">Video</option>
                      <option value="phone">Phone</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Language
                    </label>
                    <select
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      {provider.languagesSupported.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Optional Note
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Preferred appointment timings or logistical questions..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 btn-interactive btn-gleam"
                  >
                    {isSubmitting ? (
                      <span>Submitting Request...</span>
                    ) : (
                      <>
                        <span>Submit Consultation Request</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-400">
              <Lock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>Direct clinic cell/email coordinates are protected.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
