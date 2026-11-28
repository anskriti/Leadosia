'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, PhoneCall, BookOpen, Sparkles } from 'lucide-react';
import { trackConversionEvent } from '@/lib/firebase/tracking';

export default function ThankYouPage() {
  useEffect(() => {
    // Fire verified conversion event on mount
    trackConversionEvent({
      eventName: 'conversion_thank_you_view',
      category: 'Conversion',
      label: 'Thank You Page Viewed',
      value: 150,
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
      <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm animate-in fade-in zoom-in-90 duration-300">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-3">
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
          Request Confirmed & Received
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Thank You! Your Submission is Being Processed.
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Your parameters have been logged into the leadosia Lead Intelligence Engine. A Senior Growth Partner will review your submission and connect within 2 hours.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm text-left max-w-xl mx-auto space-y-4">
        <h3 className="font-heading font-bold text-sm text-slate-900 uppercase tracking-wider text-center pb-2 border-b border-slate-100">
          What Happens Next?
        </h3>
        <div className="space-y-3 text-xs sm:text-sm text-slate-600">
          <div className="flex items-start gap-3">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
              1
            </span>
            <span>
              <strong>Algorithmic Scoping</strong>: Our system verifies geographic catchments and budget parameters.
            </span>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
              2
            </span>
            <span>
              <strong>Senior Partner Review</strong>: We audit your competitor ad library and draft potential hook angles.
            </span>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
              3
            </span>
            <span>
              <strong>Strategy Session</strong>: We walk you through your custom blueprint and verified unit economics.
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          href="/contact"
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Need Immediate Discussion? Contact Desk</span>
        </Link>
        <Link
          href="/real-estate/properties"
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-semibold text-xs hover:bg-slate-50 flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4 text-slate-500" />
          <span>Browse Verified Properties</span>
        </Link>
      </div>
    </div>
  );
}
