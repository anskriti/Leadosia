'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PhoneCall,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  UserCheck,
  Building2,
  Calendar,
  Flame,
  ArrowRight,
  PhoneForwarded,
} from 'lucide-react';

interface ActiveLeadCall {
  id: string;
  leadName: string;
  category: string;
  budget: string;
  actionText: string;
  score: number;
  timeText: string;
}

const LIVE_CALLS: ActiveLeadCall[] = [
  {
    id: 'call-1',
    leadName: 'Rajesh Mukherjee',
    category: 'Aura Luxury Penthouse',
    budget: '₹4.5 Cr Pre-Approved',
    actionText: 'Handing off direct call to Sales Rep',
    score: 96,
    timeText: 'Live Call • 0:18',
  },
  {
    id: 'call-2',
    leadName: 'Dr. Vikram Malhotra',
    category: '4 BHK Duplex Villa',
    budget: '₹6.2 Cr Self-Financed',
    actionText: 'In-person site visit hold confirmed',
    score: 94,
    timeText: 'Incoming Priority • Just now',
  },
  {
    id: 'call-3',
    leadName: 'Sanjay Chawla',
    category: 'Commercial Retail Catchment',
    budget: '₹8 Cr Portfolio Investment',
    actionText: 'Pre-qualified with verified GSTIN',
    score: 98,
    timeText: 'Verified Lead • Just now',
  },
];

export default function HeroConsultantVisual() {
  const [activeCallIndex, setActiveCallIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCallIndex((prev) => (prev + 1) % LIVE_CALLS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const currentCall = LIVE_CALLS[activeCallIndex];

  return (
    <div className="relative w-full max-w-md sm:max-w-lg mx-auto lg:max-w-none">
      {/* Ambient Pulsing Glow Halos */}
      <div className="absolute -top-6 -left-6 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

      {/* Main Image Container Card */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-soft-xl group">
        {/* The Consultant Photo */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-slate-100">
          <Image
            src="/images/property-consultant-hero.jpg"
            alt="Professional Property Consultant delivering verified high-intent customer leads and direct calls"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
          />

          {/* Subtle gradient vignette at top and bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B3D]/80 via-transparent to-black/20 pointer-events-none" />

          {/* Consultant Identity Pill (Bottom Over Image) */}
          <div className="absolute bottom-4 left-4 right-4 z-10 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 shadow-soft-md flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                <UserCheck className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 font-heading leading-tight flex items-center gap-1.5">
                  <span>Senior Property Consultant</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="text-[10px] text-blue-600 font-semibold mt-0.5">
                  Delivering 100% Pre-Screened Commercial Buyers
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>Zero Junk</span>
            </div>
          </div>
        </div>

        {/* Floating Verified Lead / Call Delivery Card (Positioned Near Hand) */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-4 sm:top-6 -right-2 sm:-right-4 z-20 w-64 sm:w-72 bg-white/95 backdrop-blur-xl border border-blue-200/90 rounded-2xl p-3.5 shadow-soft-xl"
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
              </div>
              <span className="text-[11px] font-bold text-slate-900 font-heading">
                Direct Buyer Call
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
              {currentCall.timeText}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCall.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-xs font-bold text-slate-900 leading-tight">
                {currentCall.leadName}
              </div>
              <div className="text-[11px] text-blue-600 font-semibold mt-0.5">
                {currentCall.category}
              </div>

              <div className="mt-2 pt-2 border-t border-slate-100/80 flex items-center justify-between text-[10px]">
                <div className="text-slate-600 font-medium">
                  Budget: <span className="font-bold text-slate-900">{currentCall.budget}</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-bold">
                  Score: {currentCall.score}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Floating Junk Filter Badge (Top Left) */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute top-4 -left-2 sm:-left-4 z-20 bg-white/95 backdrop-blur-xl border border-rose-200/90 rounded-2xl px-3.5 py-2 shadow-soft-lg flex items-center gap-2"
        >
          <div className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold">
            ✕
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-800 leading-tight">
              Bot Inquiries Dropped
            </div>
            <div className="text-[9px] text-rose-600 font-semibold">
              840+ Fake Numbers Blocked
            </div>
          </div>
        </motion.div>

        {/* Floating Speed-To-Lead Badge (Mid Left) */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="hidden sm:flex absolute bottom-24 -left-3 z-20 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl px-3 py-2 shadow-soft-md items-center gap-2"
        >
          <div className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center">
            <PhoneForwarded className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-900 leading-tight">
              Speed To Lead: &lt; 90s
            </div>
            <div className="text-[9px] text-slate-500">
              Direct Phone & WhatsApp Route
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
