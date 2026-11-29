'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Building2,
  User,
  ShieldCheck,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';
import { siteConfig, getWhatsAppUrl } from '@/config/site';

type ContactRole = 'Buyer' | 'Seller' | 'Broker' | 'Promoter';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<ContactRole>('Buyer');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [botField, setBotField] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-bot honeypot check
    if (botField && botField.trim().length > 0) {
      console.warn('Bot submission blocked');
      return;
    }

    if (!consent) {
      setSubmitError('Please agree to be contacted about your enquiry.');
      return;
    }

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setSubmitError('Please provide your name, phone number, and a message.');
      return;
    }

    const digitsOnly = phone.replace(/[^0-9]/g, '');
    if (digitsOnly.length < 10) {
      setSubmitError('Please enter a valid mobile number with at least 10 digits.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await DataService.createLead({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || 'not-provided@leadosia.com',
        leadType: 'general',
        source: 'Contact Page (Enquiry Form)',
        landingPage: '/contact',
        notes: `[Role: ${role}] ${message.trim()}`,
        industry: 'real-estate',
        consent: true,
        industryData: {
          userRole: role,
          submittedAt: new Date().toISOString(),
        },
      });

      fireSubmissionConfetti();
      setIsSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setConsent(false);
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setSubmitError('Unable to send message. Please check your connection or contact us directly via phone or WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const waUrl = getWhatsAppUrl("Hi Leadoosia team, I have an inquiry regarding Kolkata property.");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block font-heading">
          Get in Touch
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-navy-900 tracking-tight">
          Contact the Leadoosia Property Desk
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Whether you are searching for a resale flat, listing a property for sale, or exploring a broker partnership in Kolkata, our team is here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-soft-sm space-y-6">
            <h3 className="text-lg font-bold font-heading text-slate-900">
              Direct Contact Channels
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600">
              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Phone &amp; WhatsApp</div>
                  <div className="mt-0.5 flex flex-col gap-1">
                    <a
                      href={`tel:+${siteConfig.contact.primaryPhone}`}
                      className="text-slate-900 font-semibold hover:text-blue-600 transition-colors"
                    >
                      {siteConfig.contact.primaryPhoneDisplay}
                    </a>
                    <a
                      href={`tel:+${siteConfig.contact.secondaryPhone}`}
                      className="text-slate-700 hover:text-blue-600 transition-colors text-xs"
                    >
                      {siteConfig.contact.secondaryPhoneDisplay} (Alternative)
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Action */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">WhatsApp Chat</div>
                  <div className="mt-0.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>Click to chat on WhatsApp</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Email Address</div>
                  <div className="mt-0.5">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-slate-900 font-semibold hover:text-blue-600 transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Operating Hours</div>
                  <div className="text-slate-700 mt-0.5 text-xs">
                    {siteConfig.contact.workingHours}
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Operating City</div>
                  <div className="text-slate-900 font-semibold mt-0.5">
                    {siteConfig.contact.address}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Privacy Notice:</span> Your contact information is never shared with third-party telemarketers or external call centers.
            </div>
          </div>
        </div>

        {/* Clean Property Enquiry Form */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-soft-sm">
            {isSuccess ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-slate-900">
                  Message Sent to Leadoosia Team
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Thank you for reaching out. Our Kolkata property desk has received your note and will get back to you shortly.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="text-xs font-bold text-blue-600 hover:underline"
                  >
                    Send another message →
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-1">
                    Send an Enquiry
                  </h3>
                  <p className="text-xs text-slate-500">
                    Fill out the short form below and our team will get in touch directly.
                  </p>
                </div>

                {/* "I am a" Role Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2 font-heading">
                    I am a: <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['Buyer', 'Seller', 'Broker', 'Promoter'] as ContactRole[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all text-center ${
                          role === r
                            ? 'bg-blue-600 text-white border-blue-600 shadow-soft-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {r === 'Buyer' && 'Property Buyer'}
                        {r === 'Seller' && 'Property Owner'}
                        {r === 'Broker' && 'Broker Partner'}
                        {r === 'Promoter' && 'Promoter'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Suman Mukherjee"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98300 12345"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Email (Optional) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. suman@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    How can we help you? <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the flat you are searching for, property you want to sell, or your broker query..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Anti-bot Honeypot */}
                <input
                  type="text"
                  name="botField"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                  tabIndex={-1}
                  aria-hidden="true"
                  style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                  autoComplete="off"
                />

                {/* Consent Checkbox */}
                <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                  />
                  <span className="text-[11px] text-slate-600">
                    I agree to be contacted about my enquiry; see{' '}
                    <Link href="/privacy-policy" target="_blank" className="text-blue-600 hover:underline">
                      Privacy Policy
                    </Link>
                    . <span className="text-rose-500">*</span>
                  </span>
                </label>

                {submitError && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:from-navy-800 hover:via-blue-500 hover:to-blue-600 text-white font-heading font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    'Sending Message...'
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-slate-400 text-center">
                  We respect your privacy. No spam or unsolicited calls.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
