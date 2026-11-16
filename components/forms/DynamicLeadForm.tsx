'use client';

import React, { useState, useEffect } from 'react';
import {
  Building2,
  Stethoscope,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { IndustryType, Lead } from '@/types/lead';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

interface DynamicLeadFormProps {
  initialIndustry?: IndustryType;
  campaignId?: string;
  campaignName?: string;
  sourceLabel?: string;
  onSuccessRedirect?: string;
  onIndustryChange?: (industry: IndustryType) => void;
}

export default function DynamicLeadForm({
  initialIndustry = 'real-estate',
  campaignId,
  campaignName,
  sourceLabel = 'Website Dynamic Form',
  onIndustryChange,
}: DynamicLeadFormProps) {
  const [utmParams, setUtmParams] = useState<{
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmContent?: string;
    utmTerm?: string;
  }>({});

  // Normalize initialIndustry to one of the 3 primary Growth Engine choices
  const resolveInitialIndustry = (ind?: IndustryType): IndustryType => {
    if (ind === 'healthcare') return 'ivf-fertility';
    if (ind === 'b2b') return 'study-abroad-events';
    if (ind === 'ivf-fertility' || ind === 'study-abroad-events') return ind;
    return 'real-estate';
  };

  const [industry, setIndustry] = useState<IndustryType>(resolveInitialIndustry(initialIndustry));

  // Universal fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // 1. Real Estate state
  const [rePropertyType, setRePropertyType] = useState('Resale / Pre-Owned Property');
  const [rePropertyConfig, setRePropertyConfig] = useState('3 BHK');
  const [reBudget, setReBudget] = useState('₹1 Crore – ₹2 Crore');
  const [reLocation, setReLocation] = useState('');
  const [reTimeline, setReTimeline] = useState('Immediate / Within 30 Days');

  // 2. IVF & Fertility state
  const [ivfTreatment, setIvfTreatment] = useState('IVF');
  const [ivfTimeline, setIvfTimeline] = useState('Immediate');
  const [ivfLocation, setIvfLocation] = useState('');

  // 3. Study Abroad & Corporate Events state
  const [eventsSubCategory, setEventsSubCategory] = useState<'study-abroad' | 'corporate-events'>('study-abroad');
  const [studyAbroadService, setStudyAbroadService] = useState('University / College Admissions');
  const [studyDestination, setStudyDestination] = useState('');
  const [studyTimeline, setStudyTimeline] = useState('Immediate / Upcoming Intake');

  const [eventRequirement, setEventRequirement] = useState('Conference');
  const [corporateCompany, setCorporateCompany] = useState('');
  const [eventTimeline, setEventTimeline] = useState('Immediate / Within 30 Days');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (initialIndustry) {
      const resolved = resolveInitialIndustry(initialIndustry);
      setIndustry(resolved);
    }

    // Parse URL params for UTM tracking
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setUtmParams({
        utmSource: params.get('utm_source') || undefined,
        utmMedium: params.get('utm_medium') || undefined,
        utmCampaign: params.get('utm_campaign') || undefined,
        utmContent: params.get('utm_content') || undefined,
        utmTerm: params.get('utm_term') || undefined,
      });
    }
  }, [initialIndustry]);

  const handleIndustrySelect = (newInd: IndustryType) => {
    setIndustry(newInd);
    onIndustryChange?.(newInd);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const industryData: Record<string, any> = {};

      if (industry === 'real-estate') {
        industryData.propertyType = rePropertyType;
        industryData.propertyConfiguration = rePropertyConfig;
        // Backwards compatibility mappings for legacy viewers & rules:
        industryData.bhk = rePropertyConfig;
        industryData.unitConfiguration = rePropertyConfig;
        industryData.budgetBracket = reBudget;
        industryData.targetLocation = reLocation.trim();
        industryData.purchaseHorizon = reTimeline;
      } else if (industry === 'ivf-fertility' || (industry as string) === 'healthcare') {
        industryData.treatment = ivfTreatment;
        industryData.appointmentTimeline = ivfTimeline;
        // Backwards compatibility mappings:
        industryData.serviceRequired = ivfTreatment;
        industryData.urgency = ivfTimeline;
        industryData.targetLocation = ivfLocation.trim();
        industryData.preferredCatchment = ivfLocation.trim();
      } else if (industry === 'study-abroad-events' || (industry as string) === 'b2b') {
        industryData.subCategory = eventsSubCategory;
        if (eventsSubCategory === 'study-abroad') {
          industryData.studyAbroadService = studyAbroadService;
          industryData.serviceRequired = studyAbroadService;
          industryData.targetDestination = studyDestination.trim();
          industryData.studyTimeline = studyTimeline;
          industryData.timeline = studyTimeline;
        } else {
          industryData.eventRequirement = eventRequirement;
          industryData.serviceRequired = eventRequirement;
          industryData.eventTimeline = eventTimeline;
          industryData.timeline = eventTimeline;
          if (corporateCompany.trim()) {
            industryData.company = corporateCompany.trim();
          }
        }
      }

      const leadPayload: Parameters<typeof DataService.createLead>[0] = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        industry,
        industryData,
        leadType: 'specific',
        source: sourceLabel,
        landingPage: typeof window !== 'undefined' ? window.location.pathname : '/',
      };

      if (industry === 'real-estate') {
        leadPayload.budget = reBudget;
        leadPayload.timeline = reTimeline;
        if (reLocation.trim()) leadPayload.location = reLocation.trim();
      } else if (industry === 'ivf-fertility' || (industry as string) === 'healthcare') {
        leadPayload.budget = 'Clinical Intake';
        leadPayload.timeline = ivfTimeline;
        if (ivfLocation.trim()) leadPayload.location = ivfLocation.trim();
      } else {
        if (eventsSubCategory === 'study-abroad') {
          leadPayload.budget = 'Academic Program';
          leadPayload.timeline = studyTimeline;
          if (studyDestination.trim()) leadPayload.location = studyDestination.trim();
        } else {
          leadPayload.budget = 'Corporate Event Scope';
          leadPayload.timeline = eventTimeline;
          if (corporateCompany.trim()) leadPayload.company = corporateCompany.trim();
        }
      }

      if (notes.trim()) leadPayload.notes = notes.trim();
      if (campaignId) leadPayload.campaignId = campaignId;
      if (campaignName) leadPayload.campaignName = campaignName;

      if (utmParams.utmSource) leadPayload.utmSource = utmParams.utmSource;
      if (utmParams.utmMedium) leadPayload.utmMedium = utmParams.utmMedium;
      if (utmParams.utmCampaign) leadPayload.utmCampaign = utmParams.utmCampaign;
      if (utmParams.utmContent) leadPayload.utmContent = utmParams.utmContent;
      if (utmParams.utmTerm) leadPayload.utmTerm = utmParams.utmTerm;
      if (typeof document !== 'undefined' && document.referrer) leadPayload.referrer = document.referrer;

      const newLead = await DataService.createLead(leadPayload);
      fireSubmissionConfetti();
      setSubmittedLead(newLead);
    } catch (err: any) {
      console.error('Submission failed', err);
      setSubmitError(err?.message || 'Submission failed. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedLead) {
    const formattedIndustry =
      submittedLead.industry === 'real-estate'
        ? 'Real Estate'
        : submittedLead.industry === 'ivf-fertility'
        ? 'IVF & Fertility'
        : submittedLead.industry === 'study-abroad-events'
        ? 'Study Abroad & Events'
        : submittedLead.industry;

    return (
      <div className="bg-white rounded-3xl p-8 md:p-10 shadow-soft-lg border border-emerald-100 text-center animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
          Assessment Intake Confirmed
        </span>
        <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
          Thank you, {submittedLead.name.split(' ')[0]}!
        </h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
          Your requirement has been processed through the Leadosia Growth Engine and routed for qualification.
        </p>

        {/* Lead Intelligence Card */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left max-w-md mx-auto mb-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-semibold text-slate-500">
            <span>Reference ID: {submittedLead.id}</span>
            <span className="text-blue-600 font-bold uppercase">{formattedIndustry}</span>
          </div>
          <div className="py-3 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 font-medium">Algorithmic Intent Score</div>
              <div className="text-xl font-bold font-heading text-slate-900">
                {submittedLead.score} <span className="text-xs text-slate-400 font-normal">/ 100</span>
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                submittedLead.score >= 80
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {submittedLead.intent.replace('-', ' ')} Intent
            </span>
          </div>
          <div className="text-xs text-slate-600 border-t border-slate-200 pt-3">
            Expected response window: <span className="font-semibold text-slate-900">&lt; 15 minutes</span> via WhatsApp/Phone.
          </div>
        </div>

        <button
          onClick={() => {
            setSubmittedLead(null);
            setName('');
            setEmail('');
            setPhone('');
            setNotes('');
            setReLocation('');
            setIvfLocation('');
            setStudyDestination('');
            setCorporateCompany('');
          }}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          Submit another requirement →
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 md:p-10 shadow-soft-lg border border-slate-200 text-slate-900">
      {/* Industry Tabs */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Select Your Industry
        </label>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => handleIndustrySelect('real-estate')}
            className={`py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all ${
              industry === 'real-estate'
                ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">Real Estate</span>
          </button>
          <button
            type="button"
            onClick={() => handleIndustrySelect('ivf-fertility')}
            className={`py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all ${
              industry === 'ivf-fertility' || (industry as string) === 'healthcare'
                ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">IVF & Fertility</span>
          </button>
          <button
            type="button"
            onClick={() => handleIndustrySelect('study-abroad-events')}
            className={`py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all ${
              industry === 'study-abroad-events' || (industry as string) === 'b2b'
                ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">Study Abroad & Events</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Dynamic Industry Fields: Real Estate */}
        {industry === 'real-estate' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Property Type
                </label>
                <select
                  value={rePropertyType}
                  onChange={(e) => setRePropertyType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="Resale / Pre-Owned Property">Resale / Pre-Owned Property</option>
                  <option value="New Property / New Project">New Property / New Project</option>
                  <option value="Both Resale & New Projects">Both Resale & New Projects</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Property Configuration
                </label>
                <select
                  value={rePropertyConfig}
                  onChange={(e) => setRePropertyConfig(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4+ BHK">4+ BHK</option>
                  <option value="Villa">Villa</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Budget Range
                </label>
                <select
                  value={reBudget}
                  onChange={(e) => setReBudget(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="Under ₹50 Lakhs">Under ₹50 Lakhs</option>
                  <option value="₹50 Lakhs – ₹1 Crore">₹50 Lakhs – ₹1 Crore</option>
                  <option value="₹1 Crore – ₹2 Crore">₹1 Crore – ₹2 Crore</option>
                  <option value="₹2 Crore – ₹5 Crore">₹2 Crore – ₹5 Crore</option>
                  <option value="₹5 Crore+">₹5 Crore+</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Purchase Timeline
                </label>
                <select
                  value={reTimeline}
                  onChange={(e) => setReTimeline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="Immediate / Within 30 Days">Immediate / Within 30 Days</option>
                  <option value="1–3 Months">1–3 Months</option>
                  <option value="3–6 Months">3–6 Months</option>
                  <option value="6+ Months">6+ Months</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Target Location
              </label>
              <input
                type="text"
                value={reLocation}
                onChange={(e) => setReLocation(e.target.value)}
                placeholder="e.g. New Town, Rajarhat, South Kolkata, Whitefield"
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        )}

        {/* Dynamic Industry Fields: IVF & Fertility */}
        {(industry === 'ivf-fertility' || (industry as string) === 'healthcare') && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Treatment / Service
                </label>
                <select
                  value={ivfTreatment}
                  onChange={(e) => setIvfTreatment(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="IVF">IVF</option>
                  <option value="ICSI">ICSI</option>
                  <option value="IUI">IUI</option>
                  <option value="Fertility Consultation">Fertility Consultation</option>
                  <option value="Egg / Sperm Freezing">Egg / Sperm Freezing</option>
                  <option value="Other Fertility Treatment">Other Fertility Treatment</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Appointment / Treatment Timeline
                </label>
                <select
                  value={ivfTimeline}
                  onChange={(e) => setIvfTimeline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="Immediate">Immediate</option>
                  <option value="Within 1–3 Months">Within 1–3 Months</option>
                  <option value="3–6 Months">3–6 Months</option>
                  <option value="Just Exploring">Just Exploring</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Clinic Location / Catchment
              </label>
              <input
                type="text"
                value={ivfLocation}
                onChange={(e) => setIvfLocation(e.target.value)}
                placeholder="e.g. Salt Lake, Ballygunge, Park Street, Metro Area"
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        )}

        {/* Dynamic Industry Fields: Study Abroad & Corporate Events */}
        {(industry === 'study-abroad-events' || (industry as string) === 'b2b') && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Requirement Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setEventsSubCategory('study-abroad')}
                  className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    eventsSubCategory === 'study-abroad'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Study Abroad
                </button>
                <button
                  type="button"
                  onClick={() => setEventsSubCategory('corporate-events')}
                  className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    eventsSubCategory === 'corporate-events'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Corporate Events
                </button>
              </div>
            </div>

            {eventsSubCategory === 'study-abroad' ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Service / Requirement
                    </label>
                    <select
                      value={studyAbroadService}
                      onChange={(e) => setStudyAbroadService(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    >
                      <option value="University / College Admissions">University / College Admissions</option>
                      <option value="Study Abroad Counselling">Study Abroad Counselling</option>
                      <option value="Visa Assistance">Visa Assistance</option>
                      <option value="Test Preparation">Test Preparation</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Target Intake Timeline
                    </label>
                    <select
                      value={studyTimeline}
                      onChange={(e) => setStudyTimeline(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Immediate / Upcoming Intake">Immediate / Upcoming Intake</option>
                      <option value="Within 6 Months">Within 6 Months</option>
                      <option value="Next Academic Year">Next Academic Year</option>
                      <option value="Just Exploring">Just Exploring</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Target Destination / Country
                  </label>
                  <input
                    type="text"
                    value={studyDestination}
                    onChange={(e) => setStudyDestination(e.target.value)}
                    placeholder="e.g. USA, UK, Canada, Australia, Germany"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Event Requirement
                    </label>
                    <select
                      value={eventRequirement}
                      onChange={(e) => setEventRequirement(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Conference">Conference</option>
                      <option value="Product Launch">Product Launch</option>
                      <option value="Corporate Meeting">Corporate Meeting</option>
                      <option value="Award / Recognition Event">Award / Recognition Event</option>
                      <option value="Exhibition / Trade Show">Exhibition / Trade Show</option>
                      <option value="Corporate Celebration">Corporate Celebration</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Event Timeline
                    </label>
                    <select
                      value={eventTimeline}
                      onChange={(e) => setEventTimeline(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Immediate / Within 30 Days">Immediate / Within 30 Days</option>
                      <option value="1–3 Months">1–3 Months</option>
                      <option value="3–6 Months">3–6 Months</option>
                      <option value="6+ Months">6+ Months</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Organization / Corporate Name
                  </label>
                  <input
                    type="text"
                    value={corporateCompany}
                    onChange={(e) => setCorporateCompany(e.target.value)}
                    placeholder="e.g. Acme Technologies Ltd"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Universal Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Vikramaditya Sengupta"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Direct Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +91 98300 12345"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Corporate / Personal Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. contact@domain.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Specific Requirements / Notes (Optional)
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share any special preferences, property specs, or requirements..."
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        {submitError && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
            <span className="font-semibold">{submitError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:opacity-95 text-white font-heading font-semibold text-sm shadow-md hover:shadow-glow-blue btn-interactive btn-gleam transition-all flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 animate-spin" /> Evaluating Intent & Scoring...
            </span>
          ) : (
            <>
              <span>Get Your Growth Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 pt-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>No spam guarantee • Instant 0–100 algorithmic intent scoring</span>
        </div>
      </form>
    </div>
  );
}
