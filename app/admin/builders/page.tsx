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
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Plus,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Partner } from '@/types/partner';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminBuildersPage() {
  const { adminUser } = useAdminAuth();
  const [builders, setBuilders] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [partnershipFilter, setPartnershipFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');

  useEffect(() => {
    loadBuilders();
  }, []);

  async function loadBuilders() {
    setLoading(true);
    try {
      const data = await DataService.getBuilders();
      setBuilders(data);
    } catch (err) {
      console.error('Failed to load builders:', err);
    } finally {
      setLoading(false);
    }
  }

  // Derive unique cities
  const cities = useMemo(() => {
    const set = new Set<string>();
    builders.forEach((b) => {
      if (b.city) set.add(b.city);
    });
    return Array.from(set).sort();
  }, [builders]);

  // Summary Metrics
  const metrics = useMemo(() => {
    const total = builders.length;
    const submitted = builders.filter((b) => b.verificationStatus === 'submitted').length;
    const underReview = builders.filter((b) => b.verificationStatus === 'under_review').length;
    const verified = builders.filter((b) => b.verificationStatus === 'verified').length;
    const active = builders.filter((b) => b.partnershipStatus === 'active').length;

    return { total, submitted, underReview, verified, active };
  }, [builders]);

  // Filtered List
  const filteredBuilders = useMemo(() => {
    return builders.filter((b) => {
      if (verificationFilter !== 'all' && (b.verificationStatus || 'submitted') !== verificationFilter) {
        return false;
      }
      if (partnershipFilter !== 'all' && (b.partnershipStatus || 'pending') !== partnershipFilter) {
        return false;
      }
      if (cityFilter !== 'all' && b.city !== cityFilter) {
        return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchName = (b.companyName || b.organizationName || '').toLowerCase().includes(q);
        const matchBrand = (b.brandName || '').toLowerCase().includes(q);
        const matchContact = (b.contactPerson || '').toLowerCase().includes(q);
        const matchCity = (b.city || '').toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchContact && !matchCity) {
          return false;
        }
      }

      return true;
    });
  }, [builders, search, verificationFilter, partnershipFilter, cityFilter]);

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
      case 'suspended':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <ShieldAlert className="w-3 h-3" />
            Suspended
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

  const getPartnershipBadge = (status?: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Active
          </span>
        );
      case 'paused':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
            Paused
          </span>
        );
      case 'terminated':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
            Terminated
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            Pending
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
            Builder & Developer Partners
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage developer intake, commercial verification, project permissions, and routed buyer matches.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/partner/builder"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
          >
            <span>Public Intake Form</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-soft-xs"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Manage Projects</span>
          </Link>
        </div>
      </div>

      {/* 2. Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-slate-500">Total Builders</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1">{metrics.total}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-amber-600">Submitted Queue</div>
          <div className="text-xl font-extrabold text-amber-700 mt-1">{metrics.submitted}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-blue-600">Under Review</div>
          <div className="text-xl font-extrabold text-blue-700 mt-1">{metrics.underReview}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-emerald-600">Verified</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">{metrics.verified}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-soft-xs">
          <div className="text-[11px] font-semibold text-indigo-600">Active Partnerships</div>
          <div className="text-xl font-extrabold text-indigo-700 mt-1">{metrics.active}</div>
        </div>
      </div>

      {/* 3. Filter Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search company, brand, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            />
          </div>

          {/* Verification Status */}
          <div>
            <select
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            >
              <option value="all">All Verification States</option>
              <option value="submitted">Submitted</option>
              <option value="under_review">Under Review</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          {/* Partnership Status */}
          <div>
            <select
              value={partnershipFilter}
              onChange={(e) => setPartnershipFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            >
              <option value="all">All Partnership States</option>
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="terminated">Terminated</option>
            </select>
          </div>

          {/* City */}
          <div>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
            >
              <option value="all">All Operating Cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 4. Builders Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-xs">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            Loading builder partners...
          </div>
        ) : filteredBuilders.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="text-sm font-bold text-slate-800">No Builders Found</div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No developer partner records match your current search and filter criteria.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Builder / Entity</th>
                  <th className="py-3 px-4">Contact Person</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4 text-center">Projects</th>
                  <th className="py-3 px-4 text-center">Verification</th>
                  <th className="py-3 px-4 text-center">Partnership</th>
                  <th className="py-3 px-4">Created Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBuilders.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 font-heading text-xs">
                        {b.brandName || b.companyName || b.organizationName}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {b.companyName && b.companyName !== b.brandName ? b.companyName : `ID: ${b.id}`}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800">{b.contactPerson || 'Not provided'}</div>
                      <div className="text-[11px] text-slate-500">{b.designation || 'Representative'}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{b.city || 'India'}</span>
                      </div>
                      {b.operatingMarkets && b.operatingMarkets.length > 0 && (
                        <div className="text-[10px] text-slate-500 truncate max-w-[160px]">
                          {b.operatingMarkets.join(', ')}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 font-bold text-[11px]">
                        {b.projectsCount || 0}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {getVerificationBadge(b.verificationStatus)}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {getPartnershipBadge(b.partnershipStatus)}
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                      {new Date(b.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/admin/builders/${b.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] transition-colors"
                      >
                        <span>Inspect</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
