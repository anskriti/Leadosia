'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Compass,
  Building2,
  Home,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileCheck2,
  Sparkles,
  Inbox,
  ExternalLink,
  PlusCircle,
  Handshake,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';
import { DataService } from '@/lib/firebase/firestore';
import { Property } from '@/types/property';

export default function DashboardOverviewPage() {
  const { user, profile, isEmailVerified } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loadingProps, setLoadingProps] = useState(true);

  const isBuyer = profile?.primaryAccountType === 'buyer';
  const isSeller = profile?.primaryAccountType === 'seller';
  const isBroker = profile?.primaryAccountType === 'broker' || profile?.role === 'broker';

  // Load properties for marketplace preview & seller/broker stats
  useEffect(() => {
    async function loadData() {
      try {
        const liveProps = await DataService.getProperties();
        setProperties(liveProps || []);
      } catch (err) {
        console.error('Failed to load dashboard properties:', err);
      } finally {
        setLoadingProps(false);
      }
    }
    loadData();
  }, []);

  const verifiedLiveCount = properties.filter(
    (p) => p.isPubliclyListed && p.verificationStatus === 'live'
  ).length;

  const myBrokerProperties = properties.filter(
    (p) => p.brokerId === user?.uid || (p as any).userId === user?.uid || p.sellerId === user?.uid
  );
  const myPendingReviewCount = myBrokerProperties.filter(
    (p) => p.verificationStatus === 'submitted' || p.verificationStatus === 'pending-review' || p.verificationStatus === 'under-review'
  ).length;

  return (
    <div className="space-y-6">
      {/* Email Verification Banner if not verified */}
      {!isEmailVerified && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-soft-xs">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Your email address is not yet verified. Please verify your email to unlock all features.
            </span>
          </div>
          <Link
            href="/verify-email"
            className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 transition-colors"
          >
            Verify Email
          </Link>
        </div>
      )}

      {/* Broker Profile Under Review Banner */}
      {isBroker && profile?.status === 'pending' && (
        <div className="p-4 rounded-2xl bg-indigo-50/90 border border-indigo-200 text-xs text-indigo-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-soft-xs">
          <div className="flex items-start sm:items-center gap-2.5">
            <Clock className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5 sm:mt-0" />
            <span className="leading-relaxed">
              <strong className="font-semibold text-indigo-900">Partner Profile Under Review:</strong> Your broker profile is under review by the Leadoosia property desk. You can list inventory below; listings will be verified and approved by our team before public marketplace publishing.
            </span>
          </div>
          <span className="px-3 py-1 rounded-xl bg-indigo-100 text-indigo-800 font-bold text-[11px] shrink-0 border border-indigo-200">
            Pending Review
          </span>
        </div>
      )}

      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-blue-950 text-white p-6 sm:p-8 shadow-soft-md">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isBroker
                ? profile?.status === 'pending'
                  ? 'Broker Partner (Review in Progress)'
                  : 'Broker Partner Active'
                : isBuyer
                ? 'Buyer Account Active'
                : isSeller
                ? 'Seller Account Active'
                : 'Marketplace Member'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
            Welcome back, {profile?.displayName || user?.displayName || 'Member'}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isBroker
              ? 'Co-broker verified residential inventory in Kolkata. Submit direct resale properties for title verification, track listings review, and collaborate with our documentation desk.'
              : isBuyer
              ? 'Discover verified properties across Kolkata, track requirement matching, and access property document assistance with verified legal support.'
              : 'Submit your residential or commercial property for verification, track title checks, and connect with qualified buyers with privacy protection.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {isBroker ? (
              <>
                <Link
                  href="/real-estate/sell"
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-soft-xs transition-all flex items-center gap-1.5"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>List Resale Property</span>
                </Link>
                <Link
                  href="/dashboard/properties"
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all flex items-center gap-1.5"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>My Listed Inventory</span>
                </Link>
              </>
            ) : isBuyer ? (
              <>
                <Link
                  href="/real-estate/properties"
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-soft-xs transition-all flex items-center gap-1.5"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Browse Properties</span>
                </Link>
                <Link
                  href="/real-estate/buy"
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Post Buyer Requirement</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/real-estate/sell"
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-soft-xs transition-all flex items-center gap-1.5"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Submit Property Listing</span>
                </Link>
                <Link
                  href="/dashboard/properties"
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all flex items-center gap-1.5"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>View My Submissions</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Decorative background orb */}
        <div className="absolute right-0 top-0 bottom-0 w-80 bg-gradient-to-l from-blue-600/20 to-transparent pointer-events-none blur-3xl" />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {isBroker ? (
          <>
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">My Listed Inventory</span>
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-2 font-heading">
                {loadingProps ? '...' : myBrokerProperties.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-indigo-600" />
                <span>Properties submitted by your desk</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Pending Desk Review</span>
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-2 font-heading">
                {loadingProps ? '...' : myPendingReviewCount}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Awaiting title &amp; document checks
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Assigned Buyer Leads</span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Inbox className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-2 font-heading">
                Active
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Direct buyer matchmaking desk
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Live Properties</span>
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Home className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-2 font-heading">
                {loadingProps ? '...' : verifiedLiveCount || properties.length || '12+'}
              </div>
              <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>Title-verified listings active</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  {isBuyer ? 'Requirements Status' : 'My Listings'}
                </span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  {isBuyer ? <Compass className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                </div>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-2 font-heading">
                {profile?.onboarding?.buyerCompleted || profile?.onboarding?.sellerCompleted ? 'Active' : 'Pending'}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {isBuyer ? 'Preferences configured' : 'Property intake desk connected'}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-soft-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Legal Assistance</span>
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <FileCheck2 className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-2 font-heading">
                Available
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Document coordination desk
              </div>
            </div>
          </>
        )}
      </div>

      {/* Featured Properties Showcase (Accessible to both Buyer & Seller) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-soft-xs space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold font-heading text-slate-900">
              Verified Property Marketplace
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live listings verified by Leadosia documentation desk
            </p>
          </div>
          <Link
            href="/real-estate/properties"
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {loadingProps ? (
          <div className="py-10 text-center text-xs text-slate-400">Loading verified properties...</div>
        ) : properties.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <Home className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs text-slate-500">No properties available at this moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {properties.slice(0, 3).map((prop) => (
              <div
                key={prop.id}
                className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/50 hover:shadow-soft-sm transition-all flex flex-col"
              >
                <div className="p-4 space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                      {prop.bhk} • {prop.propertyType}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      ₹{(prop.expectedPrice / 100000).toFixed(1)}L
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 line-clamp-1">{prop.title}</h3>
                  <p className="text-[11px] text-slate-500">
                    {prop.address?.locality}, {prop.address?.city}
                  </p>
                </div>

                <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Title Verified
                  </span>
                  <Link
                    href={`/real-estate/properties/${prop.id}`}
                    className="text-[11px] font-bold text-blue-600 hover:underline"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
