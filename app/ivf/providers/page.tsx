'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Search,
  MapPin,
  Building2,
  Calendar,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
  Video,
  Phone,
  Globe,
  Activity,
  Layers,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { PublicIvfProviderCard, IVF_SERVICES, ConsultationMode } from '@/types/ivfProvider';

const CITIES = ['All Cities', 'Kolkata', 'Delhi NCR', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune'];

export default function PublicIvfProvidersPage() {
  const [providers, setProviders] = useState<PublicIvfProviderCard[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedService, setSelectedService] = useState('All Services');
  const [selectedMode, setSelectedMode] = useState<string>('All Modes');

  useEffect(() => {
    loadProviders();
  }, [selectedCity, selectedService, selectedMode, searchQuery]);

  async function loadProviders() {
    setLoading(true);
    try {
      const cards = await DataService.getPublicIvfProviders({
        city: selectedCity === 'All Cities' ? undefined : selectedCity,
        service: selectedService === 'All Services' ? undefined : selectedService,
        consultationMode: selectedMode === 'All Modes' ? undefined : (selectedMode as ConsultationMode),
        searchQuery: searchQuery || undefined,
      });
      setProviders(cards);
    } catch (err) {
      console.error('Failed to load public IVF providers:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-20">
      {/* Top Disclaimer Banner */}
      <div className="bg-gradient-to-r from-teal-900 to-slate-900 text-teal-100 py-3 px-4 text-xs text-center border-b border-teal-800/40">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
          <span>
            <strong>Healthcare Boundary:</strong> Leadosia helps you discover and connect with verified providers. Final treatment suitability and medical decisions are determined by the treating healthcare professional.
          </span>
        </div>
      </div>

      {/* Header Showcase */}
      <div className="bg-[#0A1128] text-white pt-14 pb-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/20 text-teal-300 text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5 text-teal-400" />
            <span>Verified Clinic Directory</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight">
                Verified IVF &amp; Fertility Clinics
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Browse partner clinics audited and verified by Leadosia. Discover capabilities, supported consultation modes, and languages.
              </p>
            </div>

            <Link
              href="/ivf/find-provider"
              className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 flex items-center gap-2 shrink-0 transition-all"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Match Based on Your Preferences</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20">
        <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-soft-md space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search clinic name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* City */}
            <div>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Service */}
            <div>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="All Services">All Services</option>
                {IVF_SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Consultation Mode */}
            <div>
              <select
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="All Modes">All Consultation Modes</option>
                <option value="in_person">In-Person Only</option>
                <option value="video">Video Teleconsultation</option>
                <option value="phone">Phone Consultation</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Provider Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex items-center justify-between mb-6">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Showing {providers.length} Verified {providers.length === 1 ? 'Clinic' : 'Clinics'}
          </div>
          <Link
            href="/ivf/find-provider"
            className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1"
          >
            <span>Don&apos;t know which to choose? Run Preference Matcher</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="p-16 text-center text-slate-500 text-xs">
            <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            Loading verified clinics...
          </div>
        ) : providers.length === 0 ? (
          <div className="p-16 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">No Clinics Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No verified fertility clinics currently match the selected criteria. Try resetting your search filters or start a preference intake.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  setSelectedCity('All Cities');
                  setSelectedService('All Services');
                  setSelectedMode('All Modes');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-xs hover:shadow-soft-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 space-y-4">
                  {/* Badge & City */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Verified by Leadosia</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{p.city}</span>
                    </div>
                  </div>

                  {/* Clinic Name & Description */}
                  <div>
                    <h3 className="text-base font-bold font-heading text-slate-900 leading-snug">
                      {p.clinicName}
                    </h3>
                    <div className="text-[11px] text-slate-400 font-medium">{p.brandName}</div>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  {/* Services List */}
                  {p.services && p.services.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                        Services Offered
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {p.services.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-lg bg-teal-50 text-teal-800 text-[10px] font-semibold border border-teal-100"
                          >
                            {s}
                          </span>
                        ))}
                        {p.services.length > 4 && (
                          <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-semibold">
                            +{p.services.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Consultation Modes & Languages */}
                  <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 block">Consultation:</span>
                      <span className="font-medium text-slate-800">
                        {p.consultationModes?.map((m) => m.replace('_', ' ')).join(', ')}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 block">Languages:</span>
                      <span className="font-medium text-slate-800 truncate block">
                        {p.languagesSupported?.slice(0, 2).join(', ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/ivf/find-provider`}
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    Check Match
                  </Link>

                  <Link
                    href={`/ivf/providers/${p.slug}`}
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <span>View Clinic</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Disclaimer */}
      <div className="max-w-4xl mx-auto px-4 mt-16 text-center text-xs text-slate-400 space-y-1">
        <p className="font-semibold text-slate-600">
          Privacy Protection: Provider private direct telephone coordinates and patient data are strictly shielded.
        </p>
        <p className="text-[11px] text-slate-400">
          &ldquo;Leadosia helps you discover and connect with verified providers. Final treatment suitability and medical decisions are determined by the treating healthcare professional.&rdquo;
        </p>
      </div>
    </div>
  );
}
