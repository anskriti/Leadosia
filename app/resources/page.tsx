import React from 'react';
import Link from 'next/link';
import { BookOpen, Sparkles, Download, ArrowRight, FileText } from 'lucide-react';
import { initialBlogPosts } from '@/lib/firebase/initialData';

export const metadata = {
  title: 'Performance Marketing Resources & Playbooks | Leadoosia',
  description: 'Free tactical guides, case studies, interactive growth audits, and articles on customer acquisition.',
};

export default function ResourcesHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Growth Knowledge
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Tactical Insights & Acquisition Blueprints
        </h1>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          Actionable resources designed to help founders, CMOs, and sales leaders optimize unit economics and scale customer pipeline.
        </p>
      </div>

      {/* 3 Core Resource Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Interactive Growth Audit */}
        <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-850 text-white rounded-3xl p-8 border border-navy-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-600/30 text-blue-400 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase text-blue-400">Interactive Tool</span>
            <h3 className="text-2xl font-bold font-heading text-white mt-1 mb-3">
              Growth Audit Engine
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Take our 3-minute self-serve diagnostic to score your acquisition funnel across 6 pillars and uncover hidden CAC leakage.
            </p>
          </div>

          <div className="pt-8">
            <Link
              href="/growth-audit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md transition-all"
            >
              <span>Launch Diagnostic</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Playbooks & Downloadable Guides */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
              <Download className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase text-slate-400">Tactical Playbooks</span>
            <h3 className="text-2xl font-bold font-heading text-slate-900 mt-1 mb-3">
              Executive Guides
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              In-depth PDF playbooks on Meta CAPI setup, real estate micro-location targeting, and 0–100 lead scoring schemas.
            </p>
          </div>

          <div className="pt-8">
            <Link
              href="/resources/guides"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 font-bold text-xs text-white shadow-sm transition-all"
            >
              <span>Browse Playbooks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Blog & Articles */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase text-slate-400">Weekly Briefings</span>
            <h3 className="text-2xl font-bold font-heading text-slate-900 mt-1 mb-3">
              Growth Blog & Insights
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Read weekly deep dives into direct-response copywriting, algorithmic bidding, and CRO split-test teardowns.
            </p>
          </div>

          <div className="pt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs transition-all"
            >
              <span>Explore Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
