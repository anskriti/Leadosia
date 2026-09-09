import React from 'react';
import GrowthAuditForm from '@/components/forms/GrowthAuditForm';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Free Growth Audit & Engine Diagnostic | Leadoosia',
  description: 'Self-serve 3-minute diagnostic evaluating your CAC, creative velocity, 0–100 lead qualification, and attribution health with instant recommendations.',
};

export default function GrowthAuditPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Self-Serve Performance Diagnostic</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Audit Your Customer Acquisition Engine
        </h1>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          Find out why your cost-per-lead is too high, where prospects are dropping off, and receive an algorithmic 0–100 score across 6 core growth pillars.
        </p>
      </div>

      <GrowthAuditForm />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs text-slate-500 pt-6">
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-soft-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto mb-1.5" />
          <span className="font-semibold text-slate-800 block">Instant Calculation</span>
          <span>Receive scores across all 6 acquisition pillars immediately.</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-soft-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1.5" />
          <span className="font-semibold text-slate-800 block">100% Confidential</span>
          <span>Your metrics are protected under strict non-disclosure.</span>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-soft-sm">
          <Sparkles className="w-4 h-4 text-emerald-600 mx-auto mb-1.5" />
          <span className="font-semibold text-slate-800 block">Architect Reviewed</span>
          <span>Our senior team reviews every audit for custom opportunities.</span>
        </div>
      </div>
    </div>
  );
}
