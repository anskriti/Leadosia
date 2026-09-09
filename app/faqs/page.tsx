'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, PhoneCall, HelpCircle, ArrowRight } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCategory {
  category: string;
  items: FaqItem[];
}

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<string | null>('cat0-item0');

  const faqData: FaqCategory[] = [
    {
      category: '1. Strategy & Performance Economics',
      items: [
        {
          q: 'How does Leadoosia differ from a traditional digital marketing agency?',
          a: 'Traditional agencies measure vanity metrics: impressions, clicks, and raw form submissions, leaving your sales team to sift through fake phone numbers and students. Leadoosia operates as a customer acquisition platform with proprietary 0–100 algorithmic lead scoring, custom Next.js conversion funnels, and closed-loop offline conversion postbacks that align directly with signed deals.',
        },
        {
          q: 'What minimum ad spend budget is needed to partner with Leadoosia?',
          a: 'We typically recommend a minimum monthly ad spend of $3,000 to $5,000 (or ₹2.5L to ₹5L) across Google, Meta, or LinkedIn. This budget is necessary to provide the machine learning algorithms with sufficient conversion density to optimize targeting effectively.',
        },
        {
          q: 'How fast can we launch campaigns and start receiving qualified opportunities?',
          a: 'Following our initial Phase 01 discovery and architecture sprint, your custom landing pages, creative assets, tracking postbacks, and qualification rules are live and taking traffic by day 14.',
        },
      ],
    },
    {
      category: '2. Algorithmic Lead Scoring & Qualification',
      items: [
        {
          q: 'How does the 0–100 Lead Scoring Engine work?',
          a: 'When a prospect completes a multi-step form, our server-side engine evaluates their parameters against your explicit criteria: Budget Match (+25 pts), Geographic Catchment (+20 pts), Purchase Timeline (+20 pts), Requirement Precision (+15 pts), and Verified Contact Details (+20 pts). Only leads that score 60+ (High Intent) or 80+ (Very High Intent) are routed to your sales reps.',
        },
        {
          q: 'Can our sales team give feedback if a lead turns out to be unqualified?',
          a: 'Yes! Every client receives access to our Client Opportunity Portal where your team can flag any lead as "Not Relevant", "Duplicate", or "Wrong Requirement" with 1 click. This feedback immediately recalibrates the scoring weights in our intelligence engine.',
        },
        {
          q: 'What is your policy on fake phone numbers or invalid inquiries?',
          a: 'We enforce automated mobile format checks, disposable email blocks, and OTP verification where applicable. In the rare event an invalid contact slips through, our Zero-Junk SLA credits your account immediately.',
        },
      ],
    },
    {
      category: '3. Integrations, Attribution & Technology',
      items: [
        {
          q: 'Do you integrate with our internal CRM?',
          a: 'Yes. We provide native integrations and webhook routing into HubSpot, Salesforce, Zoho CRM, LeadSquared, Pipedrive, Google Sheets, or our built-in Firebase CRM. Leads are delivered within 60 seconds of submission.',
        },
        {
          q: 'How do you overcome iOS 14+ tracking signal loss?',
          a: 'We implement server-to-server Meta Conversions API (CAPI) and Google Offline Conversion Tracking directly on our Next.js and Firebase backend. This bypasses client-side ad-blockers and guarantees 95%+ event match quality.',
        },
        {
          q: 'Can leads book directly into our sales calendar?',
          a: 'Yes. Our funnels can include an interactive calendar picker that allows qualified buyers to book a site visit or consultation slot immediately, sending automated WhatsApp and email reminders to maximize attendance.',
        },
      ],
    },
  ];

  const toggleAccordion = (id: string) => {
    setOpenIndex((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Knowledge Base
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          Everything you need to know about our customer acquisition architecture, 0–100 lead scoring, technology stack, and partnership models.
        </p>
      </div>

      {/* FAQ Categories */}
      <div className="space-y-10">
        {faqData.map((cat, catIdx) => (
          <div key={catIdx} className="space-y-4">
            <h2 className="text-xl font-bold font-heading text-navy-900 border-b border-slate-200 pb-2">
              {cat.category}
            </h2>

            <div className="space-y-3">
              {cat.items.map((item, itemIdx) => {
                const id = `cat${catIdx}-item${itemIdx}`;
                const isOpen = openIndex === id;
                return (
                  <div
                    key={itemIdx}
                    className="bg-white rounded-2xl border border-slate-200 shadow-soft-sm overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => toggleAccordion(id)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                          isOpen ? 'rotate-180 text-blue-600' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Bottom */}
      <div className="rounded-3xl bg-navy-950 text-white p-8 md:p-12 text-center border border-navy-800 space-y-4">
        <h3 className="text-2xl font-bold font-heading text-white">
          Still Have Questions About Your Specific Funnel?
        </h3>
        <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto">
          Book a quick 20-minute Q&A call with a senior growth architect.
        </p>
        <div className="pt-2">
          <Link
            href="/book-a-call"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Book a Strategy Call</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
