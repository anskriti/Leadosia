'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Building2,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  ShieldAlert,
  ChevronRight,
  ExternalLink,
  Plus,
  MapPin,
  Layers,
  Sparkles,
  DollarSign,
  Radio,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Project, ProjectStatus, ProjectVerificationStatus, ProjectMarketingStatus } from '@/types/project';
import { Partner } from '@/types/partner';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminProjectsPage() {
  const { adminUser } = useAdminAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [builders, setBuilders] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [builderFilter, setBuilderFilter] = useState('all');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [marketingFilter, setMarketingFilter] = useState('all');
  const [projectStatusFilter, setProjectStatusFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [projectsData, buildersData] = await Promise.all([
        DataService.getProjects(),
        DataService.getBuilders(),
      ]);
      setProjects(projectsData);
      setBuilders(buildersData);
    } catch (err) {
      console.error('Failed to load admin projects:', err);
    } finally {
      setLoading(false);
    }
  }

  // Builder map
  const builderMap = useMemo(() => {
    return new Map(builders.map((b) => [b.id, b]));
  }, [builders]);

  // Derived Cities
  const cities = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.city) set.add(p.city);
    });
    return Array.from(set).sort();
  }, [projects]);

  // Summary Metrics
  const metrics = useMemo(() => {
    const total = projects.length;
    const submitted = projects.filter((p) => p.verificationStatus === 'submitted').length;
    const verified = projects.filter((p) => p.verificationStatus === 'verified').length;
    const live = projects.filter((p) => p.marketingStatus === 'live').length;
    const onHold = projects.filter((p) => p.projectStatus === 'on_hold' || p.marketingStatus === 'paused').length;

    return { total, submitted, verified, live, onHold };
  }, [projects]);

  // Filtered Projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (builderFilter !== 'all' && p.builderId !== builderFilter) return false;
      if (verificationFilter !== 'all' && p.verificationStatus !== verificationFilter) return false;
      if (marketingFilter !== 'all' && p.marketingStatus !== marketingFilter) return false;
      if (projectStatusFilter !== 'all' && p.projectStatus !== projectStatusFilter) return false;
      if (cityFilter !== 'all' && p.city !== cityFilter) return false;
      if (typeFilter !== 'all' && p.projectType !== typeFilter) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchName = p.projectName.toLowerCase().includes(q);
        const matchDev = (p.developerName || '').toLowerCase().includes(q);
        const matchLoc = (p.locality || '').toLowerCase().includes(q);
        const matchCity = (p.city || '').toLowerCase().includes(q);
        if (!matchName && !matchDev && !matchLoc && !matchCity) {
          return false;
        }
      }

      return true;
    });
  }, [projects, search, builderFilter, verificationFilter, marketingFilter, projectStatusFilter, cityFilter, typeFilter]);

  const handleQuickPublish = async (projectId: string) => {
    setActionLoading(true);
    setStatusMessage(null);
    try {
      await DataService.publishProject(projectId, adminUser?.name || 'Admin');
      setStatusMessage({
        type: 'success',
        text: 'Project successfully published live on the public showcase.',
      });
      await loadData();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Publishing condition check failed.',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleQuickUnpublish = async (projectId: string) => {
    setActionLoading(true);
    setStatusMessage(null);
    try {
      await DataService.unpublishProject(projectId, 'Unpublished by admin action');
      setStatusMessage({
        type: 'success',
        text: 'Project paused and unpublished from public showcase.',
      });
      await loadData();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Failed to unpublish project.',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const getVerificationBadge = (status?: string) => {
    switch (status) {
      case 'verified':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Verified
          </span>
        );
      case 'under_review':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3 h-3" />
            Under Review
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertCircle className="w-3 h-3" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3" />
            Submitted
          </span>
        );
    }
  };

  const getMarketingBadge = (status?: string) => {
    switch (status) {
      case 'live':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
            Live Marketplace
          </span>
        );
      case 'paused':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Paused
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            Draft
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 font-heading">
            New Property Projects
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review developer submissions, audit RERA and compliance status, manage inventory, and control marketplace publishing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/real-estate/projects"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
          >
            <span>Public Showcase</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </Link>
          <Link
            href="/admin/builders"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-soft-xs"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Manage Builders</span>
          </Link>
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

      {/* 2. Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-slate-500">Total Projects</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">{metrics.total}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-amber-600">Pending Review</div>
          <div className="text-xl font-extrabold text-amber-700 mt-1">{metrics.submitted}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-blue-600">Verified Projects</div>
          <div className="text-xl font-extrabold text-blue-700 mt-1">{metrics.verified}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-emerald-600">Live Marketplace</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">{metrics.live}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-slate-500">Paused / On Hold</div>
          <div className="text-xl font-extrabold text-slate-700 mt-1">{metrics.onHold}</div>
        </div>
      </div>

      {/* 3. Filters */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Search */}
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search project, developer, locality..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            />
          </div>

          {/* Builder Filter */}
          <div>
            <select
              value={builderFilter}
              onChange={(e) => setBuilderFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            >
              <option value="all">All Builders</option>
              {builders.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.brandName || b.companyName}
                </option>
              ))}
            </select>
          </div>

          {/* Verification Status */}
          <div>
            <select
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            >
              <option value="all">All Verification</option>
              <option value="submitted">Submitted</option>
              <option value="under_review">Under Review</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* Marketing Status */}
          <div>
            <select
              value={marketingFilter}
              onChange={(e) => setMarketingFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            >
              <option value="all">All Marketing</option>
              <option value="draft">Draft</option>
              <option value="live">Live</option>
              <option value="paused">Paused</option>
            </select>
          </div>

          {/* Project Type */}
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            >
              <option value="all">All Property Types</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="plot">Plot</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4. Projects Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-xs">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            Loading project records...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="text-sm font-bold text-slate-800">No Projects Found</div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No project records match your current search and filter settings.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Project & Developer</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Type / Configs</th>
                  <th className="py-3 px-4">Price Range</th>
                  <th className="py-3 px-4 text-center">Verification</th>
                  <th className="py-3 px-4 text-center">Marketing</th>
                  <th className="py-3 px-4 text-center">RERA Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProjects.map((p) => {
                  const builder = builderMap.get(p.builderId);
                  const isReadyToPublish =
                    p.verificationStatus === 'verified' &&
                    p.marketingStatus !== 'live' &&
                    builder?.verificationStatus === 'verified' &&
                    builder?.partnershipStatus === 'active';

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 font-heading text-xs">
                          {p.projectName}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {p.developerName || builder?.brandName || 'Developer Partner'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{p.locality}</span>
                        </div>
                        <div className="text-[11px] text-slate-500">{p.city}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800 capitalize">
                          {p.projectType}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {p.availableConfigurations?.join(', ') || 'Various units'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900">
                          {p.priceRangeDisplay || 'Price on request'}
                        </div>
                        {p.possessionDate && (
                          <div className="text-[10px] text-slate-400">
                            Possession: {p.possessionDate}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        {getVerificationBadge(p.verificationStatus)}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        {getMarketingBadge(p.marketingStatus)}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <span className="text-[10px] font-mono text-slate-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                          {p.reraNumber ? 'Submitted' : 'None'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {isReadyToPublish && (
                            <button
                              type="button"
                              disabled={actionLoading}
                              onClick={() => handleQuickPublish(p.id)}
                              className="px-2 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] transition-colors shadow-soft-xs"
                            >
                              Publish Live
                            </button>
                          )}

                          {p.marketingStatus === 'live' && (
                            <button
                              type="button"
                              disabled={actionLoading}
                              onClick={() => handleQuickUnpublish(p.id)}
                              className="px-2 py-1 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-[10px] transition-colors"
                            >
                              Pause
                            </button>
                          )}

                          <Link
                            href={`/admin/projects/${p.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] transition-colors"
                          >
                            <span>Inspect</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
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
    </div>
  );
}
