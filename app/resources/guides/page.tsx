import React from 'react';
import Link from 'next/link';
import { Download, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Downloadable Performance Guides & Playbooks | Leadoosia',
  description: 'Download operational blueprints on lead scoring algorithms, Meta CAPI architecture, and real estate conversion funnels.',
};

export default function GuidesPage() {
  const guides = [
    {
      title: 'The 0–100 Lead Intent Scoring Architecture',
      pages: '24 Pages',
      category: 'Data & Qualification',
      desc: 'Complete mathematical weighting blueprint to score buyer budgets, locations, timelines, and requirements before CRM delivery.',
      topics: ['Scoring matrix rules', 'Zod validation schemas', 'Client feedback loops'],
    },
    {
      title: 'High-Ticket Real Estate Micro-Location Playbook',
      pages: '32 Pages',
      category: 'Real Estate Growth',
      desc: 'How to combine postal code targeting, drone video hooks, and interactive floorplan funnels to achieve 70%+ site visit show rates.',
      topics: ['HNI audience layering', 'WhatsApp booking sequences', 'Brochure funnels'],
    },
    {
      title: 'Meta Conversions API (CAPI) Deployment Guide',
      pages: '18 Pages',
      category: 'Technical Attribution',
      desc: 'Step-by-step implementation guide to configure server-to-server event postbacks and bypass iOS 14+ tracking signal loss.',
      topics: ['Next.js route handlers', 'Event match quality optimization', 'Deduplication keys'],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Free Downloads
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Executive Performance Playbooks
        </h1>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          Tactical, production-grade documentation written by our founding growth architects. Free for business leaders.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {guides.map((g, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm flex flex-col justify-between hover:shadow-soft-md hover:border-blue-300 transition-all"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-4">
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold">
                  {g.category}
                </span>
                <span>{g.pages}</span>
              </div>

              <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                {g.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                {g.desc}
              </p>

              <div className="space-y-2 border-t border-slate-100 pt-4">
                <span className="text-[11px] font-bold uppercase text-slate-400 block font-heading">
                  What’s Inside:
                </span>
                {g.topics.map((t, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/book-a-call"
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Request Instant PDF Access</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
