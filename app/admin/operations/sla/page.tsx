'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Clock,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Filter,
  Search,
  ArrowUpRight,
  ArrowRight,
  PhoneCall,
  Flame,
  Check,
  Building2,
  Activity,
  Layers,
  Sparkles,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Lead } from '@/types/lead';
import { SlaPolicy, SlaStatus, DEFAULT_SLA_POLICIES } from '@/types/sla';
import { evaluateLeadsSla, calculateLeadSla, findApplicablePolicy } from '@/lib/operations/slaService';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminSlaOperationsPage() {
  const { adminUser } = useAdminAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [policies, setPolicies] = useState<SlaPolicy[]>(DEFAULT_SLA_POLICIES);
  const [loading, setLoading] = useState(true);

  // Filters
  const [verticalFilter, setVerticalFilter] = useState<'all' | 'real-estate' | 'ivf'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | SlaStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Response Modal State
  const [respondingLead, setRespondingLead] = useState<Lead | null>(null);
  const [responseNotes, setResponseNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Escalation Modal State
  const [escalatingLead, setEscalatingLead] = useState<Lead | null>(null);
  const [escalationReason, setEscalationReason] = useState('First response SLA breached without agent contact');
  const [escalationLevel, setEscalationLevel] = useState(1);

  const loadData = async () => {
    try {
      const [leadsData, policiesData] = await Promise.all([
        DataService.getLeads(),
        DataService.getSlaPolicies(),
      ]);
      setLeads(leadsData);
      setPolicies(policiesData);
    } catch (err) {
      console.error('Failed to load SLA data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const evaluations = evaluateLeadsSla(leads, policies);

  const filteredLeads = leads.filter((l) => {
    const evalData = evaluations[l.id];
    if (verticalFilter !== 'all') {
      const v = l.vertical || l.industry;
      if (verticalFilter === 'real-estate' && v !== 'real-estate' && !l.buyerRequirementId && !l.propertyId) return false;
      if (verticalFilter === 'ivf' && v !== 'ivf' && !l.ivfProviderId && !l.ivfRequirementId) return false;
    }
    if (statusFilter !== 'all' && evalData?.slaStatus !== statusFilter) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = l.name.toLowerCase().includes(q);
      const matchId = l.id.toLowerCase().includes(q);
      const matchAssignee = (l.assignedName || '').toLowerCase().includes(q);
      if (!matchName && !matchId && !matchAssignee) return false;
    }
    return true;
  });

  // Calculate high level SLA metrics
  const totalBreached = leads.filter((l) => evaluations[l.id]?.isBreached).length;
  const totalDueSoon = leads.filter((l) => evaluations[l.id]?.isDueSoon).length;
  const totalCompleted = leads.filter((l) => evaluations[l.id]?.slaStatus === 'completed').length;
  const totalOnTrack = leads.filter((l) => evaluations[l.id]?.slaStatus === 'on_track').length;

  const handleRecordResponse = async () => {
    if (!respondingLead) return;
    setIsSubmitting(true);
    try {
      await DataService.recordFirstResponse(
        respondingLead.id,
        adminUser?.name || 'Authorized Staff',
        responseNotes
      );
      setRespondingLead(null);
      setResponseNotes('');
      await loadData();
    } catch (err) {
      console.error('Failed to record first response:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEscalate = async () => {
    if (!escalatingLead) return;
    setIsSubmitting(true);
    try {
      await DataService.escalateLead(
        escalatingLead.id,
        adminUser?.name || 'Staff Supervisor',
        escalationReason,
        escalationLevel
      );
      setEscalatingLead(null);
      await loadData();
    } catch (err) {
      console.error('Failed to escalate lead:', err);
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
            <span className="text-xs font-semibold text-slate-700">SLA Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            Service Level Agreement (SLA) Queue
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time response time monitoring, deadline tracking, and operational escalations.
          </p>
        </div>

        <Link
          href="/admin/settings/sla"
          className="px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm self-start sm:self-auto"
        >
          Configure Policies
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div
          onClick={() => setStatusFilter(statusFilter === 'breached' ? 'all' : 'breached')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'breached'
              ? 'bg-red-50 border-red-300 ring-2 ring-red-400'
              : 'bg-white border-slate-200 hover:border-red-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">Overdue / Breached</span>
            <ShieldAlert className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-bold font-heading text-red-600 mt-2">{totalBreached}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Response overdue</div>
        </div>

        <div
          onClick={() => setStatusFilter(statusFilter === 'due_soon' ? 'all' : 'due_soon')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'due_soon'
              ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-400'
              : 'bg-white border-slate-200 hover:border-amber-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">Due Soon</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-heading text-amber-600 mt-2">{totalDueSoon}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Expiring ≤ 30 min</div>
        </div>

        <div
          onClick={() => setStatusFilter(statusFilter === 'on_track' ? 'all' : 'on_track')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'on_track'
              ? 'bg-blue-50 border-blue-300 ring-2 ring-blue-400'
              : 'bg-white border-slate-200 hover:border-blue-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">On Track</span>
            <CheckCircle2 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold font-heading text-blue-600 mt-2">{totalOnTrack}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Within policy window</div>
        </div>

        <div
          onClick={() => setStatusFilter(statusFilter === 'completed' ? 'all' : 'completed')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'completed'
              ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400'
              : 'bg-white border-slate-200 hover:border-emerald-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Completed</span>
            <Check className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-heading text-emerald-600 mt-2">{totalCompleted}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Response recorded</div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Vertical Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setVerticalFilter('all')}
              className={`px-3 py-1 rounded-lg transition-all ${
                verticalFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setVerticalFilter('real-estate')}
              className={`px-3 py-1 rounded-lg transition-all ${
                verticalFilter === 'real-estate' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Real Estate
            </button>
            <button
              onClick={() => setVerticalFilter('ivf')}
              className={`px-3 py-1 rounded-lg transition-all ${
                verticalFilter === 'ivf' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              IVF
            </button>
          </div>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All SLA Statuses</option>
            <option value="breached">Breached / Overdue</option>
            <option value="due_soon">Due Soon</option>
            <option value="on_track">On Track</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Search */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search lead or assignee..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* SLA Leads Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredLeads.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 font-medium">
            No leads match current SLA filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Lead</th>
                  <th className="py-3 px-4">Vertical</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Assignee</th>
                  <th className="py-3 px-4">Created</th>
                  <th className="py-3 px-4">SLA Due</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeads.map((lead) => {
                  const evalData = evaluations[lead.id];
                  const isBreached = evalData?.isBreached;
                  const isDueSoon = evalData?.isDueSoon;
                  const isCompleted = evalData?.slaStatus === 'completed';

                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <Link href={`/admin/leads/${lead.id}`} className="font-bold text-slate-900 hover:text-blue-600 block">
                          {lead.name}
                        </Link>
                        <div className="text-[10px] text-slate-400 font-mono">
                          ID: {lead.id.slice(-6).toUpperCase()}
                        </div>
                        {lead.escalatedAt && (
                          <span className="inline-flex items-center gap-1 mt-0.5 px-1.5 py-0.5 bg-red-100 text-red-700 rounded text-[9px] font-bold">
                            <Flame className="w-2.5 h-2.5" />
                            Escalated (L{lead.escalationLevel || 1})
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span className="capitalize font-semibold text-slate-700">
                          {lead.vertical || lead.industry || 'General'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            lead.leadPriority === 'urgent'
                              ? 'bg-red-100 text-red-700'
                              : lead.leadPriority === 'high'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {lead.leadPriority || 'Medium'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-800">
                          {lead.assignedName || lead.assignedRole || 'Unassigned'}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                        {lead.createdAt ? new Date(lead.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                        <div className="text-[10px] text-slate-400">
                          {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : ''}
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {evalData?.slaDueAt ? (
                          <>
                            <div className={`font-semibold ${isBreached ? 'text-red-600' : 'text-slate-800'}`}>
                              {new Date(evalData.slaDueAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {new Date(evalData.slaDueAt).toLocaleDateString()}
                            </div>
                          </>
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 ${
                            isBreached
                              ? 'bg-red-100 text-red-700 border border-red-200'
                              : isDueSoon
                              ? 'bg-amber-100 text-amber-700 border border-amber-200'
                              : isCompleted
                              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                              : 'bg-blue-100 text-blue-700 border border-blue-200'
                          }`}
                        >
                          {evalData?.slaStatus?.replace('_', ' ') || 'On Track'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                        {!isCompleted && (
                          <button
                            onClick={() => setRespondingLead(lead)}
                            className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-[11px] font-bold transition-colors inline-flex items-center gap-1"
                          >
                            <PhoneCall className="w-3 h-3" />
                            <span>First Contact</span>
                          </button>
                        )}
                        {!lead.escalatedAt && (
                          <button
                            onClick={() => setEscalatingLead(lead)}
                            className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-lg text-[11px] font-bold transition-colors inline-flex items-center gap-1"
                          >
                            <Flame className="w-3 h-3" />
                            <span>Escalate</span>
                          </button>
                        )}
                        <Link
                          href={`/admin/leads/${lead.id}`}
                          className="px-2 py-1 text-slate-400 hover:text-slate-600 inline-block"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Record First Response Modal */}
      {respondingLead && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <PhoneCall className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-900">Record First Customer Contact</h3>
            </div>
            <p className="text-xs text-slate-500">
              Confirm initial contact attempt or connection with <strong className="text-slate-800">{respondingLead.name}</strong> to close the SLA timer.
            </p>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Call / Message Notes
              </label>
              <textarea
                rows={3}
                value={responseNotes}
                onChange={(e) => setResponseNotes(e.target.value)}
                placeholder="Spoke with buyer regarding 3 BHK requirement in Salt Lake..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRespondingLead(null)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                disabled={isSubmitting}
                onClick={handleRecordResponse}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
              >
                {isSubmitting ? 'Recording...' : 'Confirm Response'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Escalate Lead Modal */}
      {escalatingLead && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Flame className="w-5 h-5 text-red-600" />
              <h3 className="font-bold text-slate-900">Escalate Lead to Supervisor</h3>
            </div>
            <p className="text-xs text-slate-500">
              Mark <strong className="text-slate-800">{escalatingLead.name}</strong> as escalated. This marks priority as URGENT and notifies supervisory staff.
            </p>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Escalation Reason
              </label>
              <input
                type="text"
                value={escalationReason}
                onChange={(e) => setEscalationReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Escalation Level
              </label>
              <select
                value={escalationLevel}
                onChange={(e) => setEscalationLevel(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 outline-none"
              >
                <option value={1}>Level 1: Supervisor Attention</option>
                <option value={2}>Level 2: Team Lead Direct Intervention</option>
                <option value={3}>Level 3: Executive Intervention</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEscalatingLead(null)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                disabled={isSubmitting}
                onClick={handleEscalate}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold"
              >
                {isSubmitting ? 'Escalating...' : 'Confirm Escalation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
