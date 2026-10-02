import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  TrendingUp,
  Users,
  Target,
  Sparkles,
  PhoneCall,
  CheckCircle2,
} from 'lucide-react';

export const metadata = {
  title: 'About leadosia — Lead Today. Grow Tomorrow. | Performance Agency',
  description: 'Learn about the mission, engineering principles, and senior growth architects behind leadosia.',
};

export default function AboutPage() {
  const values = [
    {
      title: 'Commercial Outcomes Over Vanity Clicks',
      desc: 'We never celebrate cheap clicks, impressions, or raw form volume. We only celebrate verified sales calls, site visits, and signed client revenue.',
    },
    {
      title: 'Algorithmic Truth & Zero Guesswork',
      desc: 'Our 0–100 intent scoring engine evaluates real parameters — verified budget, location radius, and purchase timeline — before leads ever reach your sales floor.',
    },
    {
      title: 'Engineering Rigor & Speed',
      desc: 'We build custom, sub-second Next.js conversion funnels and server-side tracking pipelines rather than relying on bloated, slow legacy templates.',
    },
    {
      title: 'Radical Transparency',
      desc: 'Partners receive access to our live Client Opportunity Portal with transparent lead scores, attribution records, and feedback loops.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Header */}
      <div className="space-y-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
            About leadosia
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
            "Lead Today. Grow Tomorrow."
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
            We founded leadosia because the performance marketing industry is broken. Traditional agencies flood sales floors with low-intent, fake-number leads, while blaming your sales reps when deals don't close.
          </p>
        </div>

        {/* Office Meeting Showcase */}
        <div className="relative max-w-5xl mx-auto overflow-hidden rounded-3xl border border-slate-200 shadow-soft-xl bg-slate-900">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/about-meeting.jpg"
              alt="Leadoosia executive team strategizing high-intent growth pipeline and conversion metrics in boardroom"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </div>
      </div>

      {/* Mission & Story */}
      <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-soft-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-heading">
            Our Mission
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            Bridging The Gap Between Ad Spend & Signed Deals
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Every business leader knows the pain: traditional digital marketing dashboards show high click counts or raw form submissions, but when you walk onto the sales floor, your team is demoralized from calling people who never answered or claimed they clicked by mistake.
          </p>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            At leadosia, we reimagined customer acquisition as a connected system:
            <br />
            <strong>Traffic → Customer → Lead → Qualification → Intelligence → Client → Outcome</strong>.
          </p>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            By embedding algorithmic 0–100 lead scoring directly into our Next.js and Firebase architecture, we filter out tyre-kickers before your sales reps ever dial.
          </p>
        </div>

        <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <div>
              <div className="text-xs font-bold text-slate-900">Enterprise Data Sovereignty</div>
              <div className="text-[11px] text-slate-500">First-party data pipelines with full privacy compliance.</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <div>
              <div className="text-xs font-bold text-slate-900">Engineering-Led Acquisition</div>
              <div className="text-[11px] text-slate-500">Custom CAPI tracking, Next.js conversion funnels, and sub-second speed.</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <div>
              <div className="text-xs font-bold text-slate-900">Outcome-Aligned Partnerships</div>
              <div className="text-[11px] text-slate-500">Commercial engagement models tied directly to revenue.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Guiding Principles
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            How We Operate
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((val, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-7 border border-slate-200 shadow-soft-sm"
            >
              <h3 className="font-heading font-bold text-base text-slate-900 mb-2">
                {val.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Bottom */}
      <div className="rounded-3xl bg-navy-950 text-white p-10 md:p-14 text-center border border-navy-800">
        <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-2">
          Partner With Results-Driven Growth Architects
        </h3>
        <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
          Eliminate marketing guesswork and start scaling qualified customer pipeline today.
        </p>
        <Link
          href="/book-a-call"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Book a Strategy Call</span>
        </Link>
      </div>
    </div>
  );
}
