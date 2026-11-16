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
} from 'lucide-react';
import BrandLogo from '@/components/public/BrandLogo';
import { useAuth } from '@/lib/auth/AuthContext';
import { AccountType, BuyerPreferences, SellerPreferences } from '@/types/auth';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setAccountType('buyer')}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-400 text-left transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Home className="w-5 h-5" />
                  </div>
                  <div className="mt-3">
                    <h3 className="text-sm font-bold text-slate-900">I&apos;m a Buyer</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Discover properties and find the right property for your needs.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType('seller')}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-400 text-left transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="mt-3">
                    <h3 className="text-sm font-bold text-slate-900">I&apos;m a Seller</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      List your property and connect with potential buyers.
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
        </div>
      </div>
    </div>
  );
}
