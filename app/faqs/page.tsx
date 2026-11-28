'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, PhoneCall, HelpCircle, ArrowRight, ShieldCheck, Home, Key, Handshake } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCategory {
  category: string;
  icon: React.ElementType;
  items: FaqItem[];
}

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<string | null>('cat0-item0');

  const faqData: FaqCategory[] = [
    {
      category: '1. For Property Buyers',
      icon: Home,
      items: [
        {
          q: 'How does Leadoosia help me find a resale flat in Kolkata?',
          a: 'We match you with genuine resale inventory across Kolkata neighborhoods based on your preferred localities, budget, and BHK layout. We verify seller details and help coordinate document checklists before scheduling visits so you do not waste time on unavailable properties.',
        },
        {
          q: 'Do you charge buyers an upfront registration or search fee?',
          a: 'No. Submitting your buying criteria and browsing listings on Leadoosia is completely free of charge. Any brokerage or success commission is governed by transparent, agreed terms only when a purchase is finalized.',
        },
        {
          q: 'Can NRIs or people living outside West Bengal buy through Leadoosia?',
          a: "Yes. A significant number of our clients are NRIs or families living in other Indian cities purchasing property in Kolkata for their children's education, family home, retirement, or long-term investment. We assist with coordinated visits, video walkthroughs, and document coordination with local representatives.",
        },
        {
          q: 'Will my phone number be shared with random brokers or marketing lists?',
          a: 'No. Your phone number is kept private and is never distributed to open broker directories or marketing call centers. We discuss matched properties with you first, and only facilitate an introduction when you approve.',
        },
      ],
    },
    {
      category: '2. For Resale Property Owners & Sellers',
      icon: Key,
      items: [
        {
          q: 'How do I list my Kolkata flat for sale?',
          a: 'You can submit your property specifications through our Sell Property form. Our Kolkata desk will review the details, confirm availability with you, and connect you with qualified buyers looking for homes in your locality.',
        },
        {
          q: 'What property documents should I have ready for resale?',
          a: 'Basic documents typically required include the registered Sale Deed / Title Deed, Mutation Certificate / Porcha, latest property tax receipts, and building plan sanction where available. We provide document checklist guidance to help prepare your file for buyer bank loan clearances.',
        },
        {
          q: 'Is there an upfront fee to list my property on Leadoosia?',
          a: 'No. Listing your property for buyer matching is free. We operate on a success-based model where terms are agreed upfront.',
        },
      ],
    },
    {
      category: '3. For Kolkata Brokers & Promoters',
      icon: Handshake,
      items: [
        {
          q: 'How can Kolkata brokers partner with Leadoosia?',
          a: 'Brokers and local promoters can list genuine resale inventory for free through our Partners page. We bring pre-screened buyers with verified budgets and coordinate visits. Revenue share applies only when a transaction successfully closes, backed by clear written co-broking terms.',
        },
        {
          q: 'Which localities in Kolkata does Leadoosia focus on?',
          a: 'We cover prime residential markets across Kolkata, including South Kolkata (Ballygunge, Alipore, Gariahat, Jadavpur, Tollygunge), Rajarhat & New Town, the EM Bypass corridor, Salt Lake, North Kolkata, and central areas.',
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
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block font-heading">
          Help &amp; Information
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Common questions about finding, listing, and purchasing resale flats in Kolkata with Leadoosia.
        </p>
      </div>

      {/* FAQ Categories */}
      <div className="space-y-10">
        {faqData.map((cat, catIdx) => {
          const Icon = cat.icon;
          return (
            <div key={catIdx} className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-200 pb-2.5">
                <Icon className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg sm:text-xl font-bold font-heading text-slate-900">
                  {cat.category}
                </h2>
              </div>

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
          );
        })}
      </div>

      {/* CTA Bottom */}
      <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 text-center shadow-soft-md space-y-4">
        <h3 className="text-2xl font-bold font-heading text-white">
          Have Questions About a Property in Kolkata?
        </h3>
        <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto">
          Reach out to our Kolkata property desk directly on phone or WhatsApp.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-soft-xs transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Contact Support Desk</span>
          </Link>
        </div>
      </div>
    </div>
  );
}