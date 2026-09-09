'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Search,
  ExternalLink,
  Target,
  ArrowUpRight,
  Eye,
  MousePointer,
  CheckCircle2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Campaign } from '@/types/campaign';

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  useEffect(() => {
    async function load() {
      const data = await DataService.getCampaigns();
      setCampaigns(data);
    }
    load();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
          Ad Campaign Performance & Attribution
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Live tracking of media spend, impressions, CTR, qualified lead volume, and CPL across platforms.
        </p>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                <th className="py-3.5 px-4">Campaign Name</th>
                <th className="py-3.5 px-4">Platform</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Spend to Date</th>
                <th className="py-3.5 px-4">Clicks & CTR</th>
                <th className="py-3.5 px-4">Total Leads</th>
                <th className="py-3.5 px-4">Qualified (60+)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Landing Page</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {campaigns.map((camp) => {
                const ctr = ((camp.clicks / camp.impressions) * 100).toFixed(2);
                const cpl = Math.round(camp.spendToDate / (camp.leadsGenerated || 1));
                return (
                  <tr key={camp.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{camp.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">ID: {camp.id}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px]">
                        {camp.platform}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      {camp.clientName}
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-900 font-mono">
                      ₹{camp.spendToDate.toLocaleString()}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-800">{camp.clicks.toLocaleString()} clicks</div>
                      <div className="text-[10px] text-emerald-600 font-semibold">{ctr}% CTR</div>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-blue-600 font-heading text-sm">
                      {camp.leadsGenerated}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-emerald-600">{camp.qualifiedLeads}</div>
                      <div className="text-[10px] text-slate-400">Avg CPL: ₹{cpl}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] uppercase">
                        {camp.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={camp.landingPageUrl}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
                      >
                        <span>View Funnel</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
