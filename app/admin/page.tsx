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
import { Client } from '@/types/client';
import { Campaign } from '@/types/campaign';
import { Appointment } from '@/types/appointment';

export default function AdminOverviewPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [leadsData, clientsData, campaignsData, appointmentsData] = await Promise.all([
        DataService.getLeads(),
        DataService.getClients(),
        DataService.getCampaigns(),
        DataService.getAppointments(),
      ]);
      setLeads(leadsData);
      setClients(clientsData);
      setCampaigns(campaignsData);
      setAppointments(appointmentsData);
      setLoading(false);
    }
    loadData();
  }, []);

  const totalLeadsCount = leads.length;
  const qualifiedCount = leads.filter((l) => l.score >= 60).length;
  const highIntentCount = leads.filter((l) => l.score >= 80).length;
  const unassignedCount = leads.filter((l) => !l.assignedClientId).length;
  const unassignedHighIntentCount = leads.filter((l) => l.score >= 80 && !l.assignedClientId).length;

  // Last 7 days dynamic calculation
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const leadsLast7Days = leads.filter((l) => {
    if (!l.createdAt) return false;
    return new Date(l.createdAt) >= sevenDaysAgo;
  });

  // Top Location calculation
  const locationCounts: Record<string, number> = {};
  leads.forEach((l) => {
    if (l.location && l.location !== 'Not specified') {
      locationCounts[l.location] = (locationCounts[l.location] || 0) + 1;
    }
  });
  const topLocationEntry = Object.entries(locationCounts).sort((a, b) => b[1] - a[1])[0];
  const topLocation = topLocationEntry ? topLocationEntry[0] : 'No lead data yet';

  // Top Campaign calculation
  const topCampaign =
    campaigns.length > 0
      ? [...campaigns].sort((a, b) => (b.leadsGenerated || 0) - (a.leadsGenerated || 0))[0]
      : null;

  // Capacity calculation
  const totalMonthlyCapacity = clients.reduce((sum, c) => sum + (c.monthlyCapacity || 0), 0);
  const openCapacityClients = clients.filter((c) => (c.leadsDeliveredCount || 0) < (c.monthlyCapacity || 0));

  // Dynamic 7-day pacing trend chart data
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const trendData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(today.getDate() - i);
    const dayStr = d.toISOString().split('T')[0];
    const dayName = daysOfWeek[d.getDay()];

    const dayLeads = leads.filter((l) => l.createdAt && l.createdAt.startsWith(dayStr));
    trendData.push({
      day: dayName,
      totalLeads: dayLeads.length,
      qualified: dayLeads.filter((l) => l.score >= 60).length,
      delivered: dayLeads.filter((l) => ['delivered', 'appointment', 'converted'].includes(l.status)).length,
    });
  }

  // Dynamic Funnel calculations from real records
  const totalImpressions = campaigns.reduce((sum, c) => sum + (c.impressions || 0), 0);
  const totalClicks = campaigns.reduce((sum, c) => sum + (c.clicks || 0), 0);
  const deliveredCount = leads.filter((l) => ['delivered', 'appointment', 'converted'].includes(l.status)).length;
  const convertedDealsCount = leads.filter((l) => l.status === 'converted').length;
  const appointmentsCount = appointments.length;

  const funnelSteps = [
    { stage: 'Ad Impressions', count: totalImpressions, pct: totalImpressions > 0 ? '100%' : 'No data yet' },
    {
      stage: 'Funnel Clicks',
      count: totalClicks,
      pct: totalImpressions > 0 ? `${((totalClicks / totalImpressions) * 100).toFixed(1)}%` : 'No data yet',
    },
    { stage: 'Leads Created', count: totalLeadsCount, pct: totalClicks > 0 ? `${((totalLeadsCount / totalClicks) * 100).toFixed(1)}%` : totalLeadsCount > 0 ? '100%' : 'No data yet' },
    {
      stage: 'Qualified (60+ Score)',
      count: qualifiedCount,
      pct: totalLeadsCount > 0 ? `${((qualifiedCount / totalLeadsCount) * 100).toFixed(1)}%` : 'No data yet',
    },
    {
      stage: 'Delivered to Clients',
      count: deliveredCount,
      pct: qualifiedCount > 0 ? `${((deliveredCount / qualifiedCount) * 100).toFixed(1)}%` : 'No data yet',
    },
    {
      stage: 'Appointments Booked',
      count: appointmentsCount,
      pct: totalLeadsCount > 0 ? `${((appointmentsCount / totalLeadsCount) * 100).toFixed(1)}%` : appointmentsCount > 0 ? '100%' : 'No data yet',
    },
    {
      stage: 'Closed Deals',
      count: convertedDealsCount,
      pct: deliveredCount > 0 ? `${((convertedDealsCount / deliveredCount) * 100).toFixed(1)}%` : convertedDealsCount > 0 ? '100%' : 'No data yet',
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Page Title & Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
            Growth Control Room Overview
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time pipeline health, 0–100 qualification telemetry, and active campaign velocity.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            System Status: 100% Operational
          </span>
          <Link
            href="/admin/leads"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all"
          >
            Manage All Leads
          </Link>
        </div>
      </div>

      {/* 5 Critical Questions First-Screen Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            What Happened?
          </div>
          <div className="text-xl font-bold font-heading text-slate-900 mt-1">
            +{leadsLast7Days.length} Leads
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
            Last 7 days intake
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            Where?
          </div>
          <div className="text-xl font-bold font-heading text-slate-900 mt-1 truncate" title={topLocation}>
            {topLocation}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Top catchment volume
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            Why?
          </div>
          <div className="text-xl font-bold font-heading text-blue-600 mt-1 truncate" title={topCampaign?.name || 'Campaign Pacing'}>
            {topCampaign ? topCampaign.name : 'No campaigns yet'}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {topCampaign && topCampaign.impressions > 0
              ? `${((topCampaign.clicks / topCampaign.impressions) * 100).toFixed(1)}% CTR`
              : 'Performance campaign attribution'}
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            Needs Attention?
          </div>
          <div className="text-xl font-bold font-heading text-amber-600 mt-1">
            {unassignedCount} Unassigned
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {unassignedHighIntentCount} high-intent (80+) awaiting client
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            What Next?
          </div>
          <div className="text-xl font-bold font-heading text-slate-900 mt-1 truncate">
            {openCapacityClients.length > 0 ? 'Client Delivery' : clients.length > 0 ? 'Capacity Full' : 'Onboard Clients'}
          </div>
          <p className="text-[11px] text-blue-600 font-semibold mt-0.5 truncate">
            {openCapacityClients.length > 0
              ? `${openCapacityClients[0].companyName} slots open`
              : clients.length > 0
              ? 'All partner quotas filled'
              : 'Add partner clients'}
          </p>
        </div>
      </div>

      {/* Main KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase font-heading">
              Total Intake
            </span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 mt-2">
            {totalLeadsCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {highIntentCount} High Intent (80+)
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase font-heading">
              Qualification Rate
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-heading text-emerald-600 mt-2">
            {totalLeadsCount > 0 ? Math.round((qualifiedCount / totalLeadsCount) * 100) : 0}%
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {qualifiedCount} scored 60+ on criteria
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase font-heading">
              Active Clients
            </span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 mt-2">
            {clients.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {totalMonthlyCapacity > 0 ? `${totalMonthlyCapacity} monthly quota target` : 'No partner quota configured'}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase font-heading">
              Average ROAS
            </span>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-xl sm:text-2xl font-extrabold font-heading text-slate-700 mt-2">
            No data yet
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Requires closed revenue postbacks
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Trend Area Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-bold text-base text-slate-900">
                Lead Volume & Qualification Velocity (Last 7 Days)
              </h3>
              <p className="text-xs text-slate-400">
                Comparison of raw submissions vs 60+ algorithmic qualification.
              </p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold">
              Weekly Pacing
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E4FD8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#1E4FD8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorQual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0A1B3D',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                    border: 'none',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="totalLeads"
                  stroke="#1E4FD8"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                  name="Raw Leads"
                />
                <Area
                  type="monotone"
                  dataKey="qualified"
                  stroke="#16A34A"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorQual)"
                  name="Qualified (60+)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funnel Dropoff Table */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
          <h3 className="font-heading font-bold text-base text-slate-900">
            Pipeline Conversion Funnel
          </h3>
          <p className="text-xs text-slate-400">
            End-to-end attribution dropoff rates.
          </p>

          <div className="space-y-2.5">
            {funnelSteps.map((step, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <span className="text-slate-600 truncate max-w-[150px]">{step.stage}</span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-slate-900 font-bold">{step.count.toLocaleString()}</span>
                  <span className="text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-semibold">
                    {step.pct}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Priority Action Required Queue */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="font-heading font-bold text-base text-slate-900">
              High-Intent Leads Awaiting Immediate Attention
            </h3>
          </div>
          <Link
            href="/admin/leads"
            className="text-xs font-bold text-blue-600 hover:text-blue-800"
          >
            Open Full Lead Table →
          </Link>
        </div>

        {leads.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No incoming leads yet. Once leads are submitted, high-intent opportunities will appear here for priority action.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {leads.slice(0, 3).map((lead) => (
              <div
                key={lead.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center">
                    {lead.score}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                      <span>{lead.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase font-semibold">
                        {lead.industry}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Budget: {lead.budget || 'Not stated'} • Location: {lead.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      lead.status === 'delivered'
                        ? 'bg-blue-50 text-blue-700'
                        : lead.status === 'appointment'
                        ? 'bg-purple-50 text-purple-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {lead.status}
                  </span>
                  <Link
                    href="/admin/leads"
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-semibold transition-colors"
                  >
                    Inspect & Match
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

