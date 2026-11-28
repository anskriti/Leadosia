'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Home,
  MapPin,
  Building2,
  DollarSign,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Layers,
  Car,
  Maximize2,
  Lock,
  ArrowLeft,
  ArrowRight,
  Share2,
  Compass,
  Video,
  ExternalLink,
  AlertCircle,
  FileCheck2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { PublicPropertyDetail } from '@/types/property';
import BuyerRequirementForm from '@/components/forms/BuyerRequirementForm';

export default function PublicPropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = params?.id as string;

  const [property, setProperty] = useState<PublicPropertyDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadProperty() {
      if (!propertyId) return;
      setLoading(true);
      try {
        const publicProp = await DataService.getPublicPropertyById(propertyId);
        setProperty(publicProp);
      } catch (err) {
        console.error('Error fetching property detail:', err);
        setProperty(null);
      } finally {
        setLoading(false);
      }
    }
    loadProperty();
  }, [propertyId]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-8">
        <div className="w-9 h-9 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <div className="text-xs font-bold text-slate-800">Verifying property clearance...</div>
        <div className="text-[11px] text-slate-400 mt-1">Checking public listing availability</div>
      </div>
    );
  }

  // Unavailable or Non-Public Property
  if (!property) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center mb-4 text-slate-400">
          <Home className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 font-heading">
          Property Listing Not Available
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          This property record is either currently under administrative review, no longer publicly active, or does not exist.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/real-estate/properties"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors shadow-soft-sm flex items-center gap-1.5"
          >
            <Compass className="w-4 h-4" />
            <span>Browse Available Properties</span>
          </Link>
          <Link
            href="/real-estate/buy"
            className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors"
          >
            Submit Custom Requirement
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-24">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="pt-28 pb-4 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex items-center justify-between">
        <Link
          href="/real-estate/properties"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Properties</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors shadow-soft-xs"
          >
            <Share2 className="w-3.5 h-3.5 text-slate-500" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 space-y-8">
        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
          {/* Header Banner Graphic */}
          <div className="h-56 sm:h-72 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 sm:p-10 flex flex-col justify-between text-white relative">
            <div className="flex items-center justify-between z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/90 text-white backdrop-blur-md">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Legal Title</span>
              </span>

              <span className="font-mono text-xs bg-black/40 text-slate-300 px-2.5 py-1 rounded-lg backdrop-blur-sm">
                Ref ID: {property.id}
              </span>
            </div>

            <div className="z-10 space-y-2">
              <div className="flex items-center gap-2 text-xs text-blue-300 font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {property.locationDisplay.locality}, {property.locationDisplay.city}
                  {property.locationDisplay.projectSociety && ` • ${property.locationDisplay.projectSociety}`}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight leading-tight">
                {property.title}
              </h1>
            </div>

            {/* Subtle background grid pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          </div>

          {/* Pricing & Primary Quick Specs Banner */}
          <div className="p-6 sm:p-8 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-100">
            <div>
              <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                Expected Price
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading mt-1">
                ₹{property.expectedPrice.toLocaleString('en-IN')}
              </div>
              {property.pricePerSqFt && (
                <div className="text-xs text-slate-500 mt-1">
                  ₹{property.pricePerSqFt.toLocaleString('en-IN')} per sq ft • Carpet / Built-up Area
                </div>
              )}
              {property.lastConfirmedAt && (
                <div className="text-xs text-emerald-700 font-semibold mt-1.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>
                    Availability last confirmed:{' '}
                    {new Date(property.lastConfirmedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowEnquiryModal(true)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-soft-sm flex items-center gap-2"
              >
                <span>Interested in this Property?</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Key Specifications Grid */}
          <div className="p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50/60">
            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Configuration</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{property.bhk}</div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Built-up Area</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{property.areaSqFt} sq ft</div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Floor Level</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">
                {property.floor} {property.totalFloors ? `of ${property.totalFloors}` : ''}
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Property Age</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">
                {property.propertyAgeYears > 0 ? `${property.propertyAgeYears} years old` : 'Brand New / Resale'}
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Furnishing</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{property.furnishing}</div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Parking Space</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{property.parkingStatus}</div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Possession Status</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{property.possession}</div>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-slate-200/80 shadow-soft-xs">
              <div className="text-[11px] text-slate-400 font-medium">Property Category</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5 capitalize">
                Verified {property.category}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Location & Title Verifications (col-span-8) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Location & Micro-Market Insights */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <MapPin className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
                  Location & Micro-Market
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 font-medium">Locality:</span>
                  <div className="font-bold text-slate-800 text-sm mt-0.5">
                    {property.locationDisplay.locality}
                  </div>
                </div>

                <div>
                  <span className="text-slate-400 font-medium">City & State:</span>
                  <div className="font-bold text-slate-800 text-sm mt-0.5">
                    {property.locationDisplay.city}, {property.state || 'West Bengal'}
                  </div>
                </div>

                {property.locationDisplay.projectSociety && (
                  <div>
                    <span className="text-slate-400 font-medium">Gated Society / Complex:</span>
                    <div className="font-bold text-slate-800 text-sm mt-0.5">
                      {property.locationDisplay.projectSociety}
                    </div>
                  </div>
                )}

                {property.landmark && (
                  <div>
                    <span className="text-slate-400 font-medium">Nearby Landmark:</span>
                    <div className="font-bold text-slate-800 text-sm mt-0.5">
                      {property.landmark}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-[11px] text-slate-500 flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>
                  Exact apartment and wing numbers are confidential and disclosed exclusively upon verified visit scheduling.
                </span>
              </div>
            </div>

            {/* Video Walkthrough if present */}
            {property.videoUrl && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft-sm space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <Video className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
                    Property Video Tour
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  A preview video walkthrough has been verified for this property:
                </p>
                <a
                  href={property.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl text-xs font-semibold transition-colors"
                >
                  <span>Open Video Tour</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Title & Document Clearance Verification Summary */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <FileCheck2 className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-heading">
                  Leadosia Verification Protocol
                </h3>
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Authorized Seller Verification:</strong> Ownership relationship (registered deed or authorized POA) verified prior to public listing.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Title Documents Audit:</strong> Sale Deed, mutation certificate, and property tax clearances checked for title continuity.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Pricing Assessment:</strong> Price-per-sq-ft cross-referenced against active micro-market transaction benchmarks.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Interest Intake Widget (col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4 sticky top-28">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-heading">
                  Register Buyer Interest
                </h3>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Connect directly with our real estate verification desk regarding this property. No broker spam.
              </p>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-500">
                  <span>Unit Configuration:</span>
                  <strong className="text-slate-800">{property.bhk}</strong>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Built-up Area:</span>
                  <strong className="text-slate-800">{property.areaSqFt} sq ft</strong>
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Quoted Price:</span>
                  <strong className="text-blue-700 font-bold">
                    ₹{property.expectedPrice.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              <Link
                href={`/real-estate/buy?propertyId=${property.id}&title=${encodeURIComponent(property.title)}`}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-soft-sm flex items-center justify-center gap-2"
              >
                <span>Submit Official Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setShowEnquiryModal(true)}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors text-center"
              >
                Quick Enquiry On This Page
              </button>

              <div className="pt-2 text-center text-[10px] text-slate-400">
                Seller details are strictly confidential and shared only upon verified inspection booking.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Quick Enquiry Popup */}
      {showEnquiryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-2xl my-8 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Direct Enquiry
                </div>
                <h3 className="text-base font-bold text-slate-900 font-heading truncate max-w-md">
                  {property.title}
                </h3>
              </div>
              <button
                onClick={() => setShowEnquiryModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 text-xs font-semibold"
              >
                Close ✕
              </button>
            </div>

            <div className="p-4 sm:p-8">
              <BuyerRequirementForm
                initialPropertyId={property.id}
                initialPropertyTitle={property.title}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
