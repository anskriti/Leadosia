import React from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Building2,
  Stethoscope,
  Network,
  PhoneCall,
  ShieldCheck,
  Zap,
  Target,
  Clock,
  BarChart3,
  RefreshCw,
  Eye,
  Sparkles,
  Layers,
} from 'lucide-react';

export const metadata = {
  title: 'Expected Results & Performance Delivery Framework | leadosia',
  description: 'Understand how leadosia delivers measurable customer acquisition results, our 0–100 intent scoring standards, and what performance outcomes you can expect.',
};

export default function ResultsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* 1. HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Performance Framework & Delivery Standards</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          What Results Look Like With leadosia
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          As a high-conviction, founder-led growth agency, we don&apos;t hide behind inflated claims or fabricated metrics. 
          Here is exactly what we engineer, how we measure success, and the concrete outcomes you can hold us accountable for.
        </p>
      </div>

      {/* 2. THE 4 PILLARS OF OUR RESULT DELIVERY */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Our Delivery Promise
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            Four Measurable Outcomes Every Client Receives
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            We focus exclusively on metrics that impact your bank balance, not vanity impressions or empty clicks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pillar 1 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider font-heading">Outcome 01</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-slate-500">Quality Over Quantity</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">
                0–100 Algorithmic Intent Qualification
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Rather than sending untargeted form submissions, every inquiry passes through our multi-step qualification questionnaire. We capture detailed project parameters, validate location radius, and screen for budget suitability before handoff.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Multi-Step Screening: Deep parameter capture directly from active buyers</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider font-heading">Outcome 02</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-slate-500">Speed to Contact</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Sub-60-Second Lead Dispatch & WhatsApp Automation
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Leads convert 8x better when contacted within 5 minutes. The moment an inquiry is verified, an automated WhatsApp confirmation sequence initiates with your brand assets, while instant alerts route to your sales reps via WhatsApp and email.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Instant lead-to-client routing with zero manual delay</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider font-heading">Outcome 03</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-slate-500">Unit Economics</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Predictable Cost Per Qualified Acquisition (CPA)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We calibrate ad spend against your gross margins and target customer lifetime value (LTV). Our goal is establishing a predictable customer acquisition cost so you can scale ad capital with total commercial certainty.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Campaigns optimized for pipeline profit, not cheap vanity clicks</span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm hover:border-blue-300 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider font-heading">Outcome 04</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-slate-500">Full Visibility</span>
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Closed-Loop Revenue Attribution Portal
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                You get 24/7 access to your dedicated Client Opportunity Portal. You will see every lead, its algorithmic quality score, source channel (Google, Meta, LinkedIn), and disposition feedback loop so you always know where your money goes.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>100% first-party data transparency with zero black-box reporting</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. TARGET BENCHMARKS WE ENGINEER FOR (BY INDUSTRY) */}
      <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Sector Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            Target Performance Standards We Engineer For
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Every vertical requires specific qualification criteria. Here are the target operational benchmarks we configure into our client acquisition funnels:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Real Estate */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">
              Real Estate Developers
            </h3>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                <span><strong>Target Show Rate:</strong> 60%–75% confirmed site visit show rate via automated WhatsApp calendars.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                <span><strong>Budget Filtering:</strong> Pre-qualification on purchasing capacity and verified budget tiers prior to sales hand-off.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                <span><strong>Creative Strategy:</strong> 4K drone walkthroughs, floorplan budget matchers, and verified inventory availability.</span>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/industries/real-estate"
                className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
              >
                <span>View Real Estate Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Healthcare */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">
              Specialized Healthcare & Clinics
            </h3>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <span><strong>Target Attendance:</strong> 80%+ consultation show rate by cutting patient no-shows to under 15%.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <span><strong>Intent Qualification:</strong> Symptom-to-solution quizzes and pre-screening on specific procedure readiness.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <span><strong>Patient Nurturing:</strong> Doctor credential videos, clinic location maps, and 24-hour preparation reminders.</span>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/industries/healthcare"
                className="text-xs font-bold text-emerald-600 hover:text-emerald-800 flex items-center gap-1"
              >
                <span>View Healthcare Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* B2B */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">
              B2B & High-Ticket Tech
            </h3>
            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 flex-shrink-0" />
                <span><strong>Decision-Maker Reach:</strong> 85%+ VP, Director, and C-Suite seniority via LinkedIn & intent search.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 flex-shrink-0" />
                <span><strong>Pipeline Quality:</strong> Mandatory corporate email verification, employee size screening, and tech stack match.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 flex-shrink-0" />
                <span><strong>Funnel Velocity:</strong> Account-based retargeting across buying committees during procurement review.</span>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/industries/b2b"
                className="text-xs font-bold text-purple-600 hover:text-purple-800 flex items-center gap-1"
              >
                <span>View B2B Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4. THE 4-WEEK RESULT TIMELINE */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Deployment Roadmap
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            How Quickly Do Results Happen?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            We follow a structured 4-week onboarding and optimization sprint to ensure zero wasted budget.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              week: 'Week 1',
              phase: 'Architecture & Tracking',
              desc: 'Server-side CAPI deployment, pixel auditing, CRM webhook connection, and direct-response offer design.',
              deliverable: 'Fully integrated tracking & intake funnels ready for launch',
            },
            {
              week: 'Week 2',
              phase: 'Campaign Launch',
              desc: 'Deploying high-intent ad creative hooks across Google & Meta with multi-variant testing on winning angles.',
              deliverable: 'First batch of 0–100 scored leads routed to your sales team',
            },
            {
              week: 'Week 3',
              phase: 'Intent Calibration',
              desc: 'Analyzing initial sales call recordings, trimming negative search terms, and raising qualification thresholds.',
              deliverable: 'Elimination of junk traffic & optimization of cost per qualified lead',
            },
            {
              week: 'Week 4+',
              phase: 'Predictable Scale',
              desc: 'Aggressively allocating capital to winning ad sets and scaling qualified lead volume with stable CPA.',
              deliverable: 'Predictable, repeatable weekly pipeline for your sales floor',
            },
          ].map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm flex flex-col justify-between hover:border-blue-300 transition-all"
            >
              <div className="space-y-3">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-heading">
                  {step.week}
                </span>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  {step.phase}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 text-[11px] text-slate-500 font-medium">
                <span className="text-slate-800 font-bold block mb-0.5">Key Deliverable:</span>
                {step.deliverable}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. OUR STARTUP COMMITMENT */}
      <div className="bg-navy-950 text-white rounded-3xl p-8 md:p-12 border border-navy-800 space-y-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2 block font-heading">
            Why Partner With leadosia Early
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Our Founding Commitment to Every Client
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
            As a hungry, agile agency, your business is not just another ticket in a support queue. 
            Your success is our foundational case study.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-navy-900/90 border border-navy-800 space-y-2">
            <ShieldCheck className="w-6 h-6 text-blue-400" />
            <h4 className="font-bold font-heading text-sm text-white">Direct Founder Attention</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              No junior interns or delegated account managers. You work directly with the growth architects building and optimizing your acquisition infrastructure.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/90 border border-navy-800 space-y-2">
            <RefreshCw className="w-6 h-6 text-emerald-400" />
            <h4 className="font-bold font-heading text-sm text-white">Continuous Funnel Optimization</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We iterate ad copy, creative hooks, and qualifying questions on a weekly cadence based on your sales team&apos;s feedback to steadily improve lead quality.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/90 border border-navy-800 space-y-2">
            <Eye className="w-6 h-6 text-cyan-400" />
            <h4 className="font-bold font-heading text-sm text-white">Total Data Ownership</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              All pixel data, ad accounts, copy, and landing pages belong 100% to you. We build on your infrastructure so you are never held hostage.
            </p>
          </div>
        </div>
      </div>

      {/* 6. CTA BAND */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-navy-900 text-white p-10 md:p-14 text-center shadow-xl space-y-6">
        <h3 className="text-2xl sm:text-3xl font-bold font-heading">
          Ready To Experience What Real Customer Acquisition Looks Like?
        </h3>
        <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">
          Book a private 30-minute Growth Strategy Call. We will audit your current acquisition economics and show you how our 0–100 scoring system can power your pipeline.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/book-a-call"
            className="px-7 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-navy-900 font-bold text-xs shadow-md transition-all flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-blue-600" />
            <span>Book a Strategy Call</span>
          </Link>
          <Link
            href="/growth-audit"
            className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-blue-300" />
            <span>Take Free Growth Audit (3 Mins)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
