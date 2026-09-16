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
  Plus,
  Trash2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Campaign } from '@/types/campaign';
import { Client } from '@/types/client';

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState<'real-estate' | 'healthcare' | 'b2b'>('real-estate');
  const [platform, setPlatform] = useState<'Google Ads' | 'Meta Ads' | 'LinkedIn Ads' | 'YouTube Ads' | 'Omni-channel'>('Google Ads');
  const [selectedClientId, setSelectedClientId] = useState('');
  const [landingPageUrl, setLandingPageUrl] = useState('/contact');
  const [budgetMonthly, setBudgetMonthly] = useState(50000);
  const [status, setStatus] = useState<'active' | 'learning' | 'paused' | 'completed'>('active');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const [camps, clientList] = await Promise.all([
      DataService.getCampaigns(),
      DataService.getClients(),
    ]);
    setCampaigns(camps);
    setClients(clientList);
  }

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    setFormError(null);

    const matchedClient = clients.find((c) => c.id === selectedClientId);

    try {
      const campaignPayload: Omit<Campaign, 'id'> = {
        name: name.trim(),
        industry,
        platform,
        clientName: matchedClient?.companyName || 'Internal / General',
        landingPageUrl: landingPageUrl.trim() || '/contact',
        budgetMonthly: Number(budgetMonthly) || 0,
        spendToDate: 0,
        impressions: 0,
        clicks: 0,
        leadsGenerated: 0,
        qualifiedLeads: 0,
        appointments: 0,
        conversions: 0,
        status,
        startDate: new Date().toISOString().split('T')[0],
      };

      if (selectedClientId && selectedClientId.trim() !== '') {
        campaignPayload.clientId = selectedClientId.trim();
      }

      await DataService.createCampaign(campaignPayload);

      setShowAddModal(false);
      setName('');
      setSelectedClientId('');
      setLandingPageUrl('/contact');
      await loadData();
    } catch (err: any) {
      console.error('Failed to create campaign:', err);
      setFormError(err?.message || 'Failed to create campaign. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCampaign = async (id: string, campName: string) => {
    if (!confirm(`Are you sure you want to permanently delete campaign "${campName}"?`)) return;
    try {
      await DataService.deleteCampaign(id);
      await loadData();
    } catch (err: any) {
      alert(`Could not delete campaign: ${err?.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
            Ad Campaign Performance & Attribution
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Live tracking of media spend, impressions, CTR, qualified lead volume, and CPL across platforms.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Campaign</span>
        </button>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        {campaigns.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">No ad campaigns launched yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mb-5">
              Launch performance campaigns to track spend, lead generation, and attribution across platforms.
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Campaign</span>
            </button>
          </div>
        ) : (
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
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {campaigns.map((camp) => {
                  const ctr =
                    camp.impressions > 0
                      ? `${((camp.clicks / camp.impressions) * 100).toFixed(2)}% CTR`
                      : 'No data yet';
                  const cpl =
                    camp.leadsGenerated > 0 && camp.spendToDate > 0
                      ? `Avg CPL: ₹${Math.round(camp.spendToDate / camp.leadsGenerated)}`
                      : 'No data yet';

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
                        {camp.clientName || 'Internal'}
                      </td>

                      <td className="py-3.5 px-4 font-bold text-slate-900 font-mono">
                        {camp.spendToDate > 0 ? `₹${camp.spendToDate.toLocaleString()}` : '₹0'}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-medium text-slate-800">
                          {camp.clicks > 0 ? `${camp.clicks.toLocaleString()} clicks` : '0 clicks'}
                        </div>
                        <div className="text-[10px] text-emerald-600 font-semibold">{ctr}</div>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-blue-600 font-heading text-sm">
                        {camp.leadsGenerated}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-bold text-emerald-600">{camp.qualifiedLeads}</div>
                        <div className="text-[10px] text-slate-400">{cpl}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] uppercase">
                          {camp.status}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {camp.landingPageUrl && (
                            <Link
                              href={camp.landingPageUrl}
                              target="_blank"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
                            >
                              <span>Funnel</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                          )}
                          <button
                            onClick={() => handleDeleteCampaign(camp.id, camp.name)}
                            title="Delete Campaign"
                            className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Campaign Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold font-heading text-slate-900">
              Create New Campaign
            </h3>

            {formError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateCampaign} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Campaign Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Google Search - Luxury Real Estate"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Industry
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="real-estate">Real Estate</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="b2b">B2B SaaS</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Platform
                  </label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="Google Ads">Google Ads</option>
                    <option value="Meta Ads">Meta Ads</option>
                    <option value="LinkedIn Ads">LinkedIn Ads</option>
                    <option value="YouTube Ads">YouTube Ads</option>
                    <option value="Omni-channel">Omni-channel</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Assign Partner Client
                </label>
                <select
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                >
                  <option value="">Internal / Agency General</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.companyName} ({c.industry})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Monthly Budget (₹)
                  </label>
                  <input
                    type="number"
                    value={budgetMonthly}
                    onChange={(e) => setBudgetMonthly(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="active">Active</option>
                    <option value="learning">Learning</option>
                    <option value="paused">Paused</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Landing Page / Funnel URL
                </label>
                <input
                  type="text"
                  value={landingPageUrl}
                  onChange={(e) => setLandingPageUrl(e.target.value)}
                  placeholder="/contact or /growth-audit"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? 'Creating...' : 'Create Campaign'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

