'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  CheckCircle2,
  Calendar,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Building2,
  Filter,
  DollarSign,
  AlertCircle,
  ShieldAlert,
  CalendarCheck,
  Activity,
  Layers,
  Award,
  FileWarning,
  Eye,
  Check,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { DataService } from '@/lib/firebase/firestore';
import { Lead } from '@/types/lead';
import { MatchRecord } from '@/types/match';
import { SiteVisit } from '@/types/siteVisit';
import { ProviderConsultation } from '@/types/providerConsultation';
import { LeadDispute } from '@/types/dispute';
import { SlaPolicy, DEFAULT_SLA_POLICIES } from '@/types/sla';
import { evaluateLeadsSla, calculateLeadSla } from '@/lib/operations/slaService';

export default function AdminOverviewPage() {
  const [verticalFilter, setVerticalFilter] = useState<'all' | 'real-estate' | 'ivf'>('all');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>([]);
  const [consultations, setConsultations] = useState<ProviderConsultation[]>([]);
  const [disputes, setDisputes] = useState<LeadDispute[]>([]);
  const [partnerOps, setPartnerOps] = useState<any[]>([]);
  const [slaPolicies, setSlaPolicies] = useState<SlaPolicy[]>(DEFAULT_SLA_POLICIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [
          leadsData,
          matchesData,
          visitsData,
          consultationsData,
          disputesData,
          partnersData,
          policiesData,
        ] = await Promise.all([
          DataService.getLeads(),
          DataService.getMatches(),
          DataService.getSiteVisits(),
          DataService.getProviderConsultations(),
          DataService.getLeadDisputes(),
          DataService.getPartnerOperationsOverview(),
          DataService.getSlaPolicies(),
        ]);
        setLeads(leadsData);
        setMatches(matchesData);
        setSiteVisits(visitsData);
        setConsultations(consultationsData);
        setDisputes(disputesData);
        setPartnerOps(partnersData);
        setSlaPolicies(policiesData);
      } catch (err) {
        console.error('Failed to load operational dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter leads based on selected vertical
  const filteredLeads = leads.filter((l) => {
    if (verticalFilter === 'all') return true;
    const v = l.vertical || l.industry;
    if (verticalFilter === 'real-estate') {
      return (
        v === 'real-estate' ||
        Boolean(l.buyerRequirementId) ||
        Boolean(l.propertyId) ||
        Boolean(l.builderId)
      );
    }
    if (verticalFilter === 'ivf') {
      return v === 'ivf' || Boolean(l.ivfProviderId) || Boolean(l.ivfRequirementId);
    }
    return true;
  });

  // Cross-vertical matches
  const filteredMatches = matches.filter((m) => {
    if (verticalFilter === 'all') return true;
    if (verticalFilter === 'real-estate') return m.vertical === 'real-estate' || m.matchType !== 'ivf';
    if (verticalFilter === 'ivf') return m.vertical === 'ivf' || m.matchType === 'ivf';
    return true;
  });

  // Cross-vertical visits and consultations
  const filteredVisits = siteVisits.filter(() => verticalFilter !== 'ivf');
  const filteredConsultations = consultations.filter(() => verticalFilter !== 'real-estate');

  // Cross-vertical disputes
  const filteredDisputes = disputes.filter((d) => {
    if (verticalFilter === 'all') return true;
    return d.vertical === verticalFilter;
  });

  // Evaluate SLA
  const slaEvaluations = evaluateLeadsSla(filteredLeads, slaPolicies);
  const overdueLeads = filteredLeads.filter((l) => slaEvaluations[l.id]?.isBreached);
  const dueSoonLeads = filteredLeads.filter((l) => slaEvaluations[l.id]?.isDueSoon);

  // Operational metrics
  const totalActive = filteredLeads.filter(
    (l) => !['converted', 'lost', 'closed'].includes(l.status)
  ).length;

  const todayStr = new Date().toISOString().split('T')[0];
  const newToday = filteredLeads.filter((l) => l.createdAt && l.createdAt.startsWith(todayStr)).length;
  const unassigned = filteredLeads.filter((l) => !l.assignedTo && !l.assignedClientId).length;
  const pendingContactRequests = filteredLeads.filter(
    (l) => l.contactAuthorizationStatus === 'requested'
  ).length;
  const pendingMatches = filteredMatches.filter(
    (m) => m.status === 'pending-review' || m.status === 'candidate'
  ).length;
  const openDisputes = filteredDisputes.filter((d) => d.status === 'open' || d.status === 'under_review').length;
  const convertedCount = filteredLeads.filter(
    (l) => l.status === 'converted' || l.dealOutcome === 'converted' || l.dealOutcome === 'closed-won'
  ).length;

  // Partner health
  const partnersNeedingAttention = partnerOps.filter((p) => {
    if (verticalFilter !== 'all' && p.vertical !== verticalFilter) return false;
    return p.healthStatus === 'needs_attention';
  }).length;

  // Trend data for last 7 days
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const trendData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const dayStr = d.toISOString().split('T')[0];
    const dayName = daysOfWeek[d.getDay()];

    const dayLeads = filteredLeads.filter((l) => l.createdAt && l.createdAt.startsWith(dayStr));
    trendData.push({
      day: dayName,
      totalLeads: dayLeads.length,
      qualified: dayLeads.filter((l) => (l.score || 0) >= 60).length,
      contacted: dayLeads.filter((l) => Boolean(l.lastContactedAt) || l.status === 'contacted').length,
    });
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Loading Operations Matrix...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Top Header & Cross-Vertical Tabs (Step 2 & 3) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-blue-100 text-blue-800 border border-blue-200">
              Operations Center
            </span>
            <span className="text-slate-400 text-xs">• Phase 9 Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            Centralized Marketplace Operations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Cross-vertical lead pipeline, SLA monitoring, disputes, and operational execution.
          </p>
        </div>

        {/* Cross-Vertical Segmented Switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setVerticalFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              verticalFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Verticals
          </button>
          <button
            onClick={() => setVerticalFilter('real-estate')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              verticalFilter === 'real-estate'
                ? 'bg-white text-blue-700 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Real Estate</span>
          </button>
          <button
            onClick={() => setVerticalFilter('ivf')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              verticalFilter === 'ivf'
                ? 'bg-white text-teal-700 shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>IVF & Fertility</span>
          </button>
        </div>
      </div>

      {/* 1. SECTION: SLA Alerts Banner (Step 10) */}
      {(overdueLeads.length > 0 || dueSoonLeads.length > 0) && (
        <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-amber-100 rounded-xl text-amber-700 shrink-0 mt-0.5">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Operational SLA Attention Required
              </div>
              <p className="text-xs sm:text-sm text-amber-800 mt-0.5">
                {overdueLeads.length > 0 && (
                  <span className="font-bold text-red-600 mr-2">
                    {overdueLeads.length} lead{overdueLeads.length > 1 ? 's' : ''} breached first-response SLA
                  </span>
                )}
                {dueSoonLeads.length > 0 && (
                  <span className="font-semibold text-amber-700">
                    {dueSoonLeads.length} lead{dueSoonLeads.length > 1 ? 's' : ''} due soon
                  </span>
                )}
              </p>
            </div>
          </div>
          <Link
            href="/admin/operations/sla"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0 shadow-sm"
          >
            <span>Review SLA Queue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* 2. SECTION: Operational KPIs (Step 4) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Active Leads */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Active Leads</div>
          <div className="text-2xl font-bold font-heading text-slate-900">{totalActive}</div>
          <div className="text-[10px] text-slate-400">In operational cycle</div>
        </div>

        {/* New Today */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">New Today</div>
          <div className="text-2xl font-bold font-heading text-blue-600">{newToday}</div>
          <div className="text-[10px] text-slate-400">Captured in last 24h</div>
        </div>

        {/* Unassigned */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Unassigned</div>
          <div className={`text-2xl font-bold font-heading ${unassigned > 0 ? 'text-amber-600' : 'text-slate-900'}`}>
            {unassigned}
          </div>
          <div className="text-[10px] text-slate-400">Needs staff routing</div>
        </div>

        {/* Pending Contact Requests */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Contact Requests</div>
          <div className={`text-2xl font-bold font-heading ${pendingContactRequests > 0 ? 'text-indigo-600' : 'text-slate-900'}`}>
            {pendingContactRequests}
          </div>
          <div className="text-[10px] text-slate-400">Phase 6 auth gate</div>
        </div>

        {/* Open Disputes */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Open Disputes</div>
          <div className={`text-2xl font-bold font-heading ${openDisputes > 0 ? 'text-red-600' : 'text-slate-900'}`}>
            {openDisputes}
          </div>
          <div className="text-[10px] text-slate-400">Requires resolution</div>
        </div>

        {/* Converted Deals */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Conversions</div>
          <div className="text-2xl font-bold font-heading text-emerald-600">{convertedCount}</div>
          <div className="text-[10px] text-slate-400">Verified outcome</div>
        </div>
      </div>

      {/* 3. SECTION: Quick Operations Navigation Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          href="/admin/operations/sla"
          className="p-3.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">SLA Dashboard</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <Link
          href="/admin/operations/calendar"
          className="p-3.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-2.5">
            <CalendarCheck className="w-4 h-4 text-teal-600" />
            <span className="text-xs font-bold text-slate-800">Visits & Consultations</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <Link
          href="/admin/disputes"
          className="p-3.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-2.5">
            <FileWarning className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-bold text-slate-800">Disputes Queue</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <Link
          href="/admin/operations/partners"
          className="p-3.5 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-2.5">
            <Building2 className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-800">Partner Operations</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* 4. SECTION: Operational Grid (Pending Matches, Upcoming Visits, Consultations) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Matches */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">Pending Matches</h3>
            </div>
            <Link href="/admin/matches" className="text-xs text-blue-600 font-semibold hover:underline">
              View all ({pendingMatches})
            </Link>
          </div>

          {filteredMatches.filter((m) => m.status === 'pending-review' || m.status === 'candidate').length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-medium">No data yet</div>
          ) : (
            <div className="space-y-2.5">
              {filteredMatches
                .filter((m) => m.status === 'pending-review' || m.status === 'candidate')
                .slice(0, 4)
                .map((m) => (
                  <div
                    key={m.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 truncate max-w-[180px]">
                        {m.supplyTitle}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {m.matchType?.toUpperCase() || 'RESALE'} • Score: {m.matchScore}%
                      </div>
                    </div>
                    <Link
                      href="/admin/matches"
                      className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                    >
                      Review
                    </Link>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Upcoming Real Estate Site Visits */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">Upcoming Site Visits</h3>
            </div>
            <Link href="/admin/site-visits" className="text-xs text-blue-600 font-semibold hover:underline">
              Visits ({filteredVisits.length})
            </Link>
          </div>

          {filteredVisits.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-medium">No data yet</div>
          ) : (
            <div className="space-y-2.5">
              {filteredVisits.slice(0, 4).map((v) => (
                <div
                  key={v.id}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900 truncate max-w-[170px]">
                      {v.propertyTitle || 'Property Visit'}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {new Date(v.scheduledAt).toLocaleDateString()} at{' '}
                      {new Date(v.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                      v.status === 'confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : v.status === 'rescheduled'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {v.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming IVF Consultations */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-900">IVF Consultations</h3>
            </div>
            <Link
              href="/admin/operations/calendar"
              className="text-xs text-teal-600 font-semibold hover:underline"
            >
              Calendar ({filteredConsultations.length})
            </Link>
          </div>

          {filteredConsultations.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-medium">No data yet</div>
          ) : (
            <div className="space-y-2.5">
              {filteredConsultations.slice(0, 4).map((c) => (
                <div
                  key={c.id}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900 truncate max-w-[170px]">
                      {c.providerName || 'Fertility Clinic'}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {c.patientReference} • {c.consultationMode}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                      c.status === 'confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : c.status === 'scheduled'
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Operational Watchlist: Partner Issues & Open Disputes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Open Disputes Watchlist */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <FileWarning className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900">Open Lead Disputes</h3>
            </div>
            <Link href="/admin/disputes" className="text-xs text-amber-600 font-semibold hover:underline">
              View all ({openDisputes})
            </Link>
          </div>

          {filteredDisputes.filter((d) => d.status === 'open' || d.status === 'under_review').length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-medium">No data yet</div>
          ) : (
            <div className="space-y-2.5">
              {filteredDisputes
                .filter((d) => d.status === 'open' || d.status === 'under_review')
                .slice(0, 3)
                .map((d) => (
                  <div
                    key={d.id}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 truncate max-w-[220px]">
                        {d.reason.replace(/_/g, ' ').toUpperCase()}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Lead: {d.leadName || d.leadId} • By: {d.raisedByRole}
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        d.status === 'open' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {d.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Partner Health Attention Watchlist */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900">Partner & Provider Issues</h3>
            </div>
            <Link href="/admin/operations/partners" className="text-xs text-indigo-600 font-semibold hover:underline">
              View all ({partnersNeedingAttention})
            </Link>
          </div>

          {partnerOps.filter((p) => (verticalFilter === 'all' || p.vertical === verticalFilter) && p.healthStatus === 'needs_attention').length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-medium">No data yet</div>
          ) : (
            <div className="space-y-2.5">
              {partnerOps
                .filter((p) => (verticalFilter === 'all' || p.vertical === verticalFilter) && p.healthStatus === 'needs_attention')
                .slice(0, 3)
                .map((p) => (
                  <div
                    key={p.partnerId}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 truncate max-w-[200px]">
                        {p.name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {p.vertical} • {p.openDisputesCount} disputes • {p.slaBreachesCount} SLA breaches
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-800">
                      Needs Attention
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* 5. SECTION: Weekly Operational Velocity Trend */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">7-Day Operational Lead Velocity</h3>
            <p className="text-xs text-slate-500">Real lead intake vs qualification & contact pacing</p>
          </div>
          <span className="text-xs font-semibold text-slate-400">Dynamic Firebase Data</span>
        </div>

        <div className="h-56 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorQual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Area type="monotone" dataKey="totalLeads" name="Total Leads" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorLeads)" />
              <Area type="monotone" dataKey="qualified" name="Qualified (≥60)" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorQual)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
