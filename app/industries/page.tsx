import React from 'react';
import Link from 'next/link';
import {
  Building2,
  Stethoscope,
  Network,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { industriesData } from '@/config/industries';

export const metadata = {
  title: 'Target Industries & Verticals | Leadoosia',
  description: 'Custom acquisition infrastructure and 0–100 lead qualification playbooks configured specifically for Real Estate Developers, Healthcare Clinics, and B2B SaaS.',
};

export default function IndustriesHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Industry Solutions
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Purpose-Built for High-Ticket Verticals
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          Generic marketing agencies fail in high-value industries because they ignore buyer psychology, compliance constraints, and strict sales qualification criteria.
        </p>
      </div>

      {/* 3 Industry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {Object.values(industriesData).map((industry) => (
          <div
            key={industry.slug}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm hover:shadow-soft-lg hover:border-blue-300 transition-all flex flex-col justify-between group"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-4">
                {industry.badge}
              </span>

              <h3 className="text-2xl font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                {industry.title}
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {industry.subheadline}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block font-heading">
                  Buyer Journey Map:
                </span>
                {industry.journey.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <div className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 text-[10px] flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Attributed: <span className="font-bold text-blue-700">{industry.resultsSnapshot[0].metric}</span>
              </div>
              <Link
                href={`/industries/${industry.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors group-hover:translate-x-1 transform"
              >
                <span>View Playbook</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Cross-link CTA */}
      <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white p-10 md:p-14 text-center border border-navy-700">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Do You Operate in a Custom Vertical?
          </h3>
          <p className="text-slate-300 text-sm">
            Our modular scoring and intake engine can be configured for any high-ticket B2C or B2B sales pipeline within 48 hours.
          </p>
          <div className="pt-2">
            <Link
              href="/book-a-call"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Discuss Custom Vertical Integration</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
