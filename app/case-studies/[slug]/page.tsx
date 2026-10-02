import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Layers,
} from 'lucide-react';
import { illustrativeWorkflows } from '@/config/workflows';

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return illustrativeWorkflows.map((wf) => ({ slug: wf.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps) {
  const wf = illustrativeWorkflows.find((item) => item.slug === params.slug);
  if (!wf) return { title: 'Workflow Not Found | Leadosia' };

  return {
    title: `${wf.title} | Leadosia Architecture Blueprints`,
    description: wf.summary,
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const wf = illustrativeWorkflows.find((item) => item.slug === params.slug);
  if (!wf) notFound();

  const relatedWorkflows = illustrativeWorkflows.filter((item) => item.slug !== wf.slug);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Top back link */}
      <div>
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Architecture Blueprints</span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider font-heading">
            {wf.industry}
          </span>
          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wider font-heading">
            {wf.category}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          {wf.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-3xl">
          {wf.summary}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {wf.services.map((srv, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
            >
              {srv}
            </span>
          ))}
        </div>
      </div>

      {/* Operational Delivery Standards Scorecard */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-850 text-white rounded-3xl p-8 md:p-10 border border-navy-800 shadow-xl">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 font-heading">
            Operational Delivery Standards
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-navy-800">
          {wf.standards.map((s, idx) => (
            <div key={idx} className="p-4 space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold font-heading text-blue-400">
                {s.value}
              </div>
              <div className="text-xs font-bold uppercase text-slate-200 font-heading">
                {s.label}
              </div>
              <div className="text-[11px] text-slate-400">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Story & Execution Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* Challenge */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-navy-900">
              1. The Structural Challenge
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {wf.challenge}
            </p>
          </section>

          {/* Strategy */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-navy-900">
              2. Growth Strategy & Intake Architecture
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {wf.strategy}
            </p>
          </section>

          {/* Execution */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-navy-900">
              3. Full Execution & Sales Routing
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {wf.execution}
            </p>
          </section>

          {/* End-to-End Pipeline Steps */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold font-heading text-navy-900">
              4. End-to-End Acquisition Workflow
            </h2>
            <div className="space-y-2.5">
              {wf.pipelineSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-soft-xs"
                >
                  <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-mono font-bold flex-shrink-0">
                    0{idx + 1}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Architectural Safeguards (Replacing fake testimonial) */}
          <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm space-y-6">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider font-heading">
              <ShieldCheck className="w-4 h-4" />
              <span>Architectural Safeguards & Verification</span>
            </div>
            <div className="space-y-4">
              {wf.keySafeguards.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-slate-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
            <h4 className="font-heading font-bold text-sm text-slate-900">
              Need Similar Acquisition Infrastructure?
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Schedule a private Growth Strategy Session to review your customer acquisition economics and intake funnels.
            </p>
            <Link
              href="/book-a-call"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:from-navy-800 hover:to-blue-600 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Strategy Session</span>
            </Link>
          </div>

          {/* Related blueprints */}
          {relatedWorkflows.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm space-y-3">
              <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400 font-heading">
                Other Architecture Blueprints
              </h4>
              {relatedWorkflows.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/case-studies/${rel.slug}`}
                  className="block p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group"
                >
                  <span className="text-[10px] font-bold text-blue-600 uppercase font-heading">
                    {rel.industry}
                  </span>
                  <div className="text-xs font-bold text-slate-800 group-hover:text-blue-600 line-clamp-1 mt-0.5">
                    {rel.title}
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
