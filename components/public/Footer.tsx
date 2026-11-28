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
  Facebook,
  ShieldCheck,
  Building2,
  Lock,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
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

  // Only render social links that have a non-empty URL
  const activeSocialLinks = siteConfig.socialLinks.filter((s) => s.url && s.url.trim() !== '');

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'linkedin':
        return <Linkedin className="w-3.5 h-3.5" />;
      case 'twitter':
        return <Twitter className="w-3.5 h-3.5" />;
      case 'instagram':
        return <Instagram className="w-3.5 h-3.5" />;
      case 'facebook':
        return <Facebook className="w-3.5 h-3.5" />;
      default:
        return <ArrowRight className="w-3.5 h-3.5" />;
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
              Kolkata resale property matchmaking network. We connect genuine flat buyers with confirmed property owners and verified broker partners with zero unsolicited spam.
            </p>

            <div className="space-y-2 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Headquarters: {siteConfig.contact.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <a href={`tel:+${siteConfig.contact.primaryPhone}`} className="hover:text-white transition-colors">
                    Property Desk: {siteConfig.contact.primaryPhoneDisplay}
                  </a>
                  <a href={`tel:+${siteConfig.contact.secondaryPhone}`} className="hover:text-white transition-colors text-slate-400 text-[11px] mt-0.5">
                    Alternative: {siteConfig.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white transition-colors">
                  Contact: {siteConfig.contact.email}
                </a>
              </div>
            </div>

            {/* Social Links from Central Config Only */}
            {activeSocialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-2">
                {activeSocialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-colors"
                    aria-label={social.label}
                  >
                    {getSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Resale Property Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-4 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-400" />
              Resale Flats Kolkata
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/real-estate/buy" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Find a Resale Flat</span>
                </Link>
              </li>
              <li>
                <Link href="/real-estate/sell" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Sell Your Property (Free Valuation)</span>
                </Link>
              </li>
              <li>
                <Link href="/real-estate/properties" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Browse Active Listings</span>
                </Link>
              </li>
              <li>
                <Link href="/real-estate/buy?purpose=nri" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>NRI &amp; Interstate Home Buyers</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Broker Partners Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              Brokers &amp; Promoters
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/partners" className="hover:text-white transition-colors">
                  Broker Partnership Network
                </Link>
              </li>
              <li>
                <Link href="/partners#benefits" className="hover:text-white transition-colors">
                  Zero Listing Fees Model
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-white transition-colors">
                  Create Partner Account
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Property Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-heading mb-4">
              Company &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Leadoosia
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>

            {/* Newsletter Subscription */}
            <div className="pt-4 mt-4 border-t border-navy-800/80">
              <span className="text-[11px] font-semibold text-slate-300 block mb-1.5">
                Kolkata Property Updates
              </span>
              <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address..."
                  className="w-full px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shrink-0 transition-colors"
                >
                  {status === 'success' ? 'Joined!' : 'Join'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {siteConfig.legalEntity}. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>{siteConfig.companyRegistration.registrationLine}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
