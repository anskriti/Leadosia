'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileWarning,
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  Search,
  ArrowRight,
  ShieldAlert,
  AlertCircle,
  Building2,
  Activity,
  Plus,
  X,
  User,
  MessageSquare,
  Lock,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { LeadDispute, DisputeStatus, DisputeReason, DISPUTE_REASONS } from '@/types/dispute';
import { Lead } from '@/types/lead';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminDisputesPage() {
  const { adminUser } = useAdminAuth();
  const [disputes, setDisputes] = useState<LeadDispute[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [statusFilter, setStatusFilter] = useState<'all' | DisputeStatus>('all');
  const [verticalFilter, setVerticalFilter] = useState<'all' | 'real-estate' | 'ivf'>('all');
  const [reasonFilter, setReasonFilter] = useState<'all' | DisputeReason>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Dispute for Resolution Modal
  const [selectedDispute, setSelectedDispute] = useState<LeadDispute | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // New Dispute Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createLeadId, setCreateLeadId] = useState('');
  const [createReason, setCreateReason] = useState<DisputeReason>('duplicate_lead');
  const [createDescription, setCreateDescription] = useState('');

  const loadDisputes = async () => {
    try {
      const [disputeList, leadList] = await Promise.all([
        DataService.getLeadDisputes(),
        DataService.getLeads(),
      ]);
      setDisputes(disputeList);
      setLeads(leadList);
    } catch (err) {
      console.error('Failed to load disputes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDisputes();
  }, []);

  const filteredDisputes = disputes.filter((d) => {
    if (statusFilter !== 'all' && d.status !== statusFilter) return false;
    if (verticalFilter !== 'all' && d.vertical !== verticalFilter) return false;
    if (reasonFilter !== 'all' && d.reason !== reasonFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchLead = (d.leadName || '').toLowerCase().includes(q);
      const matchId = d.id.toLowerCase().includes(q);
      const matchPartner = (d.partnerName || '').toLowerCase().includes(q);
      if (!matchLead && !matchId && !matchPartner) return false;
    }
    return true;
  });

  const openCount = disputes.filter((d) => d.status === 'open').length;
  const reviewCount = disputes.filter((d) => d.status === 'under_review').length;
  const resolvedCount = disputes.filter((d) => d.status === 'resolved').length;
  const rejectedCount = disputes.filter((d) => d.status === 'rejected').length;

  const handleUpdateStatus = async (newStatus: DisputeStatus) => {
    if (!selectedDispute) return;
    setIsSubmitting(true);
    try {
      await DataService.updateDisputeStatus(
        selectedDispute.id,
        newStatus,
        adminUser?.name || 'Authorized Staff',
        resolutionNotes,
        resolutionNotes
      );
      setSelectedDispute(null);
      setResolutionNotes('');
      await loadDisputes();
    } catch (err) {
      console.error('Failed to update dispute:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateDispute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createLeadId || !createDescription) return;
    setIsSubmitting(true);
    try {
      const lead = leads.find((l) => l.id === createLeadId);
      await DataService.createLeadDispute(
        {
          leadId: createLeadId,
          reason: createReason,
          description: createDescription,
          partnerId: lead?.partnerId || lead?.assignedTo || undefined,
          partnerName: lead?.assignedName,
          vertical: (lead?.vertical as any) || 'real-estate',
        },
        adminUser?.name || 'Authorized Admin',
        'admin'
      );
      setShowCreateModal(false);
      setCreateLeadId('');
      setCreateDescription('');
      await loadDisputes();
    } catch (err) {
      console.error('Failed to create dispute:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <Link href="/admin" className="text-xs font-semibold text-blue-600 hover:underline">
              Operations Center
            </Link>
            <span className="text-slate-400 text-xs">/</span>
            <span className="text-xs font-semibold text-slate-700">Disputes Queue</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            Lead Dispute & Resolution Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Audit, review, and resolve partner complaints regarding duplicate leads, qualification, or contact validity.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Log Dispute</span>
        </button>
      </div>

      {/* KPI Status Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div
          onClick={() => setStatusFilter(statusFilter === 'open' ? 'all' : 'open')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'open'
              ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-400'
              : 'bg-white border-slate-200 hover:border-amber-200 shadow-sm'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Open Disputes</div>
          <div className="text-2xl font-bold font-heading text-amber-700 mt-2">{openCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Awaiting investigation</div>
        </div>

        <div
          onClick={() => setStatusFilter(statusFilter === 'under_review' ? 'all' : 'under_review')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'under_review'
              ? 'bg-blue-50 border-blue-300 ring-2 ring-blue-400'
              : 'bg-white border-slate-200 hover:border-blue-200 shadow-sm'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-blue-700">Under Review</div>
          <div className="text-2xl font-bold font-heading text-blue-700 mt-2">{reviewCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Investigation active</div>
        </div>

        <div
          onClick={() => setStatusFilter(statusFilter === 'resolved' ? 'all' : 'resolved')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'resolved'
              ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400'
              : 'bg-white border-slate-200 hover:border-emerald-200 shadow-sm'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Resolved</div>
          <div className="text-2xl font-bold font-heading text-emerald-700 mt-2">{resolvedCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Dispute upheld / credited</div>
        </div>

        <div
          onClick={() => setStatusFilter(statusFilter === 'rejected' ? 'all' : 'rejected')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'rejected'
              ? 'bg-slate-100 border-slate-300 ring-2 ring-slate-400'
              : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-slate-700">Rejected</div>
          <div className="text-2xl font-bold font-heading text-slate-700 mt-2">{rejectedCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Lead validated as genuine</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Vertical filter */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setVerticalFilter('all')}
              className={`px-3 py-1 rounded-lg ${verticalFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              All
            </button>
            <button
              onClick={() => setVerticalFilter('real-estate')}
              className={`px-3 py-1 rounded-lg ${verticalFilter === 'real-estate' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}`}
            >
              Real Estate
            </button>
            <button
              onClick={() => setVerticalFilter('ivf')}
              className={`px-3 py-1 rounded-lg ${verticalFilter === 'ivf' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'}`}
            >
              IVF
            </button>
          </div>

          {/* Reason filter */}
          <select
            value={reasonFilter}
            onChange={(e) => setReasonFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Reasons</option>
            {DISPUTE_REASONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search lead or partner..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Disputes Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredDisputes.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 font-medium">
            No disputes found matching current criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Dispute ID</th>
                  <th className="py-3 px-4">Lead</th>
                  <th className="py-3 px-4">Reason</th>
                  <th className="py-3 px-4">Raised By</th>
                  <th className="py-3 px-4">Logged</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDisputes.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">
                      {d.id.slice(-6).toUpperCase()}
                    </td>
                    <td className="py-3 px-4">
                      <Link href={`/admin/leads/${d.leadId}`} className="font-semibold text-slate-900 hover:text-blue-600 block">
                        {d.leadName || 'Lead Reference'}
                      </Link>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {d.leadPhoneMasked || 'XXXXX'}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-700 capitalize">
                        {d.reason.replace(/_/g, ' ')}
                      </span>
                      <p className="text-[11px] text-slate-400 truncate max-w-xs">{d.description}</p>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">{d.partnerName || d.raisedBy}</div>
                      <div className="text-[10px] text-slate-400 capitalize">{d.raisedByRole}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                      {new Date(d.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider capitalize ${
                          d.status === 'open'
                            ? 'bg-amber-100 text-amber-800'
                            : d.status === 'under_review'
                            ? 'bg-blue-100 text-blue-800'
                            : d.status === 'resolved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {d.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedDispute(d);
                          setResolutionNotes(d.resolution || '');
                        }}
                        className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 transition-colors"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Dispute Review & Resolution Modal */}
      {selectedDispute && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileWarning className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-slate-900">Manage Dispute: {selectedDispute.id.slice(-6).toUpperCase()}</h3>
              </div>
              <button onClick={() => setSelectedDispute(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1 text-xs">
              <div><strong className="text-slate-700">Lead:</strong> {selectedDispute.leadName} ({selectedDispute.leadPhoneMasked})</div>
              <div><strong className="text-slate-700">Reason:</strong> <span className="capitalize font-semibold text-amber-700">{selectedDispute.reason.replace(/_/g, ' ')}</span></div>
              <div><strong className="text-slate-700">Description:</strong> {selectedDispute.description}</div>
              <div><strong className="text-slate-700">Raised By:</strong> {selectedDispute.partnerName || selectedDispute.raisedBy} ({selectedDispute.raisedByRole})</div>
            </div>

            {/* Audit History */}
            {selectedDispute.history && selectedDispute.history.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Timeline & History</div>
                <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                  {selectedDispute.history.map((h, i) => (
                    <div key={i} className="text-[11px] text-slate-600 p-2 bg-slate-50 rounded-lg flex items-center justify-between">
                      <span>{h.fromStatus} → <strong>{h.toStatus}</strong> ({h.notes || 'Status changed'})</span>
                      <span className="text-[9px] text-slate-400">{new Date(h.changedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Resolution / Investigation Notes
              </label>
              <textarea
                rows={3}
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                placeholder="Details of investigation and reason for resolution or rejection..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              {selectedDispute.status === 'open' && (
                <button
                  disabled={isSubmitting}
                  onClick={() => handleUpdateStatus('under_review')}
                  className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-bold"
                >
                  Start Review
                </button>
              )}
              <div className="flex items-center gap-2 ml-auto">
                <button
                  disabled={isSubmitting}
                  onClick={() => handleUpdateStatus('rejected')}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                >
                  Reject Claim
                </button>
                <button
                  disabled={isSubmitting}
                  onClick={() => handleUpdateStatus('resolved')}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                >
                  Resolve & Credit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Log Dispute Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateDispute} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileWarning className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-slate-900">Log New Lead Dispute</h3>
              </div>
              <button type="button" onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Select Lead</label>
              <select
                required
                value={createLeadId}
                onChange={(e) => setCreateLeadId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">-- Choose Lead --</option>
                {leads.slice(0, 30).map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.vertical || l.industry}) - ID: {l.id.slice(-6).toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Dispute Reason</label>
              <select
                value={createReason}
                onChange={(e) => setCreateReason(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {DISPUTE_REASONS.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Description / Proof</label>
              <textarea
                required
                rows={3}
                value={createDescription}
                onChange={(e) => setCreateDescription(e.target.value)}
                placeholder="Explain the operational issue or reason for the dispute..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
              >
                {isSubmitting ? 'Logging...' : 'Submit Dispute'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
