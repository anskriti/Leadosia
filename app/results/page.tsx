import React from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Award,
  CheckCircle2,
  ArrowRight,
  Building2,
  Stethoscope,
  Network,
  PhoneCall,
} from 'lucide-react';
import { initialCaseStudies } from '@/lib/firebase/initialData';

export const metadata = {
  title: 'Verified Results & Performance Gallery | Leadoosia',
  description: 'Explore verified commercial benchmarks and pipeline figures across Real Estate, Healthcare, and B2B enterprise portfolios.',
};

export default function ResultsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Portfolio & Outcomes
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Verified Commercial Acquisition Results
        </h1>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          We track every marketing dollar through to closed business deals. Here is a snapshot of verified partner outcomes across key vertical markets.
        </p>
      </div>

      {/* Aggregate KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-soft-sm text-center">
          <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
            ₹62 Cr+
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-800 mt-2 font-heading">
            Attributed Sales
          </div>
          <p className="text-xs text-slate-500 mt-1">Real estate inventory sold</p>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-soft-sm text-center">
          <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
            3.4x
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-800 mt-2 font-heading">
            Portfolio ROAS
          </div>
          <p className="text-xs text-slate-500 mt-1">Average return across ad spend</p>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-soft-sm text-center">
          <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
            1,280+
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-800 mt-2 font-heading">
            Clinical Consults
          </div>
          <p className="text-xs text-slate-500 mt-1">High-ticket surgical procedures</p>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-soft-sm text-center">
          <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
            $18.4M
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-800 mt-2 font-heading">
            Enterprise Pipeline
          </div>
          <p className="text-xs text-slate-500 mt-1">B2B SaaS and cloud contracts</p>
        </div>
      </div>

      {/* Case Study Cards */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold font-heading text-navy-900">
            Featured Performance Case Studies
          </h2>
          <Link
            href="/case-studies"
            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {initialCaseStudies.map((cs) => (
            <div
              key={cs.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden flex flex-col justify-between group hover:shadow-soft-lg transition-all"
            >
              <div className="p-8 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase">
                  {cs.industry}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                  {cs.clientName}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cs.snapshot}
                </p>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  {cs.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
                      <div className="text-base sm:text-lg font-bold font-heading text-blue-600">
                        {m.value}
                      </div>
                      <div className="text-[10px] text-slate-500 line-clamp-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Verified Client Case</span>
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

      {/* CTA Band */}
      <div className="rounded-3xl bg-navy-950 text-white p-10 text-center border border-navy-800">
        <h3 className="text-2xl font-bold font-heading mb-2">Want Similar Results for Your Business?</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-6">
          Schedule a private growth session with our architects to inspect how we can engineer your customer acquisition pipeline.
        </p>
        <Link
          href="/book-a-call"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Book Strategy Call</span>
        </Link>
      </div>
    </div>
  );
}
