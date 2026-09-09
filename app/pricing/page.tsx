import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  PhoneCall,
  Sparkles,
  Zap,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

export const metadata = {
  title: 'Engagement Models & Partnerships | Leadoosia',
  description: 'Flexible performance marketing engagement models: 90-Day Growth Sprint, Dedicated Growth Team, and Performance Revenue-Share.',
};

export default function PricingPage() {
  const tiers = [
    {
      name: '90-Day Growth Sprint',
      badge: 'Validated Foundation',
      headline: 'Rapid Unit Economics Calibration',
      description: 'Ideal for established businesses seeking to fix high CAC, eliminate junk leads, and establish predictable customer acquisition.',
      structure: 'Monthly Retainer + Ad Spend Managed',
      popular: false,
      deliverables: [
        'Complete Meta CAPI & Google Offline conversion architecture',
        '2 bespoke high-speed Next.js conversion funnels',
        'Proprietary 0–100 algorithmic lead qualification engine',
        '10–12 performance creative assets produced monthly',
        'Automated WhatsApp instant lead routing (< 2 mins)',
        'Bi-weekly executive growth reviews',
      ],
      cta: 'Book Sprint Evaluation',
    },
    {
      name: 'Dedicated Growth Team',
      badge: 'Most Popular',
      headline: 'Full-Stack Performance Partner',
      description: 'An embedded performance squad (Growth Architect, Senior Media Buyer, Direct-Response Copywriter, CRO Engineer, and Data Scientist).',
      structure: 'Embedded Team Retainer + Performance Incentive',
      popular: true,
      deliverables: [
        'Everything in 90-Day Sprint plus:',
        'Unlimited omni-channel media buying (Google, Meta, LinkedIn, YouTube)',
        '20+ custom direct-response video hooks & static ads monthly',
        'Continuous multi-variant CRO landing page split-testing',
        'Direct integration into your internal CRM (HubSpot/Salesforce/Zoho)',
        'Dedicated Slack connect channel with daily response SLAs',
        'Custom client opportunity dashboard & weekly sprint calls',
      ],
      cta: 'Schedule Growth Partnership Call',
    },
    {
      name: 'Performance Hybrid / Rev-Share',
      badge: 'Aligned Incentives',
      headline: 'Pay Per Qualified Deal or Acquisition',
      description: 'For selective high-ticket partners (real estate developers and elective clinics) who meet strict margin and sales capacity criteria.',
      structure: 'Base Management + Per-Qualified-Lead / Closed Deal Fee',
      popular: false,
      deliverables: [
        'Full custom lead intake & qualification infrastructure',
        'Guaranteed zero-junk policy with verified mobile & budget',
        'Pre-screened site visits or scheduled clinic consultations',
        'Client Opportunity Portal with 1-click lead feedback',
        'Outcome-based revenue reconciliation at month end',
        'Exclusive geographic vertical territory lock',
      ],
      cta: 'Check Eligibility for Rev-Share',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Partnership Models
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Incentives Aligned to Actual Closed Deals
        </h1>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          We don't believe in rigid, cookie-cutter packages. Every commercial arrangement is structured around your margins, average contract value, and sales capacity.
        </p>
      </div>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {tiers.map((tier, idx) => (
          <div
            key={idx}
            className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
              tier.popular
                ? 'bg-navy-950 text-white border-2 border-blue-500 shadow-2xl scale-105 z-10'
                : 'bg-white text-slate-900 border border-slate-200 shadow-soft-sm hover:shadow-soft-md'
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                {tier.badge}
              </span>
            )}

            <div>
              {!tier.popular && (
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold mb-3">
                  {tier.badge}
                </span>
              )}

              <h3 className={`text-2xl font-bold font-heading ${tier.popular ? 'text-white' : 'text-slate-900'}`}>
                {tier.name}
              </h3>

              <div className={`text-xs font-bold uppercase tracking-wider mt-1 ${tier.popular ? 'text-blue-400' : 'text-blue-600'}`}>
                {tier.structure}
              </div>

              <p className={`mt-3 text-xs sm:text-sm leading-relaxed ${tier.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                {tier.description}
              </p>

              <div className={`my-6 pt-6 border-t ${tier.popular ? 'border-navy-800' : 'border-slate-100'} space-y-3`}>
                <span className={`text-xs font-bold uppercase tracking-wider block font-heading ${tier.popular ? 'text-slate-400' : 'text-slate-400'}`}>
                  Deliverables & Capabilities:
                </span>
                {tier.deliverables.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs">
                    <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${tier.popular ? 'text-blue-400' : 'text-brand-success'}`} />
                    <span className={tier.popular ? 'text-slate-200' : 'text-slate-700'}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/book-a-call"
                className={`w-full py-4 px-6 rounded-2xl font-heading font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-md ${
                  tier.popular
                    ? 'bg-blue-600 hover:bg-blue-500 text-white'
                    : 'bg-navy-900 hover:bg-navy-800 text-white'
                }`}
              >
                <PhoneCall className="w-4 h-4" />
                <span>{tier.cta}</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Guarantee Band */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm text-center max-w-3xl mx-auto space-y-3">
        <ShieldCheck className="w-8 h-8 text-emerald-600 mx-auto" />
        <h3 className="text-xl font-bold font-heading text-slate-900">
          The Leadoosia Zero-Junk SLA Guarantee
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
          If any lead delivered to your dashboard has a disconnected phone number or falls outside your agreed minimum qualification criteria, you can flag it with 1 click for instant replacement credit.
        </p>
      </div>
    </div>
  );
}
