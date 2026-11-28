import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  CalendarCheck,
  Building2,
  Users,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
} from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata = {
  title: 'About Leadoosia | Kolkata Resale Property Matching',
  description:
    'Learn about Leadoosia, our mission to bring transparency to Kolkata resale property, our founding team, and our verification standards.',
};

export default function AboutPage() {
  const values = [
    {
      title: 'Confirmed Availability',
      desc: 'We check every flat with the owner or broker before sharing details with buyers. No stale listings or ghost properties.',
      icon: CalendarCheck,
    },
    {
      title: 'Private Buyer Protection',
      desc: 'Your phone number is confidential. We discuss matches with you first before any connection is authorized.',
      icon: Lock,
    },
    {
      title: 'On-Ground Kolkata Presence',
      desc: 'Our operations team is physically based in Kolkata, coordinating site visits, document reviews, and closing support.',
      icon: MapPin,
    },
    {
      title: 'Broker Success Partnership',
      desc: 'Brokers list for free with zero listing fees. A modest share is payable only when a deal successfully closes.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Header */}
      <div className="space-y-6 text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          About Leadoosia
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Resale Flats in Kolkata, Confirmed and Checked
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We founded Leadoosia to solve the single most frustrating problem in Kolkata real estate: endless unverified listings, fake availability, and relentless broker spam. We bring transparency, confirmed inventory, and privacy back to the home buying journey.
        </p>
      </div>

      {/* Mission & Story Card */}
      <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-soft-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-heading">
            Our Purpose
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            Real Flats. Real Owners. Zero Noise.
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Finding a home in Kolkata whether in Salt Lake, Newtown, Ballygunge, or Garia should be an exciting milestone, not a stressful ordeal of cold calls. Most open portals re-publish outdated listings where the flat was sold months ago.
          </p>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            At Leadoosia, we operate a verified matchmaking model. We capture your exact budget, preferred localities, and BHK preferences. Then, our Kolkata desk matches you directly with confirmed sellers and vetted broker partners who have signed agreements with us.
          </p>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold text-slate-800">
            Your phone number stays private until you personally approve a connection.
          </p>
        </div>

        <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <h4 className="text-sm font-bold text-slate-900 font-heading">
            Our Commitments to You:
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>We never sell or distribute buyer phone numbers to open telemarketers.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Every listing shows when its availability was last confirmed.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>We assist buyers from physical site visits through legal document review.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Brokers list for free; payment is tied exclusively to closed deals.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Values Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1 font-heading">
            Our Principles
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy-900">
            How We Deliver Trust Every Day
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs hover:border-blue-300 transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <v.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-heading text-slate-900">{v.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          FOUNDERS PLACEHOLDERS SECTION
          (Clearly marked for team photos, names, roles, and bio)
         ========================================================================= */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block font-heading">
            Leadership &amp; Operations
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-navy-900">
            Founding Team
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Founded by on-ground property operators and technology engineers dedicated to transparent matchmaking.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.founders.map((founder, idx) => (
            <div
              key={founder.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                {/* Photo Placeholder Slot */}
                <div className="relative aspect-square w-full rounded-2xl bg-slate-100 border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 p-4 text-center overflow-hidden">
                  <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 mb-2 font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">Founder Photo Placeholder</span>
                  <span className="text-[10px] text-slate-400 mt-0.5">To be updated with real team photograph</span>
                </div>

                <div>
                  <h3 className="text-base font-bold font-heading text-slate-900">
                    {founder.name}
                  </h3>
                  <div className="text-xs font-semibold text-blue-600 mt-0.5">
                    {founder.role}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {founder.bio}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                <span>Leadoosia Operations</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Company Registration Details */}
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2 max-w-3xl mx-auto">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-heading">
          Company Registration &amp; Legal Entity
        </h4>
        <p className="text-xs text-slate-600">
          {siteConfig.companyRegistration.registrationLine}
        </p>
        <p className="text-[11px] text-slate-500">
          {siteConfig.companyRegistration.cinOrGstinPlaceholder}
        </p>
      </div>

      {/* Contact Callout */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-navy-950 to-blue-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-soft-md">
        <div className="space-y-2 text-center sm:text-left">
          <h3 className="text-xl sm:text-2xl font-bold font-heading">
            Looking for a Resale Flat in Kolkata?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Tell our desk your preferred locality and budget. We will match you with confirmed listings.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/real-estate/buy"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors flex items-center gap-2"
          >
            <span>Start Flat Intake</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-colors"
          >
            Contact Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
