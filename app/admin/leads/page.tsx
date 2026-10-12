'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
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
  ShieldAlert,
  Zap,
  Trash2,
  Lock,
  ExternalLink,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { DataService, maskPhoneNumber, maskEmailAddress } from '@/lib/firebase/firestore';
import { Lead, LeadStatus, LeadActivity, LeadPriority, ContactAuthorizationStatus } from '@/types/lead';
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
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [contactAuthFilter, setContactAuthFilter] = useState('all');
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
    const headers = [
      'ID,LeadType,Name,Email,Phone,Industry,Property,MatchScore,MatchBand,Priority,ContactAuth,Status,AssignedTo,NextFollowUp,CreatedAt',
    ];
    const rows = leads.map((l) =>
      `"${l.id}","${l.leadType}","${l.name}","${l.contactAuthorizationStatus === 'approved' ? l.email : maskEmailAddress(l.email)}","${l.contactAuthorizationStatus === 'approved' ? l.phone : maskPhoneNumber(l.phone)}","${l.industry}","${l.industryData?.propertyTitle || ''}",${l.matchScore || l.score},"${l.matchBand || ''}","${l.leadPriority || 'medium'}","${l.contactAuthorizationStatus || 'not_requested'}","${l.status}","${l.assignedName || l.assignedClientName || 'Unassigned'}","${l.nextFollowUpAt || ''}","${l.createdAt}"`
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
      l.id.toLowerCase().includes(search.toLowerCase()) ||
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search) ||
      (l.company && l.company.toLowerCase().includes(search.toLowerCase())) ||
      (l.industryData?.propertyTitle &&
        l.industryData.propertyTitle.toLowerCase().includes(search.toLowerCase())) ||
      (l.assignedName && l.assignedName.toLowerCase().includes(search.toLowerCase())) ||
      (l.matchId && l.matchId.toLowerCase().includes(search.toLowerCase()));

    const matchesIndustry =
      industryFilter === 'all' ||
      l.industry === industryFilter ||
      l.vertical === industryFilter ||
      (industryFilter === 'ivf-fertility' && (l.industry as string) === 'healthcare') ||
      (industryFilter === 'study-abroad-events' && (l.industry as string) === 'b2b');

    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || (l.leadPriority || 'medium') === priorityFilter;
    const matchesAuth =
      contactAuthFilter === 'all' || (l.contactAuthorizationStatus || 'not_requested') === contactAuthFilter;
    const matchesScore = (l.matchScore ?? l.score) >= parseInt(minScoreFilter, 10);

    return matchesSearch && matchesIndustry && matchesStatus && matchesPriority && matchesAuth && matchesScore;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Lead Management & Controlled Routing
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-700">
              Phase 6 CRM
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage marketplace match leads, assign sales staff, authorize controlled contact exchange, track site visits & deals.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/site-visits"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft-sm transition-all"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>Site Visits</span>
          </Link>
          <Link
            href="/admin/deals"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft-sm transition-all"
          >
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span>Deals & Conversion</span>
          </Link>
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-soft-sm flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Lead ID, property, buyer, seller, or staff..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Industry / Vertical Filter */}
        <select
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Verticals</option>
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
          <option value="assigned">Assigned</option>
          <option value="contact_pending">Contact Pending</option>
          <option value="contact_authorized">Contact Authorized</option>
          <option value="contacted">Contacted</option>
          <option value="visit_requested">Visit Requested</option>
          <option value="visit_scheduled">Visit Scheduled</option>
          <option value="visit_completed">Visit Completed</option>
          <option value="negotiation">Negotiation</option>
          <option value="converted">Converted</option>
          <option value="lost">Lost</option>
          <option value="closed">Closed</option>
          <option value="delivered">Delivered (Legacy)</option>
          <option value="qualified">Qualified (Legacy)</option>
        </select>

        {/* Priority Filter */}
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Priorities</option>
          <option value="urgent">Urgent Priority</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        {/* Contact Authorization Filter */}
        <select
          value={contactAuthFilter}
          onChange={(e) => setContactAuthFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Contact Auth</option>
          <option value="approved">Approved / Authorized</option>
          <option value="requested">Pending Authorization</option>
          <option value="not_requested">Not Requested (Masked)</option>
          <option value="revoked">Revoked</option>
        </select>

        {/* Min Score */}
        <select
          value={minScoreFilter}
          onChange={(e) => setMinScoreFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="0">Score: Any</option>
          <option value="60">Score: 60+ (Potential)</option>
          <option value="75">Score: 75+ (Strong Match)</option>
          <option value="90">Score: 90+ (Excellent)</option>
        </select>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                <th className="py-3.5 px-4">Score & Band</th>
                <th className="py-3.5 px-4">Buyer / Lead</th>
                <th className="py-3.5 px-4">Requirement / Property</th>
                <th className="py-3.5 px-4">Status & Priority</th>
                <th className="py-3.5 px-4">Contact Clearance</th>
                <th className="py-3.5 px-4">Assigned To</th>
                <th className="py-3.5 px-4">Next Follow-Up</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredLeads.map((lead) => {
                const displayScore = lead.matchScore ?? lead.score;
                const isMarketplace = Boolean(lead.matchId || lead.leadType === 'buyer-property-match');
                const isContactAuthorized = lead.contactAuthorizationStatus === 'approved';

                return (
                  <tr
                    key={lead.id}
                    onClick={() => handleSelectLead(lead)}
                    className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                  >
                    {/* Score & Band */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-9 h-9 rounded-xl font-bold font-heading text-xs flex items-center justify-center shadow-sm ${
                            displayScore >= 90
                              ? 'bg-purple-600 text-white'
                              : displayScore >= 75
                              ? 'bg-blue-600 text-white'
                              : displayScore >= 60
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {displayScore}
                        </span>
                        {isMarketplace && lead.matchBand && (
                          <div>
                            <span className="text-[10px] font-bold text-slate-600 block uppercase">
                              {lead.matchBand}
                            </span>
                            <span className="text-[9px] text-blue-600 font-medium">Match</span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Buyer / Lead Contact */}
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{lead.name}</div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono mt-0.5">
                        {isContactAuthorized ? (
                          <>
                            <ShieldCheck className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                            <span>{lead.phone}</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3 h-3 text-amber-500 flex-shrink-0" />
                            <span>{maskPhoneNumber(lead.phone)}</span>
                          </>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono truncate max-w-[150px]">
                        {isContactAuthorized ? lead.email : maskEmailAddress(lead.email)}
                      </div>
                    </td>

                    {/* Requirement / Property */}
                    <td className="py-3 px-4">
                      {isMarketplace && lead.industryData?.propertyTitle ? (
                        <div>
                          <span className="font-semibold text-slate-900 block truncate max-w-[200px]">
                            {lead.industryData.propertyTitle}
                          </span>
                          <span className="text-[11px] text-slate-500 block">
                            {lead.industryData?.bhk || ''} • {lead.industryData?.locality || lead.location || 'Kolkata'}
                          </span>
                          {lead.budget && (
                            <span className="text-[10px] text-emerald-700 font-bold block">
                              {lead.budget}
                            </span>
                          )}
                        </div>
                      ) : (
                        <div>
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
                              lead.location ||
                              'Metropolitan'}
                          </div>
                        </div>
                      )}
                    </td>

                    {/* Status & Priority */}
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1 items-start">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            lead.status === 'converted'
                              ? 'bg-emerald-100 text-emerald-800'
                              : lead.status === 'negotiation'
                              ? 'bg-amber-100 text-amber-800'
                              : lead.status === 'visit_scheduled' || lead.status === 'visit_completed'
                              ? 'bg-purple-100 text-purple-800'
                              : lead.status === 'contact_authorized' || lead.status === 'contacted'
                              ? 'bg-blue-100 text-blue-800'
                              : lead.status === 'lost' || lead.status === 'invalid'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {lead.status.replace('_', ' ')}
                        </span>
                        {lead.leadPriority && (
                          <span
                            className={`text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded ${
                              lead.leadPriority === 'urgent'
                                ? 'bg-red-50 text-red-600 border border-red-200'
                                : lead.leadPriority === 'high'
                                ? 'bg-orange-50 text-orange-600'
                                : 'text-slate-400'
                            }`}
                          >
                            {lead.leadPriority} Priority
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Contact Clearance */}
                    <td className="py-3 px-4">
                      {isContactAuthorized ? (
                        <div className="flex items-center gap-1.5 text-emerald-600 font-semibold text-[11px]">
                          <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>Authorized</span>
                        </div>
                      ) : lead.contactAuthorizationStatus === 'requested' ? (
                        <div className="flex items-center gap-1.5 text-amber-600 font-semibold text-[11px]">
                          <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>Pending Approval</span>
                        </div>
                      ) : lead.contactAuthorizationStatus === 'revoked' ? (
                        <div className="flex items-center gap-1.5 text-red-600 font-semibold text-[11px]">
                          <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>Revoked</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                          <Lock className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>Masked</span>
                        </div>
                      )}
                    </td>

                    {/* Assigned To */}
                    <td className="py-3 px-4">
                      {lead.assignedName || lead.assignedClientName ? (
                        <div>
                          <span className="font-semibold text-slate-800 block truncate max-w-[130px]">
                            {lead.assignedName || lead.assignedClientName}
                          </span>
                          <span className="text-[10px] text-slate-400 capitalize">
                            {lead.assignedRole || 'Client'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-[11px]">— Unassigned —</span>
                      )}
                    </td>

                    {/* Next Follow-Up */}
                    <td className="py-3 px-4">
                      {lead.nextFollowUpAt ? (
                        <div>
                          <span className="font-semibold text-slate-800 text-[11px] block">
                            {new Date(lead.nextFollowUpAt).toLocaleDateString([], {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {new Date(lead.nextFollowUpAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-[11px]">None set</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectLead(lead);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                        >
                          Quick View
                        </button>
                        <Link
                          href={`/admin/leads/${lead.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-xs font-bold transition-all flex items-center gap-1"
                        >
                          <span>Manage</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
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
                        ? 'New leads from public forms and approved matches will automatically populate here.'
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
                    {selectedLead.matchScore ?? selectedLead.score}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-blue-600 tracking-wider">
                      {selectedLead.intent?.replace('-', ' ') || 'High'} Intent • #{selectedLead.id}
                    </div>
                    <h3 className="text-xl font-bold font-heading text-slate-900">
                      {selectedLead.name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/admin/leads/${selectedLead.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all"
                  >
                    <span>Full 360° Lead Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Status Updater Bar */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Pipeline Status:</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                    {selectedLead.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      'new',
                      'assigned',
                      'contact_pending',
                      'contact_authorized',
                      'contacted',
                      'visit_scheduled',
                      'visit_completed',
                      'negotiation',
                      'converted',
                      'lost',
                    ] as LeadStatus[]
                  ).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleUpdateStatus(st)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                        selectedLead.status === st
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Information & Privacy Clearance */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                    Contact Coordinates & Privacy
                  </h4>
                  {selectedLead.contactAuthorizationStatus === 'approved' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Authorized by {selectedLead.contactAuthorizedBy || 'Admin'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600">
                      <Lock className="w-3.5 h-3.5" />
                      Controlled Privacy Masking
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Email</span>
                    <span className="font-semibold text-slate-900 font-mono">
                      {selectedLead.contactAuthorizationStatus === 'approved'
                        ? selectedLead.email
                        : maskEmailAddress(selectedLead.email)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Phone</span>
                    <span className="font-semibold text-slate-900 font-mono">
                      {selectedLead.contactAuthorizationStatus === 'approved'
                        ? selectedLead.phone
                        : maskPhoneNumber(selectedLead.phone)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Location</span>
                    <span className="font-semibold text-slate-900">
                      {selectedLead.location || selectedLead.industryData?.locality || 'Metropolitan'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Budget Indicated</span>
                    <span className="font-semibold text-slate-900">
                      {selectedLead.budget || 'Not specified'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Marketplace Match Details */}
              {selectedLead.matchId && (
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-900 font-heading">
                      Marketplace Match #{selectedLead.matchId}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-[10px]">
                      {selectedLead.matchScore}/100 • {selectedLead.matchBand}
                    </span>
                  </div>
                  <div className="text-xs text-blue-800">
                    <span className="font-semibold">Target Property:</span>{' '}
                    {selectedLead.industryData?.propertyTitle || 'Verified Property'}
                  </div>
                  <div className="text-[11px] text-blue-700">
                    {selectedLead.notes}
                  </div>
                </div>
              )}

              {/* Historical Activity Timeline */}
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
                        By {act.performedBy} •{' '}
                        {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
