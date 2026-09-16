import React from 'react';
import Link from 'next/link';
import {
  Target,
  Search,
  Share2,
  Briefcase,
  Video,
  Palette,
  Sliders,
  CheckCircle,
  Zap,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';
import { servicesData } from '@/config/services';

const serviceIcons: Record<string, React.ElementType> = {
  'performance-marketing': Target,
  'google-ads': Search,
  'meta-ads': Share2,
  'linkedin-ads': Briefcase,
  'youtube-ads': Video,
  'performance-creative': Palette,
  cro: Sliders,
  'lead-generation': CheckCircle,
  'marketing-automation': Zap,
};

export const metadata = {
  title: 'Acquisition Services & Capabilities | leadosia',
  description: 'Explore all 9 full-funnel performance marketing capabilities across Google, Meta, LinkedIn, YouTube, CRO, and proprietary 0–100 lead scoring.',
};

export default function ServicesHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Services Hub
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Engineered for Qualified Customer Acquisition
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          We don't offer generic "social media management" or vanity impressions. Every channel we deploy is directly wired into our Lead Intelligence Engine to maximize closed commercial pipeline.
        </p>
      </div>

      {/* Grid of 9 services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.values(servicesData).map((service) => {
          const Icon = serviceIcons[service.slug] || Target;
          return (
            <div
              key={service.slug}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm hover:shadow-soft-lg hover:border-blue-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 shadow-sm">
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {service.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block font-heading">
                    Key Deliverables:
                  </span>
                  {service.whatsIncluded.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-success flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  {service.coreMetric.label}: <span className="font-bold text-blue-700">{service.coreMetric.value}</span>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors group-hover:translate-x-1 transform"
                >
                  <span>Deep Dive</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Bottom */}
      <div className="rounded-3xl bg-navy-950 text-white p-10 md:p-14 text-center border border-navy-800 relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-5 relative z-10">
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Not Sure Which Acquisition Channel to Prioritize First?
          </h3>
          <p className="text-slate-300 text-sm">
            Let our founding growth architects analyze your CAC economics and design a custom multi-touch acquisition strategy.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/book-a-call"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Strategy Session</span>
            </Link>
            <Link
              href="/growth-audit"
              className="px-6 py-3.5 rounded-xl bg-navy-900 hover:bg-navy-800 border border-navy-700 font-semibold text-xs text-slate-300 flex items-center gap-2"
            >
              <span>Take Growth Diagnostic</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
