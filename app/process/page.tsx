import React from 'react';
import Link from 'next/link';
import {
  Compass,
  FileCheck2,
  Sparkles,
  Lock,
  CalendarCheck,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Stethoscope,
} from 'lucide-react';

export const metadata = {
  title: 'How Leadosia Works | 6-Step Verified Matchmaking Process',
  description:
    'A transparent look into our 6-step matchmaking framework: Tell Us What You Need, We Verify & Qualify, We Find Matches, We Connect You, You Explore/Visit, and We Track the Outcome.',
};

export default function ProcessPage() {
  const steps = [
    {
      num: '01',
      title: 'Tell Us What You Need',
      badge: 'Step 1: Requirement Intake',
      icon: Compass,
      desc: 'Submit your structured preferences without tedious phone tag. Consumers and businesses share exact location, budget bands, BHK, or consultation formats.',
      deliverables: [
        'Structured forms capturing verified criteria',
        'Buyer, seller, patient, or builder requirements',
        'Masked contact info protected by default',
        'Instant confirmation & reference tracking ID',
      ],
    },
    {
      num: '02',
      title: 'We Verify & Qualify',
      badge: 'Step 2: Administrative Review',
      icon: FileCheck2,
      desc: 'Our operations team reviews submissions against verified registry criteria. We inspect title documents, RERA approvals, and clinic licenses.',
      deliverables: [
        'Resale deed & tax receipt reviews',
        'RERA sanction plan & developer vetting',
        'Healthcare clinic registration checks',
        'Intent scoring to screen out casual enquiries',
      ],
    },
    {
      num: '03',
      title: 'Deterministic Matchmaking',
      badge: 'Step 3: Scoring & Compatibility',
      icon: Sparkles,
      desc: 'Our deterministic scoring engine compares stated requirements against verified active supply. We calculate transparent compatibility scores.',
      deliverables: [
        'Location & micro-market distance alignment',
        'Budget and pricing compatibility',
        'Specific inventory & service matching',
        'No random broker referrals or spam',
      ],
    },
    {
      num: '04',
      title: 'Controlled Connection',
      badge: 'Step 4: Contact Authorization',
      icon: Lock,
      desc: 'Zero broker spam. Direct contact information is only shared after mutual verification and explicit authorization by both sides.',
      deliverables: [
        'Confidential patient and buyer privacy',
        'Authorized introductions only',
        'Protected phone and email masked routing',
        'Audit-logged contact release',
      ],
    },
    {
      num: '05',
      title: 'Explore, Consult & Visit',
      badge: 'Step 5: Operational Coordination',
      icon: CalendarCheck,
      desc: 'We assist in coordinating scheduled site visits for properties and telehealth or in-person clinic consultations with dedicated follow-up.',
      deliverables: [
        'Scheduled physical site visits',
        'In-person or telemedicine clinic appointments',
        'Managed reschedule and cancellation handling',
        'Direct coordination support',
      ],
    },
    {
      num: '06',
      title: 'Track the Outcome',
      badge: 'Step 6: Resolution & Reporting',
      icon: BarChart3,
      desc: 'All marketplace interactions are monitored with operational response SLAs, dispute resolution workflows, and outcome tracking to completion.',
      deliverables: [
        'Strict first-response SLA monitoring',
        'Partner dispute resolution workflow',
        'Transparent negotiation progress tracking',
        'Closed deal and outcome verification',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-900 pb-24 space-y-20">
      {/* 1. HERO */}
      <section className="relative pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/60 via-slate-50/40 to-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-soft-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>The Matchmaking Framework</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 tracking-tight leading-[1.15]">
            How Leadosia Works:{' '}
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              From Intake to Outcome
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We built a managed two-sided marketplace designed to replace unverified lead lists with structured requirement capture, administrative verification, and deterministic matchmaking.
          </p>

          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              href="/get-started"
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm flex items-center gap-2 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 6-STEP PROCESS BREAKDOWN */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-xs space-y-5 hover:border-blue-300 hover:shadow-soft-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                      {step.num}
                    </div>
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200/60">
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-slate-900">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-heading">
                    Key Deliverables
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {step.deliverables.map((d, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. SAFETY NOTICE & BOTTOM CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-center space-y-4">
          <h3 className="text-2xl font-bold font-heading text-slate-900">
            Find the Right Opportunity. Connect With Confidence.
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Whether you are searching for a verified home, looking for an audited fertility clinic, or listing a new project, our operations desk is here to help.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              href="/get-started"
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-sm transition-all"
            >
              Get Started Now
            </Link>
            <Link
              href="/partners"
              className="px-6 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-200 transition-all"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
