'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Home,
  Building2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  FileText,
  Scale,
  MapPin,
  Clock,
  DollarSign,
  Handshake,
  AlertTriangle,
} from 'lucide-react';
import BrandLogo from '@/components/public/BrandLogo';
import { useAuth } from '@/lib/auth/AuthContext';
import { AccountType, BuyerPreferences, SellerPreferences, BrokerPreferences } from '@/types/auth';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';
import { LegalService } from '@/lib/firebase/legal';
import { LegalDocument } from '@/types/legal';
import SanitizedMarkdown from '@/components/legal/SanitizedMarkdown';

export default function OnboardingPage() {
  const router = useRouter();
  const { user, profile, updateProfileData, isAuthenticated, loading } = useAuth();

  // Selected account type
  const [accountType, setAccountType] = useState<AccountType | null>(null);
  const [step, setStep] = useState<number>(1);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Buyer Form State
  const [buyerPropertyTypes, setBuyerPropertyTypes] = useState<string[]>([]);
  const [buyerAssistance, setBuyerAssistance] = useState<string[]>([]);
  const [buyerLocation, setBuyerLocation] = useState<string>('');
  const [buyerBudget, setBuyerBudget] = useState<string>('');
  const [buyerTimeline, setBuyerTimeline] = useState<string>('Within 3 months');

  // Seller Form State
  const [sellerPropertyTypes, setSellerPropertyTypes] = useState<string[]>([]);
  const [sellerTimeline, setSellerTimeline] = useState<string>('');
  const [sellerAssistance, setSellerAssistance] = useState<string[]>([]);

  // Broker Form State
  const [brokerType, setBrokerType] = useState<'independent' | 'agency' | 'promoter'>('independent');
  const [agencyName, setAgencyName] = useState<string>('');
  const [brokerLocalities, setBrokerLocalities] = useState<string[]>([]);
  const [reraNumber, setReraNumber] = useState<string>('');
  const [brokerAgreementAccepted, setBrokerAgreementAccepted] = useState<boolean>(false);
  const [approvedBrokerAgreement, setApprovedBrokerAgreement] = useState<LegalDocument | null>(null);
  const [loadingAgreement, setLoadingAgreement] = useState<boolean>(true);

  // Load latest approved broker agreement
  useEffect(() => {
    async function loadAgreement() {
      setLoadingAgreement(true);
      try {
        const doc = await LegalService.getLatestApprovedDocument('broker-agreement');
        setApprovedBrokerAgreement(doc);
      } catch (err) {
        console.error('Failed to load broker agreement:', err);
      } finally {
        setLoadingAgreement(false);
      }
    }
    loadAgreement();
  }, []);

  // Initialize account type from profile if available
  useEffect(() => {
    if (profile?.primaryAccountType) {
      setAccountType(profile.primaryAccountType);
    }
  }, [profile]);

  // Protect route
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [loading, isAuthenticated, router]);

  // Toggle helpers
  const toggleItem = (list: string[], item: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (list.includes(item)) {
      setter(list.filter((x) => x !== item));
    } else {
      setter([...list, item]);
    }
  };

  // Completion handler
  const handleCompleteBuyerOnboarding = async () => {
    if (!user) return;
    setIsSaving(true);

    const buyerPrefs: BuyerPreferences = {
      propertyTypes: buyerPropertyTypes,
      assistanceNeeded: buyerAssistance,
      preferredLocation: buyerLocation.trim() || undefined,
      approximateBudget: buyerBudget.trim() || undefined,
      purchaseTimeline: buyerTimeline || undefined,
      updatedAt: new Date().toISOString(),
    };

    try {
      await updateProfileData({
        primaryAccountType: 'buyer',
        onboarding: {
          buyerCompleted: true,
          sellerCompleted: false,
          step: 2,
          completedAt: new Date().toISOString(),
        },
        buyerPreferences: buyerPrefs,
      });

      fireSubmissionConfetti();
      router.push('/dashboard');
    } catch (err) {
      console.error('Failed to save buyer onboarding preferences:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCompleteSellerOnboarding = async () => {
    if (!user) return;
    setIsSaving(true);

    const sellerPrefs: SellerPreferences = {
      propertyTypes: sellerPropertyTypes,
      sellingTimeline: sellerTimeline || 'Just exploring',
      assistanceNeeded: sellerAssistance,
      updatedAt: new Date().toISOString(),
    };

    try {
      await updateProfileData({
        primaryAccountType: 'seller',
        onboarding: {
          buyerCompleted: false,
          sellerCompleted: true,
          step: 2,
          completedAt: new Date().toISOString(),
        },
        sellerPreferences: sellerPrefs,
      });

      fireSubmissionConfetti();
      router.push('/dashboard');
    } catch (err) {
      console.error('Failed to save seller onboarding preferences:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCompleteBrokerOnboarding = async () => {
    if (!user) return;
    if (!approvedBrokerAgreement) {
      alert('Co-broking agreement is pending review. Registration cannot proceed until an agreement is approved.');
      return;
    }
    if (!brokerAgreementAccepted) {
      alert('Please accept the co-broking terms to complete partner registration.');
      return;
    }
    setIsSaving(true);

    try {
      // Record acceptance in /legalAcceptances collection
      await LegalService.recordLegalAcceptance({
        userId: user.uid,
        documentType: 'broker-agreement',
        version: approvedBrokerAgreement.version,
      });

      const brokerPrefs: BrokerPreferences = {
        agencyName: agencyName.trim() || undefined,
        brokerType,
        localities: brokerLocalities,
        reraNumber: reraNumber.trim() || undefined,
        agreementAccepted: true,
        agreementAcceptedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await updateProfileData({
        role: 'broker',
        primaryAccountType: 'broker',
        status: 'pending', // Account stays pending review until admin verifies
        onboarding: {
          buyerCompleted: false,
          sellerCompleted: false,
          brokerCompleted: true,
          step: 2,
          completedAt: new Date().toISOString(),
        },
        brokerPreferences: brokerPrefs,
      });

      fireSubmissionConfetti();
      router.push('/dashboard');
    } catch (err) {
      console.error('Failed to save broker onboarding preferences:', err);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto w-full text-center space-y-4 mb-6">
        <Link href="/" className="inline-block transition-transform hover:scale-[1.02]">
          <BrandLogo variant="full" size="md" />
        </Link>
      </div>

      <div className="max-w-xl mx-auto w-full">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 shadow-soft-xl p-6 sm:p-10 space-y-8">
          {/* STEP 0: Account Type Selection (if not selected during signup) */}
          {!accountType && (
            <div className="space-y-6">
              <div className="text-center space-y-1.5">
                <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
                  How would you like to use Leadosia?
                </h1>
                <p className="text-xs sm:text-sm text-slate-600">Choose one option to continue.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <button
                  type="button"
                  onClick={() => setAccountType('buyer')}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-400 text-left transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Home className="w-4 h-4" />
                  </div>
                  <div className="mt-3">
                    <h3 className="text-xs font-bold text-slate-900">I&apos;m a Buyer</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      Discover resale properties in Kolkata.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType('seller')}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-400 text-left transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="mt-3">
                    <h3 className="text-xs font-bold text-slate-900">I&apos;m an Owner / Seller</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      List your resale property for matching.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType('broker')}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-400 text-left transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Handshake className="w-4 h-4" />
                  </div>
                  <div className="mt-3">
                    <h3 className="text-xs font-bold text-slate-900">Broker / Promoter</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      Co-broker verified inventory in Kolkata.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* BUYER JOURNEY */}
          {accountType === 'buyer' && (
            <div className="space-y-6">
              {/* Progress */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[11px] font-bold">
                    {step}
                  </span>
                  <span className="font-heading text-slate-900">Buyer Preferences ({step} of 2)</span>
                </div>
                <span className="text-[11px] text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full font-bold">
                  Buyer Profile
                </span>
              </div>

              {step === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="text-left space-y-1">
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                      What are you looking for?
                    </h2>
                    <p className="text-xs text-slate-500">Select all property categories that apply.</p>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      'Residential property',
                      'Commercial property',
                      'Land / Plot',
                      'Rental property',
                      'Other property requirements',
                    ].map((option) => {
                      const isSelected = buyerPropertyTypes.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleItem(buyerPropertyTypes, option, setBuyerPropertyTypes)}
                          className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                            isSelected
                              ? 'bg-blue-50/70 border-blue-500 ring-1 ring-blue-500/20 text-slate-900 font-semibold'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-xs sm:text-sm">{option}</span>
                          <div
                            className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      disabled={buyerPropertyTypes.length === 0}
                      onClick={() => setStep(2)}
                      className="w-full py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 btn-interactive btn-gleam"
                    >
                      <span>Continue to Next Step</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="text-left space-y-1">
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                      What assistance do you need?
                    </h2>
                    <p className="text-xs text-slate-500">
                      Choose where Leadosia can support your property purchase.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      'Find suitable properties.',
                      'Verify seller and ownership details.',
                      'Locate important property documents.',
                      'Get legal assistance.',
                      'Get help throughout the purchase process.',
                    ].map((option) => {
                      const isSelected = buyerAssistance.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleItem(buyerAssistance, option, setBuyerAssistance)}
                          className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                            isSelected
                              ? 'bg-blue-50/70 border-blue-500 ring-1 ring-blue-500/20 text-slate-900 font-semibold'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-xs">{option}</span>
                          <div
                            className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-3 h-3" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Optional Additional Information */}
                  <div className="pt-3 border-t border-slate-100 space-y-3 text-left">
                    <h3 className="text-xs font-bold text-slate-800">
                      Optional Purchase Criteria
                    </h3>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Preferred Location / Micro-market
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. New Town, Salt Lake, South Kolkata"
                        value={buyerLocation}
                        onChange={(e) => setBuyerLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Approximate Budget
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. ₹50L - ₹1 Cr, ₹1.5 Cr+"
                          value={buyerBudget}
                          onChange={(e) => setBuyerBudget(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Expected Timeline
                        </label>
                        <select
                          value={buyerTimeline}
                          onChange={(e) => setBuyerTimeline(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:outline-none"
                        >
                          <option value="Immediately">Immediate (Next 30 days)</option>
                          <option value="Within 3 months">Within 3 months</option>
                          <option value="Within 6 months">Within 6 months</option>
                          <option value="Just exploring">Just exploring market</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-3 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={handleCompleteBuyerOnboarding}
                      className="flex-1 py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 btn-interactive btn-gleam"
                    >
                      {isSaving ? (
                        <span>Saving Preferences...</span>
                      ) : (
                        <>
                          <span>Complete Onboarding &amp; Go to Dashboard</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SELLER JOURNEY */}
          {accountType === 'seller' && (
            <div className="space-y-6">
              {/* Progress */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[11px] font-bold">
                    {step}
                  </span>
                  <span className="font-heading text-slate-900">Seller Preferences ({step} of 2)</span>
                </div>
                <span className="text-[11px] text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full font-bold">
                  Seller Profile
                </span>
              </div>

              {step === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="text-left space-y-1">
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                      What would you like to list?
                    </h2>
                    <p className="text-xs text-slate-500">Choose all property categories you plan to sell.</p>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      'Residential property.',
                      'Commercial property.',
                      'Land / Plot.',
                      'Multiple properties.',
                    ].map((option) => {
                      const isSelected = sellerPropertyTypes.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleItem(sellerPropertyTypes, option, setSellerPropertyTypes)}
                          className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                            isSelected
                              ? 'bg-blue-50/70 border-blue-500 ring-1 ring-blue-500/20 text-slate-900 font-semibold'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="text-xs sm:text-sm">{option}</span>
                          <div
                            className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-blue-600 border-blue-600 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      disabled={sellerPropertyTypes.length === 0}
                      onClick={() => setStep(2)}
                      className="w-full py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 btn-interactive btn-gleam"
                    >
                      <span>Continue to Next Step</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="text-left space-y-1">
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                      When do you plan to sell?
                    </h2>
                    <p className="text-xs text-slate-500">Select your intended selling timeframe.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      'Immediately.',
                      'Within 30 days.',
                      'Within 3 months.',
                      'Within 6 months.',
                      'Just exploring.',
                    ].map((timeline) => (
                      <button
                        key={timeline}
                        type="button"
                        onClick={() => setSellerTimeline(timeline)}
                        className={`p-3.5 rounded-2xl border text-left text-xs transition-all ${
                          sellerTimeline === timeline
                            ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {timeline}
                      </button>
                    ))}
                  </div>

                  {/* Optional Assistance Preferences */}
                  <div className="pt-4 border-t border-slate-100 space-y-3 text-left">
                    <h3 className="text-xs font-bold text-slate-800">
                      Optional Assistance Preferences
                    </h3>
                    <p className="text-[11px] text-slate-500">Where would you like Leadosia support?</p>

                    <div className="space-y-2">
                      {[
                        'Property document assistance.',
                        'Seller/ownership verification.',
                        'Legal support.',
                        'Finding potential buyers.',
                        'Property marketing and promotion.',
                      ].map((opt) => {
                        const isSelected = sellerAssistance.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleItem(sellerAssistance, opt, setSellerAssistance)}
                            className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                              isSelected
                                ? 'bg-blue-50/70 border-blue-500 text-slate-900 font-semibold'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <span>{opt}</span>
                            <div
                              className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                                isSelected
                                  ? 'bg-blue-600 border-blue-600 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {isSelected && <CheckCircle2 className="w-3 h-3" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-3 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSaving || !sellerTimeline}
                      onClick={handleCompleteSellerOnboarding}
                      className="flex-1 py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 btn-interactive btn-gleam"
                    >
                      {isSaving ? (
                        <span>Saving Preferences...</span>
                      ) : (
                        <>
                          <span>Complete Onboarding &amp; Go to Dashboard</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* BROKER / PROMOTER JOURNEY */}
          {accountType === 'broker' && (
            <div className="space-y-6">
              {/* Progress */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[11px] font-bold">
                    {step}
                  </span>
                  <span className="font-heading text-slate-900">Partner Details ({step} of 2)</span>
                </div>
                <span className="text-[11px] text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full font-bold">
                  Broker / Promoter
                </span>
              </div>

              {step === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="text-left space-y-1">
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                      Partner Profile &amp; Focus Localities
                    </h2>
                    <p className="text-xs text-slate-500">
                      Tell us about your real estate operations in Kolkata.
                    </p>
                  </div>

                  {/* Broker Type Selection */}
                  <div className="space-y-2 text-left">
                    <label className="text-xs font-bold text-slate-700">Operating Structure</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { id: 'independent', label: 'Independent', desc: 'Solo Consultant / Agent' },
                        { id: 'agency', label: 'Agency / Firm', desc: 'Registered Real Estate Firm' },
                        { id: 'promoter', label: 'Promoter', desc: 'Builder / Developer Representative' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setBrokerType(item.id as any)}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            brokerType === item.id
                              ? 'bg-indigo-50/80 border-indigo-600 text-indigo-950 font-bold shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <div className="text-xs font-bold">{item.label}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{item.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Agency / Company Name if agency or promoter */}
                  {(brokerType === 'agency' || brokerType === 'promoter') && (
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-700">
                        {brokerType === 'agency' ? 'Agency / Firm Name' : 'Company / Promoter Name'}
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Bengal Prime Realty"
                        value={agencyName}
                        onChange={(e) => setAgencyName(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                      />
                    </div>
                  )}

                  {/* RERA Number (Optional) */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700">WB RERA Registration Number</label>
                      <span className="text-[10px] text-slate-400 font-semibold">Optional</span>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. WBRERA/A/KOL/..."
                      value={reraNumber}
                      onChange={(e) => setReraNumber(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>

                  {/* Kolkata Localities Coverage */}
                  <div className="space-y-2 text-left">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700">Primary Localities Handled</label>
                      <span className="text-[10px] text-slate-500">Select all that apply</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'EM Bypass',
                        'New Town',
                        'Rajarhat',
                        'Salt Lake',
                        'Ballygunge',
                        'Alipore',
                        'Behala',
                        'Tollygunge',
                        'Jadavpur',
                        'Garia',
                        'Howrah',
                        'North Kolkata',
                        'South Kolkata',
                      ].map((loc) => {
                        const isSelected = brokerLocalities.includes(loc);
                        return (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => toggleItem(brokerLocalities, loc, setBrokerLocalities)}
                            className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                              isSelected
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {loc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      disabled={brokerLocalities.length === 0}
                      onClick={() => setStep(2)}
                      className="w-full py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 btn-interactive btn-gleam"
                    >
                      <span>Continue to Co-Broking Terms</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200 text-left">
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                      Co-Broking &amp; Listing Agreement
                    </h2>
                    <p className="text-xs text-slate-500">
                      Please review and accept our authorized partner co-broking terms.
                    </p>
                  </div>

                  {loadingAgreement ? (
                    <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                      <span>Loading partner agreement...</span>
                    </div>
                  ) : !approvedBrokerAgreement ? (
                    <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-3">
                      <div className="flex items-center gap-2 font-bold font-heading text-xs">
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span>Agreement Pending Review</span>
                      </div>
                      <p className="text-xs text-amber-800 leading-relaxed">
                        Agreement pending, our team will contact you. The official partner broker agreement is currently undergoing legal review. Partner activation remains blocked until an approved version is published by compliance.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Approved Agreement Content (Sanitized Markdown) */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 max-h-72 overflow-y-auto space-y-2 shadow-inner">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
                          <span className="font-bold text-[11px] uppercase tracking-wider text-indigo-700">
                            Version {approvedBrokerAgreement.version} • Effective {approvedBrokerAgreement.effectiveDate}
                          </span>
                          <span className="text-[10px] text-slate-400">Approved Document</span>
                        </div>
                        <SanitizedMarkdown content={approvedBrokerAgreement.content} />
                      </div>

                      {/* Mandatory Checkbox */}
                      <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50/70 transition-colors cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={brokerAgreementAccepted}
                          onChange={(e) => setBrokerAgreementAccepted(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                        />
                        <span className="text-xs text-slate-700 leading-snug">
                          I have read and agree to the <strong>Leadoosia Co-Broking &amp; Inventory Listing Agreement (Version {approvedBrokerAgreement.version})</strong>. I confirm that all listings submitted will represent genuine resale properties with verifiable seller authorization.
                        </span>
                      </label>
                    </>
                  )}

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-3 rounded-2xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSaving || !approvedBrokerAgreement || !brokerAgreementAccepted}
                      onClick={handleCompleteBrokerOnboarding}
                      className="flex-1 py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed btn-interactive btn-gleam"
                    >
                      {isSaving ? (
                        <span>Saving Partner Profile...</span>
                      ) : !approvedBrokerAgreement ? (
                        <span>Agreement Pending (Team Contacting)</span>
                      ) : (
                        <>
                          <span>Complete Partner Registration</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
