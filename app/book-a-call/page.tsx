import React from 'react';
import BookCallWidget from '@/components/forms/BookCallWidget';
import { PhoneCall, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

export const metadata = {
  title: 'Book a Strategy Call | Leadoosia Performance Agency',
  description: 'Schedule a private 45-minute growth consultation with our founding growth architects. Uncover hidden pipeline leakage and design your acquisition blueprint.',
};

export default function BookACallPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Primary Conversion Consultation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Book Your Growth Strategy Call
        </h1>
        <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
          Select a time that works for your schedule. We will spend 45 focused minutes dissecting your unit economics, ad campaigns, and sales qualification pipeline.
        </p>
      </div>

      <BookCallWidget />

      {/* Trust & Guarantee Notes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-xs text-slate-600">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-soft-sm">
          <Clock className="w-5 h-5 text-blue-600 mb-2" />
          <h4 className="font-heading font-bold text-slate-900 mb-1">Punctual & Direct</h4>
          <p className="text-slate-500">
            We value your executive time. No generic slide decks; we dive straight into your CAC numbers and funnels.
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-soft-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-600 mb-2" />
          <h4 className="font-heading font-bold text-slate-900 mb-1">Zero High-Pressure Sales</h4>
          <p className="text-slate-500">
            If we are not the right fit for your vertical or budget, we will tell you openly and recommend the best path forward.
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-soft-sm">
          <CheckCircle2 className="w-5 h-5 text-blue-600 mb-2" />
          <h4 className="font-heading font-bold text-slate-900 mb-1">Actionable Blueprint</h4>
          <p className="text-slate-500">
            You will leave the call with 3 high-impact tactical recommendations you can execute immediately.
          </p>
        </div>
      </div>
    </div>
  );
}
