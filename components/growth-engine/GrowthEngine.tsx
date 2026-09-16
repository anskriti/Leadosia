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
} from 'lucide-react';

interface StageNode {
  id: number;
  label: string;
  sublabel: string;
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
    label: 'Paid Acquisition',
    sublabel: 'Traffic & Attention',
    icon: TrendingUp,
    color: '#1E4FD8',
    metric: 'Targeted',
    metricLabel: 'High-Intent Media Buying',
    description: 'Precision multi-channel paid acquisition across Google Search, Meta Reels, and LinkedIn ABM targeting buyers with explicit purchase intent.',
    bulletPoints: [
      'Targeted micro-location radius targeting',
      'High-velocity video hooks & direct-response copy',
      'Server-side Meta CAPI & Google Offline imports',
    ],
  },
  {
    id: 2,
    label: 'High-Intent Customer',
    sublabel: 'Engaged Buyer',
    icon: Users,
    color: '#3E7BFF',
    metric: '< 0.8s',
    metricLabel: 'Optimized Funnel Speed',
    description: 'Visitors looking for high-ticket property, specialized healthcare treatment, or enterprise B2B software land on customized, sub-second funnels.',
    bulletPoints: [
      'Sub-second page load times (< 0.8s LCP)',
      'Transparent pricing matrices & qualification steps',
      'Clear value proposition & credential proof',
    ],
  },
  {
    id: 3,
    label: 'Captured Lead',
    sublabel: 'Dynamic Intake',
    icon: FileCheck2,
    color: '#06B6D4',
    metric: 'Verified',
    metricLabel: 'Multi-Step Questionnaires',
    description: 'Multi-step dynamic questionnaires that collect deep requirement context, budgets, timelines, and verified mobile numbers.',
    bulletPoints: [
      'Industry-specific conditional inputs',
      'Automated UTM & click source attribution',
      'Disposable phone & invalid contact fraud detection',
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
    description: 'Server-side rules evaluate budget match, geographic catchment, purchase horizon, and decision-making authority in real time.',
    bulletPoints: [
      'Budget threshold validation (+25 pts)',
      'Geographic proximity match (+20 pts)',
      'Immediate buying timeframe check (+20 pts)',
    ],
  },
  {
    id: 5,
    label: 'Lead Intelligence',
    sublabel: 'Algorithmic Matching',
    icon: BrainCircuit,
    color: '#1E4FD8',
    metric: 'Real-Time',
    metricLabel: 'Rule-Based Assignment',
    description: 'Matches qualified opportunities to active partner requirements based on capacity, specialized clinical practice, or inventory availability.',
    bulletPoints: [
      'Dynamic client capacity monitoring',
      'High-intent priority routing',
      'Enriched dossier with transparent score reasons',
    ],
  },
  {
    id: 6,
    label: 'Partner Client',
    sublabel: 'Instant Delivery',
    icon: Building2,
    color: '#16A34A',
    metric: '< 60 sec',
    metricLabel: 'Instant Lead Notification',
    description: 'Opportunity pushed straight to client CRM, sales reps, and WhatsApp with one-tap calling and scheduled calendar slots.',
    bulletPoints: [
      'Instant WhatsApp notifications to sales reps',
      'Direct calendar booking hold',
      'Client Opportunity Portal status management',
    ],
  },
  {
    id: 7,
    label: 'Commercial Outcome',
    sublabel: 'Revenue & Closed Deals',
    icon: Sparkles,
    color: '#16A34A',
    metric: 'Closed-Loop',
    metricLabel: 'Revenue Feedback Loop',
    description: 'Confirmed site visits, clinical surgery consultations, and enterprise contracts feed back into the ad algorithms to lower overall CAC.',
    bulletPoints: [
      'Outcome tracking (Contacted → Visit → Closed)',
      'Client lead quality feedback loop',
      'Continuous algorithm model refinement',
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
      <div className="absolute -bottom-32 -right-32 w-96 max-w-full h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-navy-700/60 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            Signature Architecture
          </div>
          <h3 className="text-2xl md:text-3xl font-bold font-heading text-white">
            The leadosia Growth Engine
          </h3>
          <p className="text-slate-400 text-sm md:text-base mt-1">
            An end-to-end, closed-loop customer acquisition system connecting ad spend directly to verified commercial revenue.
          </p>
        </div>

        <button
          onClick={handleStartSimulation}
          disabled={isSimulating}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all shadow-md ${
            isSimulating
              ? 'bg-blue-600/40 text-blue-200 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-glow-blue'
          }`}
        >
          <Play className={`w-4 h-4 ${isSimulating ? 'animate-spin' : ''}`} />
          {isSimulating ? `Tracing Pipeline Node ${activeStageId}/7...` : 'Simulate Pipeline Flow'}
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

                <div className="text-xs font-semibold text-slate-400">0{stage.id}</div>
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
          className="bg-navy-900/90 rounded-2xl border border-navy-700 p-6 md:p-8 relative z-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md"
                  style={{ backgroundColor: activeStage.color }}
                >
                  <activeStage.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                    Stage 0{activeStage.id} of 07
                  </span>
                  <h4 className="text-xl md:text-2xl font-bold font-heading text-white">
                    {activeStage.label} — {activeStage.sublabel}
                  </h4>
                </div>
              </div>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-5">
                {activeStage.description}
              </p>

              <div className="space-y-2">
                {activeStage.bulletPoints.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-brand-success flex-shrink-0 mt-0.5" />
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
                className="text-3xl md:text-4xl font-extrabold font-heading tracking-tight"
                style={{ color: activeStage.color }}
              >
                {activeStage.metric}
              </span>
              <div className="w-full h-px bg-navy-800 my-4" />
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span>Verified First-Party Data</span>
                <ArrowRight className="w-3 h-3 text-blue-400" />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
