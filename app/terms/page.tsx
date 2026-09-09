import React from 'react';

export const metadata = {
  title: 'Terms of Service | Leadoosia Performance Agency',
  description: 'Terms and conditions governing use of the Leadoosia platform and customer acquisition services.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-slate-800">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Legal & Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-400 mt-1">Last Updated: September 2026</p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        <p>
          Welcome to Leadoosia. By accessing or using our websites, campaign landing pages, Admin Growth Control Room, or Client Opportunity Portal, you agree to be bound by these Terms of Service.
        </p>

        <h3 className="text-lg font-bold font-heading text-slate-900">1. Commercial Partnership & Services</h3>
        <p>
          Leadoosia provides performance marketing, conversion rate optimization, direct-response creative, and algorithmic lead qualification services. Specific deliverables, payment schedules, and performance incentives are outlined in your signed Statement of Work (SOW).
        </p>

        <h3 className="text-lg font-bold font-heading text-slate-900">2. Zero-Junk SLA Policy</h3>
        <p>
          For clients operating under our pay-per-lead or hybrid performance models, any delivered lead demonstrating an invalid contact number or falling outside mutually agreed qualification parameters can be flagged in the Client Opportunity Portal within 5 business days for replacement credit.
        </p>

        <h3 className="text-lg font-bold font-heading text-slate-900">3. Intellectual Property</h3>
        <p>
          Custom ad creative assets, copy, and video scripts produced for your brand become your property upon full invoice settlement. The proprietary Leadoosia Lead Engine, 0–100 scoring algorithms, and portal software remain the exclusive intellectual property of Leadoosia.
        </p>
      </div>
    </div>
  );
}
