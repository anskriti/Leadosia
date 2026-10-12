'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Building2,
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  ShieldAlert,
  Phone,
  Mail,
  MapPin,
  Globe,
  Award,
  Calendar,
  Layers,
  Users,
  ExternalLink,
  Plus,
  FileText,
  DollarSign,
  TrendingUp,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Partner, PartnerVerificationStatus, PartnershipStatus } from '@/types/partner';
import { Project } from '@/types/project';
import { Lead } from '@/types/lead';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminBuilderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { adminUser } = useAdminAuth();
  const builderId = params.id as string;

  const [builder, setBuilder] = useState<Partner | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [auditNotes, setAuditNotes] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New Project Form Modal State
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newProjectForm, setNewProjectForm] = useState({
    projectName: '',
    projectType: 'apartment',
    city: '',
    locality: '',
    description: '',
    reraNumber: '',
    possessionDate: '',
    totalLandArea: '',
    totalUnits: '',
    numberOfTowers: '',
    amenities: '',
    highlights: '',
    minPrice: '',
    maxPrice: '',
    priceRangeDisplay: '',
    availableConfigurations: '2 BHK, 3 BHK',
  });

  useEffect(() => {
    loadBuilderData();
  }, [builderId]);

  async function loadBuilderData() {
    setLoading(true);
    try {
      const [builderData, projectsData, allLeads] = await Promise.all([
        DataService.getBuilderById(builderId),
        DataService.getProjectsForBuilder(builderId),
        DataService.getLeads(),
      ]);

      setBuilder(builderData);
      setProjects(projectsData);

      // Filter leads routed to this builder
      const routedLeads = allLeads.filter(
        (l) => l.builderId === builderId || l.assignedTo === builderId
      );
      setLeads(routedLeads);

      if (builderData && !newProjectForm.city) {
        setNewProjectForm((prev) => ({
          ...prev,
          city: builderData.city || '',
        }));
      }
    } catch (err) {
      console.error('Failed to load builder details:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateVerification = async (newStatus: PartnerVerificationStatus) => {
    if (!builder) return;
    setActionLoading(true);
    setStatusMessage(null);
    try {
      const updated = await DataService.updateBuilderVerification(
        builder.id,
        newStatus,
        auditNotes || `Verification updated to ${newStatus}`,
        adminUser?.name || adminUser?.email || 'Super Admin'
      );
      setBuilder(updated);
      setAuditNotes('');
      setStatusMessage({
        type: 'success',
        text: `Builder verification status updated to "${newStatus.toUpperCase()}"`,
      });
      await loadBuilderData();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to update verification status',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdatePartnership = async (newStatus: PartnershipStatus) => {
    if (!builder) return;
    setActionLoading(true);
    setStatusMessage(null);
    try {
      const updated = await DataService.updateBuilderPartnership(
        builder.id,
        newStatus,
        auditNotes || `Partnership updated to ${newStatus}`
      );
      setBuilder(updated);
      setAuditNotes('');
      setStatusMessage({
        type: 'success',
        text: `Builder partnership status updated to "${newStatus.toUpperCase()}"`,
      });
      await loadBuilderData();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to update partnership status',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!builder) return;
    setActionLoading(true);
    setStatusMessage(null);

    try {
      const amenitiesList = newProjectForm.amenities
        ? newProjectForm.amenities.split(',').map((s) => s.trim()).filter(Boolean)
        : ['Clubhouse', '24/7 Security', 'Power Backup', 'Covered Parking'];

      const highlightsList = newProjectForm.highlights
        ? newProjectForm.highlights.split(',').map((s) => s.trim()).filter(Boolean)
        : ['Prime Connectivity', 'RERA Approved Development'];

      const configsList = newProjectForm.availableConfigurations
        ? newProjectForm.availableConfigurations.split(',').map((s) => s.trim()).filter(Boolean)
        : ['2 BHK', '3 BHK'];

      const minP = newProjectForm.minPrice ? parseFloat(newProjectForm.minPrice) : undefined;
      const maxP = newProjectForm.maxPrice ? parseFloat(newProjectForm.maxPrice) : undefined;

      const created = await DataService.createProject({
        builderId: builder.id,
        developerName: builder.brandName || builder.companyName || builder.organizationName,
        projectName: newProjectForm.projectName.trim(),
        projectType: newProjectForm.projectType as any,
        city: newProjectForm.city.trim() || builder.city,
        locality: newProjectForm.locality.trim(),
        description: newProjectForm.description.trim(),
        reraNumber: newProjectForm.reraNumber.trim() || undefined,
        possessionDate: newProjectForm.possessionDate.trim() || undefined,
        totalLandArea: newProjectForm.totalLandArea.trim() || undefined,
        totalUnits: newProjectForm.totalUnits ? parseInt(newProjectForm.totalUnits, 10) : undefined,
        numberOfTowers: newProjectForm.numberOfTowers ? parseInt(newProjectForm.numberOfTowers, 10) : undefined,
        amenities: amenitiesList,
        highlights: highlightsList,
        availableConfigurations: configsList,
        minPrice: minP,
        maxPrice: maxP,
        priceRangeDisplay: newProjectForm.priceRangeDisplay.trim() || (minP && maxP ? `₹${(minP / 100000).toFixed(0)}L - ₹${(maxP / 100000).toFixed(0)}L` : undefined),
      });

      setShowProjectModal(false);
      setStatusMessage({
        type: 'success',
        text: `New project "${created.projectName}" successfully created for this builder.`,
      });
      await loadBuilderData();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to create project',
      });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-500 text-xs">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        Loading builder profile & inventory records...
      </div>
    );
  }

  if (!builder) {
    return (
      <div className="p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-slate-800">Builder Partner Not Found</h2>
        <p className="text-xs text-slate-500">The requested builder record does not exist or was removed.</p>
        <Link
          href="/admin/builders"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Builders</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* 1. Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/builders"
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors shadow-soft-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                {builder.brandName || builder.companyName}
              </h1>
              <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                {builder.id}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {builder.companyName} • Registered in {builder.city}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowProjectModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-soft-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Project</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center justify-between gap-3 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <span>{statusMessage.text}</span>
          <button
            onClick={() => setStatusMessage(null)}
            className="text-xs font-bold underline opacity-80 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 2. Key Status & Details Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Corporate Profile */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
              Corporate Profile
            </h3>
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              {builder.partnerType}
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Brand Name</span>
              <span className="font-bold text-slate-900">{builder.brandName || 'Not set'}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Legal Entity</span>
              <span className="font-semibold text-slate-800">{builder.companyName}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Primary Headquarters</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {builder.city || 'India'}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Operating Markets</span>
              <span className="text-slate-700">
                {builder.operatingMarkets?.join(', ') || builder.serviceLocations?.join(', ') || 'National'}
              </span>
            </div>
            {builder.website && (
              <div>
                <span className="text-slate-400 block text-[11px]">Official Website</span>
                <a
                  href={builder.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-1 mt-0.5"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span className="truncate">{builder.website}</span>
                </a>
              </div>
            )}
            {builder.yearsInBusiness && (
              <div>
                <span className="text-slate-400 block text-[11px]">Years in Business</span>
                <span className="font-semibold text-slate-800">{builder.yearsInBusiness} Years</span>
              </div>
            )}
            {builder.registrationDetails && (
              <div>
                <span className="text-slate-400 block text-[11px]">Registration / RERA Promoter</span>
                <span className="font-mono text-slate-800 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                  {builder.registrationDetails}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Card 2: Contact Information (Protected Admin View) */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
              Direct Contact (Internal Only)
            </h3>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              Confidential
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Contact Person</span>
              <span className="font-bold text-slate-900 text-sm">{builder.contactPerson}</span>
              <span className="text-slate-500 block text-[11px]">{builder.designation || 'Representative'}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <a href={`mailto:${builder.businessEmail || builder.email}`} className="hover:underline font-mono">
                  {builder.businessEmail || builder.email}
                </a>
              </div>

              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <a href={`tel:${builder.businessPhone || builder.phone}`} className="hover:underline font-mono font-semibold">
                  {builder.businessPhone || builder.phone}
                </a>
              </div>
            </div>

            {builder.companyDescription && (
              <div>
                <span className="text-slate-400 block text-[11px] mb-1">Company Description</span>
                <p className="text-slate-600 text-[11px] leading-relaxed bg-slate-50/50 p-2.5 rounded-lg border border-slate-100">
                  {builder.companyDescription}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Card 3: Governance & Lifecycle Controls */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
              Governance & Lifecycle
            </h3>
            <span className="text-[10px] text-slate-400">Step 4 Audit</span>
          </div>

          {/* Verification Status */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Verification Status:</span>
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {builder.verificationStatus || 'submitted'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                disabled={actionLoading || builder.verificationStatus === 'verified'}
                onClick={() => handleUpdateVerification('verified')}
                className="py-1.5 px-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[10px] border border-emerald-200 transition-colors disabled:opacity-40"
              >
                Approve Verified
              </button>
              <button
                type="button"
                disabled={actionLoading || builder.verificationStatus === 'under_review'}
                onClick={() => handleUpdateVerification('under_review')}
                className="py-1.5 px-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[10px] border border-blue-200 transition-colors disabled:opacity-40"
              >
                Mark Under Review
              </button>
              <button
                type="button"
                disabled={actionLoading || builder.verificationStatus === 'rejected'}
                onClick={() => handleUpdateVerification('rejected')}
                className="py-1.5 px-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[10px] border border-rose-200 transition-colors disabled:opacity-40"
              >
                Reject Verification
              </button>
              <button
                type="button"
                disabled={actionLoading || builder.verificationStatus === 'suspended'}
                onClick={() => handleUpdateVerification('suspended')}
                className="py-1.5 px-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-[10px] border border-purple-200 transition-colors disabled:opacity-40"
              >
                Suspend Builder
              </button>
            </div>
          </div>

          {/* Partnership Status */}
          <div className="space-y-1.5 pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Partnership Status:</span>
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {builder.partnershipStatus || 'pending'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <button
                type="button"
                disabled={actionLoading || builder.partnershipStatus === 'active'}
                onClick={() => handleUpdatePartnership('active')}
                className="py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] transition-colors disabled:opacity-40"
              >
                Activate
              </button>
              <button
                type="button"
                disabled={actionLoading || builder.partnershipStatus === 'paused'}
                onClick={() => handleUpdatePartnership('paused')}
                className="py-1.5 px-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-[10px] transition-colors disabled:opacity-40"
              >
                Pause
              </button>
              <button
                type="button"
                disabled={actionLoading || builder.partnershipStatus === 'terminated'}
                onClick={() => handleUpdatePartnership('terminated')}
                className="py-1.5 px-2 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-[10px] transition-colors disabled:opacity-40"
              >
                Terminate
              </button>
            </div>
          </div>

          {/* Audit Notes Input */}
          <div className="pt-2">
            <input
              type="text"
              placeholder="Audit log / Reason note..."
              value={auditNotes}
              onChange={(e) => setAuditNotes(e.target.value)}
              className="w-full px-3 py-1.5 text-[11px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* 3. Associated Projects Section */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-soft-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-600" />
            <h2 className="text-sm font-bold text-slate-900 font-heading">
              Projects Portfolio ({projects.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowProjectModal(true)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs transition-colors"
          >
            <Plus className="w-3 h-3" />
            <span>Add Project</span>
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs space-y-2">
            <p>No projects submitted for this builder yet.</p>
            <button
              onClick={() => setShowProjectModal(true)}
              className="text-blue-600 font-semibold hover:underline"
            >
              Click here to submit the first project.
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/40 hover:bg-slate-50 transition-colors space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900 text-xs font-heading">
                      {proj.projectName}
                    </h3>
                    <div className="text-[11px] text-slate-500">
                      {proj.locality}, {proj.city}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    {proj.projectType}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-200/60">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Verification</span>
                    <span className={`font-semibold ${proj.verificationStatus === 'verified' ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {proj.verificationStatus}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Marketing</span>
                    <span className={`font-semibold ${proj.marketingStatus === 'live' ? 'text-blue-700 font-bold' : 'text-slate-600'}`}>
                      {proj.marketingStatus}
                    </span>
                  </div>
                </div>

                {proj.priceRangeDisplay && (
                  <div className="text-[11px] font-semibold text-slate-800">
                    {proj.priceRangeDisplay}
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono">
                    {proj.reraNumber || 'RERA Submitted'}
                  </span>
                  <Link
                    href={`/admin/projects/${proj.id}`}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800"
                  >
                    <span>Manage</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Routed Buyer Leads Section */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-soft-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-bold text-slate-900 font-heading">
              Routed Marketplace Buyer Leads ({leads.length})
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Phase 6 CRM Integration & Controlled Routing
          </span>
        </div>

        {leads.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No marketplace leads have been routed to this builder yet. Leads will appear here once new-property matches are approved or enquiries are received.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-2.5 px-3">Lead Ref / Buyer</th>
                  <th className="py-2.5 px-3">Project / Requirement</th>
                  <th className="py-2.5 px-3 text-center">Score</th>
                  <th className="py-2.5 px-3 text-center">Contact Auth</th>
                  <th className="py-2.5 px-3 text-center">Lead Status</th>
                  <th className="py-2.5 px-3">Assigned Date</th>
                  <th className="py-2.5 px-3 text-right">View in CRM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{l.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{l.id}</div>
                    </td>

                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-800">
                        {l.industryData?.projectName || 'Project Candidate'}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {l.industryData?.configuration || l.industryData?.preferredBhk || 'Standard Unit'}
                      </div>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px]">
                        {l.score}/100
                      </span>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          l.contactAuthorizationStatus === 'approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {l.contactAuthorizationStatus === 'approved' ? 'Approved' : 'Protected'}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span className="capitalize font-semibold text-slate-700 text-[11px]">
                        {l.status}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-slate-500 text-[11px]">
                      {new Date(l.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </td>

                    <td className="py-3 px-3 text-right">
                      <Link
                        href={`/admin/leads?id=${l.id}`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800"
                      >
                        <span>Lead Record</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 5. Create Project Modal */}
      {showProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 font-heading">
                  Submit Project for {builder.brandName || builder.companyName}
                </h3>
                <p className="text-xs text-slate-500">
                  Initial submission will be saved as Submitted / Under Review (not public).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowProjectModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Project Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Green Heights Signature"
                    value={newProjectForm.projectName}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, projectName: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Project Type <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={newProjectForm.projectType}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, projectType: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="apartment">Apartment / High-Rise</option>
                    <option value="villa">Villa / Gated Community</option>
                    <option value="plot">Plot / Plotted Development</option>
                    <option value="commercial">Commercial / Office Space</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    City <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kolkata"
                    value={newProjectForm.city}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, city: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Locality / Micro-Market <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. New Town Action Area I"
                    value={newProjectForm.locality}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, locality: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    RERA Registration Number (Submitted for review)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. WBRERA/P/KOL/2024/000123"
                    value={newProjectForm.reraNumber}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, reraNumber: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Possession Date
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dec 2026"
                    value={newProjectForm.possessionDate}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, possessionDate: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Price Range Display
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ₹95L - ₹1.45Cr"
                    value={newProjectForm.priceRangeDisplay}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, priceRangeDisplay: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Min Price (in ₹)
                  </label>
                  <input
                    type="number"
                    placeholder="9500000"
                    value={newProjectForm.minPrice}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, minPrice: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Max Price (in ₹)
                  </label>
                  <input
                    type="number"
                    placeholder="14500000"
                    value={newProjectForm.maxPrice}
                    onChange={(e) =>
                      setNewProjectForm((prev) => ({ ...prev, maxPrice: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Configurations Available (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="2 BHK, 3 BHK, 4 BHK"
                  value={newProjectForm.availableConfigurations}
                  onChange={(e) =>
                    setNewProjectForm((prev) => ({ ...prev, availableConfigurations: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Project Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Comprehensive description of the residential development, amenities, and connectivity..."
                  value={newProjectForm.description}
                  onChange={(e) =>
                    setNewProjectForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowProjectModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors disabled:opacity-50"
                >
                  {actionLoading ? 'Creating...' : 'Create Project Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
