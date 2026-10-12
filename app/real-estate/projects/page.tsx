'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Building2,
  Search,
  Filter,
  CheckCircle2,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Compass,
  X,
  SlidersHorizontal,
  ChevronRight,
  Layers,
  Calendar,
  Radio,
  ExternalLink,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { PublicProjectCard } from '@/types/project';

export default function PublicProjectsDiscoveryPage() {
  const [projects, setProjects] = useState<PublicProjectCard[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedLocality, setSelectedLocality] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedBhk, setSelectedBhk] = useState('all');
  const [maxBudget, setMaxBudget] = useState<number | ''>('');

  useEffect(() => {
    loadPublicProjects();
  }, []);

  async function loadPublicProjects() {
    setLoading(true);
    try {
      const data = await DataService.getPublicProjects();
      setProjects(data);
    } catch (err) {
      console.error('Failed to load public projects:', err);
    } finally {
      setLoading(false);
    }
  }

  // Derive unique cities & localities
  const cities = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.city) set.add(p.city);
    });
    return Array.from(set).sort();
  }, [projects]);

  const localities = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.locality && (selectedCity === 'all' || p.city === selectedCity)) {
        set.add(p.locality);
      }
    });
    return Array.from(set).sort();
  }, [projects, selectedCity]);

  // Filter projects client-side
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (selectedCity !== 'all' && p.city.toLowerCase() !== selectedCity.toLowerCase()) {
        return false;
      }
      if (selectedLocality !== 'all' && p.locality.toLowerCase() !== selectedLocality.toLowerCase()) {
        return false;
      }
      if (selectedType !== 'all' && p.projectType !== selectedType) {
        return false;
      }
      if (selectedBhk !== 'all') {
        const matchesBhk = p.availableConfigurations?.some((cfg) => cfg.includes(selectedBhk));
        if (!matchesBhk) return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchName = p.projectName.toLowerCase().includes(q);
        const matchDev = p.developerName.toLowerCase().includes(q);
        const matchLoc = p.locality.toLowerCase().includes(q);
        const matchCity = p.city.toLowerCase().includes(q);
        if (!matchName && !matchDev && !matchLoc && !matchCity) {
          return false;
        }
      }

      return true;
    });
  }, [projects, search, selectedCity, selectedLocality, selectedType, selectedBhk]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCity('all');
    setSelectedLocality('all');
    setSelectedType('all');
    setSelectedBhk('all');
    setMaxBudget('');
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* 1. HERO HEADER */}
      <div className="bg-[#0A1128] text-white pt-16 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-indigo-900/20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold backdrop-blur-sm">
            <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>Verified Developer Developments & New Projects</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            Discover Verified{' '}
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
              New Property Projects
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Browse verified high-rises, gated communities, and upcoming developments from approved builder partners. Every project undergoes strict developer verification and inventory tracking.
          </p>

          {/* Vertical Toggle Navigation: NEW PROJECTS vs RESALE */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <div className="inline-flex p-1 rounded-xl bg-slate-800/80 border border-slate-700/60 shadow-inner">
              <span className="px-4 py-2 rounded-lg bg-blue-600 text-white font-bold text-xs shadow-soft-xs">
                New Projects & Developments
              </span>
              <Link
                href="/real-estate/properties"
                className="px-4 py-2 rounded-lg text-slate-300 hover:text-white font-semibold text-xs transition-colors"
              >
                Verified Resale Properties
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FILTER BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-md p-4 sm:p-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search Input */}
            <div className="relative sm:col-span-2 lg:col-span-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search project name, builder, locality..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
              />
            </div>

            {/* City */}
            <div>
              <select
                value={selectedCity}
                onChange={(e) => {
                  setSelectedCity(e.target.value);
                  setSelectedLocality('all');
                }}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
              >
                <option value="all">All Cities</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
              >
                <option value="all">All Project Types</option>
                <option value="apartment">Apartments / High-Rises</option>
                <option value="villa">Villas / Gated Community</option>
                <option value="plot">Plots / Land Development</option>
                <option value="commercial">Commercial Space</option>
              </select>
            </div>

            {/* BHK Filter */}
            <div>
              <select
                value={selectedBhk}
                onChange={(e) => setSelectedBhk(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
              >
                <option value="all">All Configurations</option>
                <option value="1 BHK">1 BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="4 BHK">4 BHK</option>
              </select>
            </div>
          </div>

          {/* Active filter count & reset */}
          <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
            <span>
              Showing <strong className="text-slate-800">{filteredProjects.length}</strong> verified projects
            </span>
            {(search || selectedCity !== 'all' || selectedLocality !== 'all' || selectedType !== 'all' || selectedBhk !== 'all') && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-blue-600 hover:text-blue-800 font-semibold"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. PROJECTS SHOWCASE GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {loading ? (
          <div className="p-16 text-center text-slate-500 text-xs">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            Loading verified project developments...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">No Projects Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No verified project records match your current filter selection. Try widening your filters or exploring resale properties.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold text-xs transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-slate-200/90 hover:border-blue-400/80 hover:shadow-soft-md transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Card Header / Image Banner */}
                  <div className="h-44 w-full bg-gradient-to-tr from-slate-900 via-blue-950 to-indigo-950 relative overflow-hidden flex items-end p-4">
                    {/* Placeholder backdrop with rich gradient & geometry */}
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        Verified Project
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-slate-300 text-[10px] font-bold uppercase tracking-wider border border-slate-700/60">
                        {p.projectType}
                      </span>
                    </div>

                    <div className="relative z-10 text-white">
                      <div className="text-[11px] font-semibold text-sky-300 tracking-wide uppercase">
                        {p.developerName}
                      </div>
                      <h3 className="text-base font-bold font-heading leading-tight group-hover:text-sky-200 transition-colors">
                        {p.projectName}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-800">{p.locality}</span>
                      <span className="text-slate-400">•</span>
                      <span>{p.city}</span>
                    </div>

                    {/* Price & Configurations */}
                    <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/60 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase font-semibold">Starting From</div>
                        <div className="text-sm font-extrabold text-slate-900 font-heading">
                          {p.priceRangeDisplay || 'Contact for Pricing'}
                        </div>
                      </div>

                      {p.possessionDate && (
                        <div className="text-right">
                          <div className="text-[10px] text-slate-400 uppercase font-semibold">Possession</div>
                          <div className="text-xs font-bold text-slate-700">
                            {p.possessionDate}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Available Units Pills */}
                    {p.availableConfigurations && p.availableConfigurations.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          Available Configurations
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {p.availableConfigurations.map((cfg) => (
                            <span
                              key={cfg}
                              className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-100"
                            >
                              {cfg}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Highlights / Amenities preview */}
                    {p.amenities && p.amenities.length > 0 && (
                      <div className="text-[11px] text-slate-500 line-clamp-1">
                        {p.amenities.slice(0, 3).join(' • ')}
                        {p.amenities.length > 3 ? ` +${p.amenities.length - 3} more` : ''}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-5 pt-0">
                  <Link
                    href={`/real-estate/projects/${p.projectSlug}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 group-hover:shadow-soft-xs"
                  >
                    <span>Check Availability & Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {p.reraNumber && (
                    <div className="text-[10px] text-slate-400 text-center mt-2 font-mono">
                      RERA: {p.reraNumber} (Submitted)
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
