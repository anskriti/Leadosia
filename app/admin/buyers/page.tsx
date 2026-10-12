'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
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
  Sparkles,
  ShieldCheck,
  DollarSign,
  Tag,
  AlertCircle,
  Home,
  Compass,
  Calendar,
  ExternalLink,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { BuyerRequirement, BuyerRequirementStatus } from '@/types/buyerRequirement';
import { Property } from '@/types/property';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminBuyersPage() {
  const { adminUser } = useAdminAuth();
  const [requirements, setRequirements] = useState<BuyerRequirement[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [bhkFilter, setBhkFilter] = useState('all');

  // Selected requirement for audit modal
  const [selectedReq, setSelectedReq] = useState<BuyerRequirement | null>(null);
  const [statusUpdating, setStatusUpdating] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [reqsData, propsData] = await Promise.all([
        DataService.getBuyerRequirements(),
        DataService.getProperties(),
      ]);
      setRequirements(reqsData);
      setProperties(propsData);
    } catch (err) {
      console.error('Failed to load admin buyer requirements:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateStatus = async (newStatus: BuyerRequirementStatus) => {
    if (!selectedReq) return;
    setStatusUpdating(true);
    try {
      await DataService.updateBuyerRequirementStatus(selectedReq.id, newStatus);
      const updated = { ...selectedReq, status: newStatus };
      setSelectedReq(updated);
      await loadData();
    } catch (err: any) {
      alert(`Could not update buyer requirement status: ${err?.message || 'Unknown error'}`);
    } finally {
      setStatusUpdating(false);
    }
  };

  const getLinkedProperty = (propertyId?: string) => {
    if (!propertyId) return null;
    return properties.find((p) => p.id === propertyId) || null;
  };

  const filteredRequirements = requirements.filter((r) => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (bhkFilter !== 'all' && !r.bhkPreferences.includes(bhkFilter)) return false;
    if (!search) return true;

    const term = search.toLowerCase();
    return (
      r.buyerName.toLowerCase().includes(term) ||
      r.phone.toLowerCase().includes(term) ||
      r.email.toLowerCase().includes(term) ||
      r.id.toLowerCase().includes(term) ||
      r.preferredLocation.toLowerCase().includes(term) ||
      (r.propertyTitle && r.propertyTitle.toLowerCase().includes(term))
    );
  });

  const getStatusBadge = (status: BuyerRequirementStatus) => {
    switch (status) {
      case 'qualified':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Qualified
          </span>
        );
      case 'under-review':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3 text-amber-600" />
            Under Review
          </span>
        );
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Sparkles className="w-3 h-3 text-blue-600" />
            Active
          </span>
        );
      case 'matched':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <Home className="w-3 h-3 text-purple-600" />
            Matched (Phase 5)
          </span>
        );
      case 'inactive':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
            Inactive
          </span>
        );
      case 'submitted':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-800 border border-blue-200">
            <Clock className="w-3 h-3 text-blue-600" />
            Submitted
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
            <Users className="w-4 h-4" />
            <span>Marketplace Demand Registry</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-heading">
            Buyer Requirements & Inquiries
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Verified buyer criteria, micro-market demand, and specific property inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/properties"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-soft-sm"
          >
            <Home className="w-3.5 h-3.5 text-blue-600" />
            <span>View Properties</span>
          </Link>
          <Link
            href="/real-estate/buy"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors shadow-soft-sm"
          >
            <span>Buyer Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Total Demand Records
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1 font-heading">
            {requirements.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Across all real estate intakes</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-wider">
            Pending Staff Review
          </div>
          <div className="text-2xl font-bold text-blue-700 mt-1 font-heading">
            {requirements.filter((r) => r.status === 'submitted' || r.status === 'under-review').length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Require desk follow-up</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider">
            High Intent (Score &ge; 70)
          </div>
          <div className="text-2xl font-bold text-emerald-700 mt-1 font-heading">
            {requirements.filter((r) => (r.score || 0) >= 70).length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Prime qualified demand</div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-soft-sm">
          <div className="text-[11px] font-semibold text-purple-600 uppercase tracking-wider">
            Specific Property Enquiries
          </div>
          <div className="text-2xl font-bold text-purple-700 mt-1 font-heading">
            {requirements.filter((r) => Boolean(r.propertyId)).length}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Linked to listed property</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-soft-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by buyer, phone, location, ID..."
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
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter requirements by status"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="under-review">Under Review</option>
            <option value="qualified">Qualified</option>
            <option value="active">Active</option>
            <option value="matched">Matched (Phase 5)</option>
            <option value="inactive">Inactive</option>
          </select>

          <select
            value={bhkFilter}
            onChange={(e) => setBhkFilter(e.target.value)}
            aria-label="Filter requirements by BHK preference"
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All BHK Configurations</option>
            <option value="1 BHK">1 BHK</option>
            <option value="2 BHK">2 BHK</option>
            <option value="3 BHK">3 BHK</option>
            <option value="4 BHK">4 BHK</option>
            <option value="5+ BHK">5+ BHK</option>
          </select>
        </div>
      </div>

      {/* Buyer Requirements Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-400 text-xs flex flex-col items-center justify-center">
            <div className="w-7 h-7 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-3" />
            <span>Loading confidential buyer requirements...</span>
          </div>
        ) : filteredRequirements.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <div className="font-semibold text-slate-600">No buyer requirements match criteria</div>
            <div className="text-[11px] mt-1">Try resetting your filter or search query.</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3 px-4">Buyer / Lead</th>
                  <th className="py-3 px-4">Confidential Contact</th>
                  <th className="py-3 px-4">Location & Micro-Market</th>
                  <th className="py-3 px-4">Budget Range</th>
                  <th className="py-3 px-4">Preferences (BHK & Type)</th>
                  <th className="py-3 px-4">Qualification</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Enquiry Target</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRequirements.map((req) => {
                  const linkedProp = getLinkedProperty(req.propertyId);
                  return (
                    <tr key={req.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-medium text-slate-900">
                        <div className="font-bold text-slate-900">{req.buyerName}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{req.id}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-col gap-0.5">
                          <a
                            href={`tel:${req.phone}`}
                            className="font-medium text-slate-800 hover:text-blue-600 flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3 text-slate-400" />
                            {req.phone}
                          </a>
                          <a
                            href={`mailto:${req.email}`}
                            className="text-[11px] text-slate-500 hover:text-blue-600 flex items-center gap-1"
                          >
                            <Mail className="w-3 h-3 text-slate-400" />
                            {req.email}
                          </a>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800">{req.preferredLocation}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {req.targetCities.join(', ')}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900">
                          {req.budgetRangeDisplay ||
                            (req.budgetMax
                              ? `Up to ₹${req.budgetMax.toLocaleString('en-IN')}`
                              : 'Flexible')}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium text-slate-800">
                            {req.bhkPreferences.join(', ')}
                          </span>
                          <span className="text-[10px] text-slate-500">
                            {req.propertyTypes.join(', ')} • {req.purchaseTimeline}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-800 font-mono text-xs">
                            {req.score}/100
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                              req.intent === 'high'
                                ? 'bg-emerald-50 text-emerald-700'
                                : req.intent === 'medium'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {req.intent}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">{getStatusBadge(req.status)}</td>

                      <td className="py-3.5 px-4">
                        {req.propertyId ? (
                          <div className="flex items-center gap-1">
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded text-[10px] font-bold truncate max-w-[120px]">
                              {linkedProp?.title || req.propertyTitle || req.propertyId}
                            </span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">General Demand</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => setSelectedReq(req)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg text-xs font-medium transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Audit</span>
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

      {/* Buyer Audit Modal */}
      {selectedReq && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 font-heading">
                    Buyer Requirement Audit
                  </h2>
                  <span className="font-mono text-[10px] bg-slate-200/80 px-2 py-0.5 rounded text-slate-700">
                    {selectedReq.id}
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Restricted view for authorized staff only
                </div>
              </div>

              <button
                onClick={() => setSelectedReq(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              {/* Buyer Overview Banner */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-lg font-bold text-slate-900 font-heading">
                    {selectedReq.buyerName}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Preferred Liaison:{' '}
                    <strong className="text-slate-800">
                      {selectedReq.preferredContactMethod || 'Phone Call'}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Score & Intent</div>
                    <div className="text-xs font-bold text-slate-800">
                      {selectedReq.score}/100 •{' '}
                      <span className="capitalize text-blue-600">{selectedReq.intent} Intent</span>
                    </div>
                  </div>
                  <div>{getStatusBadge(selectedReq.status)}</div>
                </div>
              </div>

              {/* Confidential Contact */}
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Confidential Buyer Contact (Never Public)</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium">Direct Mobile</div>
                    <a
                      href={`tel:${selectedReq.phone}`}
                      className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1.5 mt-0.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {selectedReq.phone}
                    </a>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium">Email Address</div>
                    <a
                      href={`mailto:${selectedReq.email}`}
                      className="text-sm font-semibold text-slate-800 hover:text-blue-600 flex items-center gap-1.5 mt-0.5 truncate"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {selectedReq.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Specific Property Linkage if present */}
              {selectedReq.propertyId && (
                <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl text-xs space-y-1">
                  <div className="font-bold text-blue-900 flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5 text-blue-700" />
                    <span>Specific Property Enquiry Attached:</span>
                  </div>
                  <div className="text-slate-700">
                    Target Property:{' '}
                    <strong className="text-slate-900">
                      {selectedReq.propertyTitle || selectedReq.propertyId}
                    </strong>
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Property ID: {selectedReq.propertyId}
                  </div>
                </div>
              )}

              {/* Requirement Specifications */}
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Stated Demand Criteria</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Location:</span>
                    <strong className="text-slate-800">{selectedReq.preferredLocation}</strong>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block">Budget:</span>
                    <strong className="text-slate-800">
                      {selectedReq.budgetRangeDisplay || 'Flexible'}
                    </strong>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block">BHK Configurations:</span>
                    <strong className="text-slate-800">
                      {selectedReq.bhkPreferences.join(', ')}
                    </strong>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block">Property Types:</span>
                    <strong className="text-slate-800">
                      {selectedReq.propertyTypes.join(', ')}
                    </strong>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block">Timeline:</span>
                    <strong className="text-slate-800">{selectedReq.purchaseTimeline}</strong>
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] block">Parking:</span>
                    <strong className="text-slate-800">
                      {selectedReq.parkingRequired ? 'Required' : 'Flexible'}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedReq.notes && (
                <div>
                  <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Buyer Notes & Special Requests:
                  </h3>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 italic">
                    "{selectedReq.notes}"
                  </div>
                </div>
              )}

              {/* Status Controls */}
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-800 mb-2">
                  Update Requirement Status:
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('under-review')}
                    className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold text-xs transition-colors border border-amber-200"
                  >
                    Mark Under Review
                  </button>
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('qualified')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-xs transition-colors border border-emerald-200"
                  >
                    Mark Qualified
                  </button>
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('active')}
                    className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs transition-colors border border-blue-200"
                  >
                    Mark Active Demand
                  </button>
                  <button
                    disabled={statusUpdating}
                    onClick={() => handleUpdateStatus('inactive')}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors border border-slate-300"
                  >
                    Mark Inactive / Closed
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Auditing as: {adminUser?.name || 'Administrator'}</span>
              <button
                onClick={() => setSelectedReq(null)}
                className="px-4 py-1.5 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-100 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
