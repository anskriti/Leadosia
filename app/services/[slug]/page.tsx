import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  HelpCircle,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Building2,
  Stethoscope,
  Briefcase,
  Network,
  Zap,
  Cpu,
  Search,
} from 'lucide-react';
import { servicesData } from '@/config/services';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: ServicePageProps) {
  const service = servicesData[params.slug];
  if (!service) return { title: 'Service Not Found | Leadosia' };

  return {
    title: `${service.title} | Leadosia Acquisition Systems`,
    description: service.subheadline || service.summary,
  };
}

export default function ServiceSubPage({ params }: ServicePageProps) {
  const service = servicesData[params.slug];
  if (!service) notFound();

  const isIvf = service.slug === 'ivf-fertility';
  const isAiSearch = service.slug === 'ai-search-geo' || service.slug === 'ai-search';
  const isWhatsApp = service.slug === 'whatsapp-commerce';
  const isVertical = service.pillar === 'vertical';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-24">
      {/* 1. HERO */}
      <section className="text-center max-w-4xl mx-auto pt-4 space-y-4">
        {service.badge && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold shadow-soft-xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>{service.badge}</span>
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          {service.headline}
        </h1>

        <p className="text-slate-600 text-xs sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
          {service.subheadline}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/book-a-call"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 text-white font-bold text-xs shadow-md hover:shadow-glow-blue transition-all flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{service.ctaLabel || 'Schedule Strategy Call'}</span>
          </Link>
          <a
            href="#intake"
            className="px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-semibold text-xs hover:bg-slate-50 transition-colors"
          >
            Request Custom Proposal
          </a>
        </div>
      </section>

      {/* 2. FUNNEL STEPS VISUALIZATION (IF AVAILABLE) */}
      {service.funnelSteps && (
        <section className="bg-navy-950 text-white rounded-3xl p-6 sm:p-10 border border-navy-800 space-y-4">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 font-heading">
              Conversion Architecture
            </span>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-white mt-1">
              The {service.title} Funnel
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3 text-center text-xs pt-2">
            {service.funnelSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-navy-900/90 border border-navy-800 flex flex-col justify-center items-center relative group hover:border-blue-500 transition-colors"
              >
                <span className="text-[10px] font-bold text-blue-400 mb-1">0{idx + 1}</span>
                <span className="font-semibold text-slate-200 text-[11px] leading-tight">
                  {step}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. TARGET KPIS & CORE OUTCOME */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft-sm">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading">
            Target Metrics & Delivery Benchmarks
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
          {service.kpis.map((kpi, idx) => (
            <div key={idx} className="p-4">
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-blue-600">
                {kpi.value}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-800 mt-2 font-heading">
                {kpi.label}
              </div>
              <p className="text-xs text-slate-500 mt-1">{kpi.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMPLIANCE / NOTICE BANNERS (IF GEO OR IVF) */}
      {isAiSearch && (
        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 flex items-start gap-3.5 text-xs text-blue-900">
          <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-sm">Engineered Foundations, Zero False Guarantees</span>
            <p className="text-blue-800 leading-relaxed">
              We do not make unsupported claims such as guaranteed ChatGPT rank, guaranteed Google AI citations, or guaranteed search positions. Instead, we engineer measurable foundations: Technical SEO, search-friendly architecture, structured content, schema data, entity authority pages, and machine-readable copy that make your business discoverable across modern search experiences.
            </p>
          </div>
        </div>
      )}

      {isIvf && (
        <div className="p-5 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-start gap-3.5 text-xs text-cyan-950">
          <ShieldCheck className="w-5 h-5 text-cyan-700 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-sm">Strict Healthcare Advertising Compliance</span>
            <p className="text-cyan-800 leading-relaxed">
              We strictly adhere to medical advertising regulations and ethical healthcare communications. We never make clinical guarantees, promises of treatment outcomes, or misleading medical claims. Our funnels connect prospective patients with verified senior medical specialists for informed, in-person clinical consultations.
            </p>
          </div>
        </div>
      )}

      {/* 5. WHATSAPP COMMERCE: ONE-TIME VS RECURRING (IF WHATSAPP) */}
      {isWhatsApp && service.oneTimeServices && service.recurringServices && (
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 font-heading block mb-1">
              Service Models
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
              One-Time Setup vs. Recurring Growth
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Choose an infrastructure setup sprint, ongoing growth management, or a combined model.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* One-Time */}
            <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/60 border border-emerald-200/80 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-emerald-200">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                      Implementation Sprint
                    </span>
                    <h3 className="text-xl font-bold font-heading text-slate-900">
                      One-Time Setup Services
                    </h3>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-emerald-200/70 text-emerald-900 font-bold">
                    Infrastructure
                  </span>
                </div>

                <div className="space-y-3">
                  {service.oneTimeServices.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>{item.title}:</strong> {item.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-200">
                <Link
                  href="/book-a-call"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Set Up WhatsApp Commerce</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Recurring */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">
                      Ongoing Performance
                    </span>
                    <h3 className="text-xl font-bold font-heading text-slate-900">
                      Recurring Management Services
                    </h3>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-bold">
                    Retainer
                  </span>
                </div>

                <div className="space-y-3">
                  {service.recurringServices.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>{item.title}:</strong> {item.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <Link
                  href="/book-a-call"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Manage My WhatsApp Growth</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. WHAT'S INCLUDED / DELIVERABLES */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Scope & Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            What’s Included in Our {service.title} Sprint
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.whatsIncluded.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm flex items-start gap-4 hover:border-blue-300 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. EXECUTION ROADMAP */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Operational Roadmap
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            How We Execute This System
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.process.map((step) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2 font-heading">
                  Stage 0{step.step}
                </span>
                <h4 className="font-heading font-bold text-base text-slate-900 mb-2">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. HIGH-INTENT ACQUISITION ARCHITECTURE */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-850 text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-navy-800 shadow-xl relative overflow-hidden space-y-8">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-[11px] font-bold uppercase tracking-wider font-heading">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Architecture & Workflow</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
            Built for High-Intent Customer Acquisition
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Leadosia connects acquisition, qualification, conversation and conversion into one measurable growth system — built around the way your business actually sells.
          </p>
        </div>

        {/* 7-Stage Visual Pipeline Flow */}
        <div className="relative pt-2">
          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3 font-heading">
            End-to-End Acquisition Pipeline:
          </div>

          {/* Desktop/Tablet Horizontal Pipeline */}
          <div className="hidden md:grid md:grid-cols-7 gap-2 items-center">
            {[
              { step: '01', title: 'PAID TRAFFIC', desc: 'Search & Social' },
              { step: '02', title: 'LANDING EXP.', desc: 'High-Speed Web' },
              { step: '03', title: 'LEAD CAPTURE', desc: 'Intent Form' },
              { step: '04', title: '0–100 QUAL.', desc: 'Algorithmic Score' },
              { step: '05', title: 'LEAD INTEL.', desc: 'Profile Dossier' },
              { step: '06', title: 'WHATSAPP / CALL', desc: 'Instant Routing' },
              { step: '07', title: 'SALES FOLLOW-UP', desc: 'Closed Booking' },
            ].map((node, i, arr) => (
              <div key={i} className="relative group">
                <div className="p-3 rounded-2xl bg-navy-900/90 border border-navy-700 hover:border-blue-400/80 transition-all flex flex-col justify-between min-h-[92px]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold font-mono text-blue-400">{node.step}</span>
                    {i < arr.length - 1 && (
                      <span className="text-navy-500 font-bold text-xs select-none">→</span>
                    )}
                  </div>
                  <div>
                    <div className="text-[11px] font-bold font-heading text-white leading-tight">
                      {node.title}
                    </div>
                    <div className="text-[9px] text-slate-400 mt-0.5 leading-snug">{node.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Vertical Flow */}
          <div className="md:hidden space-y-2">
            {[
              { step: '01', title: 'PAID TRAFFIC', desc: 'Targeted Search & Social Campaigns' },
              { step: '02', title: 'LANDING EXPERIENCE', desc: 'High-Speed Conversion Funnel' },
              { step: '03', title: 'LEAD CAPTURE', desc: 'Multi-Step Parameter Capture' },
              { step: '04', title: '0–100 QUALIFICATION', desc: 'Algorithmic Intent Evaluation' },
              { step: '05', title: 'LEAD INTELLIGENCE', desc: 'Enriched Buyer Profile Dossier' },
              { step: '06', title: 'WHATSAPP / CALL', desc: 'Instant Routing & Automated Confirmation' },
              { step: '07', title: 'SALES FOLLOW-UP', desc: 'Direct Handoff & Closed-Loop Sync' },
            ].map((node, i, arr) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center text-[10px] font-mono font-bold flex-shrink-0">
                  {node.step}
                </div>
                <div className="flex-1 p-2.5 rounded-xl bg-navy-900/90 border border-navy-700/80">
                  <div className="text-xs font-bold font-heading text-white">{node.title}</div>
                  <div className="text-[10px] text-slate-400">{node.desc}</div>
                </div>
                {i < arr.length - 1 && (
                  <span className="text-navy-600 text-xs font-bold select-none">↓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Capability-Based Architectural Points */}
        <div className="pt-4 border-t border-navy-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Intent-Focused Acquisition', desc: 'Targeted campaigns structured around active commercial intent and verified buyer demand.' },
              { title: 'Dynamic Lead Qualification', desc: 'Multi-step interactive screening that filters out casual tyre-kickers before sales hand-off.' },
              { title: 'Budget & Requirement Capture', desc: 'Explicit capture of purchasing power, project timelines, and operational requirements.' },
              { title: '0–100 Lead Scoring', desc: 'Server-side evaluation assessing criteria fit, location radius, and commercial readiness.' },
              { title: 'WhatsApp / Call Conversion', desc: 'Automated instant notifications and conversational routing for sub-60-second speed-to-lead.' },
              { title: 'Sales-Ready Delivery & Attribution', desc: 'Full profile dossiers delivered straight to your sales floor with closed-loop attribution.' },
            ].map((cap, i) => (
              <div key={i} className="flex items-start gap-3 p-3.5 rounded-2xl bg-navy-900/60 border border-navy-800/80">
                <div className="w-5 h-5 rounded-md bg-blue-600/20 text-blue-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xs text-white">{cap.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section className="space-y-6 max-w-3xl mx-auto">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Common Inquiries
          </span>
          <h2 className="text-2xl font-bold font-heading text-navy-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft-sm"
            >
              <h4 className="font-heading font-bold text-sm text-slate-900 mb-2">
                {faq.question}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. DYNAMIC INTAKE FORM */}
      <section id="intake" className="max-w-2xl mx-auto pt-4">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Instant Intake
          </span>
          <h3 className="text-2xl font-bold font-heading text-navy-900">
            Request Your {service.title} Strategy Blueprint
          </h3>
          <p className="text-slate-500 text-xs mt-1">
            Submit your parameters to receive a customized customer acquisition blueprint.
          </p>
        </div>
        <DynamicLeadForm sourceLabel={`Service Page: ${service.title}`} />
      </section>
    </div>
  );
}
