'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  Building2,
  X,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Tag,
  ShieldCheck,
  Zap,
  Trash2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Lead, LeadStatus, LeadActivity } from '@/types/lead';
import { Client } from '@/types/client';
import { matchLeadToClients, ClientMatchResult } from '@/lib/matching/matchingEngine';

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [minScoreFilter, setMinScoreFilter] = useState('0');

  // Selected lead for detail modal
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [activities, setActivities] = useState<LeadActivity[]>([]);
  const [clientMatches, setClientMatches] = useState<ClientMatchResult[]>([]);

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    const [leadsData, clientsData] = await Promise.all([
      DataService.getLeads(),
      DataService.getClients(),
    ]);
    setLeads(leadsData);
    setClients(clientsData);
    setLoading(false);
  }

  const handleSelectLead = async (lead: Lead) => {
    setSelectedLead(lead);
    const acts = await DataService.getLeadActivities(lead.id);
    setActivities(acts);
    const matches = matchLeadToClients(lead, clients);
    setClientMatches(matches);
  };

  const handleUpdateStatus = async (newStatus: LeadStatus) => {
    if (!selectedLead) return;
    await DataService.updateLeadStatus(selectedLead.id, newStatus, 'Super Admin');
    const updated = { ...selectedLead, status: newStatus };
    setSelectedLead(updated);
    loadAll();
  };

  const handleAssignClient = async (client: Client) => {
    if (!selectedLead) return;
    await DataService.assignLead(selectedLead.id, client.id, client.companyName, 'Super Admin');
    const updated: Lead = {
      ...selectedLead,
      assignedClientId: client.id,
      assignedClientName: client.companyName,
      status: 'delivered',
    };
    setSelectedLead(updated);
    loadAll();
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this lead?')) return;
    await DataService.deleteLead(id);
    setSelectedLead(null);
    loadAll();
  };

  const handleExportCSV = () => {
    const headers = ['ID,Name,Email,Phone,Industry,Budget,Location,Score,Intent,Status,Client,CreatedAt'];
    const rows = leads.map((l) =>
      `"${l.id}","${l.name}","${l.email}","${l.phone}","${l.industry}","${l.budget || ''}","${l.location || ''}",${l.score},"${l.intent}","${l.status}","${l.assignedClientName || 'Unassigned'}","${l.createdAt}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `leadosia_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered leads
  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search) ||
      (l.company && l.company.toLowerCase().includes(search.toLowerCase()));

    const matchesIndustry =
      industryFilter === 'all' ||
      l.industry === industryFilter ||
      (industryFilter === 'ivf-fertility' && (l.industry as string) === 'healthcare') ||
      (industryFilter === 'study-abroad-events' && (l.industry as string) === 'b2b');
    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    const matchesScore = l.score >= parseInt(minScoreFilter, 10);

    return matchesSearch && matchesIndustry && matchesStatus && matchesScore;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
            Lead Management & Algorithmic Scoring
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Filter, inspect 0–100 score breakdowns, review UTM attribution, and match opportunities to active clients.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft-sm transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export to CSV</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-soft-sm flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone, or company..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Industry Filter */}
        <select
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Industries</option>
          <option value="real-estate">Real Estate</option>
          <option value="ivf-fertility">IVF & Fertility</option>
          <option value="study-abroad-events">Study Abroad & Corporate Events</option>
          <option value="healthcare">Healthcare (Legacy)</option>
          <option value="b2b">B2B SaaS (Legacy)</option>
        </select>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="qualified">Qualified</option>
          <option value="delivered">Delivered</option>
          <option value="appointment">Appointment</option>
          <option value="converted">Converted</option>
        </select>

        {/* Min Score */}
        <select
          value={minScoreFilter}
          onChange={(e) => setMinScoreFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="0">Score: Any</option>
          <option value="60">Score: 60+ (High Intent)</option>
          <option value="80">Score: 80+ (Very High Intent)</option>
        </select>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                <th className="py-3.5 px-4">Score</th>
                <th className="py-3.5 px-4">Lead Contact</th>
                <th className="py-3.5 px-4">Industry & Requirement</th>
                <th className="py-3.5 px-4">Budget / Intent</th>
                <th className="py-3.5 px-4">Attribution Source</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredLeads.map((lead) => {
                const isHigh = lead.score >= 80;
                const isMed = lead.score >= 60;
                return (
                  <tr
                    key={lead.id}
                    onClick={() => handleSelectLead(lead)}
                    className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                  >
                    {/* Score */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-9 h-9 rounded-xl font-bold font-heading text-xs flex items-center justify-center shadow-sm ${
                            isHigh
                              ? 'bg-blue-600 text-white'
                              : isMed
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {lead.score}
                        </span>
                      </div>
                    </td>

                    {/* Lead Contact */}
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{lead.name}</div>
                      <div className="text-[11px] text-slate-400">{lead.phone}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-[150px]">{lead.email}</div>
                    </td>

                    {/* Industry */}
                    <td className="py-3 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold uppercase text-[10px] mb-1">
                        {lead.industry === 'real-estate'
                          ? 'Real Estate'
                          : lead.industry === 'ivf-fertility'
                          ? 'IVF & Fertility'
                          : lead.industry === 'study-abroad-events'
                          ? 'Study Abroad & Events'
                          : lead.industry}
                      </span>
                      <div className="text-[11px] text-slate-500 truncate max-w-[180px]">
                        {lead.industryData?.propertyConfiguration ||
                          lead.industryData?.bhk ||
                          lead.industryData?.treatment ||
                          lead.industryData?.studyAbroadService ||
                          lead.industryData?.eventRequirement ||
                          lead.industryData?.serviceRequired ||
                          lead.location ||
                          'Metropolitan'}
                      </div>
                    </td>

                    {/* Budget & Intent */}
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{lead.budget || 'Indicative'}</div>
                      <div className="text-[10px] text-blue-600 font-medium capitalize">
                        {lead.intent.replace('-', ' ')} Intent
                      </div>
                    </td>

                    {/* Attribution */}
                    <td className="py-3 px-4">
                      <div className="text-slate-800 font-medium truncate max-w-[140px]">{lead.source}</div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {lead.attribution?.utmSource || 'direct'}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          lead.status === 'delivered'
                            ? 'bg-blue-100 text-blue-800'
                            : lead.status === 'appointment'
                            ? 'bg-purple-100 text-purple-800'
                            : lead.status === 'converted'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>

                    {/* Client */}
                    <td className="py-3 px-4">
                      <span className="text-slate-700 font-medium truncate max-w-[130px] block">
                        {lead.assignedClientName || '— Unassigned —'}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectLead(lead);
                        }}
                        className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-semibold transition-colors"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400 text-xs">
                    <Users className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                    <p className="font-semibold text-slate-600">No leads recorded yet</p>
                    <p className="text-[11px] mt-0.5">
                      {leads.length === 0
                        ? 'New leads from public forms will automatically populate here.'
                        : 'No leads match the active search and filter criteria.'}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Detail Slide-Over Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl overflow-y-auto p-6 md:p-8 flex flex-col justify-between border-l border-slate-200">
            <div className="space-y-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-extrabold text-lg flex items-center justify-center font-heading">
                    {selectedLead.score}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-blue-600 tracking-wider">
                      {selectedLead.intent.replace('-', ' ')} Intent • Reference #{selectedLead.id}
                    </div>
                    <h3 className="text-xl font-bold font-heading text-slate-900">
                      {selectedLead.name}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Updater Bar */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Pipeline Stage:</span>
                <div className="flex flex-wrap gap-1.5">
                  {(['new', 'qualified', 'delivered', 'appointment', 'converted'] as LeadStatus[]).map(
                    (st) => (
                      <button
                        key={st}
                        onClick={() => handleUpdateStatus(st)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase transition-all ${
                          selectedLead.status === st
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                  Contact Coordinates
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Email</span>
                    <span className="font-semibold text-slate-900">{selectedLead.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Phone</span>
                    <span className="font-semibold text-slate-900">{selectedLead.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Location</span>
                    <span className="font-semibold text-slate-900">{selectedLead.location || 'Metropolitan'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Budget Indicated</span>
                    <span className="font-semibold text-slate-900">{selectedLead.budget || 'Not specified'}</span>
                  </div>
                </div>
              </div>

              {/* Industry Requirements & Specifications */}
              {selectedLead.industryData && Object.keys(selectedLead.industryData).length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                    Industry Requirements & Intake Specs
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    {selectedLead.industryData.propertyType && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Property Type</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.propertyType}</span>
                      </div>
                    )}
                    {(selectedLead.industryData.propertyConfiguration || selectedLead.industryData.bhk) && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Configuration</span>
                        <span className="font-semibold text-slate-900">
                          {selectedLead.industryData.propertyConfiguration || selectedLead.industryData.bhk}
                        </span>
                      </div>
                    )}
                    {selectedLead.industryData.purchaseHorizon && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Purchase Horizon</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.purchaseHorizon}</span>
                      </div>
                    )}
                    {selectedLead.industryData.treatment && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Treatment / Service</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.treatment}</span>
                      </div>
                    )}
                    {selectedLead.industryData.appointmentTimeline && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Appointment Timeline</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.appointmentTimeline}</span>
                      </div>
                    )}
                    {selectedLead.industryData.studyAbroadService && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Study Abroad Service</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.studyAbroadService}</span>
                      </div>
                    )}
                    {selectedLead.industryData.targetDestination && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Target Destination</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.targetDestination}</span>
                      </div>
                    )}
                    {selectedLead.industryData.eventRequirement && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Event Requirement</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.eventRequirement}</span>
                      </div>
                    )}
                    {selectedLead.industryData.eventTimeline && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Event Timeline</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.eventTimeline}</span>
                      </div>
                    )}
                    {selectedLead.industryData.company && (
                      <div>
                        <span className="text-slate-400 block text-[10px]">Company / Organization</span>
                        <span className="font-semibold text-slate-900">{selectedLead.industryData.company}</span>
                      </div>
                    )}
                    {selectedLead.notes && (
                      <div className="col-span-2">
                        <span className="text-slate-400 block text-[10px]">Notes / Preferences</span>
                        <span className="font-medium text-slate-800">{selectedLead.notes}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 0-100 Score Breakdown Visualization */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                  Transparent 0–100 Score Breakdown
                </h4>
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-sm space-y-2.5">
                  {selectedLead.scoreBreakdown?.factors.map((f, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="font-semibold text-slate-800">{f.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500">{f.reason}</span>
                        <span className="font-bold text-blue-600 font-mono">
                          +{f.points} pts
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client Matching Algorithm Drawer */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                    Algorithmic Client Match (Top Ranked)
                  </h4>
                  <span className="text-[11px] text-blue-600 font-bold">Capacity Aware</span>
                </div>

                <div className="space-y-2">
                  {clientMatches.slice(0, 2).map((match, idx) => (
                    <div
                      key={match.client.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs">
                            {match.client.companyName}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-bold text-[10px]">
                            {match.matchScore}% Match
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                          {match.reasons.join(' • ')}
                        </div>
                      </div>

                      <button
                        onClick={() => handleAssignClient(match.client)}
                        disabled={selectedLead.assignedClientId === match.client.id}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-sm transition-all flex items-center gap-1 ${
                          selectedLead.assignedClientId === match.client.id
                            ? 'bg-emerald-600 text-white cursor-default'
                            : 'bg-blue-600 hover:bg-blue-500 text-white'
                        }`}
                      >
                        {selectedLead.assignedClientId === match.client.id ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Delivered</span>
                          </>
                        ) : (
                          <>
                            <Zap className="w-3.5 h-3.5" />
                            <span>Deliver Lead</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Marketing Attribution */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                  Marketing Origin & Attribution
                </h4>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-1 font-mono text-slate-600">
                  <div>Source: {selectedLead.attribution?.utmSource || 'direct'}</div>
                  <div>Campaign: {selectedLead.attribution?.utmCampaign || 'Organic'}</div>
                  <div>Landing Page: {selectedLead.attribution?.landingPage}</div>
                  <div>Device: {selectedLead.attribution?.device || 'desktop'}</div>
                </div>
              </div>

              {/* Complete Activity Timeline */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                  Historical Activity Timeline
                </h4>
                <div className="space-y-2 pl-2 border-l-2 border-slate-200">
                  {activities.map((act) => (
                    <div key={act.id} className="relative pl-4 text-xs">
                      <span className="absolute -left-[11px] top-1.5 w-2 h-2 rounded-full bg-blue-600" />
                      <div className="font-bold text-slate-800">{act.description}</div>
                      <div className="text-[10px] text-slate-400">
                        By {act.performedBy} • {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => handleDeleteLead(selectedLead.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-xs font-bold text-red-600 border border-red-200 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Lead</span>
              </button>
              <button
                onClick={() => setSelectedLead(null)}
                className="px-5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
