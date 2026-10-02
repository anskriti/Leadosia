'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  ShieldAlert,
  Zap,
  CheckCircle2,
  XCircle,
  Sparkles,
  TrendingUp,
  Cpu,
  Bot,
  RefreshCw,
  Flame,
  ArrowRight,
  Filter,
} from 'lucide-react';

interface SimulationState {
  type: 'junk' | 'scanning' | 'verified';
  tag: string;
  tagColor: string;
  name: string;
  leadDesc: string;
  score: number;
  budgetMatch: string;
  authority: string;
  locationCatchment: string;
  statusText: string;
  statusSub: string;
  outcome: string;
  outcomeBadge: string;
  metrics: { label: string; value: string; positive: boolean }[];
}

const SIMULATIONS: SimulationState[] = [
  {
    type: 'junk',
    tag: 'Junk Lead Blocked',
    tagColor: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
    name: 'Unverified Web Form #8412',
    leadDesc: 'Disposable Email • 4-Digit Fake Phone',
    score: 18,
    budgetMatch: 'Budget: Undisclosed / ₹0',
    authority: 'Authority: Student / Competitor Crawler',
    locationCatchment: 'Location: Non-Service Geo',
    statusText: '🛑 Automatically Filtered Out',
    statusSub: 'Prevented wasted sales outreach time on unverified traffic',
    outcome: 'Zero Ad Spend Wasted',
    outcomeBadge: 'Ad Budget Saved',
    metrics: [
      { label: 'Bot Score', value: 'High Risk', positive: false },
      { label: 'Budget Matched', value: '0%', positive: false },
      { label: 'Dispatched to CRM', value: 'Blocked', positive: false },
    ],
  },
  {
    type: 'scanning',
    tag: 'Real-Time Intake Screening',
    tagColor: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    name: 'Incoming Inquiry: Commercial Buyer',
    leadDesc: 'Corporate Contact • Geographic Fit Confirmed',
    score: 64,
    budgetMatch: 'Requirement: Verified Investment Band',
    authority: 'Profile: Primary Decision Authority',
    locationCatchment: 'Service Area: Target Radius Confirmed',
    statusText: '⚡ Verifying Requirement Parameters...',
    statusSub: 'Running phone authentication & qualification rules',
    outcome: 'Deep Intake in Progress',
    outcomeBadge: 'Live Screening',
    metrics: [
      { label: 'Contact Valid', value: '100%', positive: true },
      { label: 'Intent Signal', value: 'High Intent', positive: true },
      { label: 'Rule Matching', value: 'Processing', positive: true },
    ],
  },
  {
    type: 'verified',
    tag: 'High-Intent Customer Qualified',
    tagColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    name: 'Verified Customer Inquiry #9104',
    leadDesc: 'Pre-Screened Parameters • Meeting Request Logged',
    score: 96,
    budgetMatch: 'Requirement: Verified High-Value Criteria',
    authority: 'Decision Role: Direct Principal Buyer',
    locationCatchment: 'Service Area: Approved Catchment Zone',
    statusText: '✓ 100% Pipeline Ready',
    statusSub: 'Dispatched directly to Client CRM in 1.2s',
    outcome: 'Sales-Ready Lead Delivered',
    outcomeBadge: 'Lead Delivered',
    metrics: [
      { label: 'Lead Score', value: '96/100', positive: true },
      { label: 'Criteria Match', value: 'Tier 1 Fit', positive: true },
      { label: 'Handoff Status', value: 'Dispatched', positive: true },
    ],
  },
];

