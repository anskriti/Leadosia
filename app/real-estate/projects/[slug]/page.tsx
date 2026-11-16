'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Building2,
  MapPin,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  Send,
  Lock,
  Phone,
  Mail,
  AlertCircle,
  Clock,
  Maximize2,
  Award,
  ChevronRight,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { PublicProjectDetail } from '@/types/project';
import { PublicInventoryItem } from '@/types/projectInventory';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function PublicProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [project, setProject] = useState<PublicProjectDetail | null>(null);
  const [inventories, setInventories] = useState<PublicInventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Enquiry Form State
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredBhk: '',
    budget: '',
    notes: '',
  });
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState<string | null>(null);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const res = await DataService.getPublicProjectDetailBySlug(slug);
        if (res) {
          setProject(res.project);
          setInventories(res.inventory);
          if (res.project.availableConfigurations && res.project.availableConfigurations.length > 0) {
            setEnquiryForm((prev) => ({
              ...prev,
              preferredBhk: res.project.availableConfigurations![0],
            }));
          }
        }
      } catch (err) {
        console.error('Failed to load project details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [slug]);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    setEnquiryError(null);

    if (!enquiryForm.name.trim()) {
      setEnquiryError('Please enter your full name');
      return;
    }
    if (!enquiryForm.phone.trim() || enquiryForm.phone.length < 10) {
      setEnquiryError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!enquiryForm.email.trim() || !enquiryForm.email.includes('@')) {
      setEnquiryError('Please enter a valid email address');
      return;
    }

    setEnquiryLoading(true);
    try {
      const lead = await DataService.createProjectEnquiry({
        projectId: project.id,
        name: enquiryForm.name.trim(),
        email: enquiryForm.email.trim().toLowerCase(),
        phone: enquiryForm.phone.trim(),
        preferredBhk: enquiryForm.preferredBhk || undefined,
        budget: enquiryForm.budget.trim() || undefined,
        notes: enquiryForm.notes.trim() || undefined,
      });

      fireSubmissionConfetti();
      setEnquirySuccess(lead.id);
    } catch (err: any) {
      console.error('Enquiry submission error:', err);
      setEnquiryError(err?.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setEnquiryLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-xs text-slate-500">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-3" />
        Loading project showcase...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto">
          <Building2 className="w-8 h-8" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 font-heading">
          Project Not Available
        </h1>
        <p className="text-xs text-slate-500 max-w-sm">
          This project is either currently under review, not yet published live, or does not exist.
        </p>
        <Link
          href="/real-estate/projects"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold text-xs shadow-soft-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* 1. HERO BANNER */}
      <div className="bg-[#0A1128] text-white pt-10 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-indigo-900/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <Link
              href="/real-estate/projects"
              className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Projects Showcase</span>
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-xs text-slate-400 capitalize">{project.projectType}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Verified Project
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-wider">
                  {project.projectType}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold font-heading tracking-tight leading-tight">
                {project.projectName}
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <span className="font-semibold text-sky-300">By {project.developerName}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {project.locality}, {project.city}
                </span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-right shrink-0">
              <div className="text-[11px] text-sky-200 uppercase font-semibold">Pricing Overview</div>
              <div className="text-2xl font-extrabold text-white font-heading mt-0.5">
                {project.priceRangeDisplay || 'Price on request'}
              </div>
              {project.possessionDate && (
                <div className="text-xs text-slate-300 mt-1">
                  Possession: <strong>{project.possessionDate}</strong>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. SPECIFICATION PILLARS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-soft-md">
          <div className="p-2 sm:p-3 text-center border-r border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Area</div>
            <div className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
              {project.totalLandArea || 'Master Development'}
            </div>
          </div>

          <div className="p-2 sm:p-3 text-center sm:border-r border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Towers</div>
            <div className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
              {project.numberOfTowers ? `${project.numberOfTowers} Towers` : 'Gated Complex'}
            </div>
          </div>

          <div className="p-2 sm:p-3 text-center border-r border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Units</div>
            <div className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
              {project.totalUnits ? `${project.totalUnits} Residences` : 'Boutique'}
            </div>
          </div>

          <div className="p-2 sm:p-3 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">RERA Status</div>
            <div className="text-xs sm:text-sm font-mono font-bold text-slate-800 mt-0.5 truncate">
              {project.reraNumber || 'Submitted'}
            </div>
          </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT: DETAILS + ENQUIRY FORM */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Details & Inventory */}
        <div className="lg:col-span-2 space-y-8">
          {/* About */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-soft-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900 font-heading">
              About {project.projectName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {project.description ||
                `${project.projectName} is a premier ${project.projectType} development located in the high-growth micro-market of ${project.locality}, ${project.city}. Designed with contemporary architectural aesthetics and extensive lifestyle amenities.`}
            </p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-heading">
                  Project Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Configurations & Inventory Table */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-soft-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                <h2 className="text-base font-bold text-slate-900 font-heading">
                  Available Configurations & Floor Plans ({inventories.length})
                </h2>
              </div>
              <span className="text-xs text-slate-500">Inventory Status</span>
            </div>

            {inventories.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">
                Configuration plans and inventory counts are being updated by developer partners. Request information below to receive the complete pricing schedule.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="py-2.5 px-3">Configuration</th>
                      <th className="py-2.5 px-3">Carpet Area</th>
                      <th className="py-2.5 px-3">Price Range</th>
                      <th className="py-2.5 px-3">Parking</th>
                      <th className="py-2.5 px-3">Possession</th>
                      <th className="py-2.5 px-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {inventories.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-900">{inv.configuration}</div>
                          <div className="text-[10px] text-slate-500">{inv.unitType}</div>
                        </td>

                        <td className="py-3 px-3 font-semibold text-slate-800">
                          {inv.carpetAreaSqFt} sq ft
                        </td>

                        <td className="py-3 px-3 font-bold text-slate-900">
                          {inv.priceRangeDisplay || 'Available on enquiry'}
                        </td>

                        <td className="py-3 px-3 text-slate-600">
                          {inv.parking}
                        </td>

                        <td className="py-3 px-3 text-slate-600">
                          {inv.possessionStatus}
                        </td>

                        <td className="py-3 px-3 text-right">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              inv.availabilityStatus === 'available'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : inv.availabilityStatus === 'limited'
                                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {inv.availabilityStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Amenities Grid */}
          {project.amenities && project.amenities.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-soft-xs space-y-4">
              <h2 className="text-base font-bold text-slate-900 font-heading">
                Amenities & Facilities
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.amenities.map((a, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2.5 text-xs font-semibold text-slate-800"
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RERA Notice & Regulatory Transparency */}
          <div className="p-4 rounded-xl bg-slate-100/80 border border-slate-200 text-xs text-slate-600 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>RERA & Developer Verification Transparency</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              {project.reraNumber
                ? `RERA Registration Number: ${project.reraNumber}. Information is submitted by the promoter for marketplace review. Buyers are encouraged to review state regulatory portals before making commercial commitments.`
                : 'Project information submitted by verified developer partner. Leadosia does not claim statutory RERA verification until certified by the competent state authority.'}
            </p>
          </div>
        </div>

        {/* Right 1 Col: Enquiry / Check Availability Form */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-md p-6 sticky top-24 space-y-5">
            <div>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                Direct Developer Coordination
              </span>
              <h3 className="text-base font-extrabold text-slate-900 font-heading mt-0.5">
                Check Availability & Pricing
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Receive detailed inventory pricing, payment schedules, and schedule a priority developer site visit.
              </p>
            </div>

            {enquirySuccess ? (
              <div className="p-5 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-xs">
                  Enquiry Submitted Successfully
                </h4>
                <p className="text-[11px] text-slate-600">
                  Your enquiry has been routed to the partner sales team for <strong>{project.projectName}</strong>. A dedicated specialist will reach out shortly.
                </p>
                <div className="text-[10px] font-mono text-slate-400">
                  Reference: {enquirySuccess}
                </div>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-3.5 text-xs">
                {enquiryError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-[11px]">
                    {enquiryError}
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sen"
                    value={enquiryForm.name}
                    onChange={(e) => setEnquiryForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98000 00000"
                    value={enquiryForm.phone}
                    onChange={(e) => setEnquiryForm((prev) => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    value={enquiryForm.email}
                    onChange={(e) => setEnquiryForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Preferred BHK
                    </label>
                    <select
                      value={enquiryForm.preferredBhk}
                      onChange={(e) =>
                        setEnquiryForm((prev) => ({ ...prev, preferredBhk: e.target.value }))
                      }
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                    >
                      <option value="">Any</option>
                      <option value="1 BHK">1 BHK</option>
                      <option value="2 BHK">2 BHK</option>
                      <option value="3 BHK">3 BHK</option>
                      <option value="4 BHK">4 BHK</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Budget Range
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. ₹1 Cr"
                      value={enquiryForm.budget}
                      onChange={(e) => setEnquiryForm((prev) => ({ ...prev, budget: e.target.value }))}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Specific Requirement or Questions
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Floor preference, timeline, or site visit request..."
                    value={enquiryForm.notes}
                    onChange={(e) => setEnquiryForm((prev) => ({ ...prev, notes: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={enquiryLoading}
                  className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50 btn-interactive btn-gleam"
                >
                  {enquiryLoading ? (
                    'Routing to Partner...'
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Project Information</span>
                    </>
                  )}
                </button>

                <div className="pt-2 text-[10px] text-slate-400 flex items-center gap-1.5 justify-center">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Your coordinates are protected under Leadosia Privacy.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
