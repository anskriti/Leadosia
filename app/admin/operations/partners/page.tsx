'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Clock,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';

export default function AdminPartnerOperationsPage() {
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [verticalFilter, setVerticalFilter] = useState<'all' | 'real-estate' | 'ivf'>('all');
  const [healthFilter, setHealthFilter] = useState<'all' | 'needs_attention' | 'active' | 'suspended' | 'paused'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const loadPartnerOps = async () => {
    try {
      const ops = await DataService.getPartnerOperationsOverview();
      setPartners(ops);
    } catch (err) {
      console.error('Failed to load partner operations overview:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPartnerOps();
  }, []);

  const filteredPartners = partners.filter((p) => {
    if (verticalFilter !== 'all' && p.vertical !== verticalFilter) return false;
    if (healthFilter !== 'all' && p.healthStatus !== healthFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchId = p.partnerId.toLowerCase().includes(q);
      if (!matchName && !matchId) return false;
    }
    return true;
  });

  const needsAttentionCount = partners.filter((p) => p.healthStatus === 'needs_attention').length;
  const activeCount = partners.filter((p) => p.healthStatus === 'active').length;
  const suspendedCount = partners.filter((p) => p.healthStatus === 'suspended').length;
  const pausedCount = partners.filter((p) => p.healthStatus === 'paused').length;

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
            <span className="text-xs font-semibold text-slate-700">Partner Operations</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            Partner & Provider Operations Aggregator
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Centralized health monitoring across Builder Partners and Verified IVF Clinics.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div
          onClick={() => setHealthFilter(healthFilter === 'needs_attention' ? 'all' : 'needs_attention')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            healthFilter === 'needs_attention'
              ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-400'
              : 'bg-white border-slate-200 hover:border-amber-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Needs Attention</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-heading text-amber-700 mt-2">{needsAttentionCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Open disputes or SLA issues</div>
        </div>

        <div
          onClick={() => setHealthFilter(healthFilter === 'active' ? 'all' : 'active')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            healthFilter === 'active'
              ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-400'
              : 'bg-white border-slate-200 hover:border-emerald-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Active Health</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-heading text-emerald-700 mt-2">{activeCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Operating smoothly</div>
        </div>

        <div
          onClick={() => setHealthFilter(healthFilter === 'paused' ? 'all' : 'paused')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            healthFilter === 'paused'
              ? 'bg-slate-100 border-slate-300 ring-2 ring-slate-400'
              : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Paused</span>
            <Clock className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold font-heading text-slate-700 mt-2">{pausedCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Intake paused</div>
        </div>

        <div
          onClick={() => setHealthFilter(healthFilter === 'suspended' ? 'all' : 'suspended')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            healthFilter === 'suspended'
              ? 'bg-red-50 border-red-300 ring-2 ring-red-400'
              : 'bg-white border-slate-200 hover:border-red-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-red-700">Suspended</span>
            <ShieldAlert className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-bold font-heading text-red-700 mt-2">{suspendedCount}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Compliance hold</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Vertical filter */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setVerticalFilter('all')}
              className={`px-3 py-1 rounded-lg ${verticalFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
            >
              All Partners
            </button>
            <button
              onClick={() => setVerticalFilter('real-estate')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 ${verticalFilter === 'real-estate' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'}`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Builders</span>
            </button>
            <button
              onClick={() => setVerticalFilter('ivf')}
              className={`px-3 py-1 rounded-lg flex items-center gap-1.5 ${verticalFilter === 'ivf' ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-600'}`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>IVF Clinics</span>
            </button>
          </div>

          {/* Health status filter */}
          <select
            value={healthFilter}
            onChange={(e) => setHealthFilter(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Operational Health</option>
            <option value="needs_attention">Needs Attention</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        {/* Search */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search partner or clinic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredPartners.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 font-medium">
            No partners found matching criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Partner</th>
                  <th className="py-3 px-4">Vertical</th>
                  <th className="py-3 px-4">Verification</th>
                  <th className="py-3 px-4">Partnership</th>
                  <th className="py-3 px-4">Active Leads</th>
                  <th className="py-3 px-4">Disputes</th>
                  <th className="py-3 px-4">Health Signal</th>
                  <th className="py-3 px-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPartners.map((item) => {
                  const link =
                    item.partner.partnerType === 'ivf-clinic'
                      ? `/admin/ivf-providers/${item.partnerId}`
                      : `/admin/builders/${item.partnerId}`;

                  return (
                    <tr key={item.partnerId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <Link href={link} className="font-bold text-slate-900 hover:text-blue-600 block">
                          {item.name}
                        </Link>
                        <div className="text-[10px] text-slate-400 font-mono">
                          ID: {item.partnerId.slice(-6).toUpperCase()}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="capitalize font-semibold text-slate-700">
                          {item.vertical === 'real-estate' ? 'Builder / Developer' : 'IVF Clinic'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                            item.verificationStatus === 'verified'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.verificationStatus === 'submitted'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {item.verificationStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                            item.partnershipStatus === 'active'
                              ? 'bg-blue-100 text-blue-800'
                              : item.partnershipStatus === 'pending'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.partnershipStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">
                        {item.activeLeadsCount} active / {item.totalLeadsCount} total
                      </td>
                      <td className="py-3 px-4 font-semibold">
                        {item.openDisputesCount > 0 ? (
                          <span className="text-red-600 font-bold">{item.openDisputesCount} open</span>
                        ) : (
                          <span className="text-slate-400">0</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            item.healthStatus === 'active'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : item.healthStatus === 'needs_attention'
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : item.healthStatus === 'paused'
                              ? 'bg-slate-100 text-slate-700 border border-slate-200'
                              : 'bg-red-100 text-red-800 border border-red-200'
                          }`}
                        >
                          {item.healthStatus.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={link}
                          className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 transition-colors inline-flex items-center gap-1"
                        >
                          <span>Manage</span>
                          <ArrowRight className="w-3 h-3 text-slate-400" />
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
    </div>
  );
}
