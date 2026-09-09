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
  BarChart,
  Bar,
} from 'recharts';
import { DataService } from '@/lib/firebase/firestore';
import { Lead } from '@/types/lead';
import { Client } from '@/types/client';
import { Campaign } from '@/types/campaign';

const leadTrendData = [
  { day: 'Mon', totalLeads: 24, qualified: 18, delivered: 15 },
  { day: 'Tue', totalLeads: 32, qualified: 26, delivered: 22 },
  { day: 'Wed', totalLeads: 28, qualified: 22, delivered: 20 },
  { day: 'Thu', totalLeads: 41, qualified: 34, delivered: 29 },
  { day: 'Fri', totalLeads: 48, qualified: 40, delivered: 36 },
  { day: 'Sat', totalLeads: 36, qualified: 29, delivered: 25 },
  { day: 'Sun', totalLeads: 29, qualified: 23, delivered: 21 },
];

const funnelData = [
  { stage: 'Ad Impressions', count: 485000, pct: '100%' },
  { stage: 'Funnels Clicks', count: 14200, pct: '2.9%' },
  { stage: 'Form Starts', count: 3100, pct: '21.8%' },
  { stage: 'Leads Created', count: 1840, pct: '59.3%' },
  { stage: 'Qualified (60+ Score)', count: 1420, pct: '77.1%' },
  { stage: 'Delivered to Clients', count: 1180, pct: '83.1%' },
  { stage: 'Appointments Booked', count: 412, pct: '34.9%' },
  { stage: 'Closed Revenue Deals', count: 96, pct: '23.3%' },
];

export default function AdminOverviewPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [leadsData, clientsData, campaignsData] = await Promise.all([
        DataService.getLeads(),
        DataService.getClients(),
        DataService.getCampaigns(),
      ]);
      setLeads(leadsData);
      setClients(clientsData);
      setCampaigns(campaignsData);
      setLoading(false);
    }
    loadData();
  }, []);

  const totalLeadsCount = leads.length;
  const qualifiedCount = leads.filter((l) => l.score >= 60).length;
  const highIntentCount = leads.filter((l) => l.score >= 80).length;
  const deliveredCount = leads.filter((l) => l.status === 'delivered' || l.status === 'appointment' || l.status === 'converted').length;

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
            +247 Leads
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
            +18% vs last 7 days
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            Where?
          </div>
          <div className="text-xl font-bold font-heading text-slate-900 mt-1">
            New Town (RE)
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Top catchment volume
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            Why?
          </div>
          <div className="text-xl font-bold font-heading text-blue-600 mt-1">
            4K Drone Reels
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Hook CTR reached 3.8%
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            Needs Attention?
          </div>
          <div className="text-xl font-bold font-heading text-amber-600 mt-1">
            3 Unassigned
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Score &gt; 80 awaiting match
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400 font-heading">
            What Next?
          </div>
          <div className="text-xl font-bold font-heading text-slate-900 mt-1">
            Client Delivery
          </div>
          <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
            Heritage Realty slots open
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
            {totalLeadsCount > 0 ? Math.round((qualifiedCount / totalLeadsCount) * 100) : 85}%
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Scored 60+ on criteria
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
            180 monthly capacity target
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase font-heading">
              Average ROAS
            </span>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-heading text-purple-600 mt-2">
            3.6x
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Closed revenue attribution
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
              <AreaChart data={leadTrendData}>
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
                <YAxis stroke="#94A3B8" fontSize={11} />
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
            {funnelData.slice(1).map((step, idx) => (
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
      </div>
    </div>
  );
}
