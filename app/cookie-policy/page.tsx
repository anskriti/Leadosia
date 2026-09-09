import React from 'react';

export const metadata = {
  title: 'Cookie Policy | Leadoosia Performance Agency',
  description: 'Details on our cookie usage, Meta Conversions API, and privacy choices.',
};

export default function CookiePolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-slate-800">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Legal & Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900">
          Cookie & Tracking Policy
        </h1>
        <p className="text-xs text-slate-400 mt-1">Last Updated: September 2026</p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        <p>
          This Cookie Policy explains how Leadoosia uses cookies, tracking pixels, and server-side conversion APIs to analyze website traffic, optimize ad spend, and verify marketing return on investment.
        </p>

        <h3 className="text-lg font-bold font-heading text-slate-900">1. Categories of Cookies We Use</h3>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li>
            <strong>Strictly Necessary Cookies</strong>: Required for core website navigation, CSRF token security, and authentication sessions in the Admin and Client portals.
          </li>
          <li>
            <strong>Performance & Analytics Cookies</strong>: Used by Google Analytics 4 (GA4) to evaluate bounce rates, page load speeds, and popular site pathways anonymously.
          </li>
          <li>
            <strong>Advertising & Conversion Pixels</strong>: Meta Pixel and LinkedIn Insight Tags used to measure which advertising hooks drive actual customer form completions.
          </li>
        </ul>

        <h3 className="text-lg font-bold font-heading text-slate-900">2. Managing Cookie Preferences</h3>
        <p>
          You can update your cookie preferences at any time using our Cookie Consent Banner or by adjusting your browser settings to reject non-essential third-party cookies.
        </p>
      </div>
    </div>
  );
}
