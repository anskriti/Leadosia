'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CalendarCheck,
  Building2,
  Activity,
  Clock,
  MapPin,
  Video,
  Phone,
  Filter,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  History,
  X,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { OperationsCalendarItem } from '@/types/operationsCalendar';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminOperationsCalendarPage() {
  const { adminUser } = useAdminAuth();
  const [events, setEvents] = useState<OperationsCalendarItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [verticalFilter, setVerticalFilter] = useState<'all' | 'real-estate' | 'ivf'>('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Reschedule Modal
  const [reschedulingItem, setReschedulingItem] = useState<OperationsCalendarItem | null>(null);
  const [newDateTime, setNewDateTime] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cancel Modal
  const [cancellingItem, setCancellingItem] = useState<OperationsCalendarItem | null>(null);
  const [cancelReason, setCancelReason] = useState('');

  const loadCalendar = async () => {
    try {
      const items = await DataService.getOperationsCalendar();
      setEvents(items);
    } catch (err) {
      console.error('Failed to load operational calendar:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCalendar();
  }, []);

  const filteredEvents = events.filter((e) => {
    if (verticalFilter !== 'all' && e.vertical !== verticalFilter) return false;
    if (statusFilter !== 'all' && e.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = e.title.toLowerCase().includes(q);
      const matchA = e.partyA.toLowerCase().includes(q);
      const matchB = e.partyB.toLowerCase().includes(q);
      if (!matchTitle && !matchA && !matchB) return false;
    }
    return true;
  });

  const handleReschedule = async () => {
    if (!reschedulingItem || !newDateTime || !rescheduleReason) return;
    setIsSubmitting(true);
    try {
      if (reschedulingItem.type === 'site_visit') {
        await DataService.rescheduleSiteVisit(
          reschedulingItem.id,
          new Date(newDateTime).toISOString(),
          rescheduleReason,
          adminUser?.name || 'Authorized Staff'
        );
      } else {
        await DataService.rescheduleProviderConsultation(
          reschedulingItem.id,
          new Date(newDateTime).toISOString(),
          rescheduleReason,
          adminUser?.name || 'Authorized Staff'
        );
      }
      setReschedulingItem(null);
      setNewDateTime('');
      setRescheduleReason('');
      await loadCalendar();
    } catch (err) {
      console.error('Failed to reschedule:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = async () => {
    if (!cancellingItem || !cancelReason) return;
    setIsSubmitting(true);
    try {
      if (cancellingItem.type === 'site_visit') {
        await DataService.cancelSiteVisit(
          cancellingItem.id,
          cancelReason,
          adminUser?.name || 'Authorized Staff'
        );
      } else {
        await DataService.cancelProviderConsultation(
          cancellingItem.id,
          cancelReason,
          adminUser?.name || 'Authorized Staff'
        );
      }
      setCancellingItem(null);
      setCancelReason('');
      await loadCalendar();
    } catch (err) {
      console.error('Failed to cancel event:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMarkStatus = async (item: OperationsCalendarItem, newStatus: 'completed' | 'no_show') => {
    try {
      if (item.type === 'site_visit') {
        await DataService.updateSiteVisit(item.id, {
          status: newStatus,
          completionNotes: `Marked as ${newStatus} by ${adminUser?.name || 'Staff'}`
        });
      } else {
        await DataService.updateConsultationStatus(item.id, newStatus, `Marked as ${newStatus}`);
      }
      await loadCalendar();
    } catch (err) {
      console.error('Failed to update status:', err);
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
            <span className="text-xs font-semibold text-slate-700">Visits & Consultations</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            Unified Operations Calendar
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Aggregated operational view of Real Estate Site Visits and IVF Clinic Consultations.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Vertical Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setVerticalFilter('all')}
              className={`px-3 py-1 rounded-lg ${verticalFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              All Events
            </button>
            <button
              onClick={() => setVerticalFilter('real-estate')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 ${verticalFilter === 'real-estate' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Site Visits</span>
            </button>
            <button
              onClick={() => setVerticalFilter('ivf')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 ${verticalFilter === 'ivf' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'}`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>IVF Consultations</span>
            </button>
          </div>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="confirmed">Confirmed</option>
            <option value="rescheduled">Rescheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="no_show">No Show</option>
          </select>
        </div>

        {/* Search */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search parties or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Events List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredEvents.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 font-medium">
            No visits or consultations match current filters.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredEvents.map((item) => {
              const isPast = new Date(item.scheduledAt).getTime() < Date.now();
              const isDone = item.status === 'completed' || item.status === 'cancelled';

              return (
                <div key={item.id} className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left Column: Event details */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          item.vertical === 'real-estate'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-teal-100 text-teal-800'
                        }`}
                      >
                        {item.type === 'site_visit' ? 'Site Visit' : 'IVF Consultation'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                          item.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'rescheduled'
                            ? 'bg-amber-100 text-amber-800'
                            : item.status === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : item.status === 'cancelled'
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {item.status.replace('_', ' ')}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-slate-900">{item.title}</h4>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <div><strong className="text-slate-700">Client / Candidate:</strong> {item.partyA}</div>
                      <div><strong className="text-slate-700">Host / Clinic:</strong> {item.partyB}</div>
                      <div><strong className="text-slate-700">Location:</strong> {item.locationOrMode}</div>
                    </div>

                    {/* Reschedule history display */}
                    {item.rescheduleHistory && item.rescheduleHistory.length > 0 && (
                      <div className="text-[11px] text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-100 flex items-center gap-1.5 mt-1">
                        <History className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Rescheduled from {new Date(item.rescheduleHistory[0].previousDate).toLocaleString()} (Reason: {item.rescheduleHistory[0].reason || 'Operational adjustment'})
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Time & Operational Actions */}
                  <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                    <div className="text-left md:text-right">
                      <div className="text-xs font-bold text-slate-900">
                        {new Date(item.scheduledAt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-xs font-semibold text-blue-600">
                        {new Date(item.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    {/* Actions */}
                    {!isDone && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setReschedulingItem(item);
                            setNewDateTime(new Date(item.scheduledAt).toISOString().slice(0, 16));
                          }}
                          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-colors"
                        >
                          Reschedule
                        </button>
                        <button
                          onClick={() => handleMarkStatus(item, 'completed')}
                          className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold transition-colors"
                        >
                          Completed
                        </button>
                        <button
                          onClick={() => {
                            setCancellingItem(item);
                          }}
                          className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-xs font-bold transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Reschedule Modal */}
      {reschedulingItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Reschedule {reschedulingItem.type === 'site_visit' ? 'Site Visit' : 'Consultation'}</h3>
              <button onClick={() => setReschedulingItem(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Current schedule: <strong className="text-slate-800">{new Date(reschedulingItem.scheduledAt).toLocaleString()}</strong>.
              Previous timestamp will be preserved in audit history.
            </p>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">New Date & Time</label>
              <input
                type="datetime-local"
                value={newDateTime}
                onChange={(e) => setNewDateTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Reason for Rescheduling</label>
              <textarea
                rows={2}
                required
                value={rescheduleReason}
                onChange={(e) => setRescheduleReason(e.target.value)}
                placeholder="Client requested alternate time slot due to travel..."
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setReschedulingItem(null)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                disabled={isSubmitting || !rescheduleReason}
                onClick={handleReschedule}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold disabled:opacity-50"
              >
                {isSubmitting ? 'Rescheduling...' : 'Confirm Reschedule'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Modal */}
      {cancellingItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Cancel Appointment</h3>
              <button onClick={() => setCancellingItem(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Reason for Cancellation</label>
              <textarea
                rows={3}
                required
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Buyer declined visit; or clinic unavailable..."
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setCancellingItem(null)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Back
              </button>
              <button
                disabled={isSubmitting || !cancelReason}
                onClick={handleCancel}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold disabled:opacity-50"
              >
                {isSubmitting ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
