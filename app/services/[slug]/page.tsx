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
  if (!service) return { title: 'Service Not Found | Leadoosia' };

  return {
    title: `${service.title} | Leadoosia Performance Agency`,
    description: service.subheadline,
  };
}

export default function ServiceSubPage({ params }: ServicePageProps) {
  const service = servicesData[params.slug];
  if (!service) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
      {/* 1. HERO */}
      <section className="text-center max-w-4xl mx-auto pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Capability Overview</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          {service.headline}
        </h1>

        <p className="mt-4 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          {service.subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/book-a-call"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 text-white font-bold text-xs shadow-md hover:shadow-glow-blue transition-all flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Schedule Strategy Call</span>
          </Link>
          <a
            href="#intake"
            className="px-6 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-semibold text-xs hover:bg-slate-50 transition-colors"
          >
            Request Channel Proposal
          </a>
        </div>
      </section>

      {/* 2. EXPECTED KPIS BAND */}
      <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading">
            Target Metrics & Outcomes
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

      {/* 3. WHAT'S INCLUDED (KEY DELIVERABLES) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Full Scope
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            What’s Included in Our {service.title} Sprint
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.whatsIncluded.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft-sm flex items-start gap-4"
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

      {/* 4. CHANNEL PROCESS (STEP-BY-STEP) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Operational Roadmap
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            How We Execute This Channel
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

      {/* 5. RELEVANT CASE STUDY SNIPPET */}
      <section className="rounded-3xl bg-navy-950 text-white p-8 md:p-10 border border-navy-800">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2 block font-heading">
            Proven Commercial Impact
          </span>
          <h3 className="text-2xl font-bold font-heading text-white mb-2">
            Case Study: {service.caseSnippet.client}
          </h3>
          <div className="text-xl font-bold font-heading text-blue-400 mb-3">
            Result: {service.caseSnippet.result}
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {service.caseSnippet.detail}
          </p>
          <div className="mt-6">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300"
            >
              <span>Explore full client case study breakdown</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="space-y-6 max-w-3xl mx-auto">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Common Questions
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

      {/* 7. DYNAMIC INTAKE FORM */}
      <section id="intake" className="max-w-2xl mx-auto pt-6">
        <div className="text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Instant Intake
          </span>
          <h3 className="text-2xl font-bold font-heading text-navy-900">
            Request Your {service.title} Strategy Blueprint
          </h3>
        </div>
        <DynamicLeadForm sourceLabel={`Service Page: ${service.title}`} />
      </section>
    </div>
  );
}
