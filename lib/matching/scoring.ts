import { BuyerRequirement } from '@/types/buyerRequirement';
import { Property } from '@/types/property';
import {
  MatchBand,
  DetailedScoreBreakdown,
  MatchCriteriaBreakdown,
} from '@/types/match';

/**
 * Centralized Matching Configuration & Weightings
 * Total points = 100
 */
export const MATCH_WEIGHTS = {
  location: 30,
  budget: 25,
  bhk: 15,
  propertyType: 10,
  area: 5,
  furnishing: 5,
  parking: 5,
  timeline: 5,
} as const;

export const BUDGET_TOLERANCE_PERCENT = 0.15; // 15% tolerance above stated max budget
export const MIN_MATCH_SCORE = 60; // Minimum score threshold to qualify as an active MatchRecord
export const SCORING_VERSION = 'v1';

/**
 * Computes internal operational match band
 */
export function getMatchBand(score: number): MatchBand {
  if (score >= 90) return 'Excellent Match';
  if (score >= 75) return 'Strong Match';
  if (score >= 60) return 'Potential Match';
  if (score >= 40) return 'Weak Match';
  return 'Poor Match';
}

export interface CompatibilityScoreResult {
  overallScore: number;
  matchBand: MatchBand;
  scoreBreakdown: DetailedScoreBreakdown;
  criteriaBreakdown: MatchCriteriaBreakdown;
  reasons: string[];
}

/**
 * Calculates a transparent, deterministic 0–100 compatibility score
 * between a buyer requirement and a verified resale property.
 */
