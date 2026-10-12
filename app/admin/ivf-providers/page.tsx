'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Plus,
  ShieldCheck,
  ShieldAlert,
  MapPin,
  Phone,
  Mail,
  Activity,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Partner } from '@/types/partner';
import {
  IVF_SERVICES,
  ConsultationMode,
  ProviderVerificationStatus,
  ProviderPartnershipStatus,
} from '@/types/ivfProvider';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminIvfProvidersPage() {
  const { adminUser } = useAdminAuth();
  const [providers, setProviders] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [partnershipFilter, setPartnershipFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');

  // Onboard Modal
  const [onboardModalOpen, setOnboardModalOpen] = useState(false);
  const [orgName, setOrgName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [city, setCity] = useState('Kolkata');
  const [description, setDescription] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([IVF_SERVICES[0], IVF_SERVICES[1]]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadProviders();
  }, []);

  async function loadProviders() {
    setLoading(true);
    try {
      const list = await DataService.getIvfProviders();
      setProviders(list);
    } catch (err) {
      console.error('Failed to load IVF providers:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleCreateProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await DataService.createIvfProvider({
        organizationName: orgName,
        brandName,
        clinicName: clinicName || brandName,
        contactPerson,
        businessEmail,
        businessPhone,
        city,
        operatingLocations: [city],
        description,
        services: selectedServices,
        facilities: ['IVF Laboratory', 'Consultation Suites', 'Cryopreservation Unit'],
        languagesSupported: ['English', 'Hindi'],
        consultationModes: ['in_person', 'video'],
      });
      setOnboardModalOpen(false);
      // Reset form
      setOrgName('');
      setBrandName('');
      setClinicName('');
      setContactPerson('');
      setBusinessEmail('');
      setBusinessPhone('');
      setDescription('');
      await loadProviders();
    } catch (err: any) {
      alert(`Failed to create provider: ${err?.message || 'Unknown error'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleService = (svc: string) => {
    if (selectedServices.includes(svc)) {
      setSelectedServices(selectedServices.filter((s) => s !== svc));
    } else {
      setSelectedServices([...selectedServices, svc]);
    }
  };

  const filteredProviders = providers.filter((p) => {
    if (verificationFilter !== 'all' && p.verificationStatus !== verificationFilter) return false;
    if (partnershipFilter !== 'all' && p.partnershipStatus !== partnershipFilter) return false;
    if (cityFilter !== 'all' && p.city?.toLowerCase() !== cityFilter.toLowerCase()) return false;
    if (!search) return true;

    const term = search.toLowerCase();
    return (
      (p.clinicName || '').toLowerCase().includes(term) ||
      (p.brandName || '').toLowerCase().includes(term) ||
      (p.companyName || '').toLowerCase().includes(term) ||
      (p.contactPerson || '').toLowerCase().includes(term) ||
      (p.city || '').toLowerCase().includes(term)
    );
  });

  const verifiedCount = providers.filter((p) => p.verificationStatus === 'verified').length;
  const submittedCount = providers.filter((p) => p.verificationStatus === 'submitted').length;
  const activePartnershipCount = providers.filter((p) => p.partnershipStatus === 'active').length;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span>Phase 8 Healthcare Marketplace</span>
          </div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            IVF &amp; Fertility Providers
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage partner clinic verifications, commercial partnerships, and lead capacity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/ivf/providers"
            target="_blank"
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 shadow-soft-xs"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Public Directory</span>
          </Link>

          <button
            onClick={() => setOnboardModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Onboard Clinic</span>
          </button>
        </div>
      </div>

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Clinics</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{providers.length}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Registered providers</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Verified</div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">{verifiedCount}</div>
          <div className="text-[11px] text-emerald-600 mt-0.5">Verified by Leadosia</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
          <div className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">Pending Review</div>
          <div className="text-2xl font-extrabold text-amber-700 mt-1">{submittedCount}</div>
          <div className="text-[11px] text-amber-600 mt-0.5">Awaiting staff audit</div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
          <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Active Partnerships</div>
          <div className="text-2xl font-extrabold text-blue-700 mt-1">{activePartnershipCount}</div>
          <div className="text-[11px] text-blue-600 mt-0.5">Receiving routed leads</div>
        </div>
      </div>

      {/* 3. Filter & Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search clinic name, brand, city or contact..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <select
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Verification Statuses</option>
              <option value="submitted">Submitted (Pending)</option>
              <option value="under_review">Under Review</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div>
            <select
              value={partnershipFilter}
              onChange={(e) => setPartnershipFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Partnership Statuses</option>
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="terminated">Terminated</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4. Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500">
            <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            Loading IVF providers...
          </div>
        ) : filteredProviders.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500 space-y-2">
            <Building2 className="w-8 h-8 mx-auto text-slate-300" />
            <div className="font-bold text-slate-800">No IVF Providers Found</div>
            <p>Onboard your first fertility clinic partner using the button above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Clinic &amp; Brand</th>
                  <th className="py-3 px-4">City &amp; Locations</th>
                  <th className="py-3 px-4">Contact Person</th>
                  <th className="py-3 px-4">Verification</th>
                  <th className="py-3 px-4">Partnership</th>
                  <th className="py-3 px-4">Services</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProviders.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{p.clinicName || p.brandName}</div>
                      <div className="text-[10px] text-slate-400">{p.companyName || p.id}</div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-800">{p.city}</div>
                      <div className="text-[10px] text-slate-400">
                        {p.operatingLocations?.join(', ') || p.city}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">{p.contactPerson}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{p.email}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          p.verificationStatus === 'verified'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : p.verificationStatus === 'submitted'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : p.verificationStatus === 'under_review'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {p.verificationStatus === 'verified' && <CheckCircle2 className="w-3 h-3" />}
                        {p.verificationStatus}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          p.partnershipStatus === 'active'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {p.partnershipStatus || 'pending'}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <div className="text-slate-700 font-semibold">{p.services?.length || 0} services</div>
                      <div className="text-[10px] text-slate-400 truncate max-w-[140px]">
                        {p.services?.slice(0, 2).join(', ')}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/admin/ivf-providers/${p.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 font-semibold text-xs transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 5. Onboard Modal */}
      {onboardModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold font-heading text-slate-900">
                  Onboard IVF &amp; Fertility Clinic
                </h3>
                <p className="text-xs text-slate-500">
                  Clinic is initialized in &ldquo;submitted&rdquo; status and requires internal verification.
                </p>
              </div>
              <button
                onClick={() => setOnboardModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateProvider} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                    Organization / Legal Entity *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apollo Fertility Healthcare Ltd"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                    Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apollo Fertility"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                    Clinic Center Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Apollo Fertility Kolkata - Salt Lake"
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kolkata"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. / Director Name"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="clinic@provider.com"
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                    Business Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98300 12345"
                    value={businessPhone}
                    onChange={(e) => setBusinessPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">
                  Clinic Description &amp; Infrastructure Overview *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Comprehensive description of clinical experience, embryology laboratory infrastructure, and team credentials..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-2">
                  Services Offered
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-36 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200">
                  {IVF_SERVICES.map((svc) => (
                    <label
                      key={svc}
                      className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-700"
                    >
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(svc)}
                        onChange={() => toggleService(svc)}
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                      <span>{svc}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setOnboardModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Registering...' : 'Save & Onboard'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
