'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Award,
  TrendingUp,
  XCircle,
  Clock,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  Filter,
  Search,
  Building2,
  RefreshCw,
  Eye,
  PieChart,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Lead } from '@/types/lead';

export default function AdminDealsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'converted' | 'negotiation' | 'lost'>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const allLeads = await DataService.getLeads();
      setLeads(allLeads);
    } catch (err) {
      console.error('Failed to load deals data:', err);
    } finally {
      setLoading(false);
    }
  }

  // Segment leads
  const convertedLeads = leads.filter(
    (l) => l.dealOutcome === 'converted' || l.status === 'converted'
  );
  const negotiationLeads = leads.filter(
    (l) => l.status === 'negotiation' || l.dealOutcome === 'negotiation'
  );
  const lostLeads = leads.filter(
    (l) => l.dealOutcome === 'lost' || l.status === 'lost'
  );

  const decidedCount = convertedLeads.length + lostLeads.length;
  const conversionRate = decidedCount > 0 ? Math.round((convertedLeads.length / decidedCount) * 100) : null;

  // Filtered list
  const activeList = leads
    .filter((l) => {
      if (filter === 'converted') return l.dealOutcome === 'converted' || l.status === 'converted';
      if (filter === 'negotiation') return l.status === 'negotiation' || l.dealOutcome === 'negotiation';
      if (filter === 'lost') return l.dealOutcome === 'lost' || l.status === 'lost';
      // 'all' shows leads with deal activity (converted, negotiation, or lost)
      return (
        l.dealOutcome === 'converted' ||
        l.status === 'converted' ||
        l.status === 'negotiation' ||
        l.dealOutcome === 'negotiation' ||
        l.dealOutcome === 'lost' ||
        l.status === 'lost'
      );
    })
    .filter((l) => {
      const q = search.toLowerCase();
      return (
        l.name.toLowerCase().includes(q) ||
        (l.industryData?.propertyTitle && l.industryData.propertyTitle.toLowerCase().includes(q)) ||
        l.id.toLowerCase().includes(q) ||
        (l.finalOutcome && l.finalOutcome.toLowerCase().includes(q))
      );
    });

  // Calculate Outcome Reason Breakdown
  const reasonCounts: Record<string, number> = {};
  leads.forEach((l) => {
    if (l.finalOutcome) {
      reasonCounts[l.finalOutcome] = (reasonCounts[l.finalOutcome] || 0) + 1;
    }
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Deals & Conversion Outcome Tracking
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
              Real Data
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time pipeline performance calculated directly from authenticated Firestore lead records. No simulated metrics.
          </p>
        </div>

        <Link
          href="/admin/leads"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft-sm transition-all"
        >
          <span>All Leads CRM</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Converted Deals */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Converted Deals
            </span>
            <div className="text-3xl font-extrabold font-heading text-emerald-600 mt-1">
              {convertedLeads.length}
            </div>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              Closed Won Opportunities
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* Active Negotiations */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Active Negotiations
            </span>
            <div className="text-3xl font-extrabold font-heading text-amber-600 mt-1">
              {negotiationLeads.length}
            </div>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              In Final Price Discussion
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Lost Leads */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Lost Deals
            </span>
            <div className="text-3xl font-extrabold font-heading text-red-600 mt-1">
              {lostLeads.length}
            </div>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              Withdrawn or Mismatched
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
            <XCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Win Rate %
            </span>
            <div className="text-3xl font-extrabold font-heading text-slate-900 mt-1">
              {conversionRate !== null ? `${conversionRate}%` : 'No data yet'}
            </div>
            <span className="text-[11px] text-slate-400 block mt-0.5">
              {decidedCount > 0 ? `Based on ${decidedCount} closed decisions` : 'Awaiting closed leads'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Outcome Breakdown Bar */}
      {Object.keys(reasonCounts).length > 0 && (
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm space-y-3">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-heading block">
            Auditable Outcome Reasons Distribution
          </span>
          <div className="flex flex-wrap gap-2">
            {Object.entries(reasonCounts).map(([reason, count]) => (
              <div
                key={reason}
                className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center gap-2"
              >
                <span className="font-semibold text-slate-800 capitalize">
                  {reason.replace(/_/g, ' ')}
                </span>
                <span className="px-1.5 py-0.2 rounded-md bg-blue-100 text-blue-800 font-bold font-mono text-[10px]">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-soft-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(['all', 'converted', 'negotiation', 'lost'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setFilter(mode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${
                filter === mode
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {mode === 'all'
                ? `All Outcomes (${activeList.length})`
                : `${mode} (${
                    mode === 'converted'
                      ? convertedLeads.length
                      : mode === 'negotiation'
                      ? negotiationLeads.length
                      : lostLeads.length
                  })`}
            </button>
          ))}
        </div>

        <div className="relative min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search deals..."
            className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Deals Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                <th className="py-3.5 px-4">Lead / Buyer</th>
                <th className="py-3.5 px-4">Property / Vertical</th>
                <th className="py-3.5 px-4">Deal Outcome</th>
                <th className="py-3.5 px-4">Reason / Notes</th>
                <th className="py-3.5 px-4">Assigned Facilitator</th>
                <th className="py-3.5 px-4">Closure Date</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {activeList.map((l) => {
                const isConverted = l.dealOutcome === 'converted' || l.status === 'converted';
                const isLost = l.dealOutcome === 'lost' || l.status === 'lost';
                return (
                  <tr key={l.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{l.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">#{l.id}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900 truncate max-w-[200px]">
                        {l.industryData?.propertyTitle || l.industry}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {l.budget || l.location || 'Real Estate'}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          isConverted
                            ? 'bg-emerald-100 text-emerald-800'
                            : isLost
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {l.dealOutcome || l.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      {l.finalOutcome && (
                        <div className="font-semibold text-slate-800 capitalize">
                          {l.finalOutcome.replace(/_/g, ' ')}
                        </div>
                      )}
                      <div className="text-[11px] text-slate-500 truncate max-w-[220px]">
                        {l.conversionNotes || l.lossReason || l.notes || '—'}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-medium text-slate-800">
                        {l.assignedName || l.assignedClientName || 'Direct Pool'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-slate-500">
                        {l.conversionDate
                          ? new Date(l.conversionDate).toLocaleDateString()
                          : new Date(l.updatedAt).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/admin/leads/${l.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-xs font-bold transition-all"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {activeList.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                    <Award className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600">No deals match criteria</p>
                    <p className="text-[11px] mt-0.5">
                      {leads.length === 0
                        ? 'No leads in system.'
                        : 'Move leads to Negotiation or finalize Deal Outcomes to see conversions here.'}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