export function calculatePropertyMatchScore(
  buyer: BuyerRequirement,
  property: Property
): CompatibilityScoreResult {
  const reasons: string[] = [];

  // ==========================================
  // 1. LOCATION SCORING (Max 30)
  // ==========================================
  let locationScore = 0;
  let locationReason = '';

  const buyerLoc = (buyer.preferredLocation || '').toLowerCase().trim();
  const buyerCities = (buyer.targetCities || ['kolkata']).map((c) => c.toLowerCase().trim());
  const propCity = (property.address.city || 'kolkata').toLowerCase().trim();
  const propLocality = (property.address.locality || '').toLowerCase().trim();
  const propSociety = (property.address.projectSociety || '').toLowerCase().trim();

  const isCityMatch = buyerCities.length === 0 || buyerCities.includes(propCity);

  if (!isCityMatch) {
    locationScore = 0;
    locationReason = `City mismatch: buyer requested ${buyer.targetCities.join('/')}, property is in ${property.address.city}`;
  } else {
    // Check exact or partial micro-market locality
    const isExactLocality =
      buyerLoc === propLocality ||
      buyerLoc.includes(propLocality) ||
      propLocality.includes(buyerLoc) ||
      (propSociety && buyerLoc.includes(propSociety));

    if (isExactLocality) {
      locationScore = MATCH_WEIGHTS.location; // 30
      locationReason = `Exact locality match: ${property.address.locality}`;
      reasons.push(`Exact micro-market match in ${property.address.locality}`);
    } else {
      // Same city, broader metropolitan match
      locationScore = 12; // Partial
      locationReason = `Same metropolitan city (${property.address.city}), but micro-market (${property.address.locality}) differs from ${buyer.preferredLocation}`;
    }
  }

  // ==========================================
  // 2. BUDGET SCORING (Max 25)
  // ==========================================
  let budgetScore = 0;
  let budgetReason = '';
  const price = property.expectedPrice;
  const maxBudget = buyer.budgetMax;
  const minBudget = buyer.budgetMin;

  if (maxBudget && maxBudget > 0) {
    if (price <= maxBudget) {
      if (minBudget && price < minBudget * (1 - BUDGET_TOLERANCE_PERCENT)) {
        // Below minimum preference tier
        budgetScore = 15;
        budgetReason = `Price (₹${price.toLocaleString('en-IN')}) is below buyer's targeted minimum (₹${minBudget.toLocaleString('en-IN')})`;
      } else {
        budgetScore = MATCH_WEIGHTS.budget; // 25
        budgetReason = `Price (₹${price.toLocaleString('en-IN')}) is within buyer's stated budget (up to ₹${maxBudget.toLocaleString('en-IN')})`;
        reasons.push(`Within budget: ₹${price.toLocaleString('en-IN')}`);
      }
    } else if (price <= maxBudget * (1 + BUDGET_TOLERANCE_PERCENT)) {
      budgetScore = 15; // Within 15% tolerance
      budgetReason = `Price (₹${price.toLocaleString('en-IN')}) is slightly above budget (within ${BUDGET_TOLERANCE_PERCENT * 100}% tolerance)`;
    } else {
      budgetScore = 0;
      budgetReason = `Price (₹${price.toLocaleString('en-IN')}) significantly exceeds maximum budget (₹${maxBudget.toLocaleString('en-IN')})`;
    }
  } else if (minBudget && minBudget > 0) {
    if (price >= minBudget) {
      budgetScore = MATCH_WEIGHTS.budget;
      budgetReason = `Price (₹${price.toLocaleString('en-IN')}) satisfies buyer's minimum tier (₹${minBudget.toLocaleString('en-IN')})`;
    } else {
      budgetScore = 15;
      budgetReason = `Price is below stated minimum tier`;
    }
  } else {
    // Flexible unconstrained budget
    budgetScore = 18;
    budgetReason = 'Buyer budget is flexible / unspecified';
  }

  // ==========================================
  // 3. BHK SCORING (Max 15)
  // ==========================================
  let bhkScore = 0;
  let bhkReason = '';
  const buyerBhkList = buyer.bhkPreferences || [];
  const isAnyBhk = buyerBhkList.length === 0 || buyerBhkList.includes('Any');
  const isBhkMatch = isAnyBhk || buyerBhkList.includes(property.bhk);

  if (isBhkMatch) {
    bhkScore = MATCH_WEIGHTS.bhk; // 15
    bhkReason = `Configuration match: ${property.bhk} requested and available`;
    reasons.push(`Requested ${property.bhk} available`);
  } else {
    bhkScore = 0;
    bhkReason = `BHK mismatch: buyer requested ${buyerBhkList.join('/')}, property is ${property.bhk}`;
  }

  // ==========================================
  // 4. PROPERTY TYPE SCORING (Max 10)
  // ==========================================
  let propertyTypeScore = 0;
  let propertyTypeReason = '';
  const buyerTypes = buyer.propertyTypes || [];
  const isAnyType = buyerTypes.length === 0 || buyerTypes.includes('Any');
  const isTypeMatch = isAnyType || buyerTypes.includes(property.propertyType);

  if (isTypeMatch) {
    propertyTypeScore = MATCH_WEIGHTS.propertyType; // 10
    propertyTypeReason = `Property type match: ${property.propertyType}`;
    reasons.push(`Preferred property type: ${property.propertyType}`);
  } else {
    propertyTypeScore = 0;
    propertyTypeReason = `Property type mismatch: buyer requested ${buyerTypes.join('/')}, property is ${property.propertyType}`;
  }

  // ==========================================
  // 5. AREA SCORING (Max 5)
  // ==========================================
  let areaScore = 0;
  let areaReason = '';
  const minArea = buyer.minAreaSqFt;

  if (minArea && minArea > 0) {
    if (property.areaSqFt >= minArea) {
      areaScore = MATCH_WEIGHTS.area; // 5
      areaReason = `Built-up area (${property.areaSqFt} sq ft) satisfies minimum ${minArea} sq ft`;
      reasons.push(`Area (${property.areaSqFt} sq ft) meets requirement`);
    } else if (property.areaSqFt >= minArea * 0.9) {
      areaScore = 3;
      areaReason = `Built-up area (${property.areaSqFt} sq ft) is slightly below preferred ${minArea} sq ft`;
    } else {
      areaScore = 1;
      areaReason = `Built-up area (${property.areaSqFt} sq ft) is notably smaller than ${minArea} sq ft`;
    }
  } else {
    areaScore = MATCH_WEIGHTS.area; // 5
    areaReason = 'No specific area restriction specified by buyer';
  }

  // ==========================================
  // 6. FURNISHING SCORING (Max 5)
  // ==========================================
  let furnishingScore = 0;
  let furnishingReason = '';
  const buyerFurnishing = buyer.furnishingPreference || [];
  const isAnyFurnishing =
    buyerFurnishing.length === 0 || buyerFurnishing.includes('Any');

  if (isAnyFurnishing || buyerFurnishing.includes(property.furnishing)) {
    furnishingScore = MATCH_WEIGHTS.furnishing; // 5
    furnishingReason = `Furnishing status (${property.furnishing}) matches preference`;
    reasons.push(`Furnishing (${property.furnishing}) aligned`);
  } else if (
    property.furnishing === 'Furnished' &&
    buyerFurnishing.includes('Semi-Furnished')
  ) {
    furnishingScore = 4;
    furnishingReason = `Property has upgraded furnishing (${property.furnishing})`;
  } else {
    furnishingScore = 1;
    furnishingReason = `Furnishing mismatch: buyer preferred ${buyerFurnishing.join('/')}, property is ${property.furnishing}`;
  }

  // ==========================================
  // 7. PARKING SCORING (Max 5)
  // ==========================================
  let parkingScore = 0;
  let parkingReason = '';

  if (buyer.parkingRequired) {
    if (['Covered', 'Open', 'Multiple'].includes(property.parkingStatus)) {
      parkingScore = MATCH_WEIGHTS.parking; // 5
      parkingReason = `Mandatory parking satisfied: ${property.parkingStatus} parking space available`;
      reasons.push(`${property.parkingStatus} parking space included`);
    } else {
      parkingScore = 0;
      parkingReason = 'Mandatory parking requirement not satisfied (property has no parking)';
    }
  } else {
    parkingScore = MATCH_WEIGHTS.parking; // 5
    parkingReason = 'Parking is not mandatory for buyer';
  }

  // ==========================================
  // 8. PURCHASE TIMELINE & POSSESSION (Max 5)
  // ==========================================
  let timelineScore = 0;
  let timelineReason = '';
  const timeline = buyer.purchaseTimeline;
  const possession = property.possession;

  if (timeline === 'Immediate' || timeline === 'Within 30 Days') {
    if (possession === 'Ready to Move') {
      timelineScore = MATCH_WEIGHTS.timeline; // 5
      timelineReason = 'Immediate buyer horizon aligns perfectly with Ready to Move property';
      reasons.push('Ready to Move for immediate possession');
    } else if (possession === 'Under Construction') {
      timelineScore = 2;
      timelineReason = 'Buyer needs immediate possession, but property is Under Construction';
    } else {
      timelineScore = 3;
      timelineReason = 'Tenant occupied: possession requires notice period/tenancy alignment';
    }
  } else if (timeline === '3-6 Months' || timeline === 'Exploring') {
    timelineScore = MATCH_WEIGHTS.timeline; // 5
    timelineReason = `Flexible purchase timeline (${timeline}) comfortably accommodates property possession (${possession})`;
  } else {
    // 1-3 Months
    if (possession === 'Ready to Move') {
      timelineScore = MATCH_WEIGHTS.timeline; // 5
      timelineReason = 'Purchase horizon aligns with Ready to Move property';
    } else {
      timelineScore = 3;
      timelineReason = `Purchase timeline (1-3 Months) requires coordination with ${possession} timeline`;
    }
  }

  // ==========================================
  // TOTAL COMPILATION & CLAMPING
  // ==========================================
  const rawTotal =
    locationScore +
    budgetScore +
    bhkScore +
    propertyTypeScore +
    areaScore +
    furnishingScore +
    parkingScore +
    timelineScore;

  // Strict 0-100 clamping
  const overallScore = Math.min(100, Math.max(0, Math.round(rawTotal)));
  const matchBand = getMatchBand(overallScore);

  const scoreBreakdown: DetailedScoreBreakdown = {
    location: { score: locationScore, max: MATCH_WEIGHTS.location, reason: locationReason },
    budget: { score: budgetScore, max: MATCH_WEIGHTS.budget, reason: budgetReason },
    bhk: { score: bhkScore, max: MATCH_WEIGHTS.bhk, reason: bhkReason },
    propertyType: { score: propertyTypeScore, max: MATCH_WEIGHTS.propertyType, reason: propertyTypeReason },
    area: { score: areaScore, max: MATCH_WEIGHTS.area, reason: areaReason },
    furnishing: { score: furnishingScore, max: MATCH_WEIGHTS.furnishing, reason: furnishingReason },
    parking: { score: parkingScore, max: MATCH_WEIGHTS.parking, reason: parkingReason },
    timeline: { score: timelineScore, max: MATCH_WEIGHTS.timeline, reason: timelineReason },
  };

  const criteriaBreakdown: MatchCriteriaBreakdown = {
    locationMatch: locationScore >= 20,
    budgetMatch: budgetScore >= 18,
    configurationMatch: bhkScore === MATCH_WEIGHTS.bhk && propertyTypeScore === MATCH_WEIGHTS.propertyType,
    timelineMatch: timelineScore >= 4,
    scoreContribution: {
      location: locationScore,
      budget: budgetScore,
      bhk: bhkScore,
      propertyType: propertyTypeScore,
      area: areaScore,
      furnishing: furnishingScore,
      parking: parkingScore,
      timeline: timelineScore,
    },
  };

  return {
    overallScore,
    matchBand,
    scoreBreakdown,
    criteriaBreakdown,
    reasons,
  };
}
