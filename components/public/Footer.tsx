'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import BrandLogo from './BrandLogo';
import {
  TrendingUp,
  Mail,
  ArrowRight,
  CheckCircle,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  ShieldCheck,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setStatus('loading');
    try {
      await DataService.createSubscriber(email, 'Website Footer');
      setStatus('success');
      setEmail('');
    } catch (err) {
      console.error('Newsletter subscription error', err);
      setStatus('idle');
    }
  };

  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800 relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-blue-600/10 blur-3xl pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-navy-800/80">
          {/* Brand Col */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-4">
              <BrandLogo variant="full" theme="dark" size="lg" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Lead Today. Grow Tomorrow. We build performance-driven customer acquisition systems and closed-loop lead qualification infrastructure for high-growth businesses.
            </p>

            <div className="space-y-2 text-xs text-slate-400 mb-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Office: Kolkata, West Bengal, India</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+919051707811" className="hover:text-white transition-colors">
                    Direct Inquiries: +91 90517 07811
                  </a>
                  <a href="tel:+918250341835" className="hover:text-white transition-colors text-slate-400 text-[11px] mt-0.5">
                    Alternative Line: +91 82503 41835
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:leadosia5@gmail.com" className="hover:text-white transition-colors">
                  Email: leadosia5@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services Col */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4 font-heading">
              Capabilities & Channels
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/services/performance-marketing" className="hover:text-blue-400 transition-colors">
                  Performance Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/google-ads" className="hover:text-blue-400 transition-colors">
                  Google Ads (Search & PMax)
                </Link>
              </li>
              <li>
                <Link href="/services/meta-ads" className="hover:text-blue-400 transition-colors">
                  Meta Ads (FB & Instagram)
                </Link>
              </li>
              <li>
                <Link href="/services/linkedin-ads" className="hover:text-blue-400 transition-colors">
                  LinkedIn Ads (B2B ABM)
                </Link>
              </li>
              <li>
                <Link href="/services/youtube-ads" className="hover:text-blue-400 transition-colors">
                  YouTube Video Ads
                </Link>
              </li>
              <li>
                <Link href="/services/performance-creative" className="hover:text-blue-400 transition-colors">
                  Performance Creative
                </Link>
              </li>
              <li>
                <Link href="/services/cro" className="hover:text-blue-400 transition-colors">
                  Landing Pages & CRO
                </Link>
              </li>
              <li>
                <Link href="/services/lead-generation" className="hover:text-blue-400 transition-colors">
                  Lead Scoring Engine
                </Link>
              </li>
              <li>
                <Link href="/services/marketing-automation" className="hover:text-blue-400 transition-colors">
                  Marketing Automation & CRM
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries & Resources Col */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4 font-heading">
              Industries & Insights
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 mb-6">
              <li>
                <Link href="/industries/real-estate" className="hover:text-blue-400 transition-colors">
                  Real Estate Developers
                </Link>
              </li>
              <li>
                <Link href="/industries/healthcare" className="hover:text-blue-400 transition-colors">
                  Healthcare & Clinics
                </Link>
              </li>
              <li>
                <Link href="/industries/b2b" className="hover:text-blue-400 transition-colors">
                  B2B & Enterprise
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-blue-400 transition-colors">
                  Results & Metrics
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-blue-400 transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/growth-audit" className="hover:text-blue-400 text-blue-300 font-semibold transition-colors">
                  Growth Audit
                </Link>
              </li>
            </ul>

            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3 font-heading">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-blue-400 transition-colors">
                  Our Methodology
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-blue-400 transition-colors">
                  Engagement Models
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-blue-400 transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA Col */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4 font-heading">
              Growth Newsletter
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Get our weekly breakdown of high-converting ad angles, algorithmic updates, and CRO teardowns.
            </p>

            {status === 'success' ? (
              <div className="p-3 rounded-xl bg-green-950/80 border border-green-700/60 text-green-300 text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-brand-success flex-shrink-0" />
                <span>You're subscribed to leadosia Growth Briefs!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter corporate email..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-navy-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs text-white transition-all shadow-sm flex items-center justify-center gap-1.5"
                >
                  {status === 'loading' ? 'Subscribing...' : 'Subscribe to Briefings'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div className="mt-6 pt-6 border-t border-navy-800 flex items-center gap-2 text-slate-500 text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Enterprise-Grade Privacy & Zero-Spam Guarantee</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} leadosia Performance Agency. All rights reserved. &quot;Lead Today. Grow Tomorrow.&quot;
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-slate-300 transition-colors">
              Cookie Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
