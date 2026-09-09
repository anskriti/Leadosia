import React from 'react';

export const metadata = {
  title: 'Disclaimer | Leadoosia Performance Agency',
  description: 'Performance advertising disclaimers and representative case study notes.',
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-slate-800">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Legal & Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900">
          Performance & Earnings Disclaimer
        </h1>
        <p className="text-xs text-slate-400 mt-1">Last Updated: September 2026</p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        <p>
          The performance metrics, case study results (e.g. ₹62 Cr in real estate transactions, 3.4x average ROAS), and conversion rates published across this website are derived from actual verified client campaigns and representative operational benchmarks.
        </p>
        <p>
          Results in paid media and customer acquisition inherently depend on multiple factors outside our exclusive control, including your market demand, pricing, inventory availability, sales team responsiveness, and regional economic conditions. Past campaign success is not a guarantee of future identical performance.
        </p>
      </div>
    </div>
  );
}
