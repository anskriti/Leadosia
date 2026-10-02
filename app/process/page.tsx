import React from 'react';
import Link from 'next/link';
import {
  Compass,
  Lightbulb,
  Rocket,
  Sliders,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

export const metadata = {
  title: 'Our Methodology & 6-Step Growth Process | leadosia',
  description: 'A transparent look into our 6-step customer acquisition methodology: Discover, Strategise, Launch, Optimise, Scale, and Report.',
};

export default function ProcessPage() {
  const steps = [
    {
      num: '01',
      title: 'Discover & Forensic Audit',
      badge: 'Week 1',
      icon: Compass,
      desc: 'We perform a forensic breakdown of your existing customer economics, ad accounts, pixel health, and competitive positioning.',
      deliverables: [
        'CAC and LTV unit economics calibration',
        'Tracking audit (Meta CAPI & Google Offline check)',
        'Competitor ad intelligence & angle mapping',
        'Sales qualification bottleneck identification',
      ],
    },
    {
      num: '02',
      title: 'Strategise & Growth Architecture',
      badge: 'Week 2',
      icon: Lightbulb,
      desc: 'We build your bespoke customer acquisition blueprint, draft direct-response creative angles, and configure your 0–100 lead scoring rules.',
      deliverables: [
        'High-converting hook and script matrices',
        'Next.js landing page wireframes & CRO plan',
        'Modular scoring criteria (Budget, location, timeline)',
        'CRM & WhatsApp instant routing workflows',
      ],
    },
    {
      num: '03',
      title: 'Build, Track & Launch',
      badge: 'Week 3',
      icon: Rocket,
      desc: 'We deploy sub-second landing pages, production-ready ad creatives, and wire server-side conversion postbacks to ad networks.',
      deliverables: [
        'Full ad campaign architecture across Google/Meta/LinkedIn',
        'Sub-second Next.js conversion funnels live',
        'Automated calendar booking & reminder sequences',
        'Meta CAPI & GA4 server-side verification',
      ],
    },
    {
      num: '04',
      title: 'Optimise & Creative Sprints',
      badge: 'Weeks 4–6',
      icon: Sliders,
      desc: 'We run weekly A/B split tests on ad hooks, video creatives, copy, and qualification forms to rapidly drive down cost per qualified lead.',
      deliverables: [
        '10–15 fresh creative variants tested monthly',
        'Negative keyword pruning & audience tiering',
        'Landing page split tests (headlines, proof, CTAs)',
        'Client lead-quality feedback review',
      ],
    },
    {
      num: '05',
      title: 'Aggressive Capital Scale',
      badge: 'Weeks 7–12',
      icon: TrendingUp,
      desc: 'Once unit economics are proven and meeting show-up rates are validated, we systematically ramp media spend to expand market share.',
      deliverables: [
        'Horizontal audience expansion (Lookalikes & Broad)',
        'Channel diversification (Search to YouTube to Native)',
        'Budget scaling rules to prevent CAC inflation',
        'Sales capacity coordination with client team',
      ],
    },
    {
      num: '06',
      title: 'Report & Feedback Loop',
      badge: 'Ongoing',
      icon: BarChart3,
      desc: 'Continuous bi-weekly strategy reviews comparing spend to closed revenue, feeding actual deals back into machine learning models.',
      deliverables: [
        'Client Opportunity Portal real-time dashboard',
        'Offline revenue attribution postbacks to ad engines',
        'Bi-weekly executive strategy sprint calls',
        'Lead scoring weight adjustments',
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Methodology
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          The 6-Step Systematic Growth Loop
        </h1>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          Predictable scale is not an accident. It is the result of disciplined auditing, creative velocity, and continuous algorithmic qualification.
        </p>
      </div>

      {/* Timeline Steps */}
      <div className="space-y-8 relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-0.5 bg-blue-100 -translate-x-1/2" />

        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isEven = idx % 2 === 0;
          return (
            <div
              key={step.num}
              className={`flex flex-col lg:flex-row items-center gap-8 ${
                isEven ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content Card */}
              <div className="w-full lg:w-1/2">
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm hover:shadow-soft-md hover:border-blue-300 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-heading">
                      Phase {step.num} • {step.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {step.desc}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    <span className="text-xs font-bold uppercase text-slate-400 block font-heading">
                      Key Deliverables:
                    </span>
                    {step.deliverables.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-brand-success flex-shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Central Node */}
              <div className="hidden lg:flex w-12 h-12 rounded-full bg-navy-950 border-4 border-white text-white items-center justify-center font-bold text-xs shadow-md z-10">
                {step.num}
              </div>

              {/* Spacer */}
              <div className="hidden lg:block w-1/2" />
            </div>
          );
        })}
      </div>

      {/* CTA Bottom */}
      <div className="rounded-3xl bg-navy-950 text-white p-10 md:p-14 text-center border border-navy-800">
        <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-3">
          Ready to Run This Process For Your Business?
        </h3>
        <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
          Schedule your 45-minute growth architecture session and let us map Phase 01 for your brand.
        </p>
        <Link
          href="/book-a-call"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Book Strategy Call</span>
        </Link>
      </div>
    </div>
  );
}
