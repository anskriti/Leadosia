'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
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
  ShieldCheck,
  ShieldAlert,
  AlertCircle,
  Home,
  UserCheck,
  FileText,
  Calendar,
  ExternalLink,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Seller, SellerVerificationStatus } from '@/types/seller';
import { Property } from '@/types/property';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminSellersPage() {
  const { adminUser } = useAdminAuth();
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [relationshipFilter, setRelationshipFilter] = useState('all');

  // Selected seller for detailed view
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [sellersData, propertiesData] = await Promise.all([
        DataService.getSellers(),
        DataService.getProperties(),
      ]);
      setSellers(sellersData);
      setProperties(propertiesData);
    } catch (err) {
      console.error('Failed to load admin sellers:', err);
    } finally {
      setLoading(false);
    }
  }

  const getPropertiesForSeller = (sellerId: string) => {
    return properties.filter((p) => p.sellerId === sellerId);
  };

  const handleUpdateStatus = async (newStatus: SellerVerificationStatus) => {
    if (!selectedSeller) return;
    setStatusUpdating(true);
    try {
      await DataService.updateSeller(selectedSeller.id, {
        verificationStatus: newStatus,
        notes: adminNotes || selectedSeller.notes,
      });

      const updated = {
        ...selectedSeller,
        verificationStatus: newStatus,
        notes: adminNotes || selectedSeller.notes,
      };
      setSelectedSeller(updated);
      await loadData();
    } catch (err: any) {
      alert(`Could not update seller status: ${err?.message || 'Unknown error'}`);
    } finally {
      setStatusUpdating(false);
    }
  };

  const filteredSellers = sellers.filter((s) => {
    if (verificationFilter !== 'all' && s.verificationStatus !== verificationFilter) return false;
    if (relationshipFilter !== 'all' && s.relationshipToProperty !== relationshipFilter) return false;
    if (!search) return true;

    const term = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(term) ||
      s.email.toLowerCase().includes(term) ||
      s.phone.toLowerCase().includes(term) ||
      s.id.toLowerCase().includes(term) ||
      (s.relationshipToProperty && s.relationshipToProperty.toLowerCase().includes(term))
    );
  });

  const getStatusBadge = (status: SellerVerificationStatus) => {
    switch (status) {
      case 'verified':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Verified
          </span>
        );
      case 'phone_verified':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Phone className="w-3 h-3 text-blue-600" />
            Phone Verified
          </span>
        );
      case 'kyc_pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3 text-amber-600" />
            KYC Pending
          </span>
        );
      case 'flagged':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <ShieldAlert className="w-3 h-3 text-rose-600" />
            Flagged
          </span>
        );
      case 'unverified':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            <Clock className="w-3 h-3 text-slate-500" />
            Unverified
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
            <UserCheck className="w-4 h-4" />
            <span>Marketplace Supply Directory</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-heading">
            Verified Sellers & Representatives
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Confidential directory of property owners, power of attorneys, and authorized sellers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/properties"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-soft-sm"
          >
            <Home className="w-3.5 h-3.5 text-blue-600" />
            <span>View All Properties</span>
          </Link>
          <Link
            href="/real-estate/sell"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors shadow-soft-sm"
          >
            <span>Intake Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Total Registered Sellers
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1 font-heading">
            {sellers.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Across all resale submissions</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-amber-600 uppercase tracking-wider">
            Pending Identity Verification
          </div>
          <div className="text-2xl font-bold text-amber-700 mt-1 font-heading">
            {sellers.filter((s) => s.verificationStatus === 'unverified' || s.verificationStatus === 'kyc_pending').length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Require owner phone verification</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider">
            Phone / KYC Verified
          </div>
          <div className="text-2xl font-bold text-emerald-700 mt-1 font-heading">
            {sellers.filter((s) => s.verificationStatus === 'phone_verified' || s.verificationStatus === 'verified').length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Confirmed authenticity</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-wider">
            Active Broker Engagements
          </div>
          <div className="text-2xl font-bold text-blue-700 mt-1 font-heading">
            {sellers.filter((s) => s.workingWithOtherBroker).length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Working with co-agencies</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-soft-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, phone, email, ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-medium">Filter:</span>
          </div>

          <select
            value={verificationFilter}
            onChange={(e) => setVerificationFilter(e.target.value)}
            aria-label="Filter sellers by verification status"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Verifications</option>
            <option value="unverified">Unverified</option>
            <option value="phone_verified">Phone Verified</option>
            <option value="kyc_pending">KYC Pending</option>
            <option value="verified">Fully Verified</option>
            <option value="flagged">Flagged</option>
          </select>

          <select
            value={relationshipFilter}
            onChange={(e) => setRelationshipFilter(e.target.value)}
            aria-label="Filter sellers by relationship to property"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Relationships</option>
            <option value="Owner">Owner</option>
            <option value="POA">Power of Attorney</option>
            <option value="Family Member">Family Member</option>
            <option value="Other Authorized Representative">Other Representative</option>
          </select>
        </div>
      </div>

      {/* Sellers Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-400 text-xs flex flex-col items-center justify-center">
            <div className="w-7 h-7 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-3" />
            <span>Loading confidential seller records...</span>
          </div>
        ) : filteredSellers.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <div className="font-semibold text-slate-600">No sellers match criteria</div>
            <div className="text-[11px] mt-1">Try resetting your filter or search query.</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3 px-4">Seller / Representative</th>
                  <th className="py-3 px-4">Relationship</th>
                  <th className="py-3 px-4">Confidential Contact</th>
                  <th className="py-3 px-4">Verification</th>
                  <th className="py-3 px-4">Linked Properties</th>
                  <th className="py-3 px-4">Broker Status</th>
                  <th className="py-3 px-4">Registered</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSellers.map((seller) => {
                  const linkedProps = getPropertiesForSeller(seller.id);
                  return (
                    <tr key={seller.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-slate-900">
                        <div className="font-bold text-slate-900">{seller.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{seller.id}</div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-600">
                        <span className="inline-block px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-[11px] font-medium text-slate-700">
                          {seller.relationshipToProperty}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-col gap-0.5">
                          <a
                            href={`tel:${seller.phone}`}
                            className="font-medium text-slate-800 hover:text-blue-600 flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3 text-slate-400" />
                            {seller.phone}
                          </a>
                          <a
                            href={`mailto:${seller.email}`}
                            className="text-[11px] text-slate-500 hover:text-blue-600 flex items-center gap-1"
                          >
                            <Mail className="w-3 h-3 text-slate-400" />
                            {seller.email}
                          </a>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        {getStatusBadge(seller.verificationStatus)}
                      </td>

                      <td className="py-3.5 px-4">
                        {linkedProps.length === 0 ? (
                          <span className="text-[11px] text-slate-400 italic">None attached</span>
                        ) : (
                          <div className="flex flex-col gap-1">
                            <span className="font-bold text-slate-800">
                              {linkedProps.length} {linkedProps.length === 1 ? 'property' : 'properties'}
                            </span>
                            <div className="text-[10px] text-slate-500 line-clamp-1">
                              {linkedProps.map((p) => p.title).join(', ')}
                            </div>
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        {seller.workingWithOtherBroker ? (
                          <span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded text-[10px] font-semibold">
                            With Broker
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 rounded text-[10px] font-medium">
                            Solo
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                        {new Date(seller.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedSeller(seller);
                            setAdminNotes(seller.notes || '');
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg text-xs font-medium transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect</span>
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

      {/* Seller Inspection Modal */}
      {selectedSeller && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 font-heading">
                    Seller Profile Audit
                  </h2>
                  <span className="font-mono text-[10px] bg-slate-200/80 px-2 py-0.5 rounded text-slate-700">
                    {selectedSeller.id}
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Restricted view for authorized staff only
                </div>
              </div>

              <button
                onClick={() => setSelectedSeller(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              {/* Identity & Status Overview */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-lg font-bold text-slate-900 font-heading">{selectedSeller.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                    <span>Relationship:</span>
                    <strong className="text-slate-800">{selectedSeller.relationshipToProperty}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Current Status</div>
                    <div>{getStatusBadge(selectedSeller.verificationStatus)}</div>
                  </div>
                </div>
              </div>

              {/* Confidential Contact Details */}
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Confidential Contact Information (Never Public)</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium">Direct Mobile</div>
                    <a
                      href={`tel:${selectedSeller.phone}`}
                      className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1.5 mt-0.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {selectedSeller.phone}
                    </a>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium">Email Address</div>
                    <a
                      href={`mailto:${selectedSeller.email}`}
                      className="text-sm font-semibold text-slate-800 hover:text-blue-600 flex items-center gap-1.5 mt-0.5 truncate"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {selectedSeller.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Relationship Explanation if present */}
              {selectedSeller.relationshipExplanation && (
                <div className="bg-amber-50/70 p-3.5 rounded-xl border border-amber-200 text-xs">
                  <div className="font-bold text-amber-900 mb-0.5">Relationship Authority Notes:</div>
                  <div className="text-amber-800">{selectedSeller.relationshipExplanation}</div>
                </div>
              )}

              {/* Brokerage Engagement Details */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-600">Working with another broker:</span>
                  <span className="font-bold text-slate-900">
                    {selectedSeller.workingWithOtherBroker ? 'Yes' : 'No (Direct with Leadosia)'}
                  </span>
                </div>
                {selectedSeller.otherBrokerReason && (
                  <div className="pt-2 border-t border-slate-200 text-slate-600">
                    <span className="font-semibold text-slate-700">Reason for contacting Leadosia:</span>
                    <p className="mt-0.5 text-slate-600 italic">"{selectedSeller.otherBrokerReason}"</p>
                  </div>
                )}
              </div>

              {/* Linked Properties */}
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5 text-blue-600" />
                  <span>Linked Properties ({getPropertiesForSeller(selectedSeller.id).length})</span>
                </h3>

                <div className="space-y-2">
                  {getPropertiesForSeller(selectedSeller.id).length === 0 ? (
                    <div className="p-4 bg-slate-50 rounded-xl text-center text-slate-400 text-xs">
                      No properties found under this seller.
                    </div>
                  ) : (
                    getPropertiesForSeller(selectedSeller.id).map((prop) => (
                      <div
                        key={prop.id}
                        className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-slate-900 text-xs">{prop.title}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {prop.propertyType} • {prop.bhk} • {prop.address.locality}, {prop.address.city} • ₹
                            {prop.expectedPrice.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {prop.verificationStatus}
                          </span>
                          <Link
                            href="/admin/properties"
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs"
                            title="Inspect in Properties Queue"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Internal Admin Notes */}
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Internal Verification Notes
                </h3>
                <textarea
                  rows={2}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Record phone callback result, ownership proof verification, or internal staff observations..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Verification Controls */}
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-800 mb-2">Change Verification State:</div>
                <div className="flex flex-wrap gap-2">
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('phone_verified')}
                    className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs transition-colors border border-blue-200"
                  >
                    Set Phone Verified
                  </button>
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('verified')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-xs transition-colors border border-emerald-200"
                  >
                    Set Fully Verified
                  </button>
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('kyc_pending')}
                    className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold text-xs transition-colors border border-amber-200"
                  >
                    Flag KYC Pending
                  </button>
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('flagged')}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs transition-colors border border-rose-200"
                  >
                    Flag Seller
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Auditing as: {adminUser?.name || 'Administrator'}</span>
              <button
                onClick={() => setSelectedSeller(null)}
                className="px-4 py-1.5 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-100 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
