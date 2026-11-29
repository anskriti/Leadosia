'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  User,
  FileText,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Phone,
  Mail,
  Home,
  Clock,
  Sparkles,
  Info,
  Lock,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';
import { isBroker } from '@/types/auth';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';
import {
  resalePropertyIntakeSchema,
  ResalePropertyIntakeInput,
} from '@/schemas/marketplace.schema';
import { Seller } from '@/types/seller';
import { Property } from '@/types/property';

const DOCUMENT_OPTIONS = [
  'Sale Deed / Title Deed',
  'Previous Sale Deed / Chain Documents',
  'Mutation Certificate / Porcha',
  'Property Tax Receipts (Up to date)',
  'Sanctioned Building Plan',
  'Completion Certificate (CC)',
  'Occupancy Certificate (OC)',
  'Possession Letter',
  'Encumbrance Certificate (15+ Years)',
  'Society NOC / Share Certificate',
  'Other Relevant Documents',
];

export default function SellPropertyForm() {
  const { user, profile } = useAuth();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [brokerPendingCount, setBrokerPendingCount] = useState<number>(0);
  const [isCapReached, setIsCapReached] = useState<boolean>(false);

  // NOTE: The 5-listing cap for unactivated/pending brokers is enforced CLIENT-SIDE
  // (UI state check and DataService verification). Firestore security rules do not support
  // cross-document counts. Server-side quota enforcement would require a Cloud Function or counter.
  useEffect(() => {
    async function checkBrokerCap() {
      if (user?.uid && isBroker(profile) && (profile?.status || 'pending') === 'pending') {
        try {
          const count = await DataService.getPendingListingsCountForBroker(user.uid);
          setBrokerPendingCount(count);
          if (count >= 5) {
            setIsCapReached(true);
          }
        } catch (err) {
          console.warn('Could not check broker listings cap:', err);
        }
      }
    }
    checkBrokerCap();
  }, [user, profile]);

  // Form State
  const [formData, setFormData] = useState<Partial<ResalePropertyIntakeInput>>({
    // Step 1: Seller
    sellerName: '',
    sellerPhone: '',
    sellerEmail: '',
    relationshipToProperty: 'Owner',
    relationshipExplanation: '',
    workingWithOtherBroker: false,
    otherBrokerReason: '',

    // Step 2: Property
    propertyTitle: '',
    propertyType: 'Apartment',
    state: 'West Bengal',
    city: 'Kolkata',
    locality: '',
    pincode: '',
    projectSociety: '',
    landmark: '',
    fullAddress: '',
    bhk: '3 BHK',
    areaSqFt: 1250,
    floor: '5',
    totalFloors: '12',
    propertyAgeYears: 3,
    furnishing: 'Semi-Furnished',
    parkingStatus: 'Covered',

    // Step 3: Selling & Commercials
    expectedPrice: 8500000,
    reasonForSelling: '',
    expectedSellingTime: 'Within 6 Months',
    possession: 'Ready to Move',
    monthlyRentIfTenantOccupied: 0,
    ownership: 'Freehold',
    loanStatus: 'No Active Loan',

    // Step 4: Documents & Exclusivity
    availableDocuments: ['Sale Deed / Title Deed', 'Mutation Certificate / Porcha'],
    exclusivityPreference: 'I want to discuss the terms',
    proposedDuration: '90 days',
    videoUrl: '',

    // Step 5: Acknowledgements
    accurateInfoAck: true,
    noGuaranteeAck: true,
    exclusiveTermsAck: true,
    requestFreeValuation: true,
    consent: true,
    botField: '',
  });

  // UI States
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    seller: Seller;
    property: Property;
  } | null>(null);

  // Update a single field
  const updateField = (key: keyof ResalePropertyIntakeInput, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    // Clear validation error on edit
    if (validationErrors[key]) {
      setValidationErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const toggleDocument = (docName: string) => {
    const current = formData.availableDocuments || [];
    const updated = current.includes(docName)
      ? current.filter((d) => d !== docName)
      : [...current, docName];
    updateField('availableDocuments', updated);
  };

  // Step 1 Validation
  const validateStep1 = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.sellerName || formData.sellerName.trim().length < 2) {
      errors.sellerName = 'Please enter your full name (at least 2 characters)';
    }
    const phoneClean = (formData.sellerPhone || '').replace(/\s+/g, '');
    if (!phoneClean || phoneClean.length < 10) {
      errors.sellerPhone = 'Please enter a valid 10-digit mobile number';
    }
    if (!formData.sellerEmail || !formData.sellerEmail.includes('@')) {
      errors.sellerEmail = 'Please enter a valid email address';
    }
    if (
      formData.relationshipToProperty === 'Other Authorized Representative' &&
      (!formData.relationshipExplanation || formData.relationshipExplanation.trim().length < 3)
    ) {
      errors.relationshipExplanation = 'Please explain your authorization with the property';
    }
    if (
      formData.workingWithOtherBroker &&
      (!formData.otherBrokerReason || formData.otherBrokerReason.trim().length < 3)
    ) {
      errors.otherBrokerReason = 'Please mention your reason for considering Leadosia alongside another broker';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Step 2 Validation
  const validateStep2 = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.propertyTitle || formData.propertyTitle.trim().length < 5) {
      errors.propertyTitle = 'Please provide a descriptive headline (e.g. 3 BHK Luxury Flat in New Town)';
    }
    if (!formData.locality || formData.locality.trim().length < 2) {
      errors.locality = 'Please specify the locality / micro-market';
    }
    if (!formData.city || formData.city.trim().length < 2) {
      errors.city = 'City is required';
    }
    if (!formData.pincode || formData.pincode.trim().length < 6) {
      errors.pincode = 'Please enter a valid 6-digit Pincode';
    }
    if (!formData.fullAddress || formData.fullAddress.trim().length < 5) {
      errors.fullAddress = 'Full property address is required for private verification records';
    }
    if (!formData.areaSqFt || Number(formData.areaSqFt) <= 0) {
      errors.areaSqFt = 'Area in Sq Ft must be a positive number';
    }
    if (!formData.floor || formData.floor.trim().length < 1) {
      errors.floor = 'Floor number is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Step 3 Validation
  const validateStep3 = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.expectedPrice || Number(formData.expectedPrice) <= 0) {
      errors.expectedPrice = 'Please provide your expected selling price';
    }
    if (
      formData.possession === 'Tenant Occupied' &&
      (!formData.monthlyRentIfTenantOccupied || Number(formData.monthlyRentIfTenantOccupied) <= 0)
    ) {
      errors.monthlyRentIfTenantOccupied = 'Please specify current monthly rental income';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Step 4 Validation
  const validateStep4 = (): boolean => {
    return true; // Document checklist and exclusivity preference optional / pre-selected
  };

  // Step 5 Validation
  const validateStep5 = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.accurateInfoAck) {
      errors.accurateInfoAck = 'You must confirm that the information provided is accurate';
    }
    if (!formData.noGuaranteeAck) {
      errors.noGuaranteeAck = 'You must acknowledge that submission does not guarantee a sale or price';
    }
    if (!formData.consent) {
      errors.consent = 'You must agree to be contacted about your enquiry';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    let isValid = false;
    if (currentStep === 1) isValid = validateStep1();
    else if (currentStep === 2) isValid = validateStep2();
    else if (currentStep === 3) isValid = validateStep3();
    else if (currentStep === 4) isValid = validateStep4();

    if (isValid) {
      setValidationErrors({});
      setCurrentStep((prev) => Math.min(prev + 1, 5));
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 120, behavior: 'smooth' });
      }
    }
  };

  const handleBack = () => {
    setValidationErrors({});
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep5()) return;

    // Anti-bot honeypot check
    if (formData.botField && formData.botField.trim().length > 0) {
      console.warn('Bot submission blocked');
      return;
    }

    if (isCapReached) {
      setSubmitError(
        'Your broker partner account has reached the maximum of 5 pending listings under review. Please await property desk review or account activation before submitting additional properties.'
      );
      return;
    }

    // Full Zod validation
    const parsed = resalePropertyIntakeSchema.safeParse(formData);
    if (!parsed.success) {
      const zErrors: Record<string, string> = {};
      parsed.error.errors.forEach((err) => {
        const path = err.path.join('.');
        zErrors[path] = err.message;
      });
      setValidationErrors(zErrors);
      setSubmitError('Please review and correct the marked fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload: ResalePropertyIntakeInput = {
        ...parsed.data,
        brokerId: isBroker(profile) && user?.uid ? user.uid : undefined,
        userId: user?.uid || undefined,
      };
      const result = await DataService.submitResalePropertyIntake(payload);
      fireSubmissionConfetti();
      setSubmittedData({
        seller: result.seller,
        property: result.property,
      });
    } catch (err: any) {
      console.error('[Sell Property Error caught in Form]', {
        code: err?.code,
        message: err?.message,
        name: err?.name,
      });
      setSubmitError(
        err?.message ||
          'Submission encountered an unexpected error. Please check your network connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------------- SUCCESS SCREEN ---------------- //
  if (submittedData) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-soft-lg max-w-3xl mx-auto space-y-8 animate-in fade-in duration-300">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Intake Received
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-navy-900 tracking-tight">
            Property Submitted Successfully
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            Thank you, <strong className="text-slate-900">{submittedData.seller.name}</strong>. Your resale property submission has been logged into the Leadosia verification queue.
          </p>
        </div>

        {/* Reference Dossier Card */}
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-200 gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block font-heading">
                Property Reference ID
              </span>
              <span className="text-sm sm:text-base font-mono font-bold text-blue-700">
                {submittedData.property.id}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block font-heading">
                Initial Status
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>SUBMITTED (Under Review)</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">Property Headline:</span>
              <span className="font-semibold text-slate-800">{submittedData.property.title}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Location:</span>
              <span className="font-semibold text-slate-800">
                {submittedData.property.address.locality}, {submittedData.property.address.city}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Configuration:</span>
              <span className="font-semibold text-slate-800">
                {submittedData.property.bhk} • {submittedData.property.areaSqFt} Sq Ft
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Expected Price:</span>
              <span className="font-semibold text-emerald-700 font-mono">
                ₹{submittedData.property.expectedPrice.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* 5-Step Operational Roadmap */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-heading">
            What Happens Next:
          </h4>
          <ol className="space-y-3 text-xs sm:text-sm text-slate-600">
            <li className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                1
              </span>
              <div>
                <strong className="text-slate-900 block">Review of Submitted Information:</strong>
                Our property desk checks configuration, price reasonableness, and locality benchmarks.
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                2
              </span>
              <div>
                <strong className="text-slate-900 block">Verification Call & Document Coordination:</strong>
                Our team will reach out to verify phone and ownership documents before any public listing.
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                3
              </span>
              <div>
                <strong className="text-slate-900 block">Legal Support Assistance:</strong>
                We help audit key property title documents so prospective buyers can purchase with confidence.
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                4
              </span>
              <div>
                <strong className="text-slate-900 block">Targeted Marketing Deployment:</strong>
                Eligible properties proceed into focused demand-generation campaigns.
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                5
              </span>
              <div>
                <strong className="text-slate-900 block">Controlled Buyer Matching:</strong>
                We screen buyers for budget and timeline, facilitating confirmed site visits with serious prospects.
              </div>
            </li>
          </ol>
        </div>

        {/* Disclaimer Card */}
        <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-[11px] sm:text-xs text-blue-900 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Public Privacy Protected:</strong> Your phone number, email address, and exact street address are kept confidential within our secured administrative portal and will not appear on public discovery listings.
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setCurrentStep(1);
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Submit Another Property
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0A1B3D] hover:bg-blue-900 text-white text-xs font-bold font-heading transition-colors flex items-center justify-center gap-2"
          >
            <span>Return to Homepage</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  // ---------------- INTAKE FORM MULTI-STEP ---------------- //
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-soft-lg max-w-4xl mx-auto space-y-8">
      {/* 5-Listing Cap Warning for Pending Brokers */}
      {isCapReached && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
          <div className="flex items-center gap-2 font-bold font-heading text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>Pending Broker Partner Listing Limit Reached ({brokerPendingCount}/5)</span>
          </div>
          <p className="text-xs text-amber-800 leading-relaxed">
            Your broker partner profile is currently in pending activation review. While pending, your account is limited to a maximum of <strong>5 listings under review at one time</strong>. Our property desk is processing your submissions. Once your partner account is activated, you will be able to submit unlimited verified listings.
          </p>
        </div>
      )}

      {/* Step Header & Progress Tracker */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading">
            Step {currentStep} of 5
          </span>
          <span className="text-xs font-semibold text-slate-500">
            {currentStep === 1 && 'About You (Seller Details)'}
            {currentStep === 2 && 'Property Specifications'}
            {currentStep === 3 && 'Selling & Financial Details'}
            {currentStep === 4 && 'Documents & Details'}
            {currentStep === 5 && 'Acknowledgements & Submit'}
          </span>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
      </div>

      {submitError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Submission Notice:</strong> {submitError}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ================= STEP 1: ABOUT YOU ================= */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                <span>Seller Contact & Ownership Information</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                We store your contact details confidentially to coordinate verification and qualified buyers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.sellerName || ''}
                  onChange={(e) => updateField('sellerName', e.target.value)}
                  placeholder="e.g. Debashis Sen"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                    validationErrors.sellerName
                      ? 'border-rose-300 focus:ring-rose-200 bg-rose-50/20'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                  }`}
                />
                {validationErrors.sellerName && (
                  <p className="text-[11px] text-rose-600 mt-1">{validationErrors.sellerName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.sellerEmail || ''}
                  onChange={(e) => updateField('sellerEmail', e.target.value)}
                  placeholder="e.g. debashis@example.com"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                    validationErrors.sellerEmail
                      ? 'border-rose-300 focus:ring-rose-200 bg-rose-50/20'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                  }`}
                />
                {validationErrors.sellerEmail && (
                  <p className="text-[11px] text-rose-600 mt-1">{validationErrors.sellerEmail}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={formData.sellerPhone || ''}
                    onChange={(e) => updateField('sellerPhone', e.target.value)}
                    placeholder="98300 12345"
                    maxLength={10}
                    className={`w-full pl-12 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                      validationErrors.sellerPhone
                        ? 'border-rose-300 focus:ring-rose-200 bg-rose-50/20'
                        : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                    }`}
                  />
                </div>
                {validationErrors.sellerPhone && (
                  <p className="text-[11px] text-rose-600 mt-1">{validationErrors.sellerPhone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Relationship With Property <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.relationshipToProperty}
                  onChange={(e) => updateField('relationshipToProperty', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
                >
                  <option value="Owner">Property Owner</option>
                  <option value="POA">Power of Attorney (POA) Holder</option>
                  <option value="Family Member">Immediate Family Member</option>
                  <option value="Other Authorized Representative">Other Authorized Representative</option>
                </select>
              </div>
            </div>

            {formData.relationshipToProperty === 'Other Authorized Representative' && (
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
                <label className="block text-xs font-bold text-slate-800 font-heading">
                  Explain Authorization / Relationship <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.relationshipExplanation || ''}
                  onChange={(e) => updateField('relationshipExplanation', e.target.value)}
                  placeholder="e.g. Legal executor, authorized business partner, etc."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 bg-white"
                />
                {validationErrors.relationshipExplanation && (
                  <p className="text-[11px] text-rose-600">{validationErrors.relationshipExplanation}</p>
                )}
              </div>
            )}

            {/* OTP Status Notice (Clean, Real, No Fake OTP) */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-800 block">Mobile Verification Channel:</span>
                <span>
                  Our verification desk executes direct verification calls to validate ownership and prevent duplicate inquiries before proceeding to buyer matchmaking.
                </span>
              </div>
            </div>

            {/* Other Brokerage Question */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-800 block font-heading">
                    Are you currently working with another broker or agency for this property?
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Transparency helps us plan our marketing approach and avoid channel conflicts.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="workingWithOtherBroker"
                      checked={formData.workingWithOtherBroker === false}
                      onChange={() => updateField('workingWithOtherBroker', false)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span>No</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="workingWithOtherBroker"
                      checked={formData.workingWithOtherBroker === true}
                      onChange={() => updateField('workingWithOtherBroker', true)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span>Yes</span>
                  </label>
                </div>
              </div>

              {formData.workingWithOtherBroker && (
                <div className="pt-2 border-t border-slate-100">
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Why are you considering adding Leadosia? <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    value={formData.otherBrokerReason || ''}
                    onChange={(e) => updateField('otherBrokerReason', e.target.value)}
                    placeholder="e.g. Existing broker has not delivered qualified buyers; looking for structured verification and marketing reach..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
                  />
                  {validationErrors.otherBrokerReason && (
                    <p className="text-[11px] text-rose-600 mt-1">{validationErrors.otherBrokerReason}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= STEP 2: PROPERTY DETAILS ================= */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <Home className="w-5 h-5 text-blue-600" />
                <span>Property Specifications & Location</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Physical details of the resale property. Locality is visible to buyers; full address remains strictly private.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                Property Headline / Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.propertyTitle || ''}
                onChange={(e) => updateField('propertyTitle', e.target.value)}
                placeholder="e.g. 3 BHK Luxury Corner Apartment with Covered Parking in Action Area II"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                  validationErrors.propertyTitle
                    ? 'border-rose-300 focus:ring-rose-200 bg-rose-50/20'
                    : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
                }`}
              />
              {validationErrors.propertyTitle && (
                <p className="text-[11px] text-rose-600 mt-1">{validationErrors.propertyTitle}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Property Type <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => updateField('propertyType', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="Apartment">Apartment</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Individual Flat">Individual Flat</option>
                  <option value="Villa">Villa</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Commercial">Commercial Property</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  BHK Configuration <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.bhk}
                  onChange={(e) => updateField('bhk', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="5+ BHK">5+ BHK</option>
                  <option value="Studio">Studio</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Built-up Area (Sq Ft) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.areaSqFt || ''}
                  onChange={(e) => updateField('areaSqFt', Number(e.target.value))}
                  placeholder="e.g. 1350"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                />
                {validationErrors.areaSqFt && (
                  <p className="text-[11px] text-rose-600 mt-1">{validationErrors.areaSqFt}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Floor Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.floor || ''}
                  onChange={(e) => updateField('floor', e.target.value)}
                  placeholder="e.g. 4"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                />
                {validationErrors.floor && (
                  <p className="text-[11px] text-rose-600 mt-1">{validationErrors.floor}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Total Floors in Building
                </label>
                <input
                  type="text"
                  value={formData.totalFloors || ''}
                  onChange={(e) => updateField('totalFloors', e.target.value)}
                  placeholder="e.g. 12"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Property Age (Years)
                </label>
                <input
                  type="number"
                  value={formData.propertyAgeYears || 0}
                  onChange={(e) => updateField('propertyAgeYears', Number(e.target.value))}
                  min={0}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Furnishing Status
                </label>
                <select
                  value={formData.furnishing}
                  onChange={(e) => updateField('furnishing', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="Unfurnished">Unfurnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Furnished">Fully Furnished</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                Parking Status
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['None', 'Open', 'Covered', 'Multiple'].map((pStatus) => (
                  <button
                    key={pStatus}
                    type="button"
                    onClick={() => updateField('parkingStatus', pStatus)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all ${
                      formData.parkingStatus === pStatus
                        ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {pStatus}
                  </button>
                ))}
              </div>
            </div>

            {/* Address Details */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block font-heading">
                Location & Address
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Locality / Catchment <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.locality || ''}
                    onChange={(e) => updateField('locality', e.target.value)}
                    placeholder="e.g. New Town Action Area II"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 bg-white"
                  />
                  {validationErrors.locality && (
                    <p className="text-[11px] text-rose-600 mt-1">{validationErrors.locality}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    City <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.city || 'Kolkata'}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Kolkata"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 bg-white"
                  />
                  {validationErrors.city && (
                    <p className="text-[11px] text-rose-600 mt-1">{validationErrors.city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Pincode <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.pincode || ''}
                    onChange={(e) => updateField('pincode', e.target.value)}
                    placeholder="e.g. 700156"
                    maxLength={6}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 bg-white"
                  />
                  {validationErrors.pincode && (
                    <p className="text-[11px] text-rose-600 mt-1">{validationErrors.pincode}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Society / Project Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.projectSociety || ''}
                    onChange={(e) => updateField('projectSociety', e.target.value)}
                    placeholder="e.g. Rosedale Garden / Uniworld City"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.landmark || ''}
                    onChange={(e) => updateField('landmark', e.target.value)}
                    placeholder="e.g. Near Eco Space / City Centre II"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Full Private Property Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullAddress || ''}
                  onChange={(e) => updateField('fullAddress', e.target.value)}
                  placeholder="e.g. Tower 3, Flat 5B, Street No. 342, Action Area II"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 bg-white"
                />
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Private and confidential. Never published on public listings.</span>
                </div>
                {validationErrors.fullAddress && (
                  <p className="text-[11px] text-rose-600 mt-1">{validationErrors.fullAddress}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 3: SELLING & FINANCIAL ================= */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-blue-600" />
                <span>Commercial Expectations & Possession Details</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Realistic pricing expectations allow our matching engine to connect you with active buyers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Expected Selling Price (₹) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.expectedPrice || ''}
                  onChange={(e) => updateField('expectedPrice', Number(e.target.value))}
                  placeholder="e.g. 8500000"
                  step={50000}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-bold focus:outline-none focus:border-blue-500"
                />
                <div className="mt-1 text-xs text-blue-700 font-bold">
                  {formData.expectedPrice && Number(formData.expectedPrice) > 0 ? (
                    <>Display: ₹{Number(formData.expectedPrice).toLocaleString('en-IN')} (₹{(Number(formData.expectedPrice) / 10000000).toFixed(2)} Cr / ₹{(Number(formData.expectedPrice) / 100000).toFixed(2)} L)</>
                  ) : null}
                </div>
                {validationErrors.expectedPrice && (
                  <p className="text-[11px] text-rose-600 mt-1">{validationErrors.expectedPrice}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Expected Selling Timeline <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.expectedSellingTime}
                  onChange={(e) => updateField('expectedSellingTime', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="Within 6 Months">Within 6 Months (Active Priority)</option>
                  <option value="6 Months+">6 Months+ (Flexible / Exploring)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                Reason for Selling (Optional)
              </label>
              <input
                type="text"
                value={formData.reasonForSelling || ''}
                onChange={(e) => updateField('reasonForSelling', e.target.value)}
                placeholder="e.g. Upgrading to larger residence, relocating to another city, investment liquidation..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Possession Status <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.possession}
                  onChange={(e) => updateField('possession', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="Ready to Move">Ready to Move</option>
                  <option value="Tenant Occupied">Tenant Occupied</option>
                  <option value="Under Construction">Under Construction</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Ownership Type
                </label>
                <select
                  value={formData.ownership}
                  onChange={(e) => updateField('ownership', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="Freehold">Freehold Property</option>
                  <option value="Leasehold">Leasehold</option>
                  <option value="POA">Power of Attorney</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 font-heading">
                  Home Loan Status
                </label>
                <select
                  value={formData.loanStatus}
                  onChange={(e) => updateField('loanStatus', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="No Active Loan">No Active Loan (Clean Title)</option>
                  <option value="Active Loan">Active Home Loan</option>
                  <option value="Loan Closing/Being Closed">Loan Closing / Being Closed</option>
                  <option value="Loan Fully Repaid">Loan Repaid / NOC Awaited</option>
                </select>
              </div>
            </div>

            {formData.possession === 'Tenant Occupied' && (
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2 animate-in fade-in">
                <label className="block text-xs font-bold text-amber-900 font-heading">
                  Current Monthly Rental Income (₹/Month) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.monthlyRentIfTenantOccupied || ''}
                  onChange={(e) => updateField('monthlyRentIfTenantOccupied', Number(e.target.value))}
                  placeholder="e.g. 28000"
                  className="w-full px-4 py-2 rounded-xl border border-amber-300 text-xs focus:outline-none focus:border-amber-500 bg-white"
                />
                {validationErrors.monthlyRentIfTenantOccupied && (
                  <p className="text-[11px] text-rose-600">
                    {validationErrors.monthlyRentIfTenantOccupied}
                  </p>
                )}
              </div>
            )}

            {/* Free Valuation Guidance Option */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.requestFreeValuation !== false}
                  onChange={(e) => updateField('requestFreeValuation', e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block font-heading">
                    Request Free Valuation Guidance
                  </strong>
                  Would you like Leadoosia to provide comparative market pricing guidance for your property based on recent locality transactions?
                </div>
              </label>
            </div>
          </div>
        )}

        {/* ================= STEP 4: DOCUMENTS & EXCLUSIVITY ================= */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span>Document Availability & Exclusivity Engagement</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Specify available property documents and your engagement preference with Leadosia.
              </p>
            </div>

            {/* Document Checklist */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 font-heading">
                  Document Checklist (Select Available Records)
                </label>
                <p className="text-[11px] text-slate-500">
                  Marking a document indicates you have it available for physical or digital inspection. (Document verification is conducted during Leadosia review).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DOCUMENT_OPTIONS.map((docItem) => {
                  const isChecked = (formData.availableDocuments || []).includes(docItem);
                  return (
                    <label
                      key={docItem}
                      onClick={() => toggleDocument(docItem)}
                      className={`p-3 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-blue-50/80 border-blue-400 text-blue-900 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <span className="font-medium">{docItem}</span>
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          isChecked ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Exclusivity Section */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/40 border border-blue-200/80 space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded-full inline-block mb-1 font-heading">
                  Marketing Partnership
                </span>
                <h4 className="text-sm font-bold text-slate-900 font-heading">
                  Are you willing to engage exclusively with Leadosia for a defined period?
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Exclusive facilitation allows us to invest in dedicated multi-channel campaigns, high-intent buyer screening, and legal coordination specifically for your property.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { value: 'Yes', label: 'Yes, I am ready' },
                  { value: 'I want to discuss the terms', label: 'I want to discuss terms' },
                  { value: 'No', label: 'No, non-exclusive' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateField('exclusivityPreference', opt.value)}
                    className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                      formData.exclusivityPreference === opt.value
                        ? 'bg-blue-600 border-blue-600 text-white shadow-soft-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {formData.exclusivityPreference !== 'No' && (
                <div className="pt-3 border-t border-blue-100 space-y-2">
                  <label className="block text-xs font-bold text-slate-800 font-heading">
                    Proposed Engagement Period
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {['30 days', '60 days', '90 days', '6 months', 'Custom / Discuss with Leadosia'].map(
                      (duration) => (
                        <button
                          key={duration}
                          type="button"
                          onClick={() => updateField('proposedDuration', duration)}
                          className={`p-2 rounded-lg border text-[11px] font-medium text-center transition-all ${
                            formData.proposedDuration === duration
                              ? 'bg-blue-100 border-blue-500 text-blue-900 font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {duration}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              <div className="text-[11px] text-slate-500 flex items-start gap-1.5 pt-1">
                <Info className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span>
                  Any exclusive engagement will be subject to a separate mutual agreement and approved legal terms. Submission of this form does not create an automatic contract.
                </span>
              </div>
            </div>

            {/* Optional Video Link */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 font-heading">
                Property Video Tour URL (Optional)
              </label>
              <input
                type="url"
                value={formData.videoUrl || ''}
                onChange={(e) => updateField('videoUrl', e.target.value)}
                placeholder="https://youtube.com/watch?v=... or Google Drive link"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Direct media file uploads to Leadosia Cloud Storage will be enabled in the upcoming release.
              </span>
            </div>
          </div>
        )}

        {/* ================= STEP 5: ACKNOWLEDGEMENTS & REVIEW ================= */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                <span>Review & Legal Acknowledgement</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Review your submission dossier and confirm the technical acknowledgements.
              </p>
            </div>

            {/* Summary Review Card */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] font-heading">
                  Submission Summary
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  Edit Information
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-400 block">Seller Name:</span>
                  <span className="font-semibold text-slate-800">
                    {formData.sellerName} ({formData.relationshipToProperty})
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Contact Phone:</span>
                  <span className="font-semibold text-slate-800">{formData.sellerPhone}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Property:</span>
                  <span className="font-semibold text-slate-800">{formData.propertyTitle}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Config & Area:</span>
                  <span className="font-semibold text-slate-800">
                    {formData.bhk} • {formData.areaSqFt} Sq Ft • Floor {formData.floor}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Location:</span>
                  <span className="font-semibold text-slate-800">
                    {formData.locality}, {formData.city} ({formData.pincode})
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Expected Price:</span>
                  <span className="font-semibold text-emerald-700 font-mono">
                    ₹{Number(formData.expectedPrice).toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Available Documents:</span>
                  <span className="font-semibold text-slate-800">
                    {(formData.availableDocuments || []).length} records specified
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Exclusivity Preference:</span>
                  <span className="font-semibold text-blue-700">
                    {formData.exclusivityPreference}
                  </span>
                </div>
              </div>
            </div>

            {/* Legal Acknowledgement Checkboxes */}
            <div className="space-y-3 pt-2">
              <label className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 cursor-pointer hover:border-blue-200 transition-colors">
                <input
                  type="checkbox"
                  checked={Boolean(formData.accurateInfoAck)}
                  onChange={(e) => updateField('accurateInfoAck', e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block font-heading">
                    Accuracy Confirmation <span className="text-rose-500">*</span>
                  </strong>
                  I confirm that the information provided by me is accurate to the best of my knowledge, and that I have legitimate authority to submit this property for marketing coordination.
                </div>
              </label>
              {validationErrors.accurateInfoAck && (
                <p className="text-[11px] text-rose-600 pl-2">{validationErrors.accurateInfoAck}</p>
              )}

              <label className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 cursor-pointer hover:border-blue-200 transition-colors">
                <input
                  type="checkbox"
                  checked={Boolean(formData.noGuaranteeAck)}
                  onChange={(e) => updateField('noGuaranteeAck', e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block font-heading">
                    No Commercial Guarantee Acknowledgement <span className="text-rose-500">*</span>
                  </strong>
                  I understand that submission of this form does not itself guarantee a sale, buyer, price, or timeline. Leadosia operates as a verification and demand-matching facilitation platform.
                </div>
              </label>
              {validationErrors.noGuaranteeAck && (
                <p className="text-[11px] text-rose-600 pl-2">{validationErrors.noGuaranteeAck}</p>
              )}

              <label className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 cursor-pointer hover:border-blue-200 transition-colors">
                <input
                  type="checkbox"
                  checked={Boolean(formData.exclusiveTermsAck)}
                  onChange={(e) => updateField('exclusiveTermsAck', e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block font-heading">
                    Agreement Facilitation
                  </strong>
                  I understand that any exclusive engagement with Leadosia will be subject to a separate written agreement and mutually accepted commercial terms.
                </div>
              </label>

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
              <label className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3 cursor-pointer hover:border-blue-200 transition-colors">
                <input
                  type="checkbox"
                  required
                  checked={Boolean(formData.consent)}
                  onChange={(e) => updateField('consent', e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <div className="text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block font-heading">
                    Consent to be Contacted <span className="text-rose-500">*</span>
                  </strong>
                  I agree to be contacted about my enquiry; see{' '}
                  <Link href="/privacy-policy" target="_blank" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </div>
              </label>
              {validationErrors.consent && (
                <p className="text-[11px] text-rose-600 pl-2">{validationErrors.consent}</p>
              )}
            </div>
          </div>
        )}

        {/* ================= STEP CONTROLS ================= */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-heading shadow-soft-sm transition-all hover:translate-x-0.5"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting || isCapReached}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 hover:from-blue-800 hover:to-indigo-700 text-white text-xs font-bold font-heading shadow-soft-md hover:shadow-glow-blue btn-interactive btn-gleam transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting to Verification Queue...</span>
                </>
              ) : isCapReached ? (
                <span>Listing Limit Reached (5/5 Under Review)</span>
              ) : (
                <>
                  <span>Submit Property for Verification</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
