import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Leadoosia Performance Agency',
  description: 'Leadoosia privacy practices, data protection commitments, and lead data processing terms.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-slate-800">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Legal & Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-400 mt-1">Last Updated: September 2026</p>
      </div>

      <div className="prose prose-slate max-w-none text-xs sm:text-sm space-y-6 leading-relaxed">
        <p>
          At <strong>Leadoosia</strong> ("Leadoosia", "we", "our", or "us"), we are committed to respecting your privacy and protecting the personal and commercial data entrusted to us. This Privacy Policy explains how we collect, process, store, and safeguard data gathered through our public marketing website, performance marketing funnels, and proprietary Lead Intelligence Engine.
        </p>

        <h3 className="text-lg font-bold font-heading text-slate-900">1. Information We Collect</h3>
        <p>
          When you interact with our forms, landing pages, or audit questionnaires, we may collect:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li><strong>Contact Information</strong>: Full name, business email address, phone number, and physical office location.</li>
          <li><strong>Commercial Qualification Data</strong>: Target property budget, clinical service requirement, company headcount, advertising spend ranges, and buying timeline.</li>
          <li><strong>Technical & Marketing Attribution</strong>: IP address, device type, browser specifications, referrer URL, and UTM marketing campaign parameters.</li>
        </ul>

        <h3 className="text-lg font-bold font-heading text-slate-900">2. How We Use Collected Data</h3>
        <p>
          Data collected through the Leadoosia platform is used strictly to:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li>Calculate algorithmic 0–100 lead intent scores to match qualified buyers with verified partner builders, healthcare practices, or enterprise providers.</li>
          <li>Transmit appointment bookings, calendar holds, and direct contact inquiries to our internal team and authorized client partners.</li>
          <li>Perform server-side offline conversion tracking via Meta Conversions API (CAPI) and Google Analytics 4 (GA4) in compliance with user cookie consent.</li>
          <li>Generate bespoke Growth Audit scorecards and strategic acquisition blueprints.</li>
        </ul>

        <h3 className="text-lg font-bold font-heading text-slate-900">3. Data Security & Storage</h3>
        <p>
          All lead submissions and customer records are securely stored on Google Cloud Firestore with role-based access control (RBAC) and end-to-end transport layer encryption (TLS 1.3). We never sell, rent, or trade personal lead records to unauthorized third parties.
        </p>

        <h3 className="text-lg font-bold font-heading text-slate-900">4. Your Data Rights</h3>
        <p>
          You have the right to request access to the personal data we hold about you, request corrections, or ask for immediate deletion from our databases by contacting us at{' '}
          <a href="mailto:privacy@leadoosia.com" className="text-blue-600 underline">
            privacy@leadoosia.com
          </a>.
        </p>
      </div>
    </div>
  );
}
