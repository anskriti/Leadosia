'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Compass,
  CheckCircle2,
  PlusCircle,
  ArrowRight,
  ShieldCheck,
  Edit3,
  MapPin,
  Clock,
  DollarSign,
  FileCheck2,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';
import { BuyerPreferences } from '@/types/auth';

export default function DashboardRequirementsPage() {
  const { profile, user, updateProfileData } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [location, setLocation] = useState(profile?.buyerPreferences?.preferredLocation || '');
  const [budget, setBudget] = useState(profile?.buyerPreferences?.approximateBudget || '');
  const [timeline, setTimeline] = useState(profile?.buyerPreferences?.purchaseTimeline || 'Within 3 months');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const updatedPrefs: BuyerPreferences = {
        propertyTypes: profile?.buyerPreferences?.propertyTypes || ['Residential property'],
        assistanceNeeded: profile?.buyerPreferences?.assistanceNeeded || ['Find suitable properties.'],
        preferredLocation: location.trim() || undefined,
        approximateBudget: budget.trim() || undefined,
        purchaseTimeline: timeline || undefined,
        updatedAt: new Date().toISOString(),
      };
      await updateProfileData({ buyerPreferences: updatedPrefs });
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update buyer preferences:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
            My Buyer Requirements
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your property discovery criteria and assistance preferences
          </p>
        </div>

        <Link
          href="/real-estate/buy"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Submit Detailed Requirement</span>
        </Link>
      </div>

      {/* Current Onboarding Preferences Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-soft-xs space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-heading text-slate-900">
                Property Search Preferences
              </h2>
              <p className="text-xs text-slate-500">Configured during your buyer onboarding</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel' : 'Edit Preferences'}</span>
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4 pt-2 border-t border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Preferred Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. New Town, Salt Lake"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Approximate Budget
                </label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. ₹60L - ₹1.2 Cr"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Purchase Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                >
                  <option value="Immediately">Immediate (Next 30 days)</option>
                  <option value="Within 3 months">Within 3 months</option>
                  <option value="Within 6 months">Within 6 months</option>
                  <option value="Just exploring">Just exploring market</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors"
              >
                {isSaving ? 'Saving...' : 'Save Preferences'}
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>Preferred Location</span>
              </div>
              <div className="text-xs font-bold text-slate-900">
                {profile?.buyerPreferences?.preferredLocation || 'Not specified'}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                <span>Approximate Budget</span>
              </div>
              <div className="text-xs font-bold text-slate-900">
                {profile?.buyerPreferences?.approximateBudget || 'Flexible'}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5 text-indigo-600" />
                <span>Target Timeline</span>
              </div>
              <div className="text-xs font-bold text-slate-900">
                {profile?.buyerPreferences?.purchaseTimeline || 'Within 3 months'}
              </div>
            </div>
          </div>
        )}

        {/* Selected Assistance Categories */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h3 className="text-xs font-bold text-slate-900">Assistance Requested</h3>
          <div className="flex flex-wrap gap-2">
            {(profile?.buyerPreferences?.assistanceNeeded?.length
              ? profile.buyerPreferences.assistanceNeeded
              : [
                  'Find suitable properties.',
                  'Verify seller and ownership details.',
                  'Locate important property documents.',
                ]
            ).map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-800 text-xs font-medium"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
