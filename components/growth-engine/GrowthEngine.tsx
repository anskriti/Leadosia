'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Users,
  FileCheck2,
  Cpu,
  BrainCircuit,
  Building2,
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  Search,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

interface StageNode {
  id: number;
  label: string;
  sublabel: string;
  pillarBadge?: string;
  icon: React.ElementType;
  color: string;
  metric: string;
  metricLabel: string;
  description: string;
  bulletPoints: string[];
}

const STAGES: StageNode[] = [
  {
    id: 1,
    label: 'AI Search & GEO',
    sublabel: 'Discovery System',
    pillarBadge: 'Pillar 01 — Discovery',
    icon: Search,
    color: '#1E4FD8',
    metric: 'Machine-Ready',
    metricLabel: 'Entity & Technical Discovery',
    description: 'Builds strong technical, structural, and schema foundations for discovery across traditional search engines and emerging AI-powered search experiences.',
    bulletPoints: [
      'Generative Engine Optimization (GEO) & Schema',
      'Sub-second Core Web Vitals (< 0.8s LCP)',
      'Entity authority & machine-readable structured content',
    ],
  },
  {
    id: 2,
    label: 'Performance Acquisition',
    sublabel: 'Qualified Traffic',
    pillarBadge: 'Pillar 02 — Acquisition',
    icon: TrendingUp,
    color: '#3E7BFF',
    metric: 'Multi-Channel',
    metricLabel: 'High-Intent Media Buying',
    description: 'Specialized customer acquisition across Google Search, Meta Ads, and LinkedIn targeting verified commercial intent rather than raw vanity impressions.',
    bulletPoints: [
      'Direct-response creative & high-velocity video hooks',
      'Specialized verticals: Property, Healthcare, Education, Events',
      'Server-side Meta CAPI & Google Offline imports',
    ],
  },
  {
    id: 3,
    label: 'Dynamic Intake',
    sublabel: 'Lead Capture',
    icon: FileCheck2,
    color: '#06B6D4',
    metric: 'Multi-Step',
    metricLabel: 'Deep Requirement Screening',
    description: 'High-converting interactive intake capturing buyer requirements, budget brackets, timelines, and verified contact numbers.',
    bulletPoints: [
      'Micro-commitment qualification questionnaires',
      'Automated UTM & campaign attribution capture',
      'Phone number validation & anti-spam shielding',
    ],
  },
  {
    id: 4,
    label: 'Lead Qualification',
    sublabel: '0–100 Scoring Engine',
    icon: Cpu,
    color: '#8B7CF6',
    metric: '0–100',
    metricLabel: 'Algorithmic Intent Score',
    description: 'Server-side TypeScript rules evaluate budget match, geographic catchment, purchase horizon, and decision authority in real time.',
    bulletPoints: [
      'Budget threshold validation (+25 pts)',
      'Geographic proximity match (+20 pts)',
      'Immediate buying timeframe check (+20 pts)',
    ],
  },
  {
    id: 5,
    label: 'Lead Intelligence',
    sublabel: 'Algorithmic Routing',
    icon: BrainCircuit,
    color: '#6366F1',
    metric: 'Real-Time',
    metricLabel: 'Rule-Based Assignment',
    description: 'Matches qualified opportunities to active partner requirements based on sales capacity, specialty clinical practice, or property inventory.',
    bulletPoints: [
      'Automated buyer requirement profiling',
      'High-intent priority routing to top sales reps',
      'Enriched dossiers with transparent score breakdowns',
    ],
  },
  {
    id: 6,
    label: 'WhatsApp Commerce',
    sublabel: 'Conversation & Booking',
    pillarBadge: 'Pillar 03 — Conversation',
    icon: MessageSquare,
    color: '#10B981',
    metric: '< 60 sec',
    metricLabel: 'Conversational Hand-off',
    description: 'Website + WhatsApp Commerce infrastructure turning web traffic into conversational sales opportunities, site visits, and consultation bookings.',
    bulletPoints: [
      'Instant WhatsApp lead alerts to sales reps (<60s)',
      'Automated conversational follow-up workflows',
      'Interactive product/service catalogues inside chat',
    ],
  },
  {
    id: 7,
    label: 'Closed-Loop Growth',
    sublabel: 'Conversion & Revenue',
    icon: Sparkles,
    color: '#16A34A',
    metric: 'Closed-Loop',
    metricLabel: 'Revenue Feedback Loop',
    description: 'Confirmed site visits, clinical surgery consultations, and enterprise contracts feed back into ad algorithms to compound acquisition efficiency.',
    bulletPoints: [
      'Closed-deal tracking (Contacted → Visit → Closed)',
      'Client feedback loop training scoring algorithms',
      'Compounding ROAS & predictable customer pipeline',
    ],
  },
];

