'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Activity,
  User,
  ArrowRight,
  ChevronLeft,
  Lock,
  Layers,
  Sparkles,
  Eye,
  Plus,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Partner } from '@/types/partner';
import { Lead } from '@/types/lead';
import { ProviderConsultation } from '@/types/providerConsultation';
import {
  ProviderVerificationStatus,
  ProviderPartnershipStatus,
  ProviderMarketingStatus,
  ConsultationMode,
} from '@/types/ivfProvider';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminIvfProviderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const { adminUser } = useAdminAuth();

  const [provider, setProvider] = useState<Partner | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [consultations, setConsultations] = useState<ProviderConsultation[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Verification & Partnership Action States
  const [verificationNotes, setVerificationNotes] = useState('');
  const [partnershipNotes, setPartnershipNotes] = useState('');
  const [actionProcessing, setActionProcessing] = useState(false);

  // Consultation Modal State
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultLeadId, setConsultLeadId] = useState('');
  const [consultDate, setConsultDate] = useState('');
  const [consultMode, setConsultMode] = useState<ConsultationMode>('in_person');
  const [consultNotes, setConsultNotes] = useState('');

  useEffect(() => {
    loadAllData();
  }, [id]);

  async function loadAllData() {
    if (!id) return;
    setLoading(true);
    try {
      const [prov, provLeads, provCons, provStats] = await Promise.all([
        DataService.getIvfProviderById(id),
        DataService.getIvfProviderLeads(id),
        DataService.getProviderConsultations(id),
        DataService.getIvfProviderStats(id),
      ]);
      setProvider(prov);
      setLeads(provLeads);
      setConsultations(provCons);
      setStats(provStats);
    } catch (err) {
      console.error('Failed to load IVF provider detail:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateVerification = async (newStatus: ProviderVerificationStatus) => {
    setActionProcessing(true);
    try {
      const updated = await DataService.updateIvfProviderVerification(
        id,
        newStatus,
        verificationNotes,
        adminUser?.name || 'Authorized Admin'
      );
      setProvider(updated);
      setVerificationNotes('');
      await loadAllData();
    } catch (err: any) {
      alert(`Verification update failed: ${err?.message || 'Unknown error'}`);
    } finally {
      setActionProcessing(false);
    }
  };

  const handleUpdatePartnership = async (newStatus: ProviderPartnershipStatus) => {
    setActionProcessing(true);
    try {
      const updated = await DataService.updateIvfProviderPartnership(
        id,
        newStatus,
        partnershipNotes
      );
      setProvider(updated);
      setPartnershipNotes('');
      await loadAllData();
    } catch (err: any) {
      alert(`Partnership update failed: ${err?.message || 'Unknown error'}`);
    } finally {
      setActionProcessing(false);
    }
  };

  const handleUpdateMarketing = async (newStatus: ProviderMarketingStatus) => {
    setActionProcessing(true);
    try {
      const updated = await DataService.updateIvfProviderMarketingStatus(id, newStatus);
      setProvider(updated);
      await loadAllData();
    } catch (err: any) {
      alert(`Marketing visibility update failed: ${err?.message || 'Ensure provider is verified & active'}`);
    } finally {
      setActionProcessing(false);
    }
  };

  const handleScheduleConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionProcessing(true);
    try {
      await DataService.createProviderConsultation({
        ivfProviderId: id,
        leadId: consultLeadId || undefined,
        scheduledAt: consultDate,
        consultationMode: consultMode,
        scheduledBy: adminUser?.name || 'Authorized Admin',
        notes: consultNotes,
      });
      setConsultModalOpen(false);
      setConsultLeadId('');
      setConsultDate('');
      setConsultNotes('');
      await loadAllData();
    } catch (err: any) {
      alert(`Failed to schedule consultation: ${err?.message || 'Unknown error'}`);
    } finally {
      setActionProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="p-16 text-center text-xs text-slate-500">
        <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Loading clinic inspection workspace...
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="p-16 text-center text-xs text-slate-500 space-y-2">
        <div className="font-bold text-slate-800">Provider Not Found</div>
        <Link href="/admin/ivf-providers" className="text-teal-600 font-semibold underline">
          Return to IVF Providers
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* 1. Navigation & Header */}
      <div className="space-y-3">
        <Link
          href="/admin/ivf-providers"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Back to IVF Providers</span>
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  provider.verificationStatus === 'verified'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                {provider.verificationStatus === 'verified' && <CheckCircle2 className="w-3 h-3" />}
                {provider.verificationStatus}
              </span>

              <span className="text-xs text-slate-400 font-mono">{provider.id}</span>
            </div>

            <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              {provider.clinicName || provider.brandName}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {provider.companyName} &bull; {provider.city}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/ivf/providers/${provider.slug || provider.id}`}
              target="_blank"
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 shadow-soft-xs"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Public Preview</span>
            </Link>

            <button
              onClick={() => setConsultModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Coordinate Consultation</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Operational Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-soft-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase">Matched Patients</div>
          <div className="text-lg font-bold text-slate-900 mt-0.5">{stats?.totalMatchedPatients || 0}</div>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-soft-xs">
          <div className="text-[10px] font-bold text-teal-600 uppercase">Approved Matches</div>
          <div className="text-lg font-bold text-teal-700 mt-0.5">{stats?.approvedMatches || 0}</div>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-soft-xs">
          <div className="text-[10px] font-bold text-blue-600 uppercase">Leads Generated</div>
          <div className="text-lg font-bold text-blue-700 mt-0.5">{stats?.leadsGenerated || 0}</div>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-soft-xs">
          <div className="text-[10px] font-bold text-indigo-600 uppercase">Contacted</div>
          <div className="text-lg font-bold text-indigo-700 mt-0.5">{stats?.leadsContacted || 0}</div>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-soft-xs">
          <div className="text-[10px] font-bold text-purple-600 uppercase">Consultations</div>
          <div className="text-lg font-bold text-purple-700 mt-0.5">{stats?.consultations || 0}</div>
        </div>

        <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-soft-xs">
          <div className="text-[10px] font-bold text-emerald-600 uppercase">Conversions</div>
          <div className="text-lg font-bold text-emerald-700 mt-0.5">{stats?.conversions || 0}</div>
        </div>
      </div>

      {/* 3. Main Split View: Profile & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Organization & Capabilities */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Overview */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs p-6 space-y-4">
            <h2 className="text-sm font-bold font-heading text-slate-900">Clinic Profile &amp; Contact</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Organization Legal Name:</span>
                <span className="font-semibold text-slate-800">{provider.companyName}</span>
              </div>

              <div>
                <span className="text-slate-400 block font-medium">Brand / Center:</span>
                <span className="font-semibold text-slate-800">{provider.brandName}</span>
              </div>

              <div>
                <span className="text-slate-400 block font-medium">Designated Contact Person:</span>
                <span className="font-semibold text-slate-800">
                  {provider.contactPerson} ({provider.designation || 'Director'})
                </span>
              </div>

              <div>
                <span className="text-slate-400 block font-medium">Direct Business Email (Internal Only):</span>
                <span className="font-mono text-slate-800">{provider.email}</span>
              </div>

              <div>
                <span className="text-slate-400 block font-medium">Direct Business Phone (Internal Only):</span>
                <span className="font-mono text-slate-800">{provider.phone}</span>
              </div>

              <div>
                <span className="text-slate-400 block font-medium">Operating City &amp; Locations:</span>
                <span className="font-semibold text-slate-800">
                  {provider.city} ({provider.operatingLocations?.join(', ') || provider.city})
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <span className="text-slate-400 block font-medium text-xs mb-1">Description:</span>
              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                {provider.description}
              </p>
            </div>
          </div>

          {/* Services & Facilities */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs p-6 space-y-4">
            <h2 className="text-sm font-bold font-heading text-slate-900">
              Services &amp; Clinical Offerings ({provider.services?.length || 0})
            </h2>

            <div className="flex flex-wrap gap-2">
              {provider.services?.map((svc) => (
                <span
                  key={svc}
                  className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-100 text-xs font-semibold"
                >
                  {svc}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block font-medium mb-1">Facilities:</span>
                <span className="text-slate-700">{provider.facilities?.join(', ') || 'Standard Clinic'}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium mb-1">Languages:</span>
                <span className="text-slate-700">{provider.languagesSupported?.join(', ') || 'English'}</span>
              </div>
            </div>
          </div>

          {/* Leads Assigned */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold font-heading text-slate-900">
                  Assigned Patient Leads ({leads.length})
                </h2>
                <p className="text-[11px] text-slate-500">
                  Controlled routed leads for this provider. Contact remains masked until authorization.
                </p>
              </div>
            </div>

            {leads.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 rounded-xl">
                No patient leads currently routed to this provider.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/75 text-[10px] font-bold text-slate-500 uppercase">
                      <th className="py-2.5 px-3">Lead Ref</th>
                      <th className="py-2.5 px-3">Service Interest</th>
                      <th className="py-2.5 px-3">Score</th>
                      <th className="py-2.5 px-3">Contact Auth</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leads.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-slate-800">{l.name}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{l.id}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="font-medium text-slate-700">
                            {l.industryData?.serviceInterest || 'Consultation'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-bold text-teal-700">{l.score}/100</td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                              l.contactAuthorizationStatus === 'approved'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {l.contactAuthorizationStatus}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold">
                            {l.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Admin Operations & Governance */}
        <div className="space-y-6">
          {/* Verification Governance Box */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs p-6 space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Audited Governance
              </span>
              <h3 className="text-sm font-bold font-heading text-slate-900 mt-0.5">
                Verification Status
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Provider cannot self-verify. Internal operations must record an auditable decision.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Current Status:</span>
                <span className="font-bold uppercase text-slate-800">{provider.verificationStatus}</span>
              </div>
              {provider.verifiedBy && (
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Audited By:</span>
                  <span className="text-slate-600">{provider.verifiedBy}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Audit Notes / Justification
              </label>
              <textarea
                rows={2}
                placeholder="License documentation inspected, embryology lab inspected..."
                value={verificationNotes}
                onChange={(e) => setVerificationNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                disabled={actionProcessing || provider.verificationStatus === 'verified'}
                onClick={() => handleUpdateVerification('verified')}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Approve Verification (&ldquo;Verified by Leadosia&rdquo;)</span>
              </button>

              <button
                type="button"
                disabled={actionProcessing || provider.verificationStatus === 'rejected'}
                onClick={() => handleUpdateVerification('rejected')}
                className="w-full py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs transition-all disabled:opacity-50"
              >
                Reject Verification
              </button>

              <button
                type="button"
                disabled={actionProcessing || provider.verificationStatus === 'suspended'}
                onClick={() => handleUpdateVerification('suspended')}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-all disabled:opacity-50"
              >
                Suspend Provider
              </button>
            </div>
          </div>

          {/* Partnership & Marketing Controls */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs p-6 space-y-4">
            <h3 className="text-sm font-bold font-heading text-slate-900">
              Partnership &amp; Visibility Controls
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Partnership Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={actionProcessing || provider.partnershipStatus === 'active'}
                    onClick={() => handleUpdatePartnership('active')}
                    className="py-2 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-all disabled:opacity-40"
                  >
                    Set Active
                  </button>

                  <button
                    type="button"
                    disabled={actionProcessing || provider.partnershipStatus === 'paused'}
                    onClick={() => handleUpdatePartnership('paused')}
                    className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-all disabled:opacity-40"
                  >
                    Pause Partnership
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Public Marketing Visibility
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={
                      actionProcessing ||
                      provider.marketingStatus === 'live' ||
                      provider.verificationStatus !== 'verified' ||
                      provider.partnershipStatus !== 'active'
                    }
                    onClick={() => handleUpdateMarketing('live')}
                    className="py-2 px-3 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs transition-all disabled:opacity-40"
                  >
                    Publish Live
                  </button>

                  <button
                    type="button"
                    disabled={actionProcessing || provider.marketingStatus === 'paused'}
                    onClick={() => handleUpdateMarketing('paused')}
                    className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-all disabled:opacity-40"
                  >
                    Pause Listing
                  </button>
                </div>
                {provider.verificationStatus !== 'verified' && (
                  <p className="text-[10px] text-amber-600 mt-1">
                    * Clinic must be verified before going live publicly.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Consultation Coordination Modal */}
      {consultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold font-heading text-slate-900">
                  Coordinate Provider Consultation
                </h3>
                <p className="text-[11px] text-slate-500">
                  Logistical scheduling coordination only. No medical notes recorded.
                </p>
              </div>
              <button onClick={() => setConsultModalOpen(false)} className="text-slate-400 p-1">
                ✕
              </button>
            </div>

            <form onSubmit={handleScheduleConsultation} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Associate Lead (Optional)
                </label>
                <select
                  value={consultLeadId}
                  onChange={(e) => setConsultLeadId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">None / Direct Coordination</option>
                  {leads.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.id})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Consultation Date &amp; Time *
                </label>
                <input
                  type="datetime-local"
                  required
                  value={consultDate}
                  onChange={(e) => setConsultDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Consultation Mode *
                </label>
                <select
                  value={consultMode}
                  onChange={(e) => setConsultMode(e.target.value as ConsultationMode)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                >
                  <option value="in_person">In-Person at Clinic</option>
                  <option value="video">Telemedicine Video Session</option>
                  <option value="phone">Telephonic Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Logistical Notes (Non-Medical)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Patient arriving by metro, clinic reception informed..."
                  value={consultNotes}
                  onChange={(e) => setConsultNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setConsultModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionProcessing}
                  className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition-all disabled:opacity-50"
                >
                  Schedule Consultation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
