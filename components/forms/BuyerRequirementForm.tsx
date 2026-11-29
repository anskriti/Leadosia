'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Building2,
  DollarSign,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Info,
  Home,
  MessageSquare,
  Compass,
  Globe,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { useAuth } from '@/lib/auth/AuthContext';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';
import { buyerRequirementSchema, BuyerRequirementInput } from '@/schemas/marketplace.schema';
import { BuyerRequirement } from '@/types/buyerRequirement';

interface BuyerRequirementFormProps {
  initialPropertyId?: string;
  initialPropertyTitle?: string;
}

const POPULAR_KOLKATA_LOCALITIES = [
  'South Kolkata (Ballygunge, Alipore, Gariahat)',
  'Rajarhat & New Town',
  'EM Bypass Corridor',
  'Salt Lake & Sector V',
  'Tollygunge & Jadavpur',
  'North Kolkata (Dum Dum, Shyambazar)',
  'Howrah',
];

export default function BuyerRequirementForm({
  initialPropertyId,
  initialPropertyTitle,
}: BuyerRequirementFormProps) {
  const { user } = useAuth();
  const [formData, setFormData] = useState<Partial<BuyerRequirementInput>>({
    vertical: 'real-estate',
    category: 'resale',
    buyerName: '',
    phone: '',
    email: '',
    preferredContactMethod: 'Phone',
    preferredLocation: '',
    targetCities: ['Kolkata'],
    budgetMin: undefined,
    budgetMax: undefined,
    bhkPreferences: ['3 BHK'],
    propertyTypes: ['Apartment'],
    preferredProjectSociety: '',
    preferredFloor: '',
    furnishingPreference: ['Semi-Furnished'],
    parkingRequired: true,
    minAreaSqFt: undefined,
    purchaseTimeline: '1-3 Months',
    countryOfResidence: '',
    cityOfResidence: '',
    purchasePurpose: undefined,
    financingNeeded: 'Self-Funded',
    preferredContactTime: 'Anytime',
    preferredLocalities: [],
    consent: true,
    botField: '',
    propertyId: initialPropertyId || undefined,
    propertyTitle: initialPropertyTitle || undefined,
    notes: '',
  });

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<BuyerRequirement | null>(null);

  const updateField = (key: keyof BuyerRequirementInput, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (validationErrors[key]) {
      setValidationErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const toggleArrayItem = (key: 'bhkPreferences' | 'propertyTypes' | 'furnishingPreference', item: string) => {
    setFormData((prev) => {
      const current = (prev[key] as string[]) || [];
      const updated = current.includes(item)
        ? current.filter((x) => x !== item)
        : [...current, item];
      return { ...prev, [key]: updated };
    });
    if (validationErrors[key]) {
      setValidationErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Anti-bot honeypot check
    if (formData.botField && formData.botField.trim().length > 0) {
      console.warn('Bot submission blocked');
      return;
    }

    // Run client-side Zod validation
    const result = buyerRequirementSchema.safeParse({
      ...formData,
      budgetMin: formData.budgetMin ? Number(formData.budgetMin) : undefined,
      budgetMax: formData.budgetMax ? Number(formData.budgetMax) : undefined,
      minAreaSqFt: formData.minAreaSqFt ? Number(formData.minAreaSqFt) : undefined,
    });

    if (!result.success) {
      const formatted: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const pathKey = issue.path[0]?.toString() || 'general';
        formatted[pathKey] = issue.message;
      });
      setValidationErrors(formatted);

      // Scroll to the first error
      const firstErrorKey = Object.keys(formatted)[0];
      const el = document.getElementById(`field-${firstErrorKey}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: BuyerRequirementInput = {
        ...(result.data as BuyerRequirementInput),
        userId: user?.uid || undefined,
      };
      const res = await DataService.submitBuyerRequirementIntake(payload);
      fireSubmissionConfetti();
      setSubmittedData(res.requirement);
    } catch (err: any) {
      console.error('Submission failed:', err);
      setSubmitError(
        err?.message ||
          'Failed to record your requirement due to a network or server issue. Please verify your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------------- SUCCESS DOSSIER ---------------- //
  if (submittedData) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-xl p-6 sm:p-10 max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-3xl mx-auto flex items-center justify-center mb-5 shadow-soft-sm">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            Requirement Recorded
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading">
            Requirement Submitted Successfully
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-lg mx-auto">
            Your property requirement has been registered in the Leadoosia Demand Registry. Our real estate desk will review available verified listings against your criteria.
          </p>
        </div>

        {/* Reference Dossier */}
        <div className="mt-8 bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-3">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Requirement Reference ID:</span>
            <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
              {submittedData.id}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Initial Status:</span>
            <span className="font-bold text-blue-600 uppercase tracking-wide">
              {submittedData.status}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Registered Buyer:</span>
            <span className="font-bold text-slate-800">{submittedData.buyerName}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Preferred Micro-Market:</span>
            <span className="font-semibold text-slate-700">
              {submittedData.preferredLocation} ({submittedData.targetCities.join(', ')})
            </span>
          </div>

          {submittedData.propertyTitle && (
            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200 text-blue-900">
              <span className="font-medium">Specific Property Enquiry:</span>
              <span className="font-bold truncate max-w-[220px]">{submittedData.propertyTitle}</span>
            </div>
          )}
        </div>

        {/* Next Steps Roadmap */}
        <div className="mt-8">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-heading">
            Operational Next Steps:
          </div>
          <ol className="space-y-3 text-xs text-slate-600">
            <li className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-[10px]">
                1
              </span>
              <span>Our team reviews your stated requirements, micro-market preference, and financial parameters.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-[10px]">
                2
              </span>
              <span>We cross-reference our verified supply portfolio to identify matching units meeting your requirements.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-[10px]">
                3
              </span>
              <span>Our verification desk may contact you via your preferred method ({formData.preferredContactMethod || 'Phone'}) to clarify specific preferences.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-[10px]">
                4
              </span>
              <span>Property dossiers with ownership details, pricing, and available documentation are shared directly with you.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-[10px]">
                5
              </span>
              <span>Seller contact details are never disclosed prematurely without mutual scheduling and agreed terms.</span>
            </li>
          </ol>
        </div>

        {/* Post Submit Actions */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3 justify-center">
          <Link
            href="/real-estate/properties"
            className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-soft-sm"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Verified Properties</span>
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors text-center"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-slate-200 shadow-soft-lg p-6 sm:p-10 space-y-8"
      noValidate
    >
      {/* Property Linkage Banner (if enquiring from a property) */}
      {formData.propertyId && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                Direct Property Enquiry
              </div>
              <div className="text-sm font-bold text-slate-900 leading-tight">
                {formData.propertyTitle || formData.propertyId}
              </div>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-blue-100 text-blue-800 px-2 py-1 rounded-md font-semibold">
            {formData.propertyId}
          </span>
        </div>
      )}

      {/* Global Error Banner */}
      {submitError && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-xs text-rose-800 animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-rose-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <span className="font-bold">Submission Issue:</span> {submitError}
          </div>
        </div>
      )}

      {/* SECTION 1: Personal Contact Details */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <User className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
            1. Your Contact Information
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Strictly private. We never share your phone number or email with third parties or public users.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div id="field-buyerName">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={formData.buyerName}
              onChange={(e) => updateField('buyerName', e.target.value)}
              placeholder="e.g., Anirban Ganguly"
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none transition-colors ${
                validationErrors.buyerName
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                  : 'border-slate-200 focus:border-blue-500'
              }`}
            />
            {validationErrors.buyerName && (
              <p className="text-[11px] text-rose-600 mt-1">{validationErrors.buyerName}</p>
            )}
          </div>

          {/* Mobile Phone */}
          <div id="field-phone">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mobile Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="10-digit mobile number"
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none transition-colors ${
                validationErrors.phone
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                  : 'border-slate-200 focus:border-blue-500'
              }`}
            />
            {validationErrors.phone && (
              <p className="text-[11px] text-rose-600 mt-1">{validationErrors.phone}</p>
            )}
          </div>

          {/* Email */}
          <div id="field-email">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="e.g., anirban@example.com"
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none transition-colors ${
                validationErrors.email
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                  : 'border-slate-200 focus:border-blue-500'
              }`}
            />
            {validationErrors.email && (
              <p className="text-[11px] text-rose-600 mt-1">{validationErrors.email}</p>
            )}
          </div>

          {/* Preferred Contact Method */}
          <div id="field-preferredContactMethod">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Preferred Contact Method
            </label>
            <select
              value={formData.preferredContactMethod || 'Phone'}
              onChange={(e) => updateField('preferredContactMethod', e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="Phone">Phone Call</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Email">Email</option>
            </select>
          </div>

          {/* Preferred Time to Contact */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Best Time to Contact (Optional)
            </label>
            <select
              value={formData.preferredContactTime || 'Anytime'}
              onChange={(e) => updateField('preferredContactTime', e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="Anytime">Anytime (10 AM - 7 PM)</option>
              <option value="Morning">Morning (9 AM - 12 PM)</option>
              <option value="Afternoon">Afternoon (12 PM - 5 PM)</option>
              <option value="Evening">Evening (5 PM - 9 PM)</option>
              <option value="Weekend Only">Weekend Only</option>
            </select>
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-500 flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
          <span>Mobile numbers are verified by our desk via direct call. No spam, no automated cold calls.</span>
        </div>
      </div>

      {/* SECTION 2: Location & Micro-Market */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <MapPin className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
            2. Preferred Location & Micro-Market
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Target City */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
            <input
              type="text"
              disabled
              value="Kolkata"
              className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-600 cursor-not-allowed"
            />
          </div>

          {/* Preferred Locality */}
          <div id="field-preferredLocation">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Preferred Locality / Micro-Market <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={formData.preferredLocation}
              onChange={(e) => updateField('preferredLocation', e.target.value)}
              placeholder="e.g., New Town Action Area II, Salt Lake, Ballygunge"
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none transition-colors ${
                validationErrors.preferredLocation
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                  : 'border-slate-200 focus:border-blue-500'
              }`}
            />
            {validationErrors.preferredLocation && (
              <p className="text-[11px] text-rose-600 mt-1">{validationErrors.preferredLocation}</p>
            )}
          </div>
        </div>

        {/* Popular Locality Quick-Select Pills */}
        <div className="space-y-1.5 pt-1">
          <label className="block text-[11px] font-semibold text-slate-600">
            Popular Micro-Markets (Click to Select)
          </label>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_KOLKATA_LOCALITIES.map((loc) => {
              const isSelected = formData.preferredLocation === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => updateField('preferredLocation', loc)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                    isSelected
                      ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Preferred Society/Project */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Specific Society / Project Name (Optional)
          </label>
          <input
            type="text"
            value={formData.preferredProjectSociety || ''}
            onChange={(e) => updateField('preferredProjectSociety', e.target.value)}
            placeholder="e.g., South City, Urbana, Uniworld City, Rosedale"
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Optional: Interstate & NRI Buyer Details */}
        <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200/90 space-y-3 mt-2">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-heading">
              Out-of-State / NRI Buyer Details (Optional)
            </h3>
          </div>
          <p className="text-[11px] text-slate-500">
            Buying from outside Kolkata or overseas? Provide details for remote consultation, video tours, and power-of-attorney guidance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Country of Residence
              </label>
              <input
                type="text"
                value={formData.countryOfResidence || ''}
                onChange={(e) => updateField('countryOfResidence', e.target.value)}
                placeholder="e.g., India, UAE, USA, UK, Singapore"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Current City of Residence
              </label>
              <input
                type="text"
                value={formData.cityOfResidence || ''}
                onChange={(e) => updateField('cityOfResidence', e.target.value)}
                placeholder="e.g., Bengaluru, Mumbai, Dubai, London"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Purpose of Purchase
              </label>
              <select
                value={formData.purchasePurpose || ''}
                onChange={(e) => updateField('purchasePurpose', e.target.value || undefined)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="">Select Purpose (Optional)</option>
                <option value="Family home">Family Home / Personal Residence</option>
                <option value="Children's education">Children&apos;s Education in Kolkata</option>
                <option value="Retirement">Retirement Residence</option>
                <option value="Investment">Investment &amp; Rental Yield</option>
                <option value="Other">Other Purpose</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Financing / Home Loan Assistance
              </label>
              <select
                value={formData.financingNeeded || 'Self-Funded'}
                onChange={(e) => updateField('financingNeeded', e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="Self-Funded">Self-Funded / Equity Ready</option>
                <option value="Home Loan Needed">Home Loan Assistance Needed</option>
                <option value="Not Sure Yet">Not Sure Yet</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Budget Range */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <DollarSign className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
            3. Budget Allocation
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Min Budget */}
          <div id="field-budgetMin">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Minimum Budget (₹)
            </label>
            <input
              type="number"
              min={0}
              step={100000}
              value={formData.budgetMin !== undefined ? formData.budgetMin : ''}
              onChange={(e) => updateField('budgetMin', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="e.g., 6000000 (60 Lakhs)"
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none transition-colors ${
                validationErrors.budgetMin
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                  : 'border-slate-200 focus:border-blue-500'
              }`}
            />
            {validationErrors.budgetMin && (
              <p className="text-[11px] text-rose-600 mt-1">{validationErrors.budgetMin}</p>
            )}
            {formData.budgetMin && (
              <p className="text-[10px] text-slate-400 mt-1">
                ₹{Number(formData.budgetMin).toLocaleString('en-IN')}
              </p>
            )}
          </div>

          {/* Max Budget */}
          <div id="field-budgetMax">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Maximum Budget (₹)
            </label>
            <input
              type="number"
              min={0}
              step={100000}
              value={formData.budgetMax !== undefined ? formData.budgetMax : ''}
              onChange={(e) => updateField('budgetMax', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="e.g., 12000000 (1.2 Crore)"
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-800 focus:outline-none transition-colors ${
                validationErrors.budgetMax
                  ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500'
                  : 'border-slate-200 focus:border-blue-500'
              }`}
            />
            {validationErrors.budgetMax && (
              <p className="text-[11px] text-rose-600 mt-1">{validationErrors.budgetMax}</p>
            )}
            {formData.budgetMax && (
              <p className="text-[10px] text-slate-400 mt-1">
                ₹{Number(formData.budgetMax).toLocaleString('en-IN')}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 4: Property Specifications */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <Building2 className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
            4. Property Configuration & Specifications
          </h2>
        </div>

        {/* BHK Preferences */}
        <div id="field-bhkPreferences">
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            BHK Preference <span className="text-rose-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'].map((bhk) => {
              const selected = formData.bhkPreferences?.includes(bhk);
              return (
                <button
                  type="button"
                  key={bhk}
                  onClick={() => toggleArrayItem('bhkPreferences', bhk)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                    selected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-soft-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {bhk}
                </button>
              );
            })}
          </div>
          {validationErrors.bhkPreferences && (
            <p className="text-[11px] text-rose-600 mt-1">{validationErrors.bhkPreferences}</p>
          )}
        </div>

        {/* Property Type Preferences */}
        <div id="field-propertyTypes">
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            Property Type <span className="text-rose-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {['Apartment', 'Independent House', 'Individual Flat', 'Villa'].map((type) => {
              const selected = formData.propertyTypes?.includes(type);
              return (
                <button
                  type="button"
                  key={type}
                  onClick={() => toggleArrayItem('propertyTypes', type)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                    selected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-soft-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
          {validationErrors.propertyTypes && (
            <p className="text-[11px] text-rose-600 mt-1">{validationErrors.propertyTypes}</p>
          )}
        </div>

        {/* Furnishing Preference */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            Furnishing Preference
          </label>
          <div className="flex flex-wrap gap-2">
            {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((f) => {
              const selected = formData.furnishingPreference?.includes(f);
              return (
                <button
                  type="button"
                  key={f}
                  onClick={() => toggleArrayItem('furnishingPreference', f)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                    selected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-soft-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Minimum Area Sq Ft */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Minimum Built-up Area (Sq Ft, Optional)
            </label>
            <input
              type="number"
              min={0}
              value={formData.minAreaSqFt !== undefined ? formData.minAreaSqFt : ''}
              onChange={(e) => updateField('minAreaSqFt', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="e.g., 1200"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Parking Required */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Parking Space Required?
            </label>
            <select
              value={formData.parkingRequired ? 'yes' : 'no'}
              onChange={(e) => updateField('parkingRequired', e.target.value === 'yes')}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="yes">Yes, mandatory</option>
              <option value="no">Not mandatory</option>
            </select>
          </div>
        </div>
      </div>

      {/* SECTION 5: Purchase Timeline & Notes */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <Clock className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
            5. Timeline & Notes
          </h2>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            Target Purchase Horizon
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { val: 'Immediate', label: 'Immediate' },
              { val: 'Within 30 Days', label: 'Within 30 Days' },
              { val: '1-3 Months', label: '1–3 Months' },
              { val: '3-6 Months', label: '3–6 Months' },
              { val: 'Exploring', label: 'Just Exploring' },
            ].map((t) => {
              const selected = formData.purchaseTimeline === t.val;
              return (
                <button
                  type="button"
                  key={t.val}
                  onClick={() => updateField('purchaseTimeline', t.val)}
                  className={`p-2.5 rounded-xl text-xs font-semibold text-center transition-all border ${
                    selected
                      ? 'bg-blue-50 text-blue-700 border-blue-300 font-bold'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Additional Free-Text Notes */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Specific Requirements / Notes (Optional)
          </label>
          <textarea
            rows={3}
            value={formData.notes || ''}
            onChange={(e) => updateField('notes', e.target.value)}
            placeholder="e.g., South-facing balcony preferred, Vaastu compliant, gated society with swimming pool, need loan pre-approval assistance..."
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-slate-800">Confidential Buyer Privacy</div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Your contact information is handled confidentially. It may be shared with authorized sellers or service professionals only when necessary to fulfil your requested enquiry and subject to your consent.
          </p>
        </div>
      </div>

      {/* Anti-bot Honeypot Field */}
      <input
        type="text"
        name="botField"
        value={formData.botField || ''}
        onChange={(e) => updateField('botField', e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        style={{ display: 'none', position: 'absolute', left: '-9999px' }}
        autoComplete="off"
      />

      {/* Mandatory Consent Checkbox */}
      <div id="field-consent" className="pt-2">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={Boolean(formData.consent)}
            onChange={(e) => updateField('consent', e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            I agree to be contacted about my enquiry; see{' '}
            <Link href="/privacy-policy" target="_blank" className="text-blue-600 hover:underline">
              Privacy Policy
            </Link>
            . <span className="text-rose-500">*</span>
          </span>
        </label>
        {validationErrors.consent && (
          <p className="text-[11px] text-rose-600 mt-1">{validationErrors.consent}</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-400">
          No broker fees for discovery. Submission does not obligate any purchase.
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-soft-sm hover:shadow-glow-blue btn-interactive btn-gleam flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Registering Requirement...</span>
            </>
          ) : (
            <>
              <span>Submit Property Requirement</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
