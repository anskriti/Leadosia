'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  CheckCircle2,
  Calendar,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  X,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Lead, LeadStatus, ClientFeedback } from '@/types/lead';
import { Client } from '@/types/client';
import { useClientAuth } from '@/lib/auth/ClientAuthContext';

export default function ClientPortalPage() {
  const { clientUser, switchClient } = useClientAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>(clientUser?.id || 'client-heritage-realty');
  const [allLeads, setAllLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    if (clientUser?.id) {
      setSelectedClientId(clientUser.id);
    }
  }, [clientUser]);

  // Feedback widget state
  const [feedbackCategory, setFeedbackCategory] = useState<ClientFeedback['category']>('relevant');
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSaved, setFeedbackSaved] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const [clientsData, leadsData] = await Promise.all([
      DataService.getClients(),
      DataService.getLeads(),
    ]);
    setClients(clientsData);
    setAllLeads(leadsData);
  }

  const activeClient = clients.find((c) => c.id === selectedClientId) || clients[0];

  // Filter leads strictly scoped to this client
  const clientLeads = allLeads.filter((l) => l.assignedClientId === selectedClientId);

  const newCount = clientLeads.filter((l) => l.status === 'new' || l.status === 'delivered').length;
  const contactedCount = clientLeads.filter((l) => l.status === 'contacted' || l.status === 'interested').length;
  const apptCount = clientLeads.filter((l) => l.status === 'appointment').length;
  const convertedCount = clientLeads.filter((l) => l.status === 'converted').length;
  const conversionRate = clientLeads.length > 0 ? Math.round((convertedCount / clientLeads.length) * 100) : 0;

  const handleUpdateStatus = async (leadId: string, newStatus: LeadStatus) => {
    await DataService.updateLeadStatus(leadId, newStatus, activeClient?.companyName || 'Client');
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
    loadData();
  };

  const handleSendFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    await DataService.submitLeadFeedback(selectedLead.id, {
      category: feedbackCategory,
      comment: feedbackComment,
      submittedAt: new Date().toISOString(),
    });

    setFeedbackSaved(true);
    setTimeout(() => setFeedbackSaved(false), 2000);
    loadData();
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Client Switcher */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-soft-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Client Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
            {activeClient?.companyName || 'Partner Portal'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review qualified customer opportunities, manage appointment stages, and submit lead-quality feedback.
          </p>
        </div>

        {/* Client Selector (For testing / demonstration across multiple partners) */}
        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Simulate Active Business Client:
          </label>
          <select
            value={selectedClientId}
            onChange={(e) => {
              const newId = e.target.value;
              setSelectedClientId(newId);
              switchClient(newId);
              setSelectedLead(null);
            }}
            className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.companyName} ({c.industry.toUpperCase()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase font-heading">
            Total Leads
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            {clientLeads.length}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Delivered to date</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase font-heading">
            New / Action
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-heading text-blue-600 mt-1">
            {newCount}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Awaiting contact</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase font-heading">
            In Conversation
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-1">
            {contactedCount}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Contacted / Interested</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase font-heading">
            Appointments
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-heading text-purple-600 mt-1">
            {apptCount}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Booked site visits / consults</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase font-heading">
            Conversion Rate
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-heading text-emerald-600 mt-1">
            {conversionRate}%
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">{convertedCount} closed deals</div>
        </div>
      </div>

      {/* Scoped Leads Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-heading font-bold text-base text-slate-900">
            Assigned Qualified Opportunities
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Showing {clientLeads.length} authorized records
          </span>
        </div>

        {clientLeads.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            No leads currently assigned to this client. You can assign leads from the Admin Control Room.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                  <th className="py-3.5 px-4">Customer Contact</th>
                  <th className="py-3.5 px-4">Requirements & Budget</th>
                  <th className="py-3.5 px-4">Lead Quality Score</th>
                  <th className="py-3.5 px-4">Campaign</th>
                  <th className="py-3.5 px-4">Pipeline Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {clientLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{lead.name}</div>
                      <div className="text-[11px] text-slate-500">{lead.phone}</div>
                      <div className="text-[11px] text-slate-400">{lead.email}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{lead.budget || 'Stated Budget'}</div>
                      <div className="text-[11px] text-slate-500">
                        {lead.location || 'Metropolitan'} • {lead.timeline}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center font-heading">
                          {lead.score}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-slate-900 block capitalize">
                            {lead.intent.replace('-', ' ')}
                          </span>
                          <span className="text-[10px] text-slate-400">0–100 Scale</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-600">
                      <div className="font-medium text-slate-800">{lead.campaignName || lead.source}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          lead.status === 'delivered'
                            ? 'bg-blue-50 text-blue-700'
                            : lead.status === 'appointment'
                            ? 'bg-purple-50 text-purple-700'
                            : lead.status === 'converted'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLead(lead);
                        }}
                        className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-semibold transition-colors"
                      >
                        Details & Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Client Lead Detail & Feedback Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-xl bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center font-heading">
                  {selectedLead.score}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    Lead Ref #{selectedLead.id}
                  </span>
                  <h3 className="text-xl font-bold font-heading text-slate-900">
                    {selectedLead.name}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setSelectedLead(null)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${selectedLead.phone}`}
                className="py-2.5 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {selectedLead.phone}</span>
              </a>
              <a
                href={`mailto:${selectedLead.email}`}
                className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>
            </div>

            {/* Requirement Details */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <h4 className="font-bold text-slate-800 uppercase text-[10px]">
                Qualification Specification
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-400 block text-[10px]">Budget</span>
                  <span className="font-semibold text-slate-900">{selectedLead.budget || 'Standard'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Timeline</span>
                  <span className="font-semibold text-slate-900">{selectedLead.timeline}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Location Preference</span>
                  <span className="font-semibold text-slate-900">{selectedLead.location}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Intent Classification</span>
                  <span className="font-bold text-blue-600 capitalize">{selectedLead.intent.replace('-', ' ')}</span>
                </div>
              </div>
            </div>

            {/* Status Pipeline Updater */}
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-xs text-slate-900 uppercase tracking-wider">
                Update Lead Status Pipeline
              </h4>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {(['delivered', 'contacted', 'interested', 'appointment', 'converted', 'lost'] as LeadStatus[]).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleUpdateStatus(selectedLead.id, st)}
                      className={`py-2 px-1 rounded-xl text-[10px] font-bold uppercase text-center transition-all ${
                        selectedLead.status === st
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Lead Quality Feedback Loop */}
            <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-100 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-bold text-xs text-blue-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  Lead Quality Feedback Loop
                </h4>
                {feedbackSaved && (
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Saved
                  </span>
                )}
              </div>
              <p className="text-[11px] text-blue-800">
                Your feedback directly recalibrates our lead scoring model for your future deliveries.
              </p>

              <form onSubmit={handleSendFeedback} className="space-y-2.5">
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { val: 'relevant', label: 'Relevant & Hot' },
                    { val: 'not-relevant', label: 'Not Relevant' },
                    { val: 'duplicate', label: 'Duplicate' },
                    { val: 'wrong-requirement', label: 'Wrong Specs' },
                    { val: 'already-converted', label: 'Already Closed' },
                    { val: 'invalid', label: 'Invalid Number' },
                  ].map((cat) => (
                    <button
                      key={cat.val}
                      type="button"
                      onClick={() => setFeedbackCategory(cat.val as any)}
                      className={`p-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                        feedbackCategory === cat.val
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  placeholder="Optional notes: e.g. Customer wants possession in 2028..."
                  className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                />

                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-sm transition-all"
                >
                  Submit Quality Feedback
                </button>
              </form>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Close Modal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
