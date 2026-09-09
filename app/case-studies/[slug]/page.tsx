import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { initialCaseStudies } from '@/lib/firebase/initialData';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return initialCaseStudies.map((cs) => ({ slug: cs.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps) {
  const cs = initialCaseStudies.find((item) => item.slug === params.slug);
  if (!cs) return { title: 'Case Study Not Found | Leadoosia' };

  return {
    title: `${cs.clientName} Case Study | Leadoosia Performance Agency`,
    description: cs.snapshot,
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const cs = initialCaseStudies.find((item) => item.slug === params.slug);
  if (!cs) notFound();

  const relatedStudies = initialCaseStudies.filter((item) => item.slug !== cs.slug);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Top back link */}
      <div>
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Case Studies</span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
          {cs.industry} Case Study
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          {cs.clientName}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
          {cs.snapshot}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {cs.services.map((srv, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
            >
              {srv}
            </span>
          ))}
        </div>
      </div>

      {/* Results Stats Blocks */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-850 text-white rounded-3xl p-8 md:p-10 border border-navy-800">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 font-heading">
            Verified Attribution Scorecard
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-navy-800">
          {cs.metrics.map((m, idx) => (
            <div key={idx} className="p-4">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-400">
                {m.value}
              </div>
              <div className="text-xs font-bold uppercase text-slate-200 mt-2 font-heading">
                {m.label}
              </div>
              <div className="text-xs text-emerald-400 font-semibold mt-1">{m.change}</div>
            </div>
          ))}
        </div>
      </div>

      {/* The Story Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* The Challenge */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-navy-900">1. The Challenge</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {cs.challenge}
            </p>
          </section>

          {/* Strategy */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-navy-900">2. The Growth Strategy</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {cs.strategy}
            </p>
          </section>

          {/* Execution */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-navy-900">3. Full Execution & Architecture</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {cs.execution}
            </p>
          </section>

          {/* Client Testimonial */}
          <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm">
            <div className="text-blue-600 text-4xl font-serif mb-2">“</div>
            <p className="text-slate-800 text-base italic leading-relaxed mb-6">
              {cs.testimonial.quote}
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                {cs.testimonial.author
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">
                  {cs.testimonial.author}
                </div>
                <div className="text-[11px] text-slate-500">
                  {cs.testimonial.position}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
            <h4 className="font-heading font-bold text-sm text-slate-900">
              Need Similar Growth?
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Schedule a private 45-minute growth consultation to examine your funnels.
            </p>
            <Link
              href="/book-a-call"
              className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book a Strategy Call</span>
            </Link>
          </div>

          {/* Related studies */}
          {relatedStudies.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm space-y-3">
              <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                Related Case Studies
              </h4>
              {relatedStudies.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/case-studies/${rel.slug}`}
                  className="block p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group"
                >
                  <span className="text-[10px] font-bold text-blue-600 uppercase">
                    {rel.industry}
                  </span>
                  <div className="text-xs font-bold text-slate-800 group-hover:text-blue-600 line-clamp-1 mt-0.5">
                    {rel.clientName}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
