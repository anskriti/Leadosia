'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';
import { featureFlags } from '@/config/featureFlags';

export default function BusinessContactPage() {
  // Feature flag check: B2B services hidden
  if (!featureFlags.b2b) {
    notFound();
  }

  const [activeTab, setActiveTab] = useState<'general' | 'business'>('business');
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState<'real-estate' | 'healthcare' | 'b2b' | 'other'>('real-estate');
  const [location, setLocation] = useState('');
  const [monthlyBudget, setMonthlyBudget] = useState('₹2.5L - ₹5L / mo ($3k - $6k)');
  const [expectedVolume, setExpectedVolume] = useState('50 - 150 qualified leads/mo');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Performance Marketing', 'Lead Scoring Engine']);
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !email || !phone) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await DataService.createLead({
        name: contactName,
        email,
        phone,
        company: companyName,
        industry,
        industryData: {
          monthlyBudget,
          expectedVolume,
          selectedServices,
          mode: activeTab,
        },
        budget: monthlyBudget,
        location,
        notes: message || `Client inquiry via Contact / Get a Quote (${activeTab})`,
        leadType: activeTab === 'business' ? 'business-enquiry' : 'general',
        source: `Contact Page (${activeTab.toUpperCase()})`,
        landingPage: '/business/contact',
      });

      fireSubmissionConfetti();
      setIsSuccess(true);
    } catch (err: any) {
      console.error('Contact submission error', err);
      setSubmitError(err?.message || 'Submission failed. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2 font-heading">
          Get in Touch
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Let’s Discuss Your Customer Pipeline
        </h1>
        <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          Whether you want to partner for performance acquisition, request a proposal, or have general questions, our team responds promptly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm space-y-6">
            <h3 className="text-xl font-bold font-heading text-slate-900">
              Direct Contact Channels
            </h3>
            <div className="space-y-4 text-xs sm:text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Phone / WhatsApp</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <a href="tel:+919051707811" className="text-slate-900 font-semibold hover:text-blue-600 transition-colors">
                      +91 90517 07811
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Email Inquiries</div>
                  <div className="mt-0.5">
                    <a href="mailto:leadosia5@gmail.com" className="text-slate-900 font-semibold hover:text-blue-600 transition-colors">
                      leadosia5@gmail.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Office Location</div>
                  <div className="text-slate-900 font-semibold mt-0.5">Kolkata, West Bengal, India</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-soft-sm">
            {isSuccess ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-slate-900">
                  Message Dispatched to Team
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Thank you, {contactName}! Your enquiry has been received. Our team will review your parameters and follow up promptly.
                </p>
                <div className="pt-2">
                  <button onClick={() => setIsSuccess(false)} className="text-xs font-bold text-blue-600 hover:underline">
                    Submit another message →
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Vikramaditya Sengupta"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Corporate / Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. vikram@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Direct Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98300 55443"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Company Ltd."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Requirements / Objectives
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you are trying to achieve..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
                    <span className="font-semibold">{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:opacity-95 text-white font-heading font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? 'Dispatching...' : <><span>Submit Proposal Request</span><ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
