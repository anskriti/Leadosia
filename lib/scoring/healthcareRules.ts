import { ScoreFactor } from '@/types/lead';

export interface HealthcareLeadInput {
  serviceRequired?: string;
  urgency?: string;
  preferredDate?: string;
  location?: string;
  insuranceOrSelfPay?: string;
  phone?: string;
  email?: string;
}

export function evaluateHealthcareLead(data: HealthcareLeadInput): {
  budgetScore: number;
  locationScore: number;
  timelineScore: number;
  requirementScore: number;
  engagementScore: number;
  factors: ScoreFactor[];
} {
  const factors: ScoreFactor[] = [];

  // 1. Treatment Value / Procedure (Max 25 pts)
  let budgetScore = 12;
  let budgetReason = 'General consultation requested';
  const service = (data.serviceRequired || '').toLowerCase();
  if (
    service.includes('ivf') ||
    service.includes('icsi') ||
    service.includes('iui') ||
    service.includes('fertility') ||
    service.includes('freezing') ||
    service.includes('implant') ||
    service.includes('surgery') ||
    service.includes('orthodontics') ||
    service.includes('invisalign') ||
    service.includes('cosmetic') ||
    service.includes('cardio') ||
    service.includes('joint')
  ) {
    budgetScore = 25;
    budgetReason = 'High-ticket elective / clinical procedure requested';
  } else if (data.serviceRequired) {
    budgetScore = 18;
    budgetReason = `Specialty service specified: ${data.serviceRequired}`;
  }
  factors.push({
    label: 'Clinical Procedure Value',
    points: budgetScore,
    maxPoints: 25,
    matched: budgetScore >= 18,
    reason: budgetReason,
  });

  // 2. Geographic Proximity (Max 20 pts)
  let locationScore = 12;
  let locationReason = 'General clinic radius';
  if (data.location) {
    locationScore = 20;
    locationReason = `Within priority patient travel radius: ${data.location}`;
  }
  factors.push({
    label: 'Catchment Radius Match',
    points: locationScore,
    maxPoints: 20,
    matched: true,
    reason: locationReason,
  });

  // 3. Appointment Urgency (Max 20 pts)
  let timelineScore = 8;
  let timelineReason = 'Routine scheduling horizon';
  const urgency = (data.urgency || '').toLowerCase();
  if (
    urgency.includes('immediate') ||
    urgency.includes('this week') ||
    urgency.includes('urgent') ||
    urgency.includes('asap')
  ) {
    timelineScore = 20;
    timelineReason = 'Urgent or immediate appointment intent';
  } else if (
    urgency.includes('1-3') ||
    urgency.includes('1–3') ||
    urgency.includes('next week') ||
    urgency.includes('flexible')
  ) {
    timelineScore = 16;
    timelineReason = 'Target booking within 1–3 months';
  } else if (urgency.includes('3-6') || urgency.includes('3–6')) {
    timelineScore = 12;
    timelineReason = 'Planned booking horizon (3–6 months)';
  }
  factors.push({
    label: 'Patient Scheduling Urgency',
    points: timelineScore,
    maxPoints: 20,
    matched: timelineScore >= 15,
    reason: timelineReason,
  });

  // 4. Clinical Requirement Precision (Max 15 pts)
  let requirementScore = 10;
  let reqReason = 'Basic symptom or inquiry provided';
  if (data.serviceRequired && data.preferredDate) {
    requirementScore = 15;
    reqReason = 'Specific clinical service & appointment preference chosen';
  }
  factors.push({
    label: 'Requirement Precision',
    points: requirementScore,
    maxPoints: 15,
    matched: requirementScore >= 12,
    reason: reqReason,
  });

  // 5. Contact Verification (Max 20 pts)
  let engagementScore = 12;
  let engReason = 'Standard web enquiry';
  if (data.phone && data.email) {
    engagementScore = 20;
    engReason = 'Direct patient contact & verification provided';
  }
  factors.push({
    label: 'Patient Verification',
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
