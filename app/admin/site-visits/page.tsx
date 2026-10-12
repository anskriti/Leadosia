'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Search,
  Filter,
  Plus,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  User,
  Home,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Eye,
  CalendarCheck,
} from 'lucide-react';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';
import { DataService } from '@/lib/firebase/firestore';
import { SiteVisit, SiteVisitStatus } from '@/types/siteVisit';
import { Lead } from '@/types/lead';

export default function AdminSiteVisitsPage() {
  const { adminUser } = useAdminAuth();
  const [visits, setVisits] = useState<SiteVisit[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modals
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState('');
  const [newVisitDate, setNewVisitDate] = useState('');
  const [newVisitDuration, setNewVisitDuration] = useState('45');
  const [newVisitLocation, setNewVisitLocation] = useState('');
  const [newVisitNotes, setNewVisitNotes] = useState('');

  // Reschedule Modal
  const [rescheduleTarget, setRescheduleTarget] = useState<SiteVisit | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');

  // Complete Modal
  const [completeTarget, setCompleteTarget] = useState<SiteVisit | null>(null);
  const [completionNotes, setCompletionNotes] = useState('');

  // Cancel Modal
  const [cancelTarget, setCancelTarget] = useState<SiteVisit | null>(null);
  const [cancellationReason, setCancellationReason] = useState('');

  const [actionLoading, setActionLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [vData, lData] = await Promise.all([
        DataService.getSiteVisits(),
        DataService.getLeads(),
      ]);
      setVisits(vData);
      setLeads(lData);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error loading site visits');
    } finally {
      setLoading(false);
    }
  }

  // Filtered visits
  const filteredVisits = visits.filter((v) => {
    const matchesSearch =
      (v.propertyTitle && v.propertyTitle.toLowerCase().includes(search.toLowerCase())) ||
      (v.buyerName && v.buyerName.toLowerCase().includes(search.toLowerCase())) ||
      (v.sellerName && v.sellerName.toLowerCase().includes(search.toLowerCase())) ||
      (v.meetingLocation && v.meetingLocation.toLowerCase().includes(search.toLowerCase())) ||
      v.leadId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'upcoming'
        ? ['scheduled', 'confirmed', 'requested', 'proposed'].includes(v.status)
        : v.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate Metrics
  const totalVisits = visits.length;
  const upcomingVisits = visits.filter((v) =>
    ['scheduled', 'confirmed', 'requested', 'proposed'].includes(v.status)
  ).length;
  const completedVisits = visits.filter((v) => v.status === 'completed').length;
  const noShows = visits.filter((v) => v.status === 'no_show').length;
  const completionRate = totalVisits > 0 ? Math.round((completedVisits / totalVisits) * 100) : 0;

  // Schedule Visit
  const handleScheduleVisit = async () => {
    if (!selectedLeadId || !newVisitDate) {
      setErrorMsg('Please select a lead and specify a scheduled date.');
      return;
    }

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const lead = leads.find((l) => l.id === selectedLeadId);
      if (!lead) throw new Error('Selected lead not found');

      const staffName = adminUser?.name || 'Staff Facilitator';

      await DataService.createSiteVisit({
        leadId: lead.id,
        matchId: lead.matchId,
        buyerRequirementId: lead.buyerRequirementId,
        propertyId: lead.propertyId || 'prop-default',
        propertyTitle: lead.industryData?.propertyTitle || 'Verified Property',
        sellerId: lead.sellerId,
        sellerName: 'Property Owner',
        buyerName: lead.name,
        scheduledAt: new Date(newVisitDate).toISOString(),
        durationMinutes: parseInt(newVisitDuration, 10) || 45,
        status: 'scheduled',
        meetingLocation: newVisitLocation.trim() || lead.location || 'On-Site Property Gate',
        buyerConfirmed: false,
        sellerConfirmed: false,
        scheduledBy: staffName,
        notes: newVisitNotes.trim() || undefined,
      });

      setSuccessMsg('Site visit successfully scheduled.');
      setShowScheduleModal(false);
      setSelectedLeadId('');
      setNewVisitDate('');
      setNewVisitNotes('');
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to schedule site visit');
    } finally {
      setActionLoading(false);
    }
  };

  // Complete Visit
  const handleCompleteSubmit = async () => {
    if (!completeTarget) return;
    setActionLoading(true);
    try {
      const staffName = adminUser?.name || 'Staff';
      await DataService.completeSiteVisit(completeTarget.id, completionNotes.trim(), staffName);
      setSuccessMsg('Site visit marked as COMPLETED.');
      setCompleteTarget(null);
      setCompletionNotes('');
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to complete visit');
    } finally {
      setActionLoading(false);
    }
  };

  // Reschedule Visit
  const handleRescheduleSubmit = async () => {
    if (!rescheduleTarget || !rescheduleDate) return;
    setActionLoading(true);
    try {
      const staffName = adminUser?.name || 'Staff';
      await DataService.rescheduleSiteVisit(
        rescheduleTarget.id,
        new Date(rescheduleDate).toISOString(),
        rescheduleReason.trim() || 'Rescheduled via admin dashboard',
        staffName
      );
      setSuccessMsg('Site visit successfully rescheduled.');
      setRescheduleTarget(null);
      setRescheduleDate('');
      setRescheduleReason('');
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to reschedule visit');
    } finally {
      setActionLoading(false);
    }
  };

  // Cancel Visit
  const handleCancelSubmit = async () => {
    if (!cancelTarget) return;
    setActionLoading(true);
    try {
      const staffName = adminUser?.name || 'Staff';
      await DataService.cancelSiteVisit(
        cancelTarget.id,
        cancellationReason.trim() || 'Cancelled via admin dashboard',
        staffName
      );
      setSuccessMsg('Site visit cancelled.');
      setCancelTarget(null);
      setCancellationReason('');
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to cancel visit');
    } finally {
      setActionLoading(false);
    }
  };

  // Mark No-Show
  const handleNoShow = async (v: SiteVisit) => {
    const notes = prompt('Enter notes for no-show:');
    if (notes === null) return;
    setActionLoading(true);
    try {
      const staffName = adminUser?.name || 'Staff';
      await DataService.markSiteVisitNoShow(v.id, notes, staffName);
      setSuccessMsg('Site visit recorded as NO-SHOW.');
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to mark no-show');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Site Visits & Walkthrough Management
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-700">
              Phase 6
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Coordinate verified on-site inspections between buyers, property owners, and internal field facilitators.
          </p>
        </div>

        <button
          onClick={() => setShowScheduleModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-soft-sm transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Schedule Visit</span>
        </button>
      </div>

      {/* Notifications */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
          {errorMsg}
        </div>
      )}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
          {successMsg}
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Total Scheduled
            </span>
            <div className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
              {totalVisits}
            </div>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Upcoming Visits
            </span>
            <div className="text-2xl font-extrabold font-heading text-blue-600 mt-1">
              {upcomingVisits}
            </div>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Completed
            </span>
            <div className="text-2xl font-extrabold font-heading text-emerald-600 mt-1">
              {completedVisits}
            </div>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Completion Rate
            </span>
            <div className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
              {completionRate}%
            </div>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Toolbar & Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-soft-sm flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by property, buyer, seller, or location..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Visits ({visits.length})</option>
          <option value="upcoming">Upcoming & Active ({upcomingVisits})</option>
          <option value="scheduled">Scheduled</option>
          <option value="rescheduled">Rescheduled</option>
          <option value="completed">Completed ({completedVisits})</option>
          <option value="cancelled">Cancelled</option>
          <option value="no_show">No-Show ({noShows})</option>
        </select>
      </div>

      {/* Visits Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                <th className="py-3.5 px-4">Scheduled Time</th>
                <th className="py-3.5 px-4">Property</th>
                <th className="py-3.5 px-4">Buyer</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Facilitator</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredVisits.map((v) => {
                const isUpcoming = ['scheduled', 'confirmed', 'requested', 'proposed'].includes(v.status);
                return (
                  <tr key={v.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* Time */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">
                        {new Date(v.scheduledAt).toLocaleDateString([], {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                      <div className="text-[11px] text-blue-600 font-medium">
                        {new Date(v.scheduledAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        ({v.durationMinutes}m)
                      </div>
                    </td>

                    {/* Property */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900 truncate max-w-[200px]">
                        {v.propertyTitle || 'Verified Property'}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        Ref: {v.propertyId}
                      </div>
                    </td>

                    {/* Buyer */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">{v.buyerName || 'Buyer Candidate'}</div>
                      <Link
                        href={`/admin/leads/${v.leadId}`}
                        className="text-[10px] text-blue-600 hover:underline flex items-center gap-0.5 mt-0.5"
                      >
                        <span>Lead #{v.leadId}</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </Link>
                    </td>

                    {/* Meeting Location */}
                    <td className="py-3.5 px-4">
                      <div className="text-slate-700 truncate max-w-[180px]">{v.meetingLocation}</div>
                      {v.notes && <div className="text-[10px] text-slate-400 truncate max-w-[180px]">"{v.notes}"</div>}
                    </td>

                    {/* Facilitator */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-800">{v.scheduledBy}</div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          v.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : v.status === 'cancelled'
                            ? 'bg-red-100 text-red-800'
                            : v.status === 'no_show'
                            ? 'bg-amber-100 text-amber-800'
                            : v.status === 'rescheduled'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {v.status.replace('_', ' ')}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {isUpcoming && (
                          <>
                            <button
                              onClick={() => {
                                setCompleteTarget(v);
                                setCompletionNotes('');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 text-xs font-bold transition-all"
                            >
                              Complete
                            </button>
                            <button
                              onClick={() => {
                                setRescheduleTarget(v);
                                setRescheduleDate(v.scheduledAt.slice(0, 16));
                                setRescheduleReason('');
                              }}
                              className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium"
                            >
                              Reschedule
                            </button>
                            <button
                              onClick={() => handleNoShow(v)}
                              className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-medium"
                            >
                              No-Show
                            </button>
                            <button
                              onClick={() => {
                                setCancelTarget(v);
                                setCancellationReason('');
                              }}
                              className="px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        <Link
                          href={`/admin/leads/${v.leadId}`}
                          className="p-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-500 hover:text-blue-600 transition-colors"
                          title="Open Lead Profile"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredVisits.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600">No site visits match criteria</p>
                    <p className="text-[11px] mt-0.5">Click "Schedule Visit" above to set up a new property inspection.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------------- SCHEDULE VISIT MODAL ---------------- */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span>Schedule New Site Visit</span>
              </h3>
              <button onClick={() => setShowScheduleModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Select Target Lead / Buyer: <span className="text-red-500">*</span>
                </label>
                <select
                  value={selectedLeadId}
                  onChange={(e) => setSelectedLeadId(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                >
                  <option value="">Choose an active CRM lead...</option>
                  {leads.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} — {l.industryData?.propertyTitle || l.industry} (Score: {l.matchScore ?? l.score})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Scheduled Date & Time: <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  value={newVisitDate}
                  onChange={(e) => setNewVisitDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                >
                </input>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Duration (Mins):</label>
                  <input
                    type="number"
                    value={newVisitDuration}
                    onChange={(e) => setNewVisitDuration(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Meeting Location:</label>
                  <input
                    type="text"
                    value={newVisitLocation}
                    onChange={(e) => setNewVisitLocation(e.target.value)}
                    placeholder="e.g. Society Gate 1 / Lobby"
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Facilitation Notes:</label>
                <textarea
                  value={newVisitNotes}
                  onChange={(e) => setNewVisitNotes(e.target.value)}
                  placeholder="Notes for the on-site property executive..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowScheduleModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleScheduleVisit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Schedule Visit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- RESCHEDULE MODAL ---------------- */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold font-heading text-slate-900">Reschedule Site Visit</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">New Date & Time:</label>
                <input
                  type="datetime-local"
                  value={rescheduleDate}
                  onChange={(e) => setRescheduleDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Reason for Rescheduling:</label>
                <textarea
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                  placeholder="e.g. Buyer requested Sunday slot instead..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setRescheduleTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleRescheduleSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- COMPLETE VISIT MODAL ---------------- */}
      {completeTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Complete Site Visit</span>
            </h3>
            <div className="space-y-3 text-xs">
              <p className="text-slate-600">
                Marking this visit completed will update the CRM lead pipeline to <strong>VISIT COMPLETED</strong>.
              </p>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Inspection & Outcome Notes:</label>
                <textarea
                  value={completionNotes}
                  onChange={(e) => setCompletionNotes(e.target.value)}
                  placeholder="Buyer inspected 3BHK flat; appreciated ventilation; requested price negotiation on parking charges..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setCompleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleCompleteSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Complete Visit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- CANCEL VISIT MODAL ---------------- */}
      {cancelTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold font-heading text-slate-900">Cancel Site Visit</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Cancellation Reason:</label>
                <textarea
                  value={cancellationReason}
                  onChange={(e) => setCancellationReason(e.target.value)}
                  placeholder="Reason for cancellation..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setCancelTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Keep Visit
              </button>
              <button
                onClick={handleCancelSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