export default function GrowthEngine() {
  const [activeStageId, setActiveStageId] = useState<number>(4);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationIndex, setSimulationIndex] = useState<number>(0);

  const activeStage = STAGES.find((s) => s.id === activeStageId) || STAGES[3];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setSimulationIndex((prev) => {
          const next = prev + 1;
          if (next >= STAGES.length) {
            setIsSimulating(false);
            return 0;
          }
          setActiveStageId(STAGES[next].id);
          return next;
        });
      }, 1400);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const handleStartSimulation = () => {
    setIsSimulating(true);
    setSimulationIndex(0);
    setActiveStageId(STAGES[0].id);
  };

  return (
    <div className="w-full max-w-6xl mx-auto rounded-3xl bg-navy-950 border border-navy-700/60 p-4 sm:p-6 md:p-10 shadow-2xl overflow-hidden relative text-white">
      {/* Background ambient lighting */}
      <div className="absolute -top-32 -left-32 w-96 max-w-full h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 max-w-full h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-navy-700/60 relative z-10 text-left">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            End-to-End Acquisition Architecture
          </div>
          <h3 className="text-2xl md:text-3xl font-bold font-heading text-white">
            The Leadosia Growth Engine
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm md:text-base mt-1 max-w-2xl">
            Connecting Discovery (AI Search & GEO), Qualified Traffic (Performance Acquisition), Lead Intelligence (0–100 Scoring), Conversation (WhatsApp Commerce), and Revenue.
          </p>
        </div>

        <button
          onClick={handleStartSimulation}
          disabled={isSimulating}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-md flex-shrink-0 ${
            isSimulating
              ? 'bg-blue-600/40 text-blue-200 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-glow-blue'
          }`}
        >
          <Play className={`w-4 h-4 ${isSimulating ? 'animate-spin' : ''}`} />
          {isSimulating ? `Tracing Node 0${activeStageId}/07...` : 'Simulate Pipeline Flow'}
        </button>
      </div>

      {/* Interactive Horizontal Pipeline Visual */}
      <div className="my-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            const isActive = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                onClick={() => {
                  setIsSimulating(false);
                  setActiveStageId(stage.id);
                }}
                className={`flex flex-col items-start p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border transition-all text-left relative ${
                  isActive
                    ? 'bg-navy-800 border-blue-400 shadow-glow-blue scale-[1.02]'
                    : 'bg-navy-900/80 border-navy-700/50 hover:bg-navy-800/60 hover:border-navy-600'
                }`}
              >
                {/* Active Indicator Pip */}
                {isActive && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-500"></span>
                  </span>
                )}

                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center mb-2.5 transition-colors"
                  style={{
                    backgroundColor: isActive ? stage.color : 'rgba(30, 41, 59, 0.7)',
                    color: '#ffffff',
                  }}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <div className="text-[10px] font-semibold text-slate-400 uppercase">0{stage.id}</div>
                <div className="text-xs font-bold text-white leading-tight mt-0.5">{stage.label}</div>
                <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{stage.sublabel}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Deep-Dive Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="bg-navy-900/90 rounded-2xl border border-navy-700 p-5 sm:p-7 md:p-8 relative z-10 text-left"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md flex-shrink-0"
                  style={{ backgroundColor: activeStage.color }}
                >
                  <activeStage.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      Stage 0{activeStage.id} of 07
                    </span>
                    {activeStage.pillarBadge && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold border border-blue-400/30">
                        {activeStage.pillarBadge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold font-heading text-white">
                    {activeStage.label} — {activeStage.sublabel}
                  </h4>
                </div>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed mb-5">
                {activeStage.description}
              </p>

              <div className="space-y-2">
                {activeStage.bulletPoints.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-navy-950/90 border border-navy-700/80 rounded-2xl p-5 flex flex-col justify-center items-center text-center">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                {activeStage.metricLabel}
              </span>
              <span
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading tracking-tight"
                style={{ color: activeStage.color }}
              >
                {activeStage.metric}
              </span>
              <div className="w-full h-px bg-navy-800 my-4" />
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Verified System Standard</span>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
