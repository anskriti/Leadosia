'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  X,
  Phone,
  Mail,
  MapPin,
  FileText,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  UserCheck,
  Award,
} from 'lucide-react';
import { fetchBrokers, updateUserProfile } from '@/lib/firebase/auth';
import { UserProfile } from '@/types/auth';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';
import { LegalService } from '@/lib/firebase/legal';
import { LegalDocument } from '@/types/legal';

export default function AdminBrokersPage() {
  const { adminUser } = useAdminAuth();
  const [brokers, setBrokers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [latestAgreement, setLatestAgreement] = useState<LegalDocument | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Selected broker for detail / action modal
  const [selectedBroker, setSelectedBroker] = useState<UserProfile | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [signedCopyUrlInput, setSignedCopyUrlInput] = useState('');

  useEffect(() => {
    loadBrokers();
  }, []);

  async function loadBrokers() {
    setLoading(true);
    try {
      const [brokersData, latestDoc] = await Promise.all([
        fetchBrokers(),
        LegalService.getLatestApprovedDocument('broker-agreement'),
      ]);
      setBrokers(brokersData);
      setLatestAgreement(latestDoc);
    } catch (err) {
      console.error('Failed to load brokers:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateBrokerStatus = async (broker: UserProfile, newStatus: 'active' | 'pending' | 'suspended') => {
    setUpdatingStatus(true);
    try {
      if (newStatus === 'active') {
        const check = await LegalService.checkBrokerAgreementAcceptance(broker.uid);
        if (!check.valid) {
          alert(`ACTIVATION BLOCKED:\n\n${check.reason}\n\nTo activate this partner, they must accept the latest approved agreement version during onboarding or in their dashboard, or you can manage agreements at /admin/legal.`);
          setUpdatingStatus(false);
          return;
        }
      }

      await updateUserProfile(broker.uid, {
        status: newStatus,
        agreementSignedCopyUrl: signedCopyUrlInput || broker.agreementSignedCopyUrl,
      });

      const updated = {
        ...broker,
        status: newStatus,
        agreementSignedCopyUrl: signedCopyUrlInput || broker.agreementSignedCopyUrl,
      };

      if (selectedBroker && selectedBroker.uid === broker.uid) {
        setSelectedBroker(updated);
      }

      await loadBrokers();
    } catch (err: any) {
      alert(`Could not update broker status: ${err?.message || 'Unknown error'}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSaveSignedCopyUrl = async () => {
    if (!selectedBroker) return;
    setUpdatingStatus(true);
    try {
      await updateUserProfile(selectedBroker.uid, {
        agreementSignedCopyUrl: signedCopyUrlInput.trim() || undefined,
      });
      setSelectedBroker({
        ...selectedBroker,
        agreementSignedCopyUrl: signedCopyUrlInput.trim() || undefined,
      });
      await loadBrokers();
    } catch (err: any) {
      alert(`Could not save signed copy URL: ${err?.message || 'Unknown error'}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const filteredBrokers = brokers.filter((b) => {
    const status = b.status || 'pending';
    if (statusFilter !== 'all' && status !== statusFilter) return false;
    if (!search) return true;

    const term = search.toLowerCase();
    const name = (b.name || b.displayName || '').toLowerCase();
    const email = (b.email || '').toLowerCase();
    const phone = (b.phone || '').toLowerCase();
    const agency = (b.brokerPreferences?.agencyName || b.companyName || '').toLowerCase();
    const localities = (b.brokerPreferences?.localities || []).join(' ').toLowerCase();

    return (
      name.includes(term) ||
      email.includes(term) ||
      phone.includes(term) ||
      agency.includes(term) ||
      localities.includes(term) ||
      b.uid.toLowerCase().includes(term)
    );
  });

  const totalCount = brokers.length;
  const activeCount = brokers.filter((b) => b.status === 'active').length;
  const pendingCount = brokers.filter((b) => (b.status || 'pending') === 'pending').length;
  const suspendedCount = brokers.filter((b) => b.status === 'suspended').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <Building2 className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Broker Partner Network &amp; Activation Desk
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Review registered broker partners, verify co-broking agreements, and manage activation clearance for inventory publishing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/properties"
            className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold font-heading transition-colors"
          >
            Review Property Queue →
          </Link>
        </div>
      </div>

      {/* KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              Total Brokers
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
            {totalCount}
          </div>
          <span className="text-[11px] text-slate-500">Registered platform partners</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              Pending Activation
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-amber-700 mt-1">
            {pendingCount}
          </div>
          <span className="text-[11px] text-slate-500">Capped at 5 listings in review</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              Active Partners
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-emerald-700 mt-1">
            {activeCount}
          </div>
          <span className="text-[11px] text-slate-500">Approved for live listing display</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              Suspended
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-rose-700 mt-1">
            {suspendedCount}
          </div>
          <span className="text-[11px] text-slate-500">Listing publishing revoked</span>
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
            placeholder="Search by name, email, agency, locality..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-indigo-500 bg-white"
          >
            <option value="all">All Account Statuses</option>
            <option value="pending">Pending Activation</option>
            <option value="active">Active (Approved)</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Brokers Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <span>Loading broker partners...</span>
          </div>
        ) : filteredBrokers.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Building2 className="w-8 h-8 text-slate-300 mx-auto" />
            <h4 className="text-sm font-bold text-slate-700 font-heading">
              No Brokers Found
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No registered brokers match the current search or status filter. When users complete broker onboarding, their profiles appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-heading">
                <tr>
                  <th className="py-3 px-4">Partner Profile</th>
                  <th className="py-3 px-4">Agency &amp; Type</th>
                  <th className="py-3 px-4">Localities &amp; RERA</th>
                  <th className="py-3 px-4">Agreement Status</th>
                  <th className="py-3 px-4">Account Status</th>
                  <th className="py-3 px-4 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBrokers.map((broker) => {
                  const prefs = broker.brokerPreferences;
                  const status = broker.status || 'pending';
                  const isPending = status === 'pending';
                  const isActive = status === 'active';

                  return (
                    <tr
                      key={broker.uid}
                      className="hover:bg-indigo-50/40 transition-colors cursor-pointer group"
                      onClick={() => {
                        setSelectedBroker(broker);
                        setSignedCopyUrlInput(broker.agreementSignedCopyUrl || '');
                      }}
                    >
                      {/* Name & Contact */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {broker.name || broker.displayName || 'Unnamed Broker'}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                          <span className="font-mono text-slate-400">{broker.email}</span>
                          {broker.phone && <span>• {broker.phone}</span>}
                        </div>
                      </td>

                      {/* Agency & Type */}
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-slate-800">
                          {prefs?.agencyName || broker.companyName || 'Independent Consultant'}
                        </div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold mt-0.5">
                          {prefs?.brokerType || 'Independent'}
                        </div>
                      </td>

                      {/* Localities & RERA */}
                      <td className="py-3.5 px-4">
                        <div className="text-slate-700 line-clamp-1 max-w-[200px]">
                          {(prefs?.localities || []).length > 0
                            ? prefs?.localities.join(', ')
                            : 'All Kolkata'}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          RERA: {prefs?.reraNumber || 'Not specified'}
                        </div>
                      </td>

                      {/* Agreement Status */}
                      <td className="py-3.5 px-4">
                        {prefs?.agreementAccepted ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Accepted Terms</span>
                            </span>
                            {broker.agreementSignedCopyUrl && (
                              <div className="text-[10px] text-indigo-600 hover:underline">
                                Signed Copy Attached
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 font-semibold">
                            Pending Agreement
                          </span>
                        )}
                      </td>

                      {/* Account Status Badge */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            isActive
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : isPending
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-rose-50 text-rose-800 border border-rose-200'
                          }`}
                        >
                          {isActive ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : isPending ? (
                            <Clock className="w-3 h-3" />
                          ) : (
                            <AlertTriangle className="w-3 h-3" />
                          )}
                          <span>{status}</span>
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        {isPending ? (
                          <button
                            type="button"
                            disabled={updatingStatus}
                            onClick={() => handleUpdateBrokerStatus(broker, 'active')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-soft-xs transition-all disabled:opacity-50"
                          >
                            Activate Partner
                          </button>
                        ) : isActive ? (
                          <button
                            type="button"
                            disabled={updatingStatus}
                            onClick={() => handleUpdateBrokerStatus(broker, 'suspended')}
                            className="px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 text-[11px] font-bold transition-all disabled:opacity-50"
                          >
                            Suspend
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={updatingStatus}
                            onClick={() => handleUpdateBrokerStatus(broker, 'active')}
                            className="px-3 py-1.5 rounded-xl border border-indigo-200 hover:bg-indigo-50 text-indigo-700 text-[11px] font-bold transition-all disabled:opacity-50"
                          >
                            Reactivate
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ================= BROKER DETAIL & AGREEMENT MODAL ================= */}
      {selectedBroker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 block font-heading">
                  Broker Partner Dossier &amp; Clearance
                </span>
                <h3 className="text-lg font-bold font-heading text-slate-900 mt-0.5">
                  {selectedBroker.name || selectedBroker.displayName || 'Broker Profile'}
                </h3>
                <span className="font-mono text-xs text-slate-400">UID: {selectedBroker.uid}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBroker(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Status Bar */}
            <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block font-heading">
                  Account Clearance Status
                </span>
                <span className={`text-xs font-bold uppercase inline-block mt-0.5 px-2 py-0.5 rounded-full ${
                  selectedBroker.status === 'active'
                    ? 'bg-emerald-100 text-emerald-800'
                    : selectedBroker.status === 'suspended'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {selectedBroker.status || 'pending'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedBroker.status !== 'active' && (
                  <button
                    type="button"
                    disabled={updatingStatus}
                    onClick={() => handleUpdateBrokerStatus(selectedBroker, 'active')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Activate Partner</span>
                  </button>
                )}
                {selectedBroker.status === 'active' && (
                  <button
                    type="button"
                    disabled={updatingStatus}
                    onClick={() => handleUpdateBrokerStatus(selectedBroker, 'suspended')}
                    className="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-all disabled:opacity-50"
                  >
                    Suspend Partner
                  </button>
                )}
                {selectedBroker.status !== 'pending' && (
                  <button
                    type="button"
                    disabled={updatingStatus}
                    onClick={() => handleUpdateBrokerStatus(selectedBroker, 'pending')}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-all disabled:opacity-50"
                  >
                    Set to Pending
                  </button>
                )}
              </div>
            </div>

            {/* Profile Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Email Address</span>
                <span className="font-semibold text-slate-800">{selectedBroker.email}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Phone Number</span>
                <span className="font-semibold text-slate-800">{selectedBroker.phone || 'Not provided'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Agency / Firm Name</span>
                <span className="font-semibold text-slate-800">
                  {selectedBroker.brokerPreferences?.agencyName || selectedBroker.companyName || 'Independent'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Broker Category</span>
                <span className="font-semibold text-slate-800 uppercase">
                  {selectedBroker.brokerPreferences?.brokerType || 'Independent'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[11px]">RERA Registration</span>
                <span className="font-semibold text-slate-800">
                  {selectedBroker.brokerPreferences?.reraNumber || 'Not submitted'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Experience</span>
                <span className="font-semibold text-slate-800">
                  {selectedBroker.brokerPreferences?.experienceYears
                    ? `${selectedBroker.brokerPreferences.experienceYears} Years`
                    : 'Not specified'}
                </span>
              </div>
            </div>

            {/* Localities Covered */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <span className="font-bold text-slate-800 block font-heading">
                Operational Localities Covered
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(selectedBroker.brokerPreferences?.localities || []).length > 0 ? (
                  selectedBroker.brokerPreferences?.localities.map((loc) => (
                    <span
                      key={loc}
                      className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium text-[11px]"
                    >
                      {loc}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-400 italic">No specific localities selected.</span>
                )}
              </div>
            </div>

            {/* Co-Broking Agreement Records & Signed Copy URL */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block font-heading">
                  Co-Broking Legal Agreement Records
                </span>
                {selectedBroker.brokerPreferences?.agreementAccepted ? (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Terms Accepted
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    Not Accepted
                  </span>
                )}
              </div>

              {selectedBroker.brokerPreferences?.agreementAcceptedAt && (
                <p className="text-[11px] text-slate-500">
                  Accepted on:{' '}
                  <strong>
                    {new Date(selectedBroker.brokerPreferences.agreementAcceptedAt).toLocaleString('en-IN')}
                  </strong>
                </p>
              )}

              {/* Admin-only Signed Copy URL field */}
              <div className="pt-2 space-y-2 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700 font-heading">
                  Admin-Only Signed Agreement Document URL (PDF/Drive link)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    value={signedCopyUrlInput}
                    onChange={(e) => setSignedCopyUrlInput(e.target.value)}
                    placeholder="https://drive.google.com/... or https://firebasestorage.../agreement.pdf"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-indigo-500 font-mono"
                  />
                  <button
                    type="button"
                    disabled={updatingStatus}
                    onClick={handleSaveSignedCopyUrl}
                    className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all disabled:opacity-50"
                  >
                    Save URL
                  </button>
                </div>
                {selectedBroker.agreementSignedCopyUrl && (
                  <a
                    href={selectedBroker.agreementSignedCopyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-indigo-600 hover:underline pt-1"
                  >
                    <span>Open attached signed agreement copy</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
