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
          a: 'We connect you with available resale listings across Kolkata based on your stated locality, budget, and BHK preferences. We confirm basic availability with listing owners or representatives before connecting you, so you can explore relevant properties directly.',
        },
        {
          q: 'Are there fees for using Leadoosia as a buyer?',
          a: 'Submitting your buying criteria and browsing listings on Leadoosia is free. Brokerage terms are agreed directly with the broker handling the property and explained before you proceed.',
        },
        {
          q: 'Can NRIs or people living outside West Bengal enquire about properties?',
          a: 'Yes. Many buyers are based outside West Bengal or overseas. We help connect you with property representatives and can share available photos or video tours, or help coordinate visit timings with your local family members.',
        },
        {
          q: 'How is my contact information handled?',
          a: 'We treat your contact information confidentially and do not distribute numbers to open marketing call centers. We share your details with the representative handling a property only when you request an introduction.',
        },
      ],
    },
    {
      category: '2. For Resale Property Owners & Sellers',
      icon: Key,
      items: [
        {
          q: 'How do I list my Kolkata flat for sale?',
          a: 'You can share your property specifications through our Sell Property form. Our team will review the information, confirm availability with you, and present your listing to prospective buyers searching in your locality.',
        },
        {
          q: 'What property documents should I have ready for resale?',
          a: 'Typical documents required for a resale transaction in Kolkata include the registered Title Deed, Mutation Certificate, recent property tax receipts, and building plan sanction where applicable. Having these ready helps facilitate discussions with interested buyers and banks.',
        },
        {
          q: 'Is there a charge to submit my property details?',
          a: 'Submitting your property details for listing is free. Any facilitation or brokerage terms are discussed directly and agreed before introducing buyers.',
        },
      ],
    },
    {
      category: '3. For Kolkata Brokers & Promoters',
      icon: Handshake,
      items: [
        {
          q: 'How can Kolkata brokers partner with Leadoosia?',
          a: 'Brokers and property owners can register available resale inventory through our Partners page. When we have active buyers seeking properties in your micro-market, we connect with you to review inventory and discuss cooperation terms on a case-by-case basis.',
        },
        {
          q: 'Which localities in Kolkata does Leadoosia focus on?',
          a: 'We cover major residential markets across Kolkata, including South Kolkata, Rajarhat & New Town, the EM Bypass corridor, Salt Lake, North Kolkata, and Howrah.',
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