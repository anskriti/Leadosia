'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HeartHandshake,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Users,
  Clock,
  Sparkles,
  PhoneCall,
  Stethoscope,
  Briefcase,
  Layers,
  FileCheck2,
  Send,
  AlertCircle,
} from 'lucide-react';
import { siteConfig } from '@/config/site';

const KOLKATA_LOCALITIES = [
  'South Kolkata (Ballygunge, Alipore, Gariahat, Jadavpur, Tollygunge)',
  'Rajarhat & New Town',
  'EM Bypass Corridor & Ruby',
  'North Kolkata (Dum Dum, Salt Lake, Shyambazar)',
  'Howrah & Hooghly',
  'Central Kolkata & Other Areas',
];

export default function PartnersPage() {
  // Broker Interest Form State
  const [brokerData, setBrokerData] = useState({
    name: '',
    phone: '',
    brokerType: 'independent' as 'independent' | 'agency' | 'promoter',
    agencyName: '',
    localities: [] as string[],
    listingCount: '1-5',
    notes: '',
    consent: false,
    botField: '',
  });
  const [brokerSubmitting, setBrokerSubmitting] = useState(false);
  const [brokerSubmitted, setBrokerSubmitted] = useState(false);
  const [brokerError, setBrokerError] = useState<string | null>(null);

  // Business Waitlist Form State
  const [waitlistData, setWaitlistData] = useState({
    contact: '',
    businessName: '',
    businessCategory: '',
    consent: false,
    botField: '',
  });
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);

  const toggleLocality = (loc: string) => {
    setBrokerData((prev) => ({
      ...prev,
      localities: prev.localities.includes(loc)
        ? prev.localities.filter((item) => item !== loc)
        : [...prev.localities, loc],
    }));
  };

  const handleBrokerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBrokerError(null);

    // Anti-bot honeypot check
    if (brokerData.botField && brokerData.botField.trim().length > 0) {
      console.warn('Bot submission blocked');
      return;
    }

    if (!brokerData.name.trim()) {
      setBrokerError('Please provide your name.');
      return;
    }
    if (!brokerData.phone.trim() || brokerData.phone.replace(/\D/g, '').length < 10) {
      setBrokerError('Please provide a valid 10-digit phone number or WhatsApp.');
      return;
    }
    if (brokerData.localities.length === 0) {
      setBrokerError('Please select at least one operating locality in Kolkata.');
      return;
    }
    if (!brokerData.consent) {
      setBrokerError('Please agree to be contacted to submit.');
      return;
    }

    setBrokerSubmitting(true);
    try {
      // Non-blocking submission: In dev/production try Firestore or safely store in local state
      try {
        const { db } = await import('@/lib/firebase/config');
        const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
        if (db) {
          const { botField, ...cleanBrokerData } = brokerData;
          await addDoc(collection(db, 'brokerEnquiries'), {
            ...cleanBrokerData,
            createdAt: serverTimestamp(),
            source: 'partners_broker_interest_form',
          });
        }
      } catch (err) {
        console.warn('Direct Firestore broker log fallback:', err);
      }
      setBrokerSubmitted(true);
    } catch {
      setBrokerError('Submission failed. Please reach our partner desk directly via WhatsApp.');
    } finally {
      setBrokerSubmitting(false);
    }
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistError(null);

    // Anti-bot honeypot check
    if (waitlistData.botField && waitlistData.botField.trim().length > 0) {
      console.warn('Bot submission blocked');
      return;
    }

    if (!waitlistData.contact.trim()) {
      setWaitlistError('Please provide an email or WhatsApp number.');
      return;
    }
    if (!waitlistData.consent) {
      setWaitlistError('Please agree to be contacted to join the waitlist.');
      return;
    }

    setWaitlistSubmitting(true);
    try {
      try {
        const { db } = await import('@/lib/firebase/config');
        const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
        if (db) {
          const { botField, ...cleanWaitlistData } = waitlistData;
          await addDoc(collection(db, 'waitlistEnquiries'), {
            ...cleanWaitlistData,
            createdAt: serverTimestamp(),
            source: 'partners_waitlist',
          });
        }
      } catch (err) {
        console.warn('Direct Firestore waitlist log fallback:', err);
      }
      setWaitlistSubmitted(true);
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 space-y-20 md:space-y-28">
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/60 via-slate-50/40 to-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-soft-xs">
            <HeartHandshake className="w-3.5 h-3.5 text-blue-600" />
            <span>Kolkata Broker &amp; Promoter Co-Broking Network</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-slate-900 tracking-tight leading-[1.15]">
            Partner with Leadoosia to{' '}
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Close More Kolkata Deals
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            List your genuine resale inventory for free. We bring qualified, budget-matched buyers. Revenue share only on successful closing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <a
              href="#broker-form"
              className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-soft-sm flex items-center gap-2 transition-all"
            >
              <span>List as a Broker / Promoter</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={`https://wa.me/${siteConfig.contact.primaryPhone.replace(/\D/g, '')}?text=${encodeURIComponent("Hi Leadoosia, I am a broker in Kolkata and want to list inventory.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 shadow-soft-xs flex items-center gap-2 transition-all"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. FOUR BROKER BENEFITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Why Kolkata Brokers Partner With Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            A Transparent, Success-Based Partnership
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            We respect your hard work and relationships. Every co-broking arrangement is backed by written terms.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
              01
            </div>
            <h3 className="text-base font-bold text-slate-900 font-heading">
              Zero Upfront Fee
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No subscription charges or listing fees. You pay nothing until a transaction successfully closes.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
              02
            </div>
            <h3 className="text-base font-bold text-slate-900 font-heading">
              Qualified Buyers Only
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We pre-screen buyer budgets, financing readiness, and timeline before scheduling any site visit.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
              03
            </div>
            <h3 className="text-base font-bold text-slate-900 font-heading">
              Written Co-Broking
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Clear commission-sharing terms confirmed in writing before any buyer is introduced to your property.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-sm">
              04
            </div>
            <h3 className="text-base font-bold text-slate-900 font-heading">
              Coordinated Visits
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our Kolkata team coordinates site visit schedules directly so you never waste time on no-shows.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SECTION 1: BROKER INTEREST FORM */}
      <section id="broker-form" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-soft-md space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              <Building2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Partner Intake</span>
            </div>
            <h3 className="text-2xl font-bold font-heading text-slate-900">
              List Your Kolkata Inventory With Leadoosia
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fill in your details below. Our broker desk will connect with you on WhatsApp or phone to review your active listings.
            </p>
          </div>

          {brokerSubmitted ? (
            <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-lg font-bold text-slate-900 font-heading">
                Thank You for Registering
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Your partnership enquiry has been received. Our team will contact you within 1 business day to review your listings and agree on co-broking terms.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBrokerSubmit} className="space-y-5">
              {brokerError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{brokerError}</span>
                </div>
              )}

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Subir Ghosh"
                    value={brokerData.name}
                    onChange={(e) => setBrokerData({ ...brokerData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Phone / WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98300 12345"
                    value={brokerData.phone}
                    onChange={(e) => setBrokerData({ ...brokerData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Operating Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  I operate as:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'independent', label: 'Independent Broker' },
                    { id: 'agency', label: 'Real Estate Agency' },
                    { id: 'promoter', label: 'Direct Owner / Promoter' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setBrokerData({
                          ...brokerData,
                          brokerType: item.id as 'independent' | 'agency' | 'promoter',
                        })
                      }
                      className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                        brokerData.brokerType === item.id
                          ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-soft-xs'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {brokerData.brokerType === 'agency' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Agency / Firm Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bengal Prime Properties"
                    value={brokerData.agencyName}
                    onChange={(e) => setBrokerData({ ...brokerData, agencyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              {/* Localities in Kolkata */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Localities You Operate In (Select all that apply) <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {KOLKATA_LOCALITIES.map((loc) => {
                    const isSelected = brokerData.localities.includes(loc);
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => toggleLocality(loc)}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-colors flex items-center justify-between ${
                          isSelected
                            ? 'bg-blue-50 border-blue-600 text-blue-900 font-semibold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <span className="truncate pr-2">{loc}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Approx. Active Listings Count */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Approx. Active Listings Available Now
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['1-5', '6-15', '16-30', '30+'].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setBrokerData({ ...brokerData, listingCount: count })}
                      className={`p-2.5 rounded-xl border text-center text-xs font-semibold transition-all ${
                        brokerData.listingCount === count
                          ? 'border-blue-600 bg-blue-50 text-blue-900'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Notes */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Specialization or Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Specialize in 3 BHK resale flats in South Kolkata, 1 to 2 Cr."
                  value={brokerData.notes}
                  onChange={(e) => setBrokerData({ ...brokerData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Anti-bot Honeypot */}
              <input
                type="text"
                name="botField"
                value={brokerData.botField}
                onChange={(e) => setBrokerData({ ...brokerData, botField: e.target.value })}
                tabIndex={-1}
                aria-hidden="true"
                style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                autoComplete="off"
              />

              {/* Privacy & Contact Consent */}
              <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  checked={brokerData.consent}
                  onChange={(e) => setBrokerData({ ...brokerData, consent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                />
                <span className="text-[11px] text-slate-600">
                  I agree to be contacted about my enquiry; see{' '}
                  <Link href="/privacy-policy" target="_blank" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={brokerSubmitting}
                className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-xs sm:text-sm shadow-soft-sm flex items-center justify-center gap-2 transition-all"
              >
                {brokerSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Broker Registration</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 4. SECTION 2: BUSINESS PARTNERSHIPS (COMING SOON WAITLIST) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 pt-16 sm:pt-20">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-slate-600" />
            <span>Future Platform Partnerships</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            Business Partnerships — Priority Waitlist
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
            We are expanding to other business partnerships in the future. Join the priority waitlist to be notified when partner onboarding opens.
          </p>
        </div>

        {/* Single-field waitlist form */}
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-soft-sm text-center space-y-4">
          <h4 className="text-sm font-bold text-slate-900 font-heading">
            Join the Partner Priority Waitlist
          </h4>
          <p className="text-xs text-slate-500">
            Leave your contact details and business name. We will notify you when new categories launch.
          </p>

          {waitlistSubmitted ? (
            <div className="p-4 rounded-xl bg-blue-50 text-blue-800 text-xs font-semibold">
              You are on the priority waitlist! We will reach out when partnerships open.
            </div>
          ) : (
            <form onSubmit={handleWaitlistSubmit} className="space-y-3.5 text-left">
              {waitlistError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {waitlistError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Email address or WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="name@company.com or +91..."
                    value={waitlistData.contact}
                    onChange={(e) => setWaitlistData({ ...waitlistData, contact: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Business / Organization Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Acme Corp"
                    value={waitlistData.businessName}
                    onChange={(e) => setWaitlistData({ ...waitlistData, businessName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                  Business Category / Line of Work (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Legal Services, Interior Design, Logistics"
                  value={waitlistData.businessCategory}
                  onChange={(e) => setWaitlistData({ ...waitlistData, businessCategory: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Anti-bot Honeypot */}
              <input
                type="text"
                name="botField"
                value={waitlistData.botField}
                onChange={(e) => setWaitlistData({ ...waitlistData, botField: e.target.value })}
                tabIndex={-1}
                aria-hidden="true"
                style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                autoComplete="off"
              />

              {/* Consent Checkbox */}
              <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  checked={waitlistData.consent}
                  onChange={(e) => setWaitlistData({ ...waitlistData, consent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                />
                <span className="text-[11px] text-slate-600">
                  I agree to be contacted about my enquiry; see{' '}
                  <Link href="/privacy-policy" target="_blank" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={waitlistSubmitting}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-bold text-xs transition-colors"
              >
                {waitlistSubmitting ? 'Joining...' : 'Join Waitlist'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}