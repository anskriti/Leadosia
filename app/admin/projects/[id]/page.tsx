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
  MapPin,
  Calendar,
  Layers,
  Users,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  Radio,
  Sparkles,
  TrendingUp,
  Award,
  CalendarCheck,
  PhoneCall,
  DollarSign,
  Maximize2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Project, ProjectVerificationStatus, ProjectMarketingStatus, ProjectStatus } from '@/types/project';
import { Partner } from '@/types/partner';
import { ProjectInventory, InventoryAvailabilityStatus } from '@/types/projectInventory';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { adminUser } = useAdminAuth();
  const projectId = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [builder, setBuilder] = useState<Partner | null>(null);
  const [inventories, setInventories] = useState<ProjectInventory[]>([]);
  const [leadStats, setLeadStats] = useState<{
    totalMatchedBuyers: number;
    approvedMatches: number;
    leadsGenerated: number;
    leadsContacted: number;
    siteVisits: number;
    negotiations: number;
    conversions: number;
  }>({
    totalMatchedBuyers: 0,
    approvedMatches: 0,
    leadsGenerated: 0,
    leadsContacted: 0,
    siteVisits: 0,
    negotiations: 0,
    conversions: 0,
  });

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [auditNotes, setAuditNotes] = useState('');

  // Add Inventory Configuration Modal State
  const [showInventoryModal, setShowInventoryModal] = useState(false);
  const [invForm, setInvForm] = useState({
    unitType: '',
    configuration: '3 BHK',
    bhk: '3 BHK',
    carpetAreaSqFt: '1250',
    builtUpAreaSqFt: '1450',
    floorRange: '2nd to 18th Floor',
    tower: 'Tower A',
    unitCount: '24',
    availableCount: '18',
    priceFrom: '9500000',
    priceTo: '11500000',
    priceRangeDisplay: '₹95L - ₹1.15Cr',
    parking: 'Covered',
    furnishing: 'Unfurnished',
    possessionStatus: 'Under Construction',
    availabilityStatus: 'available' as InventoryAvailabilityStatus,
  });

  useEffect(() => {
    loadProjectDetails();
  }, [projectId]);

  async function loadProjectDetails() {
    setLoading(true);
    try {
      const projData = await DataService.getProjectById(projectId);
      setProject(projData);

      if (projData) {
        const [builderData, invData, statsData] = await Promise.all([
          DataService.getBuilderById(projData.builderId),
          DataService.getProjectInventories(projectId),
          DataService.getProjectLeadStats(projectId),
        ]);
        setBuilder(builderData);
        setInventories(invData);
        setLeadStats(statsData);
      }
    } catch (err) {
      console.error('Failed to load project details:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleVerifyProject = async (status: ProjectVerificationStatus) => {
    if (!project) return;
    setActionLoading(true);
    setStatusMessage(null);
    try {
      await DataService.verifyProject(
        project.id,
        status,
        auditNotes || `Verification set to ${status}`,
        adminUser?.name || 'Admin'
      );
      setStatusMessage({
        type: 'success',
        text: `Project verification updated to "${status.toUpperCase()}".`,
      });
      setAuditNotes('');
      await loadProjectDetails();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to update verification',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handlePublishProject = async () => {
    if (!project) return;
    setActionLoading(true);
    setStatusMessage(null);
    try {
      await DataService.publishProject(project.id, adminUser?.name || 'Admin');
      setStatusMessage({
        type: 'success',
        text: 'Project successfully verified and published to the public showcase.',
      });
      await loadProjectDetails();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to publish project',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnpublishProject = async () => {
    if (!project) return;
    setActionLoading(true);
    setStatusMessage(null);
    try {
      await DataService.unpublishProject(project.id, auditNotes || 'Unpublished by admin');
      setStatusMessage({
        type: 'success',
        text: 'Project paused and unpublished from public showcase.',
      });
      await loadProjectDetails();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to unpublish project',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddInventory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    setActionLoading(true);
    setStatusMessage(null);

    try {
      const pFrom = parseFloat(invForm.priceFrom) || 0;
      const pTo = invForm.priceTo ? parseFloat(invForm.priceTo) : undefined;

      await DataService.createProjectInventory({
        projectId: project.id,
        unitType: invForm.unitType.trim() || `${invForm.configuration} Luxury Unit`,
        configuration: invForm.configuration,
        bhk: invForm.bhk || invForm.configuration,
        carpetAreaSqFt: parseInt(invForm.carpetAreaSqFt, 10) || 1000,
        builtUpAreaSqFt: invForm.builtUpAreaSqFt ? parseInt(invForm.builtUpAreaSqFt, 10) : undefined,
        floorRange: invForm.floorRange.trim() || undefined,
        tower: invForm.tower.trim() || undefined,
        unitCount: parseInt(invForm.unitCount, 10) || 1,
        availableCount: parseInt(invForm.availableCount, 10) || 1,
        priceFrom: pFrom,
        priceTo: pTo,
        priceRangeDisplay: invForm.priceRangeDisplay.trim() || undefined,
        parking: invForm.parking as any,
        furnishing: invForm.furnishing as any,
        possessionStatus: invForm.possessionStatus as any,
        availabilityStatus: invForm.availabilityStatus,
      });

      setShowInventoryModal(false);
      setStatusMessage({
        type: 'success',
        text: 'Inventory unit configuration added successfully.',
      });
      await loadProjectDetails();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to add inventory unit',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateInventoryStatus = async (
    invId: string,
    newStatus: InventoryAvailabilityStatus
  ) => {
    setActionLoading(true);
    try {
      await DataService.updateProjectInventory(invId, {
        availabilityStatus: newStatus,
      });
      await loadProjectDetails();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to update inventory status',
      });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-500 text-xs">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        Loading project & inventory records...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-slate-800">Project Not Found</h2>
        <p className="text-xs text-slate-500">The requested project record does not exist or was removed.</p>
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const isPubliclyVisible =
    project.verificationStatus === 'verified' &&
    project.marketingStatus === 'live' &&
    builder?.verificationStatus === 'verified' &&
    builder?.partnershipStatus === 'active' &&
    !['rejected', 'archived', 'sold_out'].includes(project.projectStatus);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* 1. Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/projects"
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors shadow-soft-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading">
                {project.projectName}
              </h1>
              <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                {project.id}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              By {project.developerName || builder?.brandName || 'Builder Partner'} • {project.locality}, {project.city}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {isPubliclyVisible ? (
            <Link
              href={`/real-estate/projects/${project.projectSlug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 font-semibold text-xs transition-colors shadow-soft-xs"
            >
              <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span>View Public Page</span>
              <ExternalLink className="w-3 h-3 text-emerald-600" />
            </Link>
          ) : (
            <div className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              Not Publicly Live
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowInventoryModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-soft-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Inventory Unit</span>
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

      {/* 2. REAL PROJECT LEAD ANALYTICS (Step 19) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider font-heading">
              Real Project Demand & Lead Analytics
            </h2>
          </div>
          <span className="text-[10px] font-semibold text-slate-400">
            Real Firebase telemetry (Step 19)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-[10px] font-semibold text-slate-500">Matched Buyers</div>
            <div className="text-lg font-extrabold text-slate-900 mt-0.5">
              {leadStats.totalMatchedBuyers}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-[10px] font-semibold text-blue-600">Approved Matches</div>
            <div className="text-lg font-extrabold text-blue-700 mt-0.5">
              {leadStats.approvedMatches}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-[10px] font-semibold text-indigo-600">Leads Generated</div>
            <div className="text-lg font-extrabold text-indigo-700 mt-0.5">
              {leadStats.leadsGenerated}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-[10px] font-semibold text-amber-600">Leads Contacted</div>
            <div className="text-lg font-extrabold text-amber-700 mt-0.5">
              {leadStats.leadsContacted}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-[10px] font-semibold text-purple-600">Site Visits</div>
            <div className="text-lg font-extrabold text-purple-700 mt-0.5">
              {leadStats.siteVisits}
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-[10px] font-semibold text-sky-600">Negotiations</div>
            <div className="text-lg font-extrabold text-sky-700 mt-0.5">
              {leadStats.negotiations}
            </div>
          </div>

          <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
            <div className="text-[10px] font-semibold text-emerald-700">Conversions</div>
            <div className="text-lg font-extrabold text-emerald-800 mt-0.5">
              {leadStats.conversions}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Three-Column Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Col 1: Specifications & Location */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
              Project Specifications
            </h3>
            <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded capitalize">
              {project.projectType}
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px]">Location & Locality</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {project.locality}, {project.city}
              </span>
              {project.fullAddress && (
                <span className="text-slate-500 text-[11px] block mt-0.5">
                  Internal Address: {project.fullAddress}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <span className="text-slate-400 block text-[10px]">Total Land Area</span>
                <span className="font-semibold text-slate-800">{project.totalLandArea || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Total Units</span>
                <span className="font-semibold text-slate-800">{project.totalUnits || 'Not specified'}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <span className="text-slate-400 block text-[10px]">Number of Towers</span>
                <span className="font-semibold text-slate-800">{project.numberOfTowers || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Possession Date</span>
                <span className="font-semibold text-slate-800">{project.possessionDate || 'Not specified'}</span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px]">Price Range</span>
              <span className="font-bold text-slate-900 text-sm">
                {project.priceRangeDisplay || 'Price on request'}
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px]">Configurations</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {project.availableConfigurations?.map((cfg) => (
                  <span
                    key={cfg}
                    className="px-2 py-0.5 bg-slate-100 text-slate-700 font-semibold text-[10px] rounded"
                  >
                    {cfg}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Developer & RERA Compliance */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
              Developer & RERA
            </h3>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
              Compliance
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px]">Developer Entity</span>
              <Link
                href={`/admin/builders/${project.builderId}`}
                className="font-bold text-blue-600 hover:underline text-sm flex items-center gap-1"
              >
                <span>{project.developerName || builder?.brandName || 'Builder Profile'}</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60 space-y-2">
              <div>
                <span className="text-slate-400 block text-[10px]">RERA Number</span>
                <span className="font-mono font-bold text-slate-900">
                  {project.reraNumber || 'Not submitted'}
                </span>
              </div>
              <div className="text-[10px] text-slate-500 leading-tight">
                {project.reraNumber
                  ? 'Labelled as "Submitted for verification" on public showcase until state registry audit.'
                  : 'No RERA number entered.'}
              </div>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] mb-1">Amenities</span>
              <div className="flex flex-wrap gap-1">
                {project.amenities?.map((a) => (
                  <span
                    key={a}
                    className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 text-[10px] rounded-md font-medium"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Col 3: Lifecycle, Verification & Publishing */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-soft-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
              Lifecycle & Visibility
            </h3>
            <span className="text-[10px] text-slate-400">Step 7 Controlled</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Verification Status:</span>
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {project.verificationStatus}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-500">Marketing Visibility:</span>
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {project.marketingStatus}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-500">Builder Partner Status:</span>
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {builder?.partnershipStatus || 'Unknown'}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={actionLoading || project.verificationStatus === 'verified'}
                  onClick={() => handleVerifyProject('verified')}
                  className="py-1.5 px-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[10px] border border-emerald-200 transition-colors disabled:opacity-40"
                >
                  Verify Project
                </button>
                <button
                  type="button"
                  disabled={actionLoading || project.verificationStatus === 'rejected'}
                  onClick={() => handleVerifyProject('rejected')}
                  className="py-1.5 px-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[10px] border border-rose-200 transition-colors disabled:opacity-40"
                >
                  Reject Project
                </button>
              </div>

              {project.marketingStatus !== 'live' ? (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={handlePublishProject}
                  className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-soft-xs flex items-center justify-center gap-1.5 disabled:opacity-40"
                >
                  <Radio className="w-3.5 h-3.5" />
                  <span>Publish Live to Marketplace</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={handleUnpublishProject}
                  className="w-full py-2 px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition-colors disabled:opacity-40"
                >
                  Pause / Unpublish Project
                </button>
              )}
            </div>

            {/* Audit Notes */}
            <div className="pt-1">
              <input
                type="text"
                placeholder="Audit notes..."
                value={auditNotes}
                onChange={(e) => setAuditNotes(e.target.value)}
                className="w-full px-3 py-1.5 text-[11px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4. INVENTORY / UNIT CONFIGURATION MANAGER (Step 11 & 12) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-soft-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-600" />
            <h2 className="text-sm font-bold text-slate-900 font-heading">
              Project Inventory & Configurations ({inventories.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowInventoryModal(true)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs transition-colors"
          >
            <Plus className="w-3 h-3" />
            <span>Add Configuration</span>
          </button>
        </div>

        {inventories.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs space-y-2">
            <p>No inventory units configured for this project yet.</p>
            <button
              onClick={() => setShowInventoryModal(true)}
              className="text-blue-600 font-semibold hover:underline"
            >
              Add initial configuration (e.g. 2 BHK, 3 BHK)
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-2.5 px-3">Configuration</th>
                  <th className="py-2.5 px-3">Carpet Area</th>
                  <th className="py-2.5 px-3">Price Range</th>
                  <th className="py-2.5 px-3 text-center">Available / Total</th>
                  <th className="py-2.5 px-3">Tower & Floor</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inventories.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{inv.configuration}</div>
                      <div className="text-[10px] text-slate-500">{inv.unitType}</div>
                    </td>

                    <td className="py-3 px-3">
                      <div className="font-semibold text-slate-800">{inv.carpetAreaSqFt} sq ft</div>
                      {inv.builtUpAreaSqFt && (
                        <div className="text-[10px] text-slate-400">Super: {inv.builtUpAreaSqFt} sq ft</div>
                      )}
                    </td>

                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">
                        {inv.priceRangeDisplay || `₹${(inv.priceFrom / 100000).toFixed(0)}L`}
                      </div>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span className="font-bold text-slate-900">{inv.availableCount}</span>
                      <span className="text-slate-400"> / {inv.unitCount}</span>
                    </td>

                    <td className="py-3 px-3">
                      <div className="text-slate-700">{inv.tower || 'All Towers'}</div>
                      <div className="text-[10px] text-slate-400">{inv.floorRange || 'Various floors'}</div>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <select
                        value={inv.availabilityStatus}
                        onChange={(e) =>
                          handleUpdateInventoryStatus(
                            inv.id,
                            e.target.value as InventoryAvailabilityStatus
                          )
                        }
                        className="text-[11px] font-semibold rounded-md border border-slate-200 bg-white px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="available">Available</option>
                        <option value="limited">Limited</option>
                        <option value="reserved">Reserved</option>
                        <option value="sold_out">Sold Out</option>
                        <option value="hidden">Hidden</option>
                      </select>
                    </td>

                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={async () => {
                          if (confirm('Delete this inventory configuration?')) {
                            await DataService.deleteProjectInventory(inv.id);
                            await loadProjectDetails();
                          }
                        }}
                        className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                        title="Delete Configuration"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 5. ADD INVENTORY MODAL */}
      {showInventoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 font-heading">
                Add Configuration to {project.projectName}
              </h3>
              <button
                type="button"
                onClick={() => setShowInventoryModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddInventory} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Configuration</label>
                  <select
                    value={invForm.configuration}
                    onChange={(e) =>
                      setInvForm((prev) => ({
                        ...prev,
                        configuration: e.target.value,
                        bhk: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  >
                    <option value="1 BHK">1 BHK</option>
                    <option value="2 BHK">2 BHK</option>
                    <option value="2.5 BHK">2.5 BHK</option>
                    <option value="3 BHK">3 BHK</option>
                    <option value="3.5 BHK">3.5 BHK</option>
                    <option value="4 BHK">4 BHK</option>
                    <option value="5+ BHK">5+ BHK</option>
                    <option value="Duplex">Duplex</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Villa">Villa</option>
                    <option value="Plot">Plot</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Unit Type Label</label>
                  <input
                    type="text"
                    placeholder="e.g. 3 BHK Grand Residence"
                    value={invForm.unitType}
                    onChange={(e) => setInvForm((prev) => ({ ...prev, unitType: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Carpet Area (sq ft) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    value={invForm.carpetAreaSqFt}
                    onChange={(e) =>
                      setInvForm((prev) => ({ ...prev, carpetAreaSqFt: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Built-up Area (sq ft)
                  </label>
                  <input
                    type="number"
                    value={invForm.builtUpAreaSqFt}
                    onChange={(e) =>
                      setInvForm((prev) => ({ ...prev, builtUpAreaSqFt: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Total Units</label>
                  <input
                    type="number"
                    value={invForm.unitCount}
                    onChange={(e) =>
                      setInvForm((prev) => ({ ...prev, unitCount: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Available Units</label>
                  <input
                    type="number"
                    value={invForm.availableCount}
                    onChange={(e) =>
                      setInvForm((prev) => ({ ...prev, availableCount: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={invForm.availabilityStatus}
                    onChange={(e) =>
                      setInvForm((prev) => ({
                        ...prev,
                        availabilityStatus: e.target.value as InventoryAvailabilityStatus,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  >
                    <option value="available">Available</option>
                    <option value="limited">Limited</option>
                    <option value="reserved">Reserved</option>
                    <option value="sold_out">Sold Out</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Price From (₹)</label>
                  <input
                    type="number"
                    value={invForm.priceFrom}
                    onChange={(e) =>
                      setInvForm((prev) => ({ ...prev, priceFrom: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Price To (₹)</label>
                  <input
                    type="number"
                    value={invForm.priceTo}
                    onChange={(e) =>
                      setInvForm((prev) => ({ ...prev, priceTo: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Price Display</label>
                  <input
                    type="text"
                    placeholder="₹95L - ₹1.15Cr"
                    value={invForm.priceRangeDisplay}
                    onChange={(e) =>
                      setInvForm((prev) => ({ ...prev, priceRangeDisplay: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowInventoryModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors disabled:opacity-50"
                >
                  {actionLoading ? 'Saving...' : 'Add Configuration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
