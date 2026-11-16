'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import BrandLogo from './BrandLogo';
import {
  Mail,
  ArrowRight,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  ShieldCheck,
  Building2,
  Stethoscope,
  Lock,
  Scale,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setStatus('loading');
    try {
      await DataService.createSubscriber(email, 'Website Footer');
      fireSubmissionConfetti();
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-navy-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="full" theme="dark" size="lg" />
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Two-sided verified lead-generation and matchmaking marketplace. We connect structured, verified demand with aligned supply across real estate, fertility healthcare, and specialized services.
            </p>

            <div className="space-y-2 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Headquarters: Kolkata, West Bengal, India</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href="tel:+919051707811" className="hover:text-white transition-colors">
                    Marketplace Desk: +91 90517 07811
                  </a>
                  <a href="tel:+918250341835" className="hover:text-white transition-colors text-slate-400 text-[11px] mt-0.5">
                    Alternative Desk: +91 82503 41835
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:leadosia5@gmail.com" className="hover:text-white transition-colors">
                  Contact: leadosia5@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-4 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              Real Estate
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/real-estate" className="hover:text-white transition-colors">
                  Real Estate Hub
                </Link>
              </li>
              <li>
                <Link href="/real-estate/buy" className="hover:text-white transition-colors">
                  Buy Resale Property
                </Link>
              </li>
              <li>
                <Link href="/real-estate/properties" className="hover:text-white transition-colors">
                  Browse Properties
                </Link>
              </li>
              <li>
                <Link href="/real-estate/sell" className="hover:text-white transition-colors">
                  Sell Your Property
                </Link>
              </li>
              <li>
                <Link href="/real-estate/projects" className="hover:text-white transition-colors">
                  New Builder Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* IVF & Fertility Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-4 flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
              IVF &amp; Fertility
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/ivf" className="hover:text-white transition-colors">
                  Fertility Hub
                </Link>
              </li>
              <li>
                <Link href="/ivf/find-provider" className="hover:text-white transition-colors">
                  Find a Provider
                </Link>
              </li>
              <li>
                <Link href="/ivf/providers" className="hover:text-white transition-colors">
                  Clinic Directory
                </Link>
              </li>
              <li>
                <Link href="/ivf#how-it-works" className="hover:text-white transition-colors">
                  How IVF Matching Works
                </Link>
              </li>
              <li>
                <Link href="/partners/ivf" className="hover:text-white transition-colors">
                  Partner as a Clinic
                </Link>
              </li>
            </ul>
          </div>

          {/* For Partners Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              For Partners
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/partners" className="hover:text-white transition-colors">
                  Partner Overview
                </Link>
              </li>
              <li>
                <Link href="/partners/builders" className="hover:text-white transition-colors">
                  Builders &amp; Developers
                </Link>
              </li>
              <li>
                <Link href="/partners/ivf" className="hover:text-white transition-colors">
                  IVF Clinics &amp; Hospitals
                </Link>
              </li>
              <li>
                <Link href="/real-estate/sell" className="hover:text-white transition-colors">
                  Sell With Leadosia
                </Link>
              </li>
              <li>
                <Link href="/get-started" className="hover:text-white transition-colors">
                  Join Partner Network
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Newsletter Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-2">
              Updates &amp; Insights
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Quarterly reports on verified transaction velocity and marketplace matchmaking trends.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3 py-2 text-xs bg-navy-900 border border-navy-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-2 px-3 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors flex items-center justify-center gap-1 btn-interactive btn-gleam"
              >
                <span>{status === 'loading' ? 'Joining...' : status === 'success' ? 'Joined!' : 'Subscribe'}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </form>
          </div>
        </div>

        {/* Safety & Legal Disclaimers Banner */}
        <div className="py-6 border-b border-navy-800/80 text-[11px] text-slate-400 space-y-2 leading-relaxed">
          <div className="flex items-start gap-2">
            <Scale className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Healthcare Advisory:</strong> Leadosia helps people discover and connect with verified providers based on logistical preferences. Leadosia does not provide medical diagnosis, treatment advice, or pregnancy success predictions. Final treatment suitability and medical decisions are determined solely by treating healthcare professionals.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <Lock className="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Commercial Terms &amp; Privacy:</strong> Leadosia operates as an intermediary matchmaking platform. Submission of buyer requirements, property intake, or clinic interest initiates administrative verification. Exclusive brokerage or commercial engagement is governed by separate, mutually executed agreements.
            </span>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Leadosia. All rights reserved. Registered in India.
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/login" className="hover:text-blue-400 font-semibold transition-colors">
              Sign In
            </Link>
            <Link href="/signup" className="hover:text-blue-400 font-semibold transition-colors">
              Create Account
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
              Disclaimer
            </Link>
            <Link href="/cookie-policy" className="hover:text-slate-300 transition-colors">
              Cookie Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