export default function HeroLeadShield() {
  const [currentIndex, setCurrentIndex] = useState(2); // Start with high-intent verified
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SIMULATIONS.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const current = SIMULATIONS[currentIndex];

  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
      {/* Ambient Pulsing Background Glows */}
      <div className="absolute -top-6 -left-6 w-56 h-56 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />
      <div className="absolute -bottom-6 -right-6 w-56 h-56 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />

      {/* Floating Micro-Badges */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex absolute -top-4 -left-4 z-20 items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-soft-md text-[11px] font-bold text-slate-800"
      >
        <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-ping" />
        <span className="text-rose-600">842 Bot Leads Filtered</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="hidden sm:flex absolute -bottom-3 -right-3 z-20 items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-200/80 shadow-soft-md text-[11px] font-bold text-emerald-700"
      >
        <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
        <span>94% Qualified Rate</span>
      </motion.div>

      {/* Main Glassmorphism Card */}
      <div className="relative z-10 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-soft-xl p-5 sm:p-6 overflow-hidden">
        {/* Animated Laser Scanning Beam */}
        <motion.div
          animate={{ y: ['-100%', '300%'] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-x-0 h-16 bg-gradient-to-b from-blue-500/0 via-blue-500/10 to-blue-500/0 pointer-events-none"
        />

        {/* Header: Title & Live Beacon */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0A1B3D] to-blue-700 text-white flex items-center justify-center shadow-soft-xs">
              <Cpu className="w-4 h-4 text-blue-300" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 font-heading leading-tight">
                Algorithmic Lead Filter
              </div>
              <div className="text-[10px] text-blue-600 font-semibold tracking-wide">
                Proprietary 0–100 Intelligence Engine
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[10px] font-semibold text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Telemetry</span>
          </div>
        </div>

        {/* State Interactive Pills */}
        <div className="grid grid-cols-3 gap-1.5 my-3.5 p-1 bg-slate-100/80 rounded-xl">
          {SIMULATIONS.map((sim, idx) => (
            <button
              key={sim.type}
              onClick={() => {
                setCurrentIndex(idx);
                setIsAutoPlaying(false);
              }}
              className={`py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all text-center flex items-center justify-center gap-1 ${
                currentIndex === idx
                  ? 'bg-white text-[#0A1B3D] shadow-soft-xs font-extrabold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {sim.type === 'junk' ? (
                <XCircle className="w-3 h-3 text-rose-500" />
              ) : sim.type === 'scanning' ? (
                <RefreshCw className="w-3 h-3 text-amber-500 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              )}
              <span className="capitalize">{sim.type}</span>
            </button>
          ))}
        </div>

        {/* Animated Lead Inspection Visual Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.type}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className={`rounded-2xl p-4 border transition-all ${
              current.type === 'junk'
                ? 'bg-rose-50/40 border-rose-200/60'
                : current.type === 'scanning'
                ? 'bg-amber-50/40 border-amber-200/60'
                : 'bg-emerald-50/40 border-emerald-200/60'
            }`}
          >
            {/* Top Tag & Score Badge */}
            <div className="flex items-center justify-between mb-3">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${current.tagColor}`}
              >
                {current.type === 'junk' ? (
                  <ShieldAlert className="w-3 h-3" />
                ) : current.type === 'scanning' ? (
                  <Zap className="w-3 h-3 text-amber-500" />
                ) : (
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                )}
                <span>{current.tag}</span>
              </span>

              {/* Score Display with circular visual */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Intent Score
                </span>
                <div
                  className={`w-10 h-10 rounded-full font-black text-xs flex items-center justify-center border-2 shadow-soft-xs ${
                    current.score >= 80
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : current.score >= 50
                      ? 'border-amber-500 bg-amber-50 text-amber-700'
                      : 'border-rose-400 bg-rose-50 text-rose-700'
                  }`}
                >
                  {current.score}
                </div>
              </div>
            </div>

            {/* Lead Identity Summary */}
            <div className="mb-3">
              <h4 className="text-sm font-bold text-slate-900 font-heading leading-tight">
                {current.name}
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{current.leadDesc}</p>
            </div>

            {/* Verification Breakdown Tags */}
            <div className="space-y-1.5 text-[11px] bg-white/80 rounded-xl p-3 border border-slate-200/60">
              <div className="flex items-center justify-between text-slate-600">
                <span>Commercial Budget:</span>
                <span className="font-bold text-slate-900">{current.budgetMatch}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Authority Check:</span>
                <span className="font-semibold text-slate-800">{current.authority}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Location Alignment:</span>
                <span className="font-medium text-slate-800">{current.locationCatchment}</span>
              </div>
            </div>

            {/* Bottom Outcome Alert */}
            <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between">
              <div>
                <div
                  className={`text-xs font-bold leading-tight ${
                    current.type === 'junk'
                      ? 'text-rose-700'
                      : current.type === 'scanning'
                      ? 'text-amber-700'
                      : 'text-emerald-700'
                  }`}
                >
                  {current.statusText}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">{current.statusSub}</div>
              </div>

              <div
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                  current.type === 'junk'
                    ? 'bg-rose-100 text-rose-800'
                    : current.type === 'scanning'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {current.outcomeBadge}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer comparison counter */}
        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Traditional: ~80% Junk Leads</span>
          </div>
          <div className="flex items-center gap-1 font-bold text-blue-600">
            <span>leadosia: 94% Qualified</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
}
