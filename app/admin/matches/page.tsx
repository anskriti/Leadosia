'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  Building2,
  X,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  DollarSign,
  AlertCircle,
  XCircle,
  Home,
  Compass,
  ArrowRight,
  RefreshCw,
  Check,
  SlidersHorizontal,
  ChevronRight,
  TrendingUp,
  User,
  ShieldAlert,
  Info,
  Lock,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { MatchRecord, MatchStatus, MatchBand } from '@/types/match';
import { BuyerRequirement } from '@/types/buyerRequirement';
import { Property } from '@/types/property';
import { IvfRequirement } from '@/types/ivfRequirement';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';
import { isInternalStaffRole } from '@/types/auth';
import { MIN_IVF_MATCH_SCORE } from '@/lib/matching/ivfScoring';
import { MatchService, MatchGenerationResult } from '@/lib/matching/matchService';

export default function AdminMatchesPage() {
  const { adminUser } = useAdminAuth();
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [buyers, setBuyers] = useState<BuyerRequirement[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [ivfRequirements, setIvfRequirements] = useState<IvfRequirement[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bandFilter, setBandFilter] = useState('all');
  const [verticalFilter, setVerticalFilter] = useState('all');
  const [matchTypeFilter, setMatchTypeFilter] = useState('all');

  // Generator Action State (Real Estate)
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationNotice, setGenerationNotice] = useState<string | null>(null);

  // IVF Generator Action State
  const [selectedIvfReqId, setSelectedIvfReqId] = useState<string>('');
  const [ivfMatchingState, setIvfMatchingState] = useState<
    'idle' | 'matching' | 'success' | 'no-eligible-providers' | 'already-matched' | 'error'
  >('idle');
  const [ivfMatchingMessage, setIvfMatchingMessage] = useState<string | null>(null);
  const [isBatchIvfGenerating, setIsBatchIvfGenerating] = useState(false);

  // Inspector Modal State
  const [selectedMatch, setSelectedMatch] = useState<MatchRecord | null>(null);
  const [actionProcessing, setActionProcessing] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('Buyer preference changed');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [matchesData, buyersData, propsData, ivfReqsData] = await Promise.all([
        DataService.getMatches(),
        DataService.getBuyerRequirements(),
        DataService.getProperties(),
        DataService.getIvfRequirements(),
      ]);
      setMatches(matchesData);
      setBuyers(buyersData);
      setProperties(propsData);
      setIvfRequirements(ivfReqsData);
      if (ivfReqsData.length > 0) {
        setSelectedIvfReqId((prev) => (prev && ivfReqsData.some((r) => r.id === prev) ? prev : ivfReqsData[0].id));
      }
    } catch (err) {
      console.error('Failed to load admin matches:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleGenerateAll = async () => {
    setIsGenerating(true);
    setGenerationNotice(null);
    try {
      const res: MatchGenerationResult = await MatchService.generateAllMatches(
        adminUser?.name || 'Administrator'
      );
      setGenerationNotice(
        `Batch Complete: ${res.evaluatedCount} pairs evaluated. Created ${res.createdCount} new matches, updated ${res.updatedCount} existing matches.`
      );
      await loadData();
    } catch (err: any) {
      alert(`Match generation failed: ${err?.message || 'Unknown error'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRunIvfMatching = async (requirementId?: string) => {
    const targetId = requirementId || selectedIvfReqId;
    if (!targetId) {
      setIvfMatchingState('error');
      setIvfMatchingMessage('Please select an active IVF requirement to evaluate.');
      return;
    }

    // Role-Based Access Control Verification
    if (!adminUser || !isInternalStaffRole(adminUser.role)) {
      setIvfMatchingState('error');
      setIvfMatchingMessage('Access Denied: Internal staff authorization is required to execute IVF matching.');
      return;
    }

    setIvfMatchingState('matching');
    setIvfMatchingMessage(null);

    try {
      const res = await MatchService.generateMatchesForIvf(
        targetId,
        adminUser.name || 'Authorized Admin'
      );

      const targetReq = ivfRequirements.find((r) => r.id === targetId);
      const targetRef = targetReq?.patientReference || targetId;

      if (res.createdCount > 0) {
        setIvfMatchingState('success');
        setIvfMatchingMessage(
          `Successfully generated ${res.createdCount} new MatchRecord(s) (Pending Review) for ${targetRef}.`
        );
      } else if (res.updatedCount > 0) {
        setIvfMatchingState('already-matched');
        setIvfMatchingMessage(
          `Match already recorded for ${targetRef}; refreshed compatibility scoring for ${res.updatedCount} provider(s).`
        );
      } else if (res.evaluatedCount === 0 || res.qualifiedCount === 0) {
        setIvfMatchingState('no-eligible-providers');
        setIvfMatchingMessage(
          `No eligible verified IVF clinics matched the criteria (city/service) or scored above threshold (≥ ${MIN_IVF_MATCH_SCORE}) for ${targetRef}.`
        );
      } else {
        setIvfMatchingState('already-matched');
        setIvfMatchingMessage(
          `All eligible clinics are already matched and recorded for ${targetRef}.`
        );
      }

      await loadData();
    } catch (err: any) {
      setIvfMatchingState('error');
      setIvfMatchingMessage(err?.message || 'Error occurred while executing IVF matching.');
    }
  };

  const handleRunBatchIvfMatching = async () => {
    if (!adminUser || !isInternalStaffRole(adminUser.role)) {
      setIvfMatchingState('error');
      setIvfMatchingMessage('Access Denied: Internal staff authorization is required to execute IVF matching.');
      return;
    }

    setIsBatchIvfGenerating(true);
    setIvfMatchingState('matching');
    setIvfMatchingMessage(null);

    try {
      const res = await MatchService.generateAllIvfMatches(
        adminUser.name || 'Authorized Admin'
      );

      if (res.createdCount > 0 || res.updatedCount > 0) {
        setIvfMatchingState('success');
        setIvfMatchingMessage(
          `Batch Complete: ${res.evaluatedCount} pairs evaluated. Created ${res.createdCount} new matches, updated ${res.updatedCount} existing matches.`
        );
      } else if (res.evaluatedCount === 0) {
        setIvfMatchingState('no-eligible-providers');
        setIvfMatchingMessage('No active IVF requirements or verified clinics available for evaluation.');
      } else {
        setIvfMatchingState('already-matched');
        setIvfMatchingMessage('All evaluated pairs already have active MatchRecords.');
      }

      await loadData();
    } catch (err: any) {
      setIvfMatchingState('error');
      setIvfMatchingMessage(err?.message || 'Batch IVF match generation failed.');
    } finally {
      setIsBatchIvfGenerating(false);
    }
  };

  const handleApprove = async (matchId: string) => {
    setActionProcessing(true);
    try {
      await MatchService.approveMatch(
        matchId,
        adminUser?.name || 'Authorized Admin',
        adminNotes || selectedMatch?.adminNotes
      );
      if (selectedMatch && selectedMatch.id === matchId) {
        setSelectedMatch({
          ...selectedMatch,
          status: 'admin-approved',
          approvedBy: adminUser?.name || 'Authorized Admin',
          approvedAt: new Date().toISOString(),
          adminNotes: adminNotes || selectedMatch.adminNotes,
        });
      }
      await loadData();
    } catch (err: any) {
      alert(`Could not approve match: ${err?.message || 'Unknown error'}`);
    } finally {
      setActionProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedMatch) return;
    setActionProcessing(true);
    try {
      await MatchService.rejectMatch(
        selectedMatch.id,
        adminUser?.name || 'Authorized Admin',
        rejectionReason,
        adminNotes || selectedMatch.adminNotes
      );
      setSelectedMatch({
        ...selectedMatch,
        status: 'rejected',
        rejectedBy: adminUser?.name || 'Authorized Admin',
        rejectedAt: new Date().toISOString(),
        rejectionReason,
        adminNotes: adminNotes || selectedMatch.adminNotes,
      });
      setRejectionModalOpen(false);
      await loadData();
    } catch (err: any) {
      alert(`Could not reject match: ${err?.message || 'Unknown error'}`);
    } finally {
      setActionProcessing(false);
    }
  };

  const getBuyer = (id: string) => buyers.find((b) => b.id === id);
  const getProperty = (id: string) => properties.find((p) => p.id === id);

  const filteredMatches = matches.filter((m) => {
    if (statusFilter !== 'all' && m.status !== statusFilter) return false;
    if (bandFilter !== 'all' && m.matchBand !== bandFilter) return false;
    if (verticalFilter !== 'all' && (m.vertical || 'real-estate') !== verticalFilter) return false;
    if (matchTypeFilter !== 'all' && (m.matchType || 'resale') !== matchTypeFilter) return false;
    if (!search) return true;

    const term = search.toLowerCase();
    return (
      m.id.toLowerCase().includes(term) ||
      m.demandName.toLowerCase().includes(term) ||
      m.supplyTitle.toLowerCase().includes(term) ||
      (m.providerName && m.providerName.toLowerCase().includes(term)) ||
      (m.serviceInterest && m.serviceInterest.toLowerCase().includes(term)) ||
      m.demandId.toLowerCase().includes(term) ||
      m.supplyId.toLowerCase().includes(term)
    );
  });

  const getStatusBadge = (status: MatchStatus) => {
    switch (status) {
      case 'admin-approved':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <X className="w-3 h-3 text-rose-600" />
            Rejected
          </span>
        );
      case 'pending-review':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3 text-amber-600" />
            Pending Review
          </span>
        );
    }
  };

  const getBandBadge = (band: MatchBand) => {
    switch (band) {
      case 'Excellent Match':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-200">
            Excellent
          </span>
        );
      case 'Strong Match':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-100 text-blue-800 border border-blue-200">
            Strong
          </span>
        );
      case 'Potential Match':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-800 border border-amber-200">
            Potential
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700 border border-slate-200">
            {band}
          </span>
        );
    }
  };

  const avgScore =
    matches.length > 0
      ? Math.round(matches.reduce((acc, m) => acc + (m.matchScore || 0), 0) / matches.length)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Deterministic Matching Engine</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-heading">
            Buyer–Property Match Review
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Explainable compatibility scoring (0–100) between verified resale properties and active buyer demand.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerateAll}
            disabled={isGenerating}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-soft-sm flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Evaluating Candidates...' : 'Run Matching Engine'}</span>
          </button>
        </div>
      </div>

      {/* Generation Banner Notice */}
      {generationNotice && (
        <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl flex items-center justify-between text-xs text-blue-900 animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span>{generationNotice}</span>
          </div>
          <button
            onClick={() => setGenerationNotice(null)}
            className="text-blue-500 hover:text-blue-800 text-xs font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Total Matches
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1 font-heading">
            {matches.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Generated MatchRecords</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-amber-600 uppercase tracking-wider">
            Pending Review
          </div>
          <div className="text-2xl font-bold text-amber-700 mt-1 font-heading">
            {matches.filter((m) => m.status === 'pending-review' || m.status === 'candidate').length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Awaiting operational decision</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider">
            Admin Approved
          </div>
          <div className="text-2xl font-bold text-emerald-700 mt-1 font-heading">
            {matches.filter((m) => m.status === 'admin-approved').length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Ready for managed lead contact</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-wider">
            Excellent Matches (&ge; 90)
          </div>
          <div className="text-2xl font-bold text-blue-700 mt-1 font-heading">
            {matches.filter((m) => (m.matchScore || 0) >= 90).length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Highest compatibility tier</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm col-span-2 lg:col-span-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Average Compatibility
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1 font-heading">
            {avgScore} / 100
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Across all scored pairs</div>
        </div>
      </div>

      {/* IVF & Fertility Matching Control Panel */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>IVF Patient–Clinic Matching (v1-ivf Engine)</span>
            </div>
            <h2 className="text-base font-bold text-slate-900 mt-0.5 font-heading">
              Confidential Patient Requirement Evaluation
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Securely evaluates confidential patient intakes against active verified fertility clinics.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRunBatchIvfMatching}
              disabled={isBatchIvfGenerating || ivfMatchingState === 'matching'}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isBatchIvfGenerating ? 'animate-spin' : ''}`} />
              <span>{isBatchIvfGenerating ? 'Batch Evaluating...' : 'Batch Match All Active'}</span>
            </button>
          </div>
        </div>

        {/* State Banner: matching, success, no-eligible-providers, already-matched, error */}
        {ivfMatchingState === 'matching' && (
          <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl flex items-center gap-2 text-xs text-teal-900 animate-in fade-in">
            <RefreshCw className="w-4 h-4 text-teal-600 animate-spin flex-shrink-0" />
            <span>Evaluating verified IVF clinics against patient logistical preferences...</span>
          </div>
        )}

        {ivfMatchingState === 'success' && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-900 animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{ivfMatchingMessage}</span>
            </div>
            <button
              onClick={() => {
                setIvfMatchingState('idle');
                setIvfMatchingMessage(null);
              }}
              className="text-emerald-700 hover:text-emerald-900 font-semibold ml-3"
            >
              Dismiss
            </button>
          </div>
        )}

        {ivfMatchingState === 'no-eligible-providers' && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-xs text-amber-900 animate-in fade-in">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>{ivfMatchingMessage}</span>
            </div>
            <button
              onClick={() => {
                setIvfMatchingState('idle');
                setIvfMatchingMessage(null);
              }}
              className="text-amber-700 hover:text-amber-900 font-semibold ml-3"
            >
              Dismiss
            </button>
          </div>
        )}

        {ivfMatchingState === 'already-matched' && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between text-xs text-blue-900 animate-in fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span>{ivfMatchingMessage}</span>
            </div>
            <button
              onClick={() => {
                setIvfMatchingState('idle');
                setIvfMatchingMessage(null);
              }}
              className="text-blue-700 hover:text-blue-900 font-semibold ml-3"
            >
              Dismiss
            </button>
          </div>
        )}

        {ivfMatchingState === 'error' && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center justify-between text-xs text-rose-900 animate-in fade-in">
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
              <span>{ivfMatchingMessage}</span>
            </div>
            <button
              onClick={() => {
                setIvfMatchingState('idle');
                setIvfMatchingMessage(null);
              }}
              className="text-rose-700 hover:text-rose-900 font-semibold ml-3"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Single Requirement Matching Action Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1">
            <label htmlFor="ivf-req-select" className="block text-[11px] font-semibold text-slate-500 mb-1">
              Select Confidential Patient Requirement ({ivfRequirements.length} available):
            </label>
            <select
              id="ivf-req-select"
              value={selectedIvfReqId}
              onChange={(e) => setSelectedIvfReqId(e.target.value)}
              disabled={ivfMatchingState === 'matching'}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:border-teal-500"
            >
              {ivfRequirements.length === 0 ? (
                <option value="">No IVF requirements available</option>
              ) : (
                ivfRequirements.map((req) => (
                  <option key={req.id} value={req.id}>
                    {req.patientReference || req.id} • {req.cityPreference} • {req.serviceInterest} ({req.timeline || 'Flexible'})
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="sm:self-end">
            <button
              onClick={() => handleRunIvfMatching()}
              disabled={!selectedIvfReqId || ivfMatchingState === 'matching'}
              className="w-full sm:w-auto px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-soft-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${ivfMatchingState === 'matching' ? 'animate-spin' : ''}`} />
              <span>{ivfMatchingState === 'matching' ? 'Scoring Candidates...' : 'Run IVF Matching'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-soft-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by buyer, property, match ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-medium">Filter:</span>
          </div>

          <select
            value={verticalFilter}
            onChange={(e) => setVerticalFilter(e.target.value)}
            aria-label="Filter matches by vertical"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Verticals</option>
            <option value="real-estate">Real Estate</option>
            <option value="ivf">IVF &amp; Fertility</option>
          </select>

          <select
            value={matchTypeFilter}
            onChange={(e) => setMatchTypeFilter(e.target.value)}
            aria-label="Filter matches by match type"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Types</option>
            <option value="resale">Resale Property</option>
            <option value="new-property">New Project</option>
            <option value="ivf">IVF Clinic</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter matches by review status"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending-review">Pending Review</option>
            <option value="admin-approved">Admin Approved</option>
            <option value="rejected">Rejected</option>
          </select>

          <select
            value={bandFilter}
            onChange={(e) => setBandFilter(e.target.value)}
            aria-label="Filter matches by score band"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Bands</option>
            <option value="Excellent Match">Excellent Match (90-100)</option>
            <option value="Strong Match">Strong Match (75-89)</option>
            <option value="Potential Match">Potential Match (60-74)</option>
            <option value="Weak Match">Weak Match (40-59)</option>
          </select>
        </div>
      </div>

      {/* Matches Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-400 text-xs flex flex-col items-center justify-center">
            <div className="w-7 h-7 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-3" />
            <span>Loading match records...</span>
          </div>
        ) : filteredMatches.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <div className="font-semibold text-slate-600">No match records found</div>
            <div className="text-[11px] mt-1">
              Click &ldquo;Run Matching Engine&rdquo; above to evaluate active buyers against verified properties.
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3 px-4">Match ID</th>
                  <th className="py-3 px-4">Buyer (Demand)</th>
                  <th className="py-3 px-4">Property (Supply)</th>
                  <th className="py-3 px-4">Match Score</th>
                  <th className="py-3 px-4">Band</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Generated</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMatches.map((match) => {
                  const buyer = getBuyer(match.demandId);
                  const prop = getProperty(match.supplyId);
                  const isIvf = match.matchType === 'ivf';

                  return (
                    <tr key={match.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">
                        <div>{match.id}</div>
                        {isIvf && (
                          <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                            IVF Preference
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{match.demandName}</div>
                        <div className="text-[11px] text-slate-500">
                          {isIvf
                            ? (match.serviceInterest || 'IVF Consultation')
                            : `${buyer?.preferredLocation || 'Location unspecified'} • ${buyer?.budgetRangeDisplay || 'Flexible Budget'}`}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 max-w-xs truncate">
                          {match.providerName || match.supplyTitle}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {isIvf
                            ? 'Verified Fertility Clinic'
                            : prop ? `${prop.bhk} • ₹${prop.expectedPrice.toLocaleString('en-IN')}` : match.supplyId}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-900 font-mono text-sm">
                            {match.matchScore}/100
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">{getBandBadge(match.matchBand)}</td>

                      <td className="py-3.5 px-4">{getStatusBadge(match.status)}</td>

                      <td className="py-3.5 px-4 text-[11px] text-slate-400">
                        {new Date(match.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedMatch(match);
                            setAdminNotes(match.adminNotes || '');
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Match Inspector Modal (Steps 23, 24, 25) */}
      {selectedMatch && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-3xl my-8 rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <h2 className="text-base font-bold text-slate-900 font-heading">
                  Match Audit & Compatibility Analysis
                </h2>
                <span className="font-mono text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-700">
                  {selectedMatch.id}
                </span>
                <span className="font-mono text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">
                  {selectedMatch.scoringVersion || 'v1'}
                </span>
              </div>

              <button
                onClick={() => setSelectedMatch(null)}
                aria-label="Close modal"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-200/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">
              {/* Overall Score Header Banner */}
              <div className="p-5 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center font-heading">
                    <div className="text-2xl font-black">{selectedMatch.matchScore}</div>
                    <div className="text-[9px] uppercase tracking-wider text-slate-300">/ 100</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold tracking-wider text-blue-300">
                      Deterministic Rating
                    </div>
                    <div className="text-lg font-bold font-heading">{selectedMatch.matchBand}</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">
                      Evaluated by Leadosia Rules Engine ({selectedMatch.scoringVersion || 'v1'})
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] uppercase font-bold text-slate-300">Review Status</div>
                  <div>{getStatusBadge(selectedMatch.status)}</div>
                </div>
              </div>

              {/* Side-by-Side Comparison */}
              {selectedMatch.matchType === 'ivf' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Patient Demand Column */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-200 text-xs font-bold text-teal-800">
                      <User className="w-4 h-4 text-teal-600" />
                      <span>Demand (Confidential Patient Candidate)</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div>
                        <div className="text-slate-400 text-[10px]">Patient Reference:</div>
                        <div className="font-bold text-slate-900">{selectedMatch.demandName}</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px]">Service Interest:</div>
                        <div className="font-semibold text-teal-700">
                          {selectedMatch.serviceInterest || 'IVF Consultation'}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px]">Candidate ID:</div>
                        <div className="font-mono text-slate-600">
                          {selectedMatch.ivfRequirementId || selectedMatch.demandId}
                        </div>
                      </div>
                      <div className="p-2.5 bg-teal-50/70 rounded-xl border border-teal-100 text-[11px] text-teal-800">
                        <Lock className="w-3.5 h-3.5 inline mr-1 text-teal-600" />
                        Confidential Patient Record: Direct contact coordinates remain masked until authorization. No clinical diagnoses stored.
                      </div>
                    </div>
                  </div>

                  {/* IVF Clinic Supply Column */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-200 text-xs font-bold text-teal-800">
                      <Building2 className="w-4 h-4 text-teal-600" />
                      <span>Supply (Verified Fertility Clinic)</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div>
                        <div className="text-slate-400 text-[10px]">Clinic Center Name:</div>
                        <div className="font-bold text-slate-900">
                          {selectedMatch.providerName || selectedMatch.supplyTitle}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px]">Provider Partner ID:</div>
                        <div className="font-mono text-slate-700">
                          {selectedMatch.ivfProviderId || selectedMatch.supplyId}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px]">Verification &amp; Partnership:</div>
                        <div className="font-semibold text-emerald-700">Verified by Leadosia (Active)</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px]">Primary Preference Reason:</div>
                        <div className="text-slate-600">
                          {selectedMatch.reasons?.[0] || 'Offers requested service interest'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Buyer Column */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-200 text-xs font-bold text-slate-800">
                      <User className="w-4 h-4 text-blue-600" />
                      <span>Demand (Buyer Profile)</span>
                    </div>

                    {(() => {
                      const b = getBuyer(selectedMatch.demandId);
                      return (
                        <div className="space-y-2 text-xs">
                          <div>
                            <div className="text-slate-400 text-[10px]">Buyer Name:</div>
                            <div className="font-bold text-slate-900">{selectedMatch.demandName}</div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Confidential Contact:</div>
                            <div className="font-semibold text-slate-700">
                              {b?.phone || 'Confidential'} • {b?.email || ''}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Target Location:</div>
                            <div className="font-semibold text-slate-800">
                              {b?.preferredLocation || 'Unspecified'} ({b?.targetCities?.join(', ') || 'Kolkata'})
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Budget Allocation:</div>
                            <div className="font-bold text-blue-700">
                              {b?.budgetRangeDisplay || 'Flexible'}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Configuration Preferences:</div>
                            <div className="text-slate-700 font-medium">
                              {b?.bhkPreferences?.join(', ') || 'Any BHK'} •{' '}
                              {b?.propertyTypes?.join(', ') || 'Any Type'}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Purchase Horizon:</div>
                            <div className="text-slate-700">{b?.purchaseTimeline || '1-3 Months'}</div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Property Column */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-200 text-xs font-bold text-slate-800">
                      <Home className="w-4 h-4 text-blue-600" />
                      <span>Supply (Verified Property)</span>
                    </div>

                    {(() => {
                      const p = getProperty(selectedMatch.supplyId);
                      return (
                        <div className="space-y-2 text-xs">
                          <div>
                            <div className="text-slate-400 text-[10px]">Property Title:</div>
                            <div className="font-bold text-slate-900">{selectedMatch.supplyTitle}</div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Quoted Selling Price:</div>
                            <div className="font-bold text-emerald-700">
                              {p ? `₹${p.expectedPrice.toLocaleString('en-IN')}` : 'Quoted price unavailable'}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Location:</div>
                            <div className="font-semibold text-slate-800">
                              {p ? `${p.address.locality}, ${p.address.city}` : 'Kolkata'}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Specifications:</div>
                            <div className="text-slate-700 font-medium">
                              {p ? `${p.bhk} • ${p.areaSqFt} sq ft • Floor ${p.floor}` : 'Specs verified'}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Amenities &amp; Status:</div>
                            <div className="text-slate-700">
                              {p ? `${p.furnishing} • ${p.parkingStatus} Parking • ${p.possession}` : ''}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px]">Seller Reference ID:</div>
                            <div className="font-mono text-slate-600">
                              {selectedMatch.sellerId || p?.sellerId || 'N/A'}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* Explainable Score Breakdown */}
              {selectedMatch.matchType === 'ivf' ? (
                <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center justify-between">
                    <span>IVF Preference Compatibility Breakdown (v1-ivf)</span>
                    <span className="text-[10px] text-teal-600 font-semibold">100 Pts Scale (Non-Medical)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { key: 'location', label: 'Location Compatibility' },
                      { key: 'serviceInterest', label: 'Service Interest' },
                      { key: 'consultationMode', label: 'Consultation Mode' },
                      { key: 'language', label: 'Language Preference' },
                      { key: 'availability', label: 'Clinic Availability' },
                      { key: 'budget', label: 'Budget Alignment' },
                      { key: 'timeline', label: 'Timeline Compatibility' },
                      { key: 'preferences', label: 'Additional Preferences' },
                    ].map(({ key, label }) => {
                      const item = selectedMatch.scoreBreakdown?.[key];
                      if (!item) return null;
                      return (
                        <div key={key} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-center justify-between font-semibold">
                            <span>{label}</span>
                            <span className="font-bold font-mono">
                              {item.score} / {item.max}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1">{item.reason}</p>
                        </div>
                      );
                    })}
                  </div>

                  {selectedMatch.reasons && selectedMatch.reasons.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 space-y-1">
                      <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        Preference Compatibility Reasons
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {selectedMatch.reasons.map((r, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                selectedMatch.scoreBreakdown && selectedMatch.scoreBreakdown.location && (
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center justify-between">
                      <span>Explainable Compatibility Breakdown</span>
                      <span className="text-[10px] text-blue-600 font-semibold">100 Pts Scale</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {/* Location */}
                      {selectedMatch.scoreBreakdown.location && (
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-center justify-between font-semibold">
                            <span>Location Compatibility</span>
                            <span className="font-bold font-mono">
                              {selectedMatch.scoreBreakdown.location.score} / {selectedMatch.scoreBreakdown.location.max}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {selectedMatch.scoreBreakdown.location.reason}
                          </p>
                        </div>
                      )}

                      {/* Budget */}
                      {selectedMatch.scoreBreakdown.budget && (
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-center justify-between font-semibold">
                            <span>Budget Alignment</span>
                            <span className="font-bold font-mono">
                              {selectedMatch.scoreBreakdown.budget.score} / {selectedMatch.scoreBreakdown.budget.max}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {selectedMatch.scoreBreakdown.budget.reason}
                          </p>
                        </div>
                      )}

                      {/* BHK */}
                      {selectedMatch.scoreBreakdown.bhk && (
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-center justify-between font-semibold">
                            <span>BHK Configuration</span>
                            <span className="font-bold font-mono">
                              {selectedMatch.scoreBreakdown.bhk.score} / {selectedMatch.scoreBreakdown.bhk.max}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {selectedMatch.scoreBreakdown.bhk.reason}
                          </p>
                        </div>
                      )}

                      {/* Property Type */}
                      {selectedMatch.scoreBreakdown.propertyType && (
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-center justify-between font-semibold">
                            <span>Property Type</span>
                            <span className="font-bold font-mono">
                              {selectedMatch.scoreBreakdown.propertyType.score} / {selectedMatch.scoreBreakdown.propertyType.max}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {selectedMatch.scoreBreakdown.propertyType.reason}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )
              )}

              {/* Rejection Details if rejected */}
              {selectedMatch.status === 'rejected' && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs space-y-1">
                  <div className="font-bold text-rose-900 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    <span>Match Rejected by Staff</span>
                  </div>
                  <div className="text-rose-800">
                    <strong>Reason:</strong> {selectedMatch.rejectionReason || 'Staff rejection'}
                  </div>
                  <div className="text-[11px] text-rose-600">
                    Recorded by: {selectedMatch.rejectedBy} on{' '}
                    {selectedMatch.rejectedAt
                      ? new Date(selectedMatch.rejectedAt).toLocaleString('en-IN')
                      : 'N/A'}
                  </div>
                </div>
              )}

              {/* Internal Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Internal Verification / Match Notes
                </label>
                <textarea
                  rows={2}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Record staff notes on buyer preference alignment, inspection feasibility..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Decision Actions (Step 25) */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="text-[11px] text-slate-400">
                  Approval authorizes match for future managed lead routing (Phase 6).
                </div>

                <div className="flex items-center gap-2">
                  <button
                    disabled={actionProcessing}
                    onClick={() => setRejectionModalOpen(true)}
                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-colors disabled:opacity-50"
                  >
                    Reject Match
                  </button>

                  <button
                    disabled={actionProcessing || selectedMatch.status === 'admin-approved'}
                    onClick={() => handleApprove(selectedMatch.id)}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-soft-sm disabled:opacity-50 flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>{selectedMatch.status === 'admin-approved' ? 'Approved' : 'Approve Match'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Auditing as: {adminUser?.name || 'Administrator'}</span>
              <button
                onClick={() => setSelectedMatch(null)}
                className="px-4 py-1.5 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-100 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rejection Reason Modal */}
      {rejectionModalOpen && selectedMatch && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-100"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 font-heading">
                Reason for Match Rejection
              </h3>
              <button
                onClick={() => setRejectionModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-xs font-semibold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Select the administrative reason for rejecting this match. The record will be preserved for auditing.
            </p>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Rejection Category
              </label>
              <select
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="Buyer preference changed">Buyer preference changed</option>
                <option value="Property no longer available">Property no longer available</option>
                <option value="Budget mismatch after verification">Budget mismatch after verification</option>
                <option value="Duplicate match">Duplicate match</option>
                <option value="Buyer not qualified">Buyer not qualified</option>
                <option value="Seller unavailable">Seller unavailable</option>
                <option value="Other">Other administrative reason</option>
              </select>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => setRejectionModalOpen(false)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                disabled={actionProcessing}
                className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors disabled:opacity-50"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
