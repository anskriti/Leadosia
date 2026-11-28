'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Home,
  Search,
  Filter,
  CheckCircle2,
  Building2,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Compass,
  X,
  SlidersHorizontal,
  ChevronRight,
  Layers,
  Car,
  Maximize2,
  Calendar,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { PublicPropertyCard } from '@/types/property';
import TieredBadge from '@/components/property/TieredBadge';

export default function PublicPropertiesPage() {
  const [properties, setProperties] = useState<PublicPropertyCard[]>([]);
  const [loading, setLoading] = useState(true);

  // Search and Filter State
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedLocality, setSelectedLocality] = useState('all');
  const [selectedBhk, setSelectedBhk] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedFurnishing, setSelectedFurnishing] = useState('all');
  const [selectedParking, setSelectedParking] = useState('all');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');

  // Mobile Filter Drawer Toggle
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const publicProps = await DataService.getPublicProperties();
        setProperties(publicProps);
      } catch (err) {
        console.error('Failed to load public properties:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Compute dynamic locality options from the available properties
  const availableLocalities = useMemo(() => {
    const locSet = new Set<string>();
    properties.forEach((p) => {
      if (p.locationDisplay?.locality) {
        locSet.add(p.locationDisplay.locality);
      }
    });
    return Array.from(locSet).sort();
  }, [properties]);

  // Active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCity !== 'all') count++;
    if (selectedLocality !== 'all') count++;
    if (selectedBhk !== 'all') count++;
    if (selectedType !== 'all') count++;
    if (selectedFurnishing !== 'all') count++;
    if (selectedParking !== 'all') count++;
    if (minPrice !== '') count++;
    if (maxPrice !== '') count++;
    return count;
  }, [selectedCity, selectedLocality, selectedBhk, selectedType, selectedFurnishing, selectedParking, minPrice, maxPrice]);

  const clearAllFilters = () => {
    setSearch('');
    setSelectedCity('all');
    setSelectedLocality('all');
    setSelectedBhk('all');
    setSelectedType('all');
    setSelectedFurnishing('all');
    setSelectedParking('all');
    setMinPrice('');
    setMaxPrice('');
  };

  // Filter properties client-side
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Search query filter (title, locality, city, society)
      if (search.trim()) {
        const term = search.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(term);
        const matchesLoc = p.locationDisplay?.locality?.toLowerCase().includes(term);
        const matchesCity = p.locationDisplay?.city?.toLowerCase().includes(term);
        const matchesSociety = p.locationDisplay?.projectSociety?.toLowerCase().includes(term);
        if (!matchesTitle && !matchesLoc && !matchesCity && !matchesSociety) {
          return false;
        }
      }

      // City filter
      if (selectedCity !== 'all' && p.locationDisplay?.city !== selectedCity) {
        return false;
      }

      // Locality filter
      if (selectedLocality !== 'all' && p.locationDisplay?.locality !== selectedLocality) {
        return false;
      }

      // BHK filter
      if (selectedBhk !== 'all') {
        if (!p.bhk.toLowerCase().includes(selectedBhk.toLowerCase())) {
          return false;
        }
      }

      // Property type filter
      if (selectedType !== 'all' && p.propertyType !== selectedType) {
        return false;
      }

      // Furnishing filter
      if (selectedFurnishing !== 'all' && p.furnishing !== selectedFurnishing) {
        return false;
      }

      // Parking filter
      if (selectedParking !== 'all' && p.parkingStatus !== selectedParking) {
        return false;
      }

      // Price range filters
      if (minPrice !== '' && p.expectedPrice < Number(minPrice)) {
        return false;
      }
      if (maxPrice !== '' && p.expectedPrice > Number(maxPrice)) {
        return false;
      }

      return true;
    });
  }, [
    properties,
    search,
    selectedCity,
    selectedLocality,
    selectedBhk,
    selectedType,
    selectedFurnishing,
    selectedParking,
    minPrice,
    maxPrice,
  ]);

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-20">
      {/* Hero Header */}
      <section className="relative pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/60 via-white to-transparent border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Verified Resale Portfolio</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-heading">
              Browse Verified Properties in Kolkata
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Every property listed here has undergone verification of property specs, legal document checks, and authentic seller authorization.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/real-estate/buy"
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-soft-sm"
            >
              <Compass className="w-4 h-4" />
              <span>Submit Custom Requirement</span>
            </Link>
            <Link
              href="/real-estate/sell"
              className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold transition-colors shadow-soft-xs"
            >
              List Your Property
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Top Controls: Search Bar & Mobile Filter Trigger */}
        <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-soft-sm flex flex-col sm:flex-row items-center justify-between gap-3 mb-8">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by locality, society, title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="flex items-center justify-between w-full sm:w-auto gap-3">
            <div className="text-xs text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-900">{filteredProperties.length}</span> of{' '}
              <span className="font-semibold text-slate-700">{properties.length}</span> properties
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filters Sidebar (col-span-3) */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-blue-600" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-heading">
                  Filter Properties
                </h3>
              </div>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-[11px] text-blue-600 hover:underline font-semibold"
                >
                  Clear All ({activeFilterCount})
                </button>
              )}
            </div>

            {/* Locality */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Locality</label>
              <select
                value={selectedLocality}
                onChange={(e) => setSelectedLocality(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Localities</option>
                {availableLocalities.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* BHK Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">BHK Configuration</label>
              <select
                value={selectedBhk}
                onChange={(e) => setSelectedBhk(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="all">Any BHK</option>
                <option value="1 BHK">1 BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="4 BHK">4 BHK</option>
                <option value="5+ BHK">5+ BHK</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Property Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Property Types</option>
                <option value="Apartment">Apartment</option>
                <option value="Independent House">Independent House</option>
                <option value="Individual Flat">Individual Flat</option>
                <option value="Villa">Villa</option>
              </select>
            </div>

            {/* Budget Range */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Price Range (₹)</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min ₹"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                  className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="number"
                  placeholder="Max ₹"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                  className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Furnishing */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Furnishing</label>
              <select
                value={selectedFurnishing}
                onChange={(e) => setSelectedFurnishing(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="all">Any Furnishing</option>
                <option value="Unfurnished">Unfurnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Furnished">Furnished</option>
              </select>
            </div>

            {/* Parking */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Parking</label>
              <select
                value={selectedParking}
                onChange={(e) => setSelectedParking(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="all">Any Parking</option>
                <option value="Covered">Covered</option>
                <option value="Open">Open</option>
                <option value="None">None</option>
              </select>
            </div>
          </aside>

          {/* Properties Grid Area (col-span-9) */}
          <main className="lg:col-span-9 min-w-0">
            {loading ? (
              /* Skeleton Loader Cards Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl border border-slate-200/90 shadow-soft-sm overflow-hidden animate-pulse flex flex-col"
                  >
                    <div className="h-44 bg-slate-200" />
                    <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="h-3 bg-slate-200 rounded w-1/3" />
                        <div className="h-4 bg-slate-200 rounded w-4/5" />
                        <div className="h-3 bg-slate-200 rounded w-1/2" />
                      </div>
                      <div className="h-10 bg-slate-100 rounded-xl" />
                      <div className="h-8 bg-slate-200 rounded-xl" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProperties.length === 0 ? (
              /* Designed Empty State */
              <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-slate-200 shadow-soft-sm space-y-4">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-soft-xs">
                  <Home className="w-7 h-7" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-lg font-bold text-slate-900 font-heading">
                    Looking for a Specific Flat in Kolkata?
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Our Kolkata resale network is curated with direct seller confirmations. If you don't see what you need here, tell us your budget, preferred locality, and layout — our desk will search our offline partner inventory for you.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    href="/real-estate/buy"
                    className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-soft-sm flex items-center justify-center gap-1.5"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Submit Buyer Requirement</span>
                  </Link>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearAllFilters}
                      className="w-full sm:w-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                    >
                      Reset All Filters
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Property Cards Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProperties.map((property) => (
                  <div
                    key={property.id}
                    className="bg-white rounded-3xl border border-slate-200/90 shadow-soft-sm hover:shadow-soft-md transition-all duration-200 flex flex-col overflow-hidden group"
                  >
                    {/* Card Media / Thumbnail Fallback */}
                    <div className="h-44 bg-gradient-to-br from-slate-800 to-slate-900 relative p-4 flex flex-col justify-between text-white overflow-hidden">
                      {/* Top Badges (Real Data Only) */}
                      <div className="flex items-center justify-between gap-2 z-10">
                        {property.sellerConfirmed || property.documentsSeen || property.visitedByLeadoosia || property.verificationTier ? (
                          <TieredBadge
                            sellerConfirmed={property.sellerConfirmed}
                            documentsSeen={property.documentsSeen}
                            visitedByLeadoosia={property.visitedByLeadoosia}
                            tier={property.verificationTier}
                          />
                        ) : (
                          <span className="text-[10px] font-semibold text-slate-300 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                            Kolkata Resale
                          </span>
                        )}

                        <span className="text-[10px] font-mono bg-black/40 text-slate-300 px-2 py-0.5 rounded backdrop-blur-sm shrink-0">
                          {property.bhk}
                        </span>
                      </div>

                      {/* Fallback Graphic Pattern */}
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />

                      {/* Bottom Info inside Media Box */}
                      <div className="z-10 flex items-end justify-between">
                        <div>
                          <div className="text-xl font-bold font-heading text-white">
                            ₹{property.expectedPrice.toLocaleString('en-IN')}
                          </div>
                          {property.pricePerSqFt && (
                            <div className="text-[11px] text-slate-300">
                              ₹{property.pricePerSqFt.toLocaleString('en-IN')} / sq ft
                            </div>
                          )}
                        </div>
                        {/* Real Last Confirmed Date Only */}
                        {property.lastConfirmedAt && (
                          <div className="text-[10px] text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1 font-medium">
                            <Calendar className="w-2.5 h-2.5" />
                            <span>
                              {new Date(property.lastConfirmedAt).toLocaleDateString('en-IN', {
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Details Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        {/* Location */}
                        <div className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold mb-1">
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">
                            {property.locationDisplay.locality}, {property.locationDisplay.city}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                          {property.title}
                        </h4>

                        {/* Society / Landmark if safe */}
                        {property.locationDisplay.projectSociety && (
                          <div className="text-[11px] text-slate-500 mt-1">
                            Society: <strong className="text-slate-700">{property.locationDisplay.projectSociety}</strong>
                          </div>
                        )}
                      </div>

                      {/* Specs Row */}
                      <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl text-center border border-slate-100 text-[11px]">
                        <div>
                          <div className="text-slate-400 text-[10px]">Area</div>
                          <div className="font-bold text-slate-800">{property.areaSqFt} sq ft</div>
                        </div>
                        <div className="border-x border-slate-200">
                          <div className="text-slate-400 text-[10px]">Floor</div>
                          <div className="font-bold text-slate-800">{property.floor}</div>
                        </div>
                        <div>
                          <div className="text-slate-400 text-[10px]">Furnishing</div>
                          <div className="font-bold text-slate-800 truncate">{property.furnishing}</div>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400 font-mono">
                          ID: {property.id}
                        </span>

                        <Link
                          href={`/real-estate/properties/${property.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-lg text-xs font-bold transition-all"
                        >
                          <span>View Property</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10 p-5 overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                  <span className="font-bold text-xs uppercase tracking-wider text-slate-800">
                    Filter Properties
                  </span>
                </div>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Locality */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Locality</label>
                <select
                  value={selectedLocality}
                  onChange={(e) => setSelectedLocality(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="all">All Localities</option>
                  {availableLocalities.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* BHK */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">BHK</label>
                <select
                  value={selectedBhk}
                  onChange={(e) => setSelectedBhk(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="all">Any BHK</option>
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="5+ BHK">5+ BHK</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Property Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                >
                  <option value="all">All Types</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Individual Flat">Individual Flat</option>
                  <option value="Villa">Villa</option>
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Budget Range (₹)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                    className="p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                    className="p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
              <button
                onClick={clearAllFilters}
                className="w-1/2 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-1/2 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
