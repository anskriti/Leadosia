'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  CheckCircle2,
  AlertTriangle,
  Globe,
  FileCode,
  ArrowRight,
  RefreshCw,
  Zap,
} from 'lucide-react';

interface SeoPageConfig {
  slug: string;
  title: string;
  focusKeyword: string;
  metaTitle: string;
  metaDescription: string;
  seoScore: number;
  readabilityScore: number;
}

export default function AdminSeoSuitePage() {
  const [pages, setPages] = useState<SeoPageConfig[]>([
    {
      slug: '/',
      title: 'Home Page',
      focusKeyword: 'performance marketing agency',
      metaTitle: 'leadosia — Lead Today. Grow Tomorrow. | Performance Marketing Agency',
      metaDescription: 'Full-stack performance customer acquisition agency. 0–100 algorithmic lead scoring, high-converting creative, and closed-loop Meta/Google funnels.',
      seoScore: 94,
      readabilityScore: 91,
    },
    {
      slug: '/services/real-estate',
      title: 'Real Estate Vertical',
      focusKeyword: 'real estate lead generation kolkata',
      metaTitle: 'Real Estate Customer Acquisition & High-Net-Worth Lead Funnels | leadosia',
      metaDescription: 'Acquire high-ticket residential and luxury property buyers with verified budgets exceeding ₹1.5 Cr and 74% confirmed site visit attendance.',
      seoScore: 89,
      readabilityScore: 88,
    },
    {
      slug: '/services/healthcare',
      title: 'Healthcare Vertical',
      focusKeyword: 'dental implant patient acquisition',
      metaTitle: 'Healthcare Patient Acquisition & Surgical Lead Funnels | leadosia',
      metaDescription: 'Ethical, patient-centric performance acquisition for dental implants, clear aligners, and specialized clinical care with < 11% no-show rates.',
      seoScore: 92,
      readabilityScore: 86,
    },
  ]);

  const [selectedSlug, setSelectedSlug] = useState('/');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const activePage = pages.find((p) => p.slug === selectedSlug) || pages[0];

  const handleGenerateAiMeta = () => {
    setIsGeneratingAi(true);
    setTimeout(() => {
      setAiSuggestions([
        `High-Intent ${activePage.focusKeyword.toUpperCase()} | Targeted Pipeline Growth — leadosia`,
        `Scale Pipeline with ${activePage.focusKeyword} | 0–100 Scoring Engine`,
        `Predictable Customer Acquisition: ${activePage.focusKeyword} Sprints`,
      ]);
      setIsGeneratingAi(false);
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
          AI-Powered SEO Control Center
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          SERP previews, AI keyword gap analysis, schema verification, and sitemap telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Page selector */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-slate-200 shadow-soft-sm space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
            Managed Routes
          </span>
          <div className="space-y-1.5">
            {pages.map((p) => (
              <button
                key={p.slug}
                onClick={() => {
                  setSelectedSlug(p.slug);
                  setAiSuggestions([]);
                }}
                className={`w-full p-3 rounded-2xl text-left border transition-all flex items-center justify-between ${
                  selectedSlug === p.slug
                    ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold shadow-soft-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="text-xs font-bold">{p.title}</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">{p.slug}</div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-emerald-600">{p.seoScore}</span>
                  <span className="text-[10px] text-slate-400 block">SEO Score</span>
                </div>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-2">
            <div className="flex items-center justify-between">
              <span>Auto-Generated Sitemap:</span>
              <span className="font-mono text-[11px] text-blue-600 font-bold">/sitemap.xml (24 URLs)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Robots Directive:</span>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">Index, Follow</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Broken Links:</span>
              <span className="font-bold text-emerald-600">0 Errors Detected</span>
            </div>
          </div>
        </div>

        {/* SEO Editor & AI Engine */}
        <div className="lg:col-span-8 space-y-6">
          {/* Live SERP Preview */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
              Google SERP Live Preview (Desktop & Mobile)
            </span>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-[11px] text-slate-600 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>https://leadosia.com{activePage.slug === '/' ? '' : activePage.slug}</span>
              </div>
              <h4 className="text-blue-700 font-medium text-base hover:underline cursor-pointer">
                {activePage.metaTitle}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activePage.metaDescription}
              </p>
            </div>
          </div>

          {/* Form Editor */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-slate-900">
                Metadata & Focus Keyword Configuration
              </h3>
              <button
                type="button"
                onClick={handleGenerateAiMeta}
                disabled={isGeneratingAi}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                <Sparkles className={`w-3.5 h-3.5 ${isGeneratingAi ? 'animate-spin' : ''}`} />
                <span>{isGeneratingAi ? 'AI Generating...' : 'AI Meta Generator'}</span>
              </button>
            </div>

            {aiSuggestions.length > 0 && (
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2 animate-in fade-in">
                <div className="text-xs font-bold text-blue-900">AI Suggested Titles (Click to Apply):</div>
                {aiSuggestions.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      const updated = pages.map((p) =>
                        p.slug === activePage.slug ? { ...p, metaTitle: sug } : p
                      );
                      setPages(updated);
                    }}
                    className="w-full p-2 rounded-xl bg-white border border-blue-200 text-left text-xs text-slate-800 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Meta Title</span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {activePage.metaTitle.length} / 65 chars
                </span>
              </div>
              <input
                type="text"
                value={activePage.metaTitle}
                onChange={(e) => {
                  const val = e.target.value;
                  setPages((prev) =>
                    prev.map((p) => (p.slug === activePage.slug ? { ...p, metaTitle: val } : p))
                  );
                }}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Meta Description</span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {activePage.metaDescription.length} / 155 chars
                </span>
              </div>
              <textarea
                rows={2}
                value={activePage.metaDescription}
                onChange={(e) => {
                  const val = e.target.value;
                  setPages((prev) =>
                    prev.map((p) => (p.slug === activePage.slug ? { ...p, metaDescription: val } : p))
                  );
                }}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Primary Target Focus Keyword
              </label>
              <input
                type="text"
                value={activePage.focusKeyword}
                onChange={(e) => {
                  const val = e.target.value;
                  setPages((prev) =>
                    prev.map((p) => (p.slug === activePage.slug ? { ...p, focusKeyword: val } : p))
                  );
                }}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
              />
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="button"
                onClick={() => alert('SEO changes applied to live deployment metadata.')}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm"
              >
                Save SEO Metadata
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
