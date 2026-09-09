import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Building2,
  Stethoscope,
  Network,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { industriesData } from '@/config/industries';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import { IndustryType } from '@/types/lead';

interface IndustryPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return Object.keys(industriesData).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: IndustryPageProps) {
  const industry = industriesData[params.slug];
  if (!industry) return { title: 'Industry Not Found | Leadoosia' };

  return {
    title: `${industry.title} Lead Acquisition | Leadoosia`,
    description: industry.subheadline,
  };
}

export default function IndustrySubPage({ params }: IndustryPageProps) {
  const industry = industriesData[params.slug];
  if (!industry) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
      {/* 1. HERO */}
      <section className="text-center max-w-4xl mx-auto pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{industry.badge}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          {industry.headline}
        </h1>

        <p className="mt-4 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          {industry.subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/book-a-call"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 text-white font-bold text-xs shadow-md hover:shadow-glow-blue transition-all flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Schedule Industry Growth Call</span>
          </Link>
          <a
            href="#intake"
            className="px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-semibold text-xs hover:bg-slate-50 transition-colors"
          >
            {industry.formConfig.ctaButton}
          </a>
        </div>
      </section>

      {/* 2. RESULTS SNAPSHOT */}
      <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading">
            Verified Sector Performance
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
          {industry.resultsSnapshot.map((res, idx) => (
            <div key={idx} className="p-4">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                {res.metric}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-800 mt-2 font-heading">
                {res.label}
              </div>
              <p className="text-xs text-slate-500 mt-1">{res.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INDUSTRY CHALLENGES */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-red-600 block mb-1 font-heading">
            Common Traps
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            Why Generic Agencies Fail in {industry.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industry.challenges.map((c, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-red-100 shadow-soft-sm"
            >
              <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase mb-2">
                <AlertCircle className="w-4 h-4" />
                <span>Structural Problem</span>
              </div>
              <h3 className="font-heading font-bold text-base text-slate-900 mb-2">
                {c.problem}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{c.impact}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TAILORED APPROACH */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            The Leadoosia Difference
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            Our Purpose-Built {industry.title} Engine
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industry.tailoredApproach.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CHANNEL ALLOCATION MIX */}
      <section className="bg-navy-950 text-white rounded-3xl p-8 md:p-12 border border-navy-800">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2 block font-heading">
            Media Mix
          </span>
          <h3 className="text-2xl font-bold font-heading text-white">
            Recommended Capital Allocation for {industry.title}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Based on aggregated benchmark performance and highest lead-to-close velocity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industry.channelsUsed.map((ch, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-navy-900 border border-navy-700/80 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">{ch.name}</span>
                <span className="text-lg font-black font-heading text-blue-400">{ch.share}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{ch.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIAL */}
      <section className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-soft-sm max-w-3xl mx-auto">
        <div className="text-blue-600 text-3xl font-serif mb-2">“</div>
        <p className="text-slate-800 text-sm md:text-base italic leading-relaxed mb-6">
          {industry.testimonial.quote}
        </p>
        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
            {industry.testimonial.clientName
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">
              {industry.testimonial.clientName}
            </div>
            <div className="text-[11px] text-slate-500">
              {industry.testimonial.title}, {industry.testimonial.company}
            </div>
          </div>
        </div>
      </section>

      {/* 7. DYNAMIC INDUSTRY INTAKE */}
      <section id="intake" className="max-w-2xl mx-auto pt-6">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Live Intake
          </span>
          <h3 className="text-2xl font-bold font-heading text-navy-900">
            {industry.formConfig.headline}
          </h3>
          <p className="text-xs text-slate-500 mt-1">{industry.formConfig.subheadline}</p>
        </div>
        <DynamicLeadForm
          initialIndustry={industry.slug as IndustryType}
          sourceLabel={`Industry Vertical: ${industry.title}`}
        />
      </section>
    </div>
  );
}
