'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { GrowthAuditSubmission } from '@/types/appointment';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function GrowthAuditForm() {
  const [step, setStep] = useState(1);

  // Form Fields
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [industry, setIndustry] = useState('Real Estate');
  const [monthlySpend, setMonthlySpend] = useState('$5,000 - $15,000 / mo');

  // Diagnostic questions (Pillars)
  const [hasServerTracking, setHasServerTracking] = useState('no'); // Attribution
  const [creativeVelocity, setCreativeVelocity] = useState('monthly'); // Creative
  const [landingPageSpeed, setLandingPageSpeed] = useState('average'); // CRO
  const [leadScoringSystem, setLeadScoringSystem] = useState('none'); // Qualification
  const [speedToLead, setSpeedToLead] = useState('hours'); // Automation
  const [currentRoas, setCurrentRoas] = useState('moderate'); // Acquisition

  const [isEvaluating, setIsEvaluating] = useState(false);
  const [auditResult, setAuditResult] = useState<GrowthAuditSubmission | null>(null);

  const calculateAuditScore = () => {
    // 6 Pillars (Total 100)
    let acquisitionScore = currentRoas === 'high' ? 18 : currentRoas === 'moderate' ? 12 : 6;
    let creativeScore = creativeVelocity === 'weekly' ? 17 : creativeVelocity === 'biweekly' ? 12 : 5;
    let croScore = landingPageSpeed === 'instant' ? 16 : landingPageSpeed === 'average' ? 10 : 4;
    let leadQualityScore = leadScoringSystem === 'algorithmic' ? 18 : leadScoringSystem === 'manual' ? 11 : 4;
    let analyticsScore = hasServerTracking === 'yes' ? 16 : 6;
    let automationScore = speedToLead === 'instant' ? 15 : speedToLead === 'hours' ? 9 : 3;

    const overallScore =
      acquisitionScore +
      creativeScore +
      croScore +
      leadQualityScore +
      analyticsScore +
      automationScore;

    const recommendations: string[] = [];
    if (hasServerTracking !== 'yes') {
      recommendations.push('Deploy Meta Conversions API (CAPI) & Google Offline Imports to recover 25%+ signal loss.');
    }
    if (leadScoringSystem !== 'algorithmic') {
      recommendations.push('Implement a 0–100 algorithmic intent scoring gate to filter tyre-kickers before CRM delivery.');
    }
    if (creativeVelocity !== 'weekly') {
      recommendations.push('Increase creative iteration cadence to minimum 10 new hooks/angles monthly to avoid ad fatigue.');
    }
    if (speedToLead !== 'instant') {
      recommendations.push('Set up automated instant WhatsApp alerts to connect with new prospects in < 5 minutes.');
    }
    if (landingPageSpeed !== 'instant') {
      recommendations.push('Re-engineer heavy CMS pages onto modern Next.js architecture to achieve sub-second LCP.');
    }

    return {
      overallScore,
      pillars: {
        acquisitionScore,
        creativeScore,
        croScore,
        leadQualityScore,
        analyticsScore,
        automationScore,
      },
      recommendations,
    };
  };

  const handleSubmitAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !email || !phone) return;

    setIsEvaluating(true);

    try {
      const evaluation = calculateAuditScore();

      const newSubmission = await DataService.createGrowthAudit({
        companyName,
        contactName,
        email,
        phone,
        website: website || 'Not specified',
        industry,
        monthlySpend,
        currentChannels: ['Paid Search & Social'],
        primaryGoal: 'Scale Qualified Customer Pipeline',
        overallScore: evaluation.overallScore,
        pillars: evaluation.pillars,
        recommendations: evaluation.recommendations,
      });

      fireSubmissionConfetti();
      setAuditResult(newSubmission);
    } catch (err) {
      console.error('Audit submission failed', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-soft-lg border border-slate-200 overflow-hidden text-slate-900">
      {/* Top Banner */}
      <div className="p-6 md:p-8 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Assessment
        </div>
        <h3 className="text-2xl md:text-3xl font-bold font-heading">
          Customer Acquisition & Lead Engine Audit
        </h3>
        <p className="text-slate-300 text-sm mt-1">
          Evaluate your unit economics, creative velocity, qualification architecture, and attribution setup.
        </p>
      </div>

      {auditResult ? (
        /* Completed Scorecard State */
        <div className="p-6 md:p-10 space-y-8 animate-in fade-in zoom-in-95 duration-300">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Diagnostic Completed For {auditResult.companyName}
            </span>
            <div className="my-4 flex items-center justify-center">
              <div className="relative w-36 h-36 rounded-full bg-slate-50 border-4 border-blue-600 flex flex-col items-center justify-center shadow-lg">
                <span className="text-4xl font-extrabold font-heading text-navy-900">
                  {auditResult.overallScore}
                </span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Out of 100
                </span>
              </div>
            </div>
            <h4 className="text-xl font-bold text-slate-900">
              {auditResult.overallScore >= 75
                ? 'High-Performance Engine (Optimized)'
                : auditResult.overallScore >= 50
                ? 'Growth-Stage Engine (Significant Bottlenecks)'
                : 'High-Leakage Engine (Urgent Intervention Needed)'}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Your audit has been recorded. Our senior team has prepared the initial architectural remedy.
            </p>
          </div>

          {/* 6 Pillars Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Acquisition & CAC</div>
              <div className="text-lg font-bold font-heading text-slate-900 mt-1">
                {auditResult.pillars.acquisitionScore} / 18
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Creative Velocity</div>
              <div className="text-lg font-bold font-heading text-slate-900 mt-1">
                {auditResult.pillars.creativeScore} / 17
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Landing Page CRO</div>
              <div className="text-lg font-bold font-heading text-slate-900 mt-1">
                {auditResult.pillars.croScore} / 16
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Lead Qualification</div>
              <div className="text-lg font-bold font-heading text-slate-900 mt-1">
                {auditResult.pillars.leadQualityScore} / 18
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Server-Side Tracking</div>
              <div className="text-lg font-bold font-heading text-slate-900 mt-1">
                {auditResult.pillars.analyticsScore} / 16
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Speed to Lead</div>
              <div className="text-lg font-bold font-heading text-slate-900 mt-1">
                {auditResult.pillars.automationScore} / 15
              </div>
            </div>
          </div>

          {/* Strategic Recommendations */}
          <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-100">
            <h5 className="font-heading font-bold text-sm text-blue-900 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-600" />
              Prioritized leadosia Growth Interventions
            </h5>
            <div className="space-y-2">
              {auditResult.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-blue-950">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={() => setAuditResult(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Assessment
            </button>
            <a
              href="/book-a-call"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-heading font-semibold text-xs shadow-md transition-all"
            >
              <span>Schedule Strategic Review Call</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ) : (
        /* Multi-Step Audit Wizard */
        <form onSubmit={handleSubmitAudit} className="p-6 md:p-8 space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Step 1 of 2: Current Growth Infrastructure
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Do you have server-side tracking (Meta CAPI & GA4)?
                  </label>
                  <select
                    value={hasServerTracking}
                    onChange={(e) => setHasServerTracking(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="yes">Yes, fully verified server-side CAPI</option>
                    <option value="no">No / Standard browser pixel only</option>
                    <option value="unsure">Unsure / Broken tracking signals</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    How often do you deploy new ad creatives & angles?
                  </label>
                  <select
                    value={creativeVelocity}
                    onChange={(e) => setCreativeVelocity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="weekly">Weekly (10+ variations/month)</option>
                    <option value="biweekly">Bi-weekly (4-8 variations/month)</option>
                    <option value="monthly">Monthly or less frequently</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Do you use 0–100 lead intent scoring before sales delivery?
                  </label>
                  <select
                    value={leadScoringSystem}
                    onChange={(e) => setLeadScoringSystem(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="algorithmic">Yes, algorithmic scoring & budget validation</option>
                    <option value="manual">Manual sales rep qualification</option>
                    <option value="none">No scoring (all leads treated equal)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Average sales response time to new digital leads?
                  </label>
                  <select
                    value={speedToLead}
                    onChange={(e) => setSpeedToLead(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="instant">&lt; 5 minutes (Instant WhatsApp/Call)</option>
                    <option value="hours">Within 2 to 6 hours</option>
                    <option value="days">Next business day or longer</option>
                  </select>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-sm flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Continue to Step 2: Contact Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Step 2 of 2: Company Parameters
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  ← Back to Step 1
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Apex Clinical Care"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Dr. Arindam Bose"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Corporate Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. founder@company.com"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Direct Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98300 11223"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Industry Domain
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="Real Estate">Real Estate & Developers</option>
                    <option value="Healthcare">Healthcare & Specialized Clinics</option>
                    <option value="B2B SaaS">B2B & Enterprise Services</option>
                    <option value="Other">Other High-Ticket Vertical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Monthly Marketing Budget
                  </label>
                  <select
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="$3,000 - $10,000 / mo">$3,000 - $10,000 / mo (₹2.5L - ₹8L)</option>
                    <option value="$10,000 - $30,000 / mo">$10,000 - $30,000 / mo (₹8L - ₹25L)</option>
                    <option value="$30,000+ / mo">$30,000+ / mo (₹25L+)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isEvaluating}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:opacity-95 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 btn-interactive btn-gleam"
              >
                {isEvaluating ? (
                  'Calculating 0-100 Scorecard...'
                ) : (
                  <>
                    <span>Generate Instant Growth Diagnostic</span>
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
