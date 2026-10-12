'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileText,
  Download,
  Filter,
  TrendingUp,
  Users,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Award,
  Building2,
  Activity,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Lead } from '@/types/lead';
import { LeadDispute } from '@/types/dispute';
import { SiteVisit } from '@/types/siteVisit';
import { ProviderConsultation } from '@/types/providerConsultation';
import { evaluateLeadsSla } from '@/lib/operations/slaService';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminOperationalReportsPage() {
  const { adminUser } = useAdminAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [disputes, setDisputes] = useState<LeadDispute[]>([]);
  const [visits, setSiteVisits] = useState<SiteVisit[]>([]);
  const [consultations, setConsultations] = useState<ProviderConsultation[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [verticalFilter, setVerticalFilter] = useState<'all' | 'real-estate' | 'ivf'>('all');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    async function loadAllData() {
      try {
        const [leadsData, disputesData, visitsData, consultationsData] = await Promise.all([
          DataService.getLeads(),
          DataService.getLeadDisputes(),
          DataService.getSiteVisits(),
          DataService.getProviderConsultations(),
        ]);
        setLeads(leadsData);
        setDisputes(disputesData);
        setSiteVisits(visitsData);
        setConsultations(consultationsData);
      } catch (err) {
        console.error('Failed to load operational reporting data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadAllData();
  }, []);

  const filteredLeads = leads.filter((l) => {
    if (verticalFilter === 'all') return true;
    const v = l.vertical || l.industry;
    if (verticalFilter === 'real-estate') {
      return v === 'real-estate' || Boolean(l.buyerRequirementId) || Boolean(l.propertyId);
    }
    if (verticalFilter === 'ivf') {
      return v === 'ivf' || Boolean(l.ivfProviderId) || Boolean(l.ivfRequirementId);
    }
    return true;
  });

  const totalLeads = filteredLeads.length;
  const contactedLeads = filteredLeads.filter(
    (l) => Boolean(l.lastContactedAt) || ['contacted', 'qualified', 'appointment', 'converted', 'lost'].includes(l.status)
  ).length;

  const contactRate = totalLeads > 0 ? Math.round((contactedLeads / totalLeads) * 100) : 0;

  const visitsCount = verticalFilter !== 'ivf' ? visits.length : 0;
  const consultationsCount = verticalFilter !== 'real-estate' ? consultations.length : 0;
  const totalEngagements = visitsCount + consultationsCount;
  const engagementRate = totalLeads > 0 ? Math.round((totalEngagements / totalLeads) * 100) : 0;

  const convertedLeads = filteredLeads.filter(
    (l) => l.status === 'converted' || l.dealOutcome === 'converted' || l.dealOutcome === 'closed-won'
  ).length;
  const conversionRate = totalLeads > 0 ? Math.round((convertedLeads / totalLeads) * 100) : 0;

  // SLA Compliance
  const slaEvaluations = evaluateLeadsSla(filteredLeads);
  const breachedLeads = filteredLeads.filter((l) => slaEvaluations[l.id]?.isBreached).length;
  const compliantLeads = totalLeads - breachedLeads;
  const slaComplianceRate = totalLeads > 0 ? Math.round((compliantLeads / totalLeads) * 100) : 100;

  // Status breakdown
  const statusCounts: Record<string, number> = {};
  filteredLeads.forEach((l) => {
    statusCounts[l.status] = (statusCounts[l.status] || 0) + 1;
  });

  // Source breakdown
  const sourceCounts: Record<string, number> = {};
  filteredLeads.forEach((l) => {
    const src = l.source || 'Direct Intake';
    sourceCounts[src] = (sourceCounts[src] || 0) + 1;
  });

  // Lost reasons
  const lostReasons: Record<string, number> = {};
  filteredLeads.filter((l) => l.status === 'lost' || l.dealOutcome === 'closed-lost').forEach((l) => {
    const r = l.lossReason || 'Undisclosed';
    lostReasons[r] = (lostReasons[r] || 0) + 1;
  });

  const handleExportCSV = async () => {
    setIsExporting(true);
    try {
      const csv = await DataService.exportOperationalData(
        'leads',
        { vertical: verticalFilter === 'all' ? undefined : verticalFilter },
        adminUser?.role || 'admin',
        adminUser?.name || 'Staff'
      );
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `leadosia_operations_${verticalFilter}_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Failed to export operational data:', err);
      alert('Export failed. Check permissions.');
    } finally {
      setIsExporting(false);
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
            <span className="text-xs font-semibold text-slate-700">Operational Reporting</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            Cross-Vertical Operational Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real performance telemetry, SLA compliance rates, and operational conversion pacing.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          disabled={isExporting}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>{isExporting ? 'Exporting...' : 'Export Audit CSV'}</span>
        </button>
      </div>

      {/* Cross-Vertical Segmented Tabs */}
      <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold self-start max-w-fit">
        <button
          onClick={() => setVerticalFilter('all')}
          className={`px-3 py-1.5 rounded-lg transition-all ${
            verticalFilter === 'all' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All Verticals
        </button>
        <button
          onClick={() => setVerticalFilter('real-estate')}
          className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
            verticalFilter === 'real-estate' ? 'bg-white text-blue-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Real Estate</span>
        </button>
        <button
          onClick={() => setVerticalFilter('ivf')}
          className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
            verticalFilter === 'ivf' ? 'bg-white text-teal-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>IVF & Fertility</span>
        </button>
      </div>

      {/* KPI Conversion Funnel Rates */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">First Contact Rate</div>
          <div className="text-2xl font-bold font-heading text-blue-600">{contactRate}%</div>
          <div className="text-[11px] text-slate-400">{contactedLeads} / {totalLeads} leads contacted</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Visit / Consult Rate</div>
          <div className="text-2xl font-bold font-heading text-teal-600">{engagementRate}%</div>
          <div className="text-[11px] text-slate-400">{totalEngagements} scheduled appointments</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">SLA Compliance Rate</div>
          <div className="text-2xl font-bold font-heading text-emerald-600">{slaComplianceRate}%</div>
          <div className="text-[11px] text-slate-400">{compliantLeads} / {totalLeads} on-time</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Conversion Rate</div>
          <div className="text-2xl font-bold font-heading text-indigo-600">{conversionRate}%</div>
          <div className="text-[11px] text-slate-400">{convertedLeads} successful outcomes</div>
        </div>
      </div>

      {/* Detailed Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Status Distribution */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            Lead Status Distribution
          </h3>
          {Object.keys(statusCounts).length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 font-medium">No lead data yet</div>
          ) : (
            <div className="space-y-2 text-xs">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between p-2 bg-slate-50 rounded-xl">
                  <span className="capitalize font-semibold text-slate-700">{status.replace('_', ' ')}</span>
                  <span className="font-bold font-mono text-slate-900">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Lead Source Breakdown */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            Intake Source Attribution
          </h3>
          {Object.keys(sourceCounts).length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 font-medium">No lead data yet</div>
          ) : (
            <div className="space-y-2 text-xs">
              {Object.entries(sourceCounts).map(([source, count]) => (
                <div key={source} className="flex items-center justify-between p-2 bg-slate-50 rounded-xl">
                  <span className="font-semibold text-slate-700 truncate max-w-[170px]">{source}</span>
                  <span className="font-bold font-mono text-slate-900">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Loss Reason Breakdown */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
            Lost Reasons Audit
          </h3>
          {Object.keys(lostReasons).length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400 font-medium">No lost leads recorded</div>
          ) : (
            <div className="space-y-2 text-xs">
              {Object.entries(lostReasons).map(([reason, count]) => (
                <div key={reason} className="flex items-center justify-between p-2 bg-slate-50 rounded-xl">
                  <span className="font-semibold text-slate-700 truncate max-w-[170px]">{reason}</span>
                  <span className="font-bold font-mono text-red-600">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
