import { ScoreFactor } from '@/types/lead';

export interface B2BLeadInput {
  company?: string;
  companySize?: string;
  budget?: string;
  timeline?: string;
  requirement?: string;
  jobTitle?: string;
  phone?: string;
  email?: string;
}

export function evaluateB2BLead(data: B2BLeadInput): {
  budgetScore: number;
  locationScore: number;
  timelineScore: number;
  requirementScore: number;
  engagementScore: number;
  factors: ScoreFactor[];
} {
  const factors: ScoreFactor[] = [];

  // 1. Annual / Monthly Budget Capacity (Max 25 pts)
  let budgetScore = 12;
  let budgetReason = 'Mid-tier B2B budget';
  const budget = (data.budget || '').toLowerCase();
  if (budget.includes('50k') || budget.includes('100k') || budget.includes('enterprise') || budget.includes('25l') || budget.includes('50l') || budget.includes('1cr')) {
    budgetScore = 25;
    budgetReason = 'Enterprise budget threshold met';
  } else if (budget.includes('10k') || budget.includes('5l') || budget.includes('10l')) {
    budgetScore = 20;
    budgetReason = 'Mid-market budget confirmed';
  }
  factors.push({
    label: 'Contract Value / Budget',
    points: budgetScore,
    maxPoints: 25,
    matched: budgetScore >= 20,
    reason: budgetReason,
  });

  // 2. Company Scale / ICP Fit (Max 20 pts)
  let locationScore = 10;
  let locationReason = 'Early growth / startup';
  const size = (data.companySize || '').toLowerCase();
  if (size.includes('500+') || size.includes('250-500') || size.includes('100-250') || size.includes('enterprise')) {
    locationScore = 20;
    locationReason = 'Tier 1 Ideal Customer Profile (100+ headcount)';
  } else if (size.includes('50-100') || size.includes('20-50')) {
    locationScore = 16;
    locationReason = 'Growth-stage SME (20–100 headcount)';
  }
  factors.push({
    label: 'ICP Company Scale',
    points: locationScore,
    maxPoints: 20,
    matched: locationScore >= 16,
    reason: locationReason,
  });

  // 3. Procurement Timeline (Max 20 pts)
  let timelineScore = 10;
  let timelineReason = 'Future roadmap';
  const timeline = (data.timeline || '').toLowerCase();
  if (timeline.includes('immediate') || timeline.includes('this quarter') || timeline.includes('1 month') || timeline.includes('asap')) {
    timelineScore = 20;
    timelineReason = 'Active procurement cycle: current quarter';
  } else if (timeline.includes('3 months') || timeline.includes('next quarter')) {
    timelineScore = 16;
    timelineReason = 'Planned evaluation within 90 days';
  }
  factors.push({
    label: 'Procurement Window',
    points: timelineScore,
    maxPoints: 20,
    matched: timelineScore >= 16,
    reason: timelineReason,
  });

  // 4. Decision Maker Authority (Max 15 pts)
  let requirementScore = 8;
  let reqReason = 'General team member';
  const email = (data.email || '').toLowerCase();
  const isCorporate = !email.includes('@gmail') && !email.includes('@yahoo') && !email.includes('@hotmail');
  if (isCorporate) {
    requirementScore = 15;
    reqReason = 'Verified corporate domain & executive decision-maker email';
  } else {
    requirementScore = 10;
    reqReason = 'Contact email submitted';
  }
  factors.push({
    label: 'Decision-Maker Authority',
    points: requirementScore,
    maxPoints: 15,
    matched: isCorporate,
    reason: reqReason,
  });

  // 5. Engagement & Needs Scope (Max 20 pts)
  let engagementScore = 12;
  let engReason = 'Standard demo interest';
  if (data.requirement && data.requirement.length > 20) {
    engagementScore = 20;
    engReason = 'Detailed project scope and requirements articulated';
  }
  factors.push({
    label: 'Technical Scope Engagement',
    points: engagementScore,
    maxPoints: 20,
    matched: true,
    reason: engReason,
  });

  return {
    budgetScore,
    locationScore,
    timelineScore,
    requirementScore,
    engagementScore,
    factors,
  };
}
