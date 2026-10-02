import { ScoreFactor } from '@/types/lead';

export interface RealEstateLeadInput {
  budget?: string;
  location?: string;
  timeline?: string;
  bhk?: string;
  propertyType?: string;
  purpose?: string;
  phone?: string;
  email?: string;
}

export function evaluateRealEstateLead(data: RealEstateLeadInput): {
  budgetScore: number;
  locationScore: number;
  timelineScore: number;
  requirementScore: number;
  engagementScore: number;
  factors: ScoreFactor[];
} {
  const factors: ScoreFactor[] = [];

  // 1. Budget Match (Max 25 pts)
  let budgetScore = 10;
  let budgetReason = 'Standard buyer budget';
  const budgetStr = (data.budget || '').toLowerCase();
  if (budgetStr.includes('cr') || budgetStr.includes('crore') || budgetStr.includes('1.5') || budgetStr.includes('2') || budgetStr.includes('luxury') || budgetStr.includes('3cr')) {
    budgetScore = 25;
    budgetReason = 'High-value property budget matched (₹1Cr+)';
  } else if (budgetStr.includes('75') || budgetStr.includes('80') || budgetStr.includes('90') || budgetStr.includes('50l')) {
    budgetScore = 20;
    budgetReason = 'Prime mid-market budget matched (₹50L–₹1Cr)';
  } else if (data.budget) {
    budgetScore = 15;
    budgetReason = 'Budget specified within range';
  }
  factors.push({
    label: 'Budget Match',
    points: budgetScore,
    maxPoints: 25,
    matched: budgetScore >= 18,
    reason: budgetReason,
  });

  // 2. Location Match (Max 20 pts)
  let locationScore = 10;
  let locationReason = 'General metropolitan area';
  const loc = (data.location || '').toLowerCase();
  if (loc.includes('new town') || loc.includes('rajarhat') || loc.includes('ballygunge') || loc.includes('salt lake') || loc.includes('kolkata') || loc.includes('gurgaon') || loc.includes('bangalore') || loc.includes('mumbai') || loc.includes('south')) {
    locationScore = 20;
    locationReason = 'Prime high-intent project catchment area matched';
  } else if (data.location) {
    locationScore = 15;
    locationReason = 'Specified valid municipal location';
  }
  factors.push({
    label: 'Preferred Location Match',
    points: locationScore,
    maxPoints: 20,
    matched: locationScore >= 15,
    reason: locationReason,
  });

  // 3. Timeline (Max 20 pts)
  let timelineScore = 5;
  let timelineReason = 'Undisclosed buying timeline';
  const timeline = (data.timeline || '').toLowerCase();
  if (timeline.includes('immediate') || timeline.includes('30 days') || timeline.includes('ready to move') || timeline.includes('within 1 month') || timeline.includes('this month')) {
    timelineScore = 20;
    timelineReason = 'Ready to purchase within 30 days';
  } else if (timeline.includes('1-3') || timeline.includes('1–3') || timeline.includes('3 months') || timeline.includes('quarter')) {
    timelineScore = 16;
    timelineReason = 'Target purchase within 1–3 months';
  } else if (timeline.includes('3-6') || timeline.includes('3–6') || timeline.includes('investing')) {
    timelineScore = 12;
    timelineReason = 'Mid-term horizon (3–6 months)';
  } else if (timeline.includes('6+') || timeline.includes('6 months')) {
    timelineScore = 10;
    timelineReason = 'Longer-term horizon (6+ months)';
  }
  factors.push({
    label: 'Purchase Timeline',
    points: timelineScore,
    maxPoints: 20,
    matched: timelineScore >= 15,
    reason: timelineReason,
  });

  // 4. Requirement/Unit Type Match (Max 15 pts)
  let requirementScore = 8;
  let reqReason = 'General property request';
  if (data.bhk || data.propertyType) {
    requirementScore = 15;
    reqReason = `Specific unit identified: ${data.bhk || ''} ${data.propertyType ? `(${data.propertyType})` : ''}`.trim();
  }
  factors.push({
    label: 'Property Configuration Match',
    points: requirementScore,
    maxPoints: 15,
    matched: requirementScore >= 12,
    reason: reqReason,
  });

  // 5. Engagement & Contact Completeness (Max 20 pts)
  let engagementScore = 10;
  let engReason = 'Standard web enquiry';
  if (data.phone && data.phone.length >= 10 && data.email && data.email.includes('@')) {
    engagementScore = 20;
    engReason = 'Verified direct mobile & corporate/personal email provided';
  } else if (data.phone) {
    engagementScore = 15;
    engReason = 'Mobile number provided';
  }
  factors.push({
    label: 'Contact Completeness & Engagement',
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
