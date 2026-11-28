'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  PlusCircle,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileCheck2,
  Shield,
  Eye,
  ArrowRight,
  Info,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';
import { DataService } from '@/lib/firebase/firestore';
import { Property, PropertyVerificationStatus } from '@/types/property';

export default function DashboardPropertiesPage() {
  const { user, profile } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  const isBroker = profile?.primaryAccountType === 'broker' || profile?.role === 'broker';

  useEffect(() => {
    async function loadSellerProperties() {
      if (!user) return;
      try {
        // Query properties matching this seller or broker
        const all = await DataService.getProperties();
        const userProperties = all.filter(
          (p) => p.sellerId === user.uid || (p as any).userId === user.uid || p.brokerId === user.uid
        );
        setProperties(userProperties);
      } catch (err) {
        console.error('Error fetching seller properties:', err);
      } finally {
        setLoading(false);
      }
    }

    loadSellerProperties();
  }, [user]);

  const handleConfirmAvailability = async (propId: string) => {
    setConfirmingId(propId);
    try {
      const confirmedDate = await DataService.confirmPropertyAvailability(propId);
      setProperties((prev) =>
        prev.map((p) => (p.id === propId ? { ...p, lastConfirmedAt: confirmedDate } : p))
      );
    } catch (err: any) {
      alert(`Could not confirm availability: ${err?.message || 'Permission denied'}`);
    } finally {
      setConfirmingId(null);
    }
  };

  const getStatusBadge = (status: PropertyVerificationStatus) => {
    switch (status) {
      case 'live':
      case 'approved-for-marketing':
        return {
          label: 'Approved & Live',
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: CheckCircle2,
        };
      case 'verified':
        return {
          label: 'Documents Verified',
          bg: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: FileCheck2,
        };
      case 'under-review':
      case 'verification-in-progress':
        return {
          label: 'Under Verification',
          bg: 'bg-amber-50 text-amber-700 border-amber-200',
          icon: Clock,
        };
      case 'documents-pending':
        return {
          label: 'Documents Pending',
          bg: 'bg-orange-50 text-orange-700 border-orange-200',
          icon: Info,
        };
      case 'rejected':
        return {
          label: 'Changes Requested / Rejected',
          bg: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: AlertCircle,
        };
      case 'submitted':
      default:
        return {
          label: 'Pending Review',
          bg: 'bg-slate-100 text-slate-700 border-slate-200',
          icon: Clock,
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
            {isBroker ? 'My Listed Inventory' : 'My Property Submissions'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isBroker
              ? 'Manage your resale property portfolio, tracking desk verification and marketplace publishing'
              : 'Track verification lifecycle, document checks, and marketplace publishing status'}
          </p>
        </div>

        <Link
          href="/real-estate/sell"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isBroker ? 'List Resale Property' : 'Submit New Property'}</span>
        </Link>
      </div>

      {/* Verification Lifecycle Explainer Banner */}
      <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 text-xs text-slate-600 space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <Shield className="w-4 h-4 text-blue-600" />
          <span>Verification &amp; Marketplace Publishing Process</span>
        </div>
        <p className="leading-relaxed">
          New property submissions are held under administrative review (<span className="font-semibold text-slate-800">Pending Review</span>) by default. Leadosia&apos;s property desk verifies ownership papers and title details before approving properties for live public marketplace discovery.
        </p>
      </div>

      {/* Submissions List */}
      {loading ? (
        <div className="py-12 text-center text-xs text-slate-500">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Loading your property submissions...
        </div>
      ) : properties.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Building2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold font-heading text-slate-900">
              {isBroker ? 'No Listed Inventory Yet' : 'No Property Submissions Yet'}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {isBroker
                ? 'List direct resale properties to initiate Leadosia documentation review and buyer matchmaking.'
                : 'Ready to sell? Submit your property details and documents to initiate official title verification.'}
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/real-estate/sell"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isBroker ? 'List Resale Property' : 'Submit Your Property'}</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {properties.map((prop) => {
            const badge = getStatusBadge(prop.verificationStatus);
            const Icon = badge.icon;
            return (
              <div
                key={prop.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-soft-xs hover:border-slate-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${badge.bg}`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{badge.label}</span>
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500 font-medium">{prop.propertyType}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">{prop.title}</h3>

                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-3">
                    <span>
                      {prop.address?.locality}, {prop.address?.city}
                    </span>
                    <span>•</span>
                    <span>Expected Price: ₹{(prop.expectedPrice / 100000).toFixed(1)} Lakhs</span>
                    <span>•</span>
                    <span>{prop.bhk}</span>
                  </div>

                  {prop.lastConfirmedAt && (
                    <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1.5 mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>
                        Last confirmed available:{' '}
                        {new Date(prop.lastConfirmedAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  )}

                  {prop.verificationNotes && (
                    <div className="mt-2 text-[11px] text-amber-700 bg-amber-50 p-2 rounded-xl border border-amber-200">
                      <strong>Desk Notes: </strong>
                      {prop.verificationNotes}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    disabled={confirmingId === prop.id}
                    onClick={() => handleConfirmAvailability(prop.id)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    {confirmingId === prop.id ? (
                      <>
                        <div className="w-3 h-3 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                        <span>Updating...</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Confirm Still Available</span>
                      </>
                    )}
                  </button>

                  <Link
                    href={`/real-estate/properties/${prop.id}`}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Listing</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
