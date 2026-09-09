import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  PhoneCall,
  ArrowRight,
  MapPin,
  Calendar,
} from 'lucide-react';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import { IndustryType } from '@/types/lead';

interface CampaignPageProps {
  params: {
    industry: string;
    campaign: string;
  };
}

export function generateStaticParams() {
  return [
    { industry: 'real-estate', campaign: 'kolkata' },
    { industry: 'healthcare', campaign: 'dental' },
    { industry: 'b2b', campaign: 'software' },
  ];
}

export function generateMetadata({ params }: CampaignPageProps) {
  const { industry, campaign } = params;
  if (industry === 'real-estate' && campaign === 'kolkata') {
    return {
      title: 'Luxury 3 & 4 BHK Residences in New Town Kolkata | Heritage Marina Bay',
      description: 'Pre-launch pricing from ₹1.2 Cr. Exclusive 50,000 sq.ft clubhouse and golf-facing balconies. Schedule your private site inspection.',
    };
  }
  if (industry === 'healthcare' && campaign === 'dental') {
    return {
      title: 'Specialized Full-Arch Dental Implants | Apex Advanced Dental Centers',
      description: 'Painless computer-guided 3D navigation implants. Same-day fixed teeth protocol by senior maxillofacial surgeons.',
    };
  }
  return {
    title: 'Enterprise Cloud Infrastructure & Security | CloudSync Demo',
    description: 'Zero-trust cloud data sovereignty for high-growth enterprises. Book your custom architecture evaluation.',
  };
}

export default function CampaignLandingPage({ params }: CampaignPageProps) {
  const { industry, campaign } = params;

  const isRealEstate = industry === 'real-estate';
  const isHealthcare = industry === 'healthcare';
  const isB2B = industry === 'b2b';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Campaign Header / Hero */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft-md border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  {isRealEstate
                    ? 'Exclusive Pre-Launch Opportunity'
                    : isHealthcare
                    ? 'Specialist Clinical Protocol'
                    : 'Enterprise Priority Access'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
                {isRealEstate && 'Marina Bay Luxury Towers — New Town Kolkata'}
                {isHealthcare && 'Precision 3D Computer-Guided Dental Implants'}
                {isB2B && 'CloudSync Enterprise Cloud & Zero-Trust Infrastructure'}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {isRealEstate &&
                  'Experience ultra-luxury high-rise residences with panoramic golf views, private elevators, and a 50,000 sq.ft international clubhouse. Verified possession starting Q4 2027.'}
                {isHealthcare &&
                  'Restore full chewing function and aesthetic confidence in 48 hours with digital CBCT surgical navigation and lifelong implant warranty.'}
                {isB2B &&
                  'Reduce multi-cloud latency and eliminate ransomware vulnerability with single-pane SOC2 zero-trust security architecture.'}
              </p>

              {/* Urgency / Highlights */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500 font-medium">Pricing / Range</div>
                  <div className="text-base font-bold font-heading text-blue-600">
                    {isRealEstate && 'From ₹1.2 Cr'}
                    {isHealthcare && '₹1.5L - ₹3.5L'}
                    {isB2B && 'Custom Tier'}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500 font-medium">Availability</div>
                  <div className="text-base font-bold font-heading text-emerald-600">
                    {isRealEstate && 'Only 14 Units Left'}
                    {isHealthcare && 'Senior Surgeon Slots'}
                    {isB2B && 'Priority POC'}
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>
                    {isRealEstate && 'Pre-sanctioned HDFC & SBI home loans with special 8.35% interest rate'}
                    {isHealthcare && 'Zero-cost EMI options and cashless insurance support'}
                    {isB2B && 'Dedicated solutions architect assigned for 30-day sandbox pilot'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>
                    {isRealEstate && 'HIRA / RERA Approved Project (WBHIRA/P/NOR/2026/00142)'}
                    {isHealthcare && 'NABH accredited sterile surgical operating theaters'}
                    {isB2B && 'SOC2 Type II, ISO 27001, and HIPAA certified'}
                  </span>
                </div>
              </div>
            </div>

            {/* Campaign Direct Lead Form */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <div className="mb-4 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-heading">
                    Instant Fast-Track
                  </span>
                  <h3 className="font-heading font-bold text-lg text-slate-900 mt-0.5">
                    {isRealEstate && 'Book Private Site Visit'}
                    {isHealthcare && 'Check Surgeon Consultation Slot'}
                    {isB2B && 'Request Architecture Demo'}
                  </h3>
                </div>
                <DynamicLeadForm
                  initialIndustry={industry as IndustryType}
                  campaignId={`camp-${industry}-${campaign}`}
                  campaignName={`${industry.toUpperCase()} - ${campaign.toUpperCase()}`}
                  sourceLabel={`Campaign Landing Page: /campaigns/${industry}/${campaign}`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Campaign Trust & Guarantee Footer */}
        <div className="text-center text-xs text-slate-500 flex items-center justify-center gap-4">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Strict Privacy & Confidentiality
          </span>
          <span>•</span>
          <span>Leadoosia Performance Network</span>
          <span>•</span>
          <Link href="/" className="text-blue-600 hover:underline">
            Visit Leadoosia Agency Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
