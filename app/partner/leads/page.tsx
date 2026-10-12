'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Users,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Phone,
  Mail,
  Calendar,
  Layers,
  ArrowRight,
  Clock,
  AlertCircle,
  Eye,
  EyeOff,
  Activity,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Lead } from '@/types/lead';
import { Partner } from '@/types/partner';

export default function PartnerLeadsPage() {
  const [partnerType, setPartnerType] = useState<'builder' | 'ivf-clinic'>('builder');
  const [partners, setPartners] = useState<Partner[]>([]);
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPartners() {
      setLoading(true);
      try {
        let list: Partner[] = [];
        if (partnerType === 'builder') {
          list = await DataService.getBuilders();
        } else {
          list = await DataService.getIvfProviders();
        }
        setPartners(list);
        if (list.length > 0) {
          setSelectedPartnerId(list[0].id);
        } else {
          setSelectedPartnerId('');
          setLeads([]);
        }
      } catch (err) {
        console.error('Failed to load partners:', err);
      } finally {
        setLoading(false);
      }
    }
    loadPartners();
  }, [partnerType]);

  useEffect(() => {
    if (!selectedPartnerId) {
      setLeads([]);
      return;
    }

    async function loadPartnerLeads() {
      try {
        if (partnerType === 'builder') {
          // Masks contact unless approved
          const builderLeads = await DataService.getBuilderLeads(selectedPartnerId);
          setLeads(builderLeads);
        } else {
          // IVF provider leads with masking
          const ivfLeads = await DataService.getIvfProviderLeads(selectedPartnerId);
          setLeads(ivfLeads);
        }
      } catch (err) {
        console.error('Failed to load partner leads:', err);
      }
    }
    loadPartnerLeads();
  }, [selectedPartnerId, partnerType]);

  const selectedPartner = partners.find((p) => p.id === selectedPartnerId);

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* 1. HERO HEADER */}
      <div className="bg-[#0A1128] text-white pt-12 pb-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setPartnerType('builder')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                partnerType === 'builder'
                  ? 'bg-blue-500/20 border border-blue-400 text-blue-300'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Real Estate Builders</span>
            </button>

            <button
              onClick={() => setPartnerType('ivf-clinic')}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                partnerType === 'ivf-clinic'
                  ? 'bg-teal-500/20 border border-teal-400 text-teal-300'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>IVF &amp; Fertility Clinics</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
                {partnerType === 'builder' ? 'Authorized Routed Buyer Leads' : 'Authorized Patient Candidate Leads'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                {partnerType === 'builder'
                  ? "Review verified buyer requirements and project enquiries routed to your developments through Leadosia's controlled matchmaking engine."
                  : "Review confidential patient preference requirements routed to your fertility clinic through Leadosia's verified matchmaking engine."}
              </p>
            </div>

            {/* Partner Selector */}
            {partners.length > 0 && (
              <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15">
                <label className="block text-[10px] uppercase font-bold text-sky-200 tracking-wider mb-1">
                  Active {partnerType === 'builder' ? 'Builder' : 'Clinic'} Account
                </label>
                <select
                  value={selectedPartnerId}
                  onChange={(e) => setSelectedPartnerId(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs border border-white/20 focus:outline-none"
                >
                  {partners.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.clinicName || p.brandName || p.companyName} ({p.city})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. PRIVACY & CONTROL NOTICE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-soft-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900">
                Controlled Contact Authorization Model (Step 19 &amp; 20)
              </div>
              <p className="text-slate-500 text-[11px]">
                {partnerType === 'builder' ? 'Buyer' : 'Patient'} phone and email coordinates are securely masked until contact authorization is explicitly approved by Leadosia marketplace operations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 text-[11px] font-semibold">
            <div className="flex items-center gap-1.5 text-slate-600">
              <EyeOff className="w-3.5 h-3.5 text-slate-400" />
              <span>Masked by Default</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-700">
              <Eye className="w-3.5 h-3.5 text-emerald-600" />
              <span>Unmasked on Approval</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. LEADS TABLE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900 font-heading">
                Routed Leads for {selectedPartner?.clinicName || selectedPartner?.brandName || selectedPartner?.companyName || 'Partner'} ({leads.length})
              </h2>
              <p className="text-[11px] text-slate-500">
                {partnerType === 'builder'
                  ? 'Assigned buyer candidates matching your project specifications.'
                  : 'Assigned patient candidates matching your clinic capabilities and consultation modes.'}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-500 text-xs">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              Loading routed leads...
            </div>
          ) : leads.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-slate-800">No Leads Assigned Yet</div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Once approved matches are confirmed or customers submit enquiries for your services, leads will be routed here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 px-4">Lead Reference</th>
                    <th className="py-3 px-4">{partnerType === 'builder' ? 'Project & Configuration' : 'Service Interest'}</th>
                    <th className="py-3 px-4">{partnerType === 'builder' ? 'Requirement Summary' : 'Location & Mode'}</th>
                    <th className="py-3 px-4 text-center">Score</th>
                    <th className="py-3 px-4 text-center">Contact Authorization</th>
                    <th className="py-3 px-4">Contact Details</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4">Assigned Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leads.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{l.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{l.id}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        {partnerType === 'builder' ? (
                          <>
                            <div className="font-semibold text-slate-800">
                              {l.industryData?.projectName || 'Project Candidate'}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {l.industryData?.configuration || l.industryData?.preferredBhk || 'Standard'}
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="font-semibold text-slate-800">
                              {l.industryData?.serviceInterest || 'IVF Consultation'}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Mode: {l.industryData?.consultationMode || 'In Person'}
                            </div>
                          </>
                        )}
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="text-slate-700 truncate">
                          {l.notes || (partnerType === 'builder' ? 'Buyer requirement aligned' : 'Patient preference aligned')}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {l.location || 'Location confidential'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px]">
                          {l.score}/100
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        {l.contactAuthorizationStatus === 'approved' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Authorized</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                            <Lock className="w-3 h-3 text-slate-400" />
                            <span>Masked</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="space-y-0.5 font-mono text-[11px]">
                          <div className="flex items-center gap-1 text-slate-700">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{l.phone}</span>
                          </div>
                          <div className="flex items-center gap-1 text-slate-500">
                            <Mail className="w-3 h-3 text-slate-400" />
                            <span className="truncate max-w-[130px]">{l.email}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold capitalize">
                          {l.status}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-[11px] text-slate-500">
                        {new Date(l.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
