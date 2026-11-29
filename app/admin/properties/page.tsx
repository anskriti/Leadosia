'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Home,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  Building2,
  X,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ShieldCheck,
  DollarSign,
  Tag,
  AlertCircle,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Property, PropertyVerificationStatus } from '@/types/property';
import { Seller } from '@/types/seller';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminPropertiesPage() {
  const { adminUser } = useAdminAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Selected property for inspector modal
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [verificationRemarks, setVerificationRemarks] = useState('');
  const [badgeState, setBadgeState] = useState<{
    sellerConfirmed: boolean;
    documentsSeen: boolean;
    visitedByLeadoosia: boolean;
  }>({
    sellerConfirmed: false,
    documentsSeen: false,
    visitedByLeadoosia: false,
  });
  const [badgeSaving, setBadgeSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [propsData, sellersData] = await Promise.all([
        DataService.getProperties(),
        DataService.getSellers(),
      ]);
      setProperties(propsData);
      setSellers(sellersData);
    } catch (err) {
      console.error('Failed to load admin properties:', err);
    } finally {
      setLoading(false);
    }
  }

  const getSellerForProperty = (sellerId?: string) => {
    if (!sellerId) return null;
    return sellers.find((s) => s.id === sellerId) || null;
  };

  const handleSelectProperty = (prop: Property) => {
    setSelectedProperty(prop);
    setVerificationRemarks(prop.verificationNotes || '');
    setBadgeState({
      sellerConfirmed: !!prop.sellerConfirmed,
      documentsSeen: !!prop.documentsSeen,
      visitedByLeadoosia: !!prop.visitedByLeadoosia,
    });
  };

  const handleSaveBadges = async () => {
    if (!selectedProperty) return;
    setBadgeSaving(true);
    try {
      await DataService.updateProperty(selectedProperty.id, {
        sellerConfirmed: badgeState.sellerConfirmed,
        documentsSeen: badgeState.documentsSeen,
        visitedByLeadoosia: badgeState.visitedByLeadoosia,
      });
      const updated: Property = {
        ...selectedProperty,
        sellerConfirmed: badgeState.sellerConfirmed,
        documentsSeen: badgeState.documentsSeen,
        visitedByLeadoosia: badgeState.visitedByLeadoosia,
      };
      setSelectedProperty(updated);
      await loadData();
    } catch (err: any) {
      alert(`Failed to save badges: ${err?.message || 'Unknown error'}`);
    } finally {
      setBadgeSaving(false);
    }
  };

  const handlePublishLive = async () => {
    if (!selectedProperty) return;
    setStatusUpdating(true);
    try {
      await DataService.updatePropertyVerification(
        selectedProperty.id,
        'live',
        adminUser?.name || 'Authorized Admin',
        verificationRemarks || 'Approved and published live by staff'
      );
      await DataService.updateProperty(selectedProperty.id, {
        sellerConfirmed: badgeState.sellerConfirmed,
        documentsSeen: badgeState.documentsSeen,
        visitedByLeadoosia: badgeState.visitedByLeadoosia,
      });
      const updated: Property = {
        ...selectedProperty,
        verificationStatus: 'live' as PropertyVerificationStatus,
        isPubliclyListed: true,
        sellerConfirmed: badgeState.sellerConfirmed,
        documentsSeen: badgeState.documentsSeen,
        visitedByLeadoosia: badgeState.visitedByLeadoosia,
      };
      setSelectedProperty(updated);
      await loadData();
    } catch (err: any) {
      alert(`Failed to publish live: ${err?.message || 'Unknown error'}`);
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleSendToPendingReview = async () => {
    if (!selectedProperty) return;
    setStatusUpdating(true);
    try {
      await DataService.updatePropertyVerification(
        selectedProperty.id,
        'under-review',
        adminUser?.name || 'Authorized Admin',
        verificationRemarks || 'Moved to pending review by staff'
      );
      const updated: Property = {
        ...selectedProperty,
        verificationStatus: 'under-review' as PropertyVerificationStatus,
        isPubliclyListed: false,
      };
      setSelectedProperty(updated);
      await loadData();
    } catch (err: any) {
      alert(`Failed to update status: ${err?.message || 'Unknown error'}`);
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleRefreshAvailability = async () => {
    if (!selectedProperty) return;
    try {
      const nowIso = await DataService.confirmPropertyAvailability(selectedProperty.id);
      setSelectedProperty({ ...selectedProperty, lastConfirmedAt: nowIso });
      await loadData();
    } catch (err: any) {
      alert(`Failed to confirm availability: ${err?.message || 'Unknown error'}`);
    }
  };

  const handleUpdateStatus = async (newStatus: PropertyVerificationStatus) => {
    if (!selectedProperty) return;
    setStatusUpdating(true);
    try {
      await DataService.updatePropertyVerification(
        selectedProperty.id,
        newStatus,
        adminUser?.name || 'Authorized Admin',
        verificationRemarks || undefined
      );

      const updated = {
        ...selectedProperty,
        verificationStatus: newStatus,
        verificationNotes: verificationRemarks || selectedProperty.verificationNotes,
      };
      setSelectedProperty(updated);
      await loadData();
    } catch (err: any) {
      alert(`Could not update verification status: ${err?.message || 'Unknown error'}`);
    } finally {
      setStatusUpdating(false);
    }
  };

  const filteredProperties = properties.filter((p) => {
    if (statusFilter !== 'all' && p.verificationStatus !== statusFilter) return false;
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
    if (!search) return true;

    const term = search.toLowerCase();
    const seller = getSellerForProperty(p.sellerId);
    return (
      p.id.toLowerCase().includes(term) ||
      p.title.toLowerCase().includes(term) ||
      p.address.locality.toLowerCase().includes(term) ||
      p.address.city.toLowerCase().includes(term) ||
      p.bhk.toLowerCase().includes(term) ||
      (seller && seller.name.toLowerCase().includes(term))
    );
  });

  const submittedCount = properties.filter((p) => p.verificationStatus === 'submitted').length;
  const underReviewCount = properties.filter(
    (p) => ['under-review', 'verification-in-progress', 'documents-pending'].includes(p.verificationStatus)
  ).length;
  const verifiedCount = properties.filter(
    (p) => ['verified', 'approved-for-marketing', 'live', 'matched'].includes(p.verificationStatus)
  ).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Home className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Property Supply & Verification Queue
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Review submitted resale properties, audit legal document checklists, and manage verification lifecycles.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/real-estate/sell"
            target="_blank"
            className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold font-heading transition-colors"
          >
            Open Seller Intake Form →
          </Link>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              New Submissions
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
            {submittedCount}
          </div>
          <span className="text-[11px] text-slate-500">Awaiting initial admin inspection</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              In Verification Review
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
            {underReviewCount}
          </div>
          <span className="text-[11px] text-slate-500">Document checking & verification calls</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              Verified / Marketable
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
            {verifiedCount}
          </div>
          <span className="text-[11px] text-slate-500">Eligible for buyer demand matching</span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ID, title, locality, seller..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-blue-500 bg-white"
          >
            <option value="all">All Verification Statuses</option>
            <option value="submitted">Submitted (New)</option>
            <option value="under-review">Under Review</option>
            <option value="documents-pending">Documents Pending</option>
            <option value="verification-in-progress">Verification In Progress</option>
            <option value="verified">Verified</option>
            <option value="approved-for-marketing">Approved for Marketing</option>
            <option value="live">Live</option>
            <option value="matched">Matched</option>
            <option value="sold">Sold</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Properties Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span>Loading properties queue...</span>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Home className="w-8 h-8 text-slate-300 mx-auto" />
            <h4 className="text-sm font-bold text-slate-700 font-heading">
              No Properties Found
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No properties match the current search or status filter. Submissions from the &quot;Sell My Property&quot; page will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-heading">
                <tr>
                  <th className="py-3 px-4">Property</th>
                  <th className="py-3 px-4">Config & Area</th>
                  <th className="py-3 px-4">Expected Price</th>
                  <th className="py-3 px-4">Associated Seller</th>
                  <th className="py-3 px-4">Exclusivity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProperties.map((prop) => {
                  const seller = getSellerForProperty(prop.sellerId);
                  return (
                    <tr
                      key={prop.id}
                      className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                      onClick={() => handleSelectProperty(prop)}
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                          {prop.title}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono">{prop.id}</span>
                          <span>•</span>
                          <span>{prop.address.locality}, {prop.address.city}</span>
                        </div>
                        {/* Real Badges & Publication Indicators */}
                        <div className="flex flex-wrap items-center gap-1 mt-1.5">
                          {prop.isPubliclyListed ? (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Public Live
                            </span>
                          ) : (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-500">
                              Unlisted
                            </span>
                          )}
                          {prop.sellerConfirmed && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                              ✓ Seller Confirmed
                            </span>
                          )}
                          {prop.documentsSeen && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-100 text-blue-800">
                              ✓ Docs Seen
                            </span>
                          )}
                          {prop.visitedByLeadoosia && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-purple-100 text-purple-800">
                              ✓ Visited
                            </span>
                          )}
                          {prop.lastConfirmedAt && (
                            <span className="text-[9px] text-slate-400 ml-1">
                              Avail: {new Date(prop.lastConfirmedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-medium text-slate-700">
                        <div>{prop.bhk} • {prop.areaSqFt} Sq Ft</div>
                        <div className="text-[11px] text-slate-400">Floor {prop.floor} • {prop.furnishing}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-mono font-bold text-emerald-700">
                          ₹{prop.expectedPrice.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[11px] text-slate-400">{prop.possession}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        {seller ? (
                          <div>
                            <span className="font-semibold text-slate-800 block">{seller.name}</span>
                            <span className="text-[11px] text-slate-400">{seller.relationshipToProperty}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Unassigned</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            prop.exclusivity?.isExclusive
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {prop.exclusivity?.preference || (prop.exclusivity?.isExclusive ? 'Exclusive' : 'Non-Exclusive')}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            prop.verificationStatus === 'submitted'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : prop.verificationStatus === 'verified'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : prop.verificationStatus === 'approved-for-marketing' || prop.verificationStatus === 'live'
                              ? 'bg-blue-50 text-blue-800 border border-blue-200'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          <span>{prop.verificationStatus.replace(/-/g, ' ')}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-[11px] font-bold transition-all shadow-2xs"
                        >
                          Inspect Dossier
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ================= PROPERTY INSPECTION DOSSIER MODAL ================= */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 block font-heading">
                  Property Verification Dossier
                </span>
                <h3 className="text-lg font-bold font-heading text-slate-900 mt-0.5">
                  {selectedProperty.title}
                </h3>
                <span className="font-mono text-xs text-slate-400">{selectedProperty.id}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProperty(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Fast Action Approval & Publication Bar */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block font-heading">
                  Platform Publication State
                </span>
                <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                  <span>Current:</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    selectedProperty.isPubliclyListed
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {selectedProperty.isPubliclyListed ? 'Publicly Listed (Live)' : 'Unlisted (Hidden from Public)'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  disabled={statusUpdating}
                  onClick={handleSendToPendingReview}
                  className="flex-1 sm:flex-none px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all disabled:opacity-50"
                >
                  Set to Review
                </button>
                <button
                  type="button"
                  disabled={statusUpdating}
                  onClick={handlePublishLive}
                  className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-soft-sm transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve &amp; Publish Live</span>
                </button>
              </div>
            </div>

            {/* Real Badges (Staff-Controlled Only) */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block font-heading">
                    Real Trust Badges (Staff-Controlled)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Badges render on public cards only when genuine verified evidence exists.
                  </span>
                </div>
                <button
                  type="button"
                  disabled={badgeSaving}
                  onClick={handleSaveBadges}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all disabled:opacity-50"
                >
                  {badgeSaving ? 'Saving...' : 'Save Badges'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {/* 1. Seller Confirmed */}
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={badgeState.sellerConfirmed}
                    onChange={(e) => setBadgeState((prev) => ({ ...prev, sellerConfirmed: e.target.checked }))}
                    className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Seller Confirmed</span>
                    <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">
                      Direct telephone or in-person verification with property owner.
                    </span>
                  </div>
                </label>

                {/* 2. Documents Seen */}
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 hover:border-blue-300 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={badgeState.documentsSeen}
                    onChange={(e) => setBadgeState((prev) => ({ ...prev, documentsSeen: e.target.checked }))}
                    className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Documents Seen</span>
                    <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">
                      Deeds, property tax receipts, or sanction plans inspected by team.
                    </span>
                  </div>
                </label>

                {/* 3. Visited by Leadoosia */}
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 hover:border-purple-300 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={badgeState.visitedByLeadoosia}
                    onChange={(e) => setBadgeState((prev) => ({ ...prev, visitedByLeadoosia: e.target.checked }))}
                    className="mt-0.5 rounded text-purple-600 focus:ring-purple-500"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Visited by Leadoosia</span>
                    <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">
                      Physical on-site inspection conducted by authorized personnel.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Availability Tracking & Freshness Panel */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block font-heading">
                  Availability Confirmation Status
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {selectedProperty.lastConfirmedAt
                    ? `Last confirmed on ${new Date(selectedProperty.lastConfirmedAt).toLocaleString('en-IN')}`
                    : 'No confirmation date recorded yet'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleRefreshAvailability}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all"
              >
                Re-confirm Availability Now
              </button>
            </div>

            {/* Verification Status Control Panel */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 font-heading">
                  Detailed Verification Lifecycle Status
                </span>
                <span className="text-xs text-slate-500">
                  Current: <strong className="uppercase">{selectedProperty.verificationStatus}</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={selectedProperty.verificationStatus}
                  onChange={(e) => handleUpdateStatus(e.target.value as PropertyVerificationStatus)}
                  disabled={statusUpdating}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="submitted">1. Submitted (Pending Initial Review)</option>
                  <option value="under-review">2. Under Review (Desk Review)</option>
                  <option value="documents-pending">3. Documents Pending (Waiting for Seller)</option>
                  <option value="verification-in-progress">4. Verification In Progress</option>
                  <option value="verified">5. Verified (Authorized Audit Passed)</option>
                  <option value="approved-for-marketing">6. Approved for Marketing</option>
                  <option value="live">7. Live on Platform</option>
                  <option value="matched">8. Matched with Buyer</option>
                  <option value="site-visit">9. Site Visit Facilitated</option>
                  <option value="negotiation">10. In Negotiation</option>
                  <option value="sold">11. Sold / Closed</option>
                  <option value="rejected">12. Rejected</option>
                  <option value="expired">13. Expired</option>
                </select>

                <input
                  type="text"
                  value={verificationRemarks}
                  onChange={(e) => setVerificationRemarks(e.target.value)}
                  placeholder="Internal audit remarks / next step..."
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-blue-500 bg-white"
                />
              </div>
            </div>

            {/* Seller Contact & Authorization Card (Internal Staff Only) */}
            {(() => {
              const seller = getSellerForProperty(selectedProperty.sellerId);
              return (
                <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-900 font-heading">
                      Seller Confidential Profile (Internal Staff Only)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                      Restricted View
                    </span>
                  </div>

                  {seller ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Seller Name:</span>
                        <strong className="text-slate-900">{seller.name}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Mobile:</span>
                        <a href={`tel:${seller.phone}`} className="text-blue-700 font-bold hover:underline">
                          {seller.phone}
                        </a>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Email:</span>
                        <a href={`mailto:${seller.email}`} className="text-blue-700 font-semibold hover:underline">
                          {seller.email}
                        </a>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Relationship:</span>
                        <span className="font-semibold text-slate-800">{seller.relationshipToProperty}</span>
                        {seller.relationshipExplanation && (
                          <p className="text-[11px] text-slate-500 italic mt-0.5">
                            Note: {seller.relationshipExplanation}
                          </p>
                        )}
                      </div>
                      <div>
                        <span className="text-slate-500 block">Other Broker:</span>
                        <span className="font-semibold text-slate-800">
                          {seller.workingWithOtherBroker ? 'Yes (Working with broker)' : 'No (Direct exclusive)'}
                        </span>
                        {seller.otherBrokerReason && (
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Reason: {seller.otherBrokerReason}
                          </p>
                        )}
                      </div>
                      <div>
                        <span className="text-slate-500 block">Phone Verification:</span>
                        <span className="text-slate-700">
                          {seller.verificationStatus === 'phone_verified' ? 'Verified by Staff Call' : 'Pending Verification Call'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">No seller profile linked to this property.</p>
                  )}
                </div>
              );
            })()}

            {/* Property Physical Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Property Type</span>
                <span className="font-bold text-slate-800">{selectedProperty.propertyType}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Configuration</span>
                <span className="font-bold text-slate-800">{selectedProperty.bhk}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Built-up Area</span>
                <span className="font-bold text-slate-800">{selectedProperty.areaSqFt} Sq Ft</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Floor</span>
                <span className="font-bold text-slate-800">
                  {selectedProperty.floor} of {selectedProperty.totalFloors || 'N/A'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Expected Price</span>
                <span className="font-bold text-emerald-700 font-mono">
                  ₹{selectedProperty.expectedPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Possession</span>
                <span className="font-bold text-slate-800">{selectedProperty.possession}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Ownership</span>
                <span className="font-bold text-slate-800">{selectedProperty.ownership}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Loan Status</span>
                <span className="font-bold text-slate-800">{selectedProperty.loanStatus}</span>
              </div>
            </div>

            {/* Address (Internal) */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <span className="font-bold text-slate-700 block font-heading">
                Confidential Property Address (Internal Audit)
              </span>
              <p className="text-slate-800 font-medium">{selectedProperty.address.fullAddress}</p>
              <p className="text-slate-500 text-[11px]">
                {selectedProperty.address.locality}, {selectedProperty.address.city}, {selectedProperty.address.state} — Pincode: {selectedProperty.address.pincode}
              </p>
            </div>

            {/* Document Checklist Specified by Seller */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block font-heading">
                Available Document Records (Seller Claimed)
              </span>
              {(selectedProperty.documents || []).length === 0 ? (
                <p className="text-xs text-slate-500 italic">No document checklist items indicated.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedProperty.documents.map((docItem) => (
                    <div
                      key={docItem.id}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between"
                    >
                      <span className="text-slate-800 font-medium">{docItem.label}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        {docItem.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Video Link */}
            {selectedProperty.videoUrl && (
              <div className="text-xs text-slate-700">
                <span className="font-bold block mb-1">Property Video:</span>
                <a
                  href={selectedProperty.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-1 font-mono"
                >
                  <span>{selectedProperty.videoUrl}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
