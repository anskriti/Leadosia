import { IndustryType, IntentLevel, ScoreBreakdown } from '@/types/lead';
import { evaluateRealEstateLead } from './realEstateRules';
import { evaluateHealthcareLead } from './healthcareRules';
import { evaluateB2BLead } from './b2bRules';

export interface LeadScoringInput {
  industry: IndustryType;
  budget?: string;
  location?: string;
  timeline?: string;
  phone?: string;
  email?: string;
  requirements?: string;
  customFields?: Record<string, any>;
}

export interface ScoringResult {
  score: number;
  intent: IntentLevel;
  breakdown: ScoreBreakdown;
}

export function calculateLeadScore(input: LeadScoringInput): ScoringResult {
  let result;

  switch (input.industry) {
    case 'real-estate':
      result = evaluateRealEstateLead({
        budget: input.budget,
        location: input.location,
        timeline: input.timeline,
        bhk: input.customFields?.propertyConfiguration || input.customFields?.bhk,
        propertyType: input.customFields?.propertyType,
        purpose: input.customFields?.purpose,
        phone: input.phone,
        email: input.email,
      });
      break;

    case 'healthcare':
    case 'ivf':
    case 'ivf-fertility':
      result = evaluateHealthcareLead({
        serviceRequired:
          input.customFields?.treatment ||
          input.customFields?.serviceRequired ||
          input.requirements,
        urgency: input.customFields?.appointmentTimeline || input.timeline,
        preferredDate: input.customFields?.preferredDate,
        location: input.customFields?.preferredCatchment || input.location,
        phone: input.phone,
        email: input.email,
      });
      break;

    case 'b2b':
    case 'study-abroad-events':
      result = evaluateB2BLead({
        company: input.customFields?.company,
        companySize: input.customFields?.companySize || input.customFields?.eventScale,
        budget: input.budget,
        timeline: input.timeline,
        requirement:
          input.customFields?.studyAbroadService ||
          input.customFields?.eventRequirement ||
          input.customFields?.serviceRequired ||
          input.requirements,
        jobTitle: input.customFields?.jobTitle,
        phone: input.phone,
        email: input.email,
      });
      break;

    default:
      // Fallback for general or upcoming industries
      const hasBudget = Boolean(input.budget);
      const hasContact = Boolean(input.phone && input.email);
      result = {
        budgetScore: hasBudget ? 20 : 10,
        locationScore: input.location ? 18 : 10,
        timelineScore: input.timeline ? 18 : 10,
        requirementScore: input.requirements ? 18 : 10,
        engagementScore: hasContact ? 20 : 10,
        factors: [
          {
            label: 'Budget Qualification',
            points: hasBudget ? 20 : 10,
            maxPoints: 25,
            matched: hasBudget,
            reason: hasBudget ? 'Commercial budget indicated' : 'Flexible budget',
          },
          {
            label: 'Contact Completeness',
            points: hasContact ? 20 : 10,
            maxPoints: 20,
            matched: hasContact,
            reason: 'Verified direct contact channels',
          },
        ],
      };
      break;
  }

  const rawScore =
    result.budgetScore +
    result.locationScore +
    result.timelineScore +
    result.requirementScore +
    result.engagementScore;

  // Clamp 0 to 100
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));

  // Determine intent category
  let intent: IntentLevel = 'low';
  if (score >= 80) {
    intent = 'very-high';
  } else if (score >= 60) {
    intent = 'high';
  } else if (score >= 40) {
    intent = 'medium';
  }

  const breakdown: ScoreBreakdown = {
    budgetMatch: result.budgetScore,
    locationMatch: result.locationScore,
    timelineMatch: result.timelineScore,
    requirementMatch: result.requirementScore,
    engagementMatch: result.engagementScore,
    factors: result.factors,
  };

  return {
    score,
    intent,
    breakdown,
  };
}
