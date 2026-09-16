'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Building2, Stethoscope, Network } from 'lucide-react';
import { initialCaseStudies } from '@/lib/firebase/initialData';

export default function CaseStudiesIndexPage() {
  const [filter, setFilter] = useState<'all' | 'Real Estate' | 'Healthcare'>('all');

  const filtered = initialCaseStudies.filter((cs) => {
    if (filter === 'all') return true;
    if (filter === 'Real Estate') return cs.industry.includes('Real Estate');
    if (filter === 'Healthcare') return cs.industry.includes('Healthcare');
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Execution Playbooks & Frameworks
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          How We Architect Customer Acquisition
        </h1>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          In-depth strategic breakdowns of our direct-response creative frameworks, 0–100 qualification scoring logic, and closed-loop acquisition funnels for high-ticket verticals.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            filter === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          All Case Studies
        </button>
        <button
          onClick={() => setFilter('Real Estate')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            filter === 'Real Estate'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Real Estate
        </button>
        <button
          onClick={() => setFilter('Healthcare')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            filter === 'Healthcare'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Healthcare
        </button>
      </div>

      {/* Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((cs) => (
          <div
            key={cs.id}
            className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden flex flex-col justify-between group hover:shadow-soft-lg hover:border-blue-300 transition-all"
          >
            <div className="p-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase">
                {cs.industry}
              </span>

              <h3 className="text-2xl font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                {cs.clientName}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {cs.snapshot}
              </p>

              <div className="grid grid-cols-3 gap-2 pt-3">
                {cs.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
                    <div className="text-lg font-bold font-heading text-blue-600">{m.value}</div>
                    <div className="text-[10px] text-slate-500 line-clamp-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Services: {cs.services.slice(0, 2).join(', ')}</span>
              <Link
                href={`/case-studies/${cs.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 group-hover:translate-x-1 transition-all"
              >
                <span>Read Full Teardown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
