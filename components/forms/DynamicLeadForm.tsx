'use client';

import React, { useState, useEffect } from 'react';
import {
  Building2,
  Stethoscope,
  Briefcase,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { IndustryType, Lead } from '@/types/lead';
import { DataService } from '@/lib/firebase/firestore';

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

  const [industry, setIndustry] = useState<IndustryType>(initialIndustry);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('Within 30 Days (Immediate)');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  // Industry-specific states
  const [bhk, setBhk] = useState('3 BHK');
  const [propertyType, setPropertyType] = useState('Luxury Apartment');
  const [purpose, setPurpose] = useState('Self-Use');

  const [serviceRequired, setServiceRequired] = useState('Dental Implants');
  const [preferredDate, setPreferredDate] = useState('');

  const [companySize, setCompanySize] = useState('50-250 employees');
  const [jobTitle, setJobTitle] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (initialIndustry) setIndustry(initialIndustry);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const industryData: Record<string, any> = {};
      if (industry === 'real-estate') {
        if (bhk) industryData.bhk = bhk;
        if (propertyType) industryData.propertyType = propertyType;
        if (purpose) industryData.purpose = purpose;
      } else if (industry === 'healthcare') {
        if (serviceRequired) industryData.serviceRequired = serviceRequired;
        if (preferredDate) industryData.preferredDate = preferredDate;
      } else if (industry === 'b2b') {
        if (companySize) industryData.companySize = companySize;
        if (jobTitle) industryData.jobTitle = jobTitle;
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

      const resolvedCompany = company.trim() || (industry === 'b2b' && jobTitle ? jobTitle.trim() : '');
      if (resolvedCompany) leadPayload.company = resolvedCompany;

      const resolvedBudget = budget || (industry === 'real-estate' ? '₹1 Cr - ₹2 Cr' : industry === 'healthcare' ? '₹2L - ₹4L' : '$20k - $50k');
      if (resolvedBudget) leadPayload.budget = resolvedBudget;

      if (timeline) leadPayload.timeline = timeline;
      if (location && location.trim()) leadPayload.location = location.trim();
      if (notes && notes.trim()) leadPayload.notes = notes.trim();
      if (campaignId) leadPayload.campaignId = campaignId;
      if (campaignName) leadPayload.campaignName = campaignName;

      if (utmParams.utmSource) leadPayload.utmSource = utmParams.utmSource;
      if (utmParams.utmMedium) leadPayload.utmMedium = utmParams.utmMedium;
      if (utmParams.utmCampaign) leadPayload.utmCampaign = utmParams.utmCampaign;
      if (utmParams.utmContent) leadPayload.utmContent = utmParams.utmContent;
      if (utmParams.utmTerm) leadPayload.utmTerm = utmParams.utmTerm;
      if (typeof document !== 'undefined' && document.referrer) leadPayload.referrer = document.referrer;

      const newLead = await DataService.createLead(leadPayload);
      setSubmittedLead(newLead);
    } catch (err: any) {
      console.error('Submission failed', err);
      setSubmitError(err?.message || 'Submission failed. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedLead) {
    return (
      <div className="bg-white rounded-3xl p-8 md:p-10 shadow-soft-lg border border-emerald-100 text-center animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
          Qualification Confirmed
        </span>
        <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
          Thank you, {submittedLead.name.split(' ')[0]}!
        </h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
          Your inquiry has been processed through the leadosia Lead Engine and routed to our dedicated senior team.
        </p>

        {/* Lead Intelligence Card */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left max-w-md mx-auto mb-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-semibold text-slate-500">
            <span>Reference ID: {submittedLead.id}</span>
            <span className="text-blue-600 font-bold uppercase">{submittedLead.industry}</span>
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
          }}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          Submit another requirement →
        </button>
      </div>
    );
  }

  const handleIndustrySelect = (newInd: IndustryType) => {
    setIndustry(newInd);
    onIndustryChange?.(newInd);
  };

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
            onClick={() => handleIndustrySelect('healthcare')}
            className={`py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all ${
              industry === 'healthcare'
                ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">Healthcare</span>
          </button>
          <button
            type="button"
            onClick={() => handleIndustrySelect('b2b')}
            className={`py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-all ${
              industry === 'b2b'
                ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">B2B / SaaS</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Dynamic Industry Fields */}
        {industry === 'real-estate' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Unit Configuration
                </label>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="2 BHK">2 BHK Luxury</option>
                  <option value="3 BHK">3 BHK Premium</option>
                  <option value="4 BHK">4 BHK Duplex</option>
                  <option value="Penthouse">Sky Penthouse</option>
                  <option value="Commercial Plot">Commercial / Retail Space</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Budget Bracket
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="₹50L - ₹80L">₹50 Lakhs - ₹80 Lakhs</option>
                  <option value="₹80L - ₹1.2 Cr">₹80 Lakhs - ₹1.2 Crore</option>
                  <option value="₹1.2 Cr - ₹2 Cr">₹1.2 Crore - ₹2 Crore</option>
                  <option value="₹2 Cr - ₹5 Cr">₹2 Crore - ₹5 Crore+</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Catchment / Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. New Town, Rajarhat, South Kolkata"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Purchase Horizon
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="Immediate / Ready to move">Immediate / Within 30 Days</option>
                  <option value="1 - 3 Months">1 - 3 Months</option>
                  <option value="3 - 6 Months">3 - 6 Months</option>
                  <option value="Exploring for investment">Exploring Investment Yield</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {industry === 'healthcare' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Clinical Specialty / Procedure
                </label>
                <select
                  value={serviceRequired}
                  onChange={(e) => setServiceRequired(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="Dental Implants">Full Arch Dental Implants</option>
                  <option value="Clear Aligners">Clear Aligners / Invisalign</option>
                  <option value="Cosmetic Surgery">Cosmetic & Plastic Surgery</option>
                  <option value="Joint Replacement">Orthopedic / Joint Replacement</option>
                  <option value="Specialist Consultation">Specialist Senior Consultation</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Appointment Urgency
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="Urgent (This Week)">Urgent (Within 48-72 Hours)</option>
                  <option value="Within 2 Weeks">Within 2 Weeks</option>
                  <option value="Flexible Consultation">Flexible Scheduling</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Clinic Proximity
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Salt Lake, Ballygunge, Park Street"
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        )}

        {industry === 'b2b' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Acme Technologies Ltd"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Company Size
                </label>
                <select
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="1-20 employees">1-20 employees</option>
                  <option value="20-50 employees">20-50 employees</option>
                  <option value="50-250 employees">50-250 employees</option>
                  <option value="250-1000 employees">250-1,000 employees</option>
                  <option value="1000+ employees">1,000+ Enterprise</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Decision Maker Role
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. VP Marketing, COO, Director"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Annual Budget Range
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                >
                  <option value="$10k - $25k">$10,000 - $25,000 / yr</option>
                  <option value="$25k - $60k">$25,000 - $60,000 / yr</option>
                  <option value="$60k - $150k">$60,000 - $150,000 / yr</option>
                  <option value="$150k+">$150,000+ Enterprise</option>
                </select>
              </div>
            </div>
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
            placeholder="Share any special preferences, floor choice, or clinical history..."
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
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:opacity-95 text-white font-heading font-semibold text-sm shadow-md hover:shadow-glow-blue transition-all flex items-center justify-center gap-2 active:scale-98"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 animate-spin" /> Evaluating Intent & Scoring...
            </span>
          ) : (
            <>
              <span>Get Qualified Options & Pricing</span>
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
