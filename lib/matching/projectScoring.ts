import { BuyerRequirement } from '@/types/buyerRequirement';
import { Project } from '@/types/project';
import { ProjectInventory } from '@/types/projectInventory';
import {
  MatchBand,
  DetailedScoreBreakdown,
  MatchCriteriaBreakdown,
} from '@/types/match';
import { getMatchBand, BUDGET_TOLERANCE_PERCENT } from './scoring';

export const NEW_PROJECT_MATCH_WEIGHTS = {
  location: 30,
  budget: 25,
  bhk: 15,
  propertyType: 10,
  area: 5,
  possession: 5,
  furnishing: 5,
  parking: 5,
} as const;

export const NEW_PROJECT_SCORING_VERSION = 'v1-new-property';

export interface ProjectCompatibilityScoreResult {
  overallScore: number;
  matchBand: MatchBand;
  scoreBreakdown: DetailedScoreBreakdown;
  criteriaBreakdown: MatchCriteriaBreakdown;
  reasons: string[];
  matchedInventoryId?: string;
}

/**
 * Calculates a transparent, deterministic 0–100 compatibility score
 * between a buyer requirement and a verified new property project.
 */
export function calculateNewProjectMatchScore(
  buyer: BuyerRequirement,
  project: Project,
  inventories: ProjectInventory[] = []
): ProjectCompatibilityScoreResult {
  const reasons: string[] = [];

  // 1. LOCATION SCORING (Max 30)
  let locationScore = 0;
  let locationReason = '';
  const prefLoc = (buyer.preferredLocation || '').toLowerCase().trim();
  const projLocality = project.locality.toLowerCase().trim();
  const projCity = project.city.toLowerCase().trim();

  if (prefLoc && projLocality.includes(prefLoc) || prefLoc.includes(projLocality)) {
    locationScore = NEW_PROJECT_MATCH_WEIGHTS.location; // 30
    locationReason = `Exact locality match: "${project.locality}"`;
    reasons.push(locationReason);
  } else if (
    buyer.targetCities &&
    buyer.targetCities.some((c) => c.toLowerCase().trim() === projCity)
  ) {
    locationScore = 20;
    locationReason = `City match: "${project.city}"`;
    reasons.push(locationReason);
  } else if (prefLoc && projCity.includes(prefLoc)) {
    locationScore = 15;
    locationReason = `Metropolitan region match: "${project.city}"`;
    reasons.push(locationReason);
  } else {
    locationReason = `Location mismatch between buyer preference and project in ${project.city}`;
  }

  // 2. BUDGET SCORING (Max 25)
  let budgetScore = 0;
  let budgetReason = '';
  const buyerMin = buyer.budgetMin ?? 0;
  const buyerMax = buyer.budgetMax ?? 0;
  const projMin = project.minPrice ?? 0;
  const projMax = project.maxPrice ?? projMin;

  let matchedInv: ProjectInventory | undefined;

  if (inventories.length > 0) {
    // Find best matching inventory unit by budget and bhk
    matchedInv = inventories.find((inv) => {
      if (inv.availabilityStatus === 'sold_out' || inv.availabilityStatus === 'hidden') return false;
      const invPrice = inv.priceFrom;
      const withinStrict = (!buyerMax || invPrice <= buyerMax) && (!buyerMin || invPrice >= buyerMin * 0.8);
      return withinStrict;
    }) || inventories[0];
  }

  const effectivePrice = matchedInv ? matchedInv.priceFrom : projMin;

  if (buyerMax > 0 && effectivePrice > 0) {
    const maxTolerable = buyerMax * (1 + BUDGET_TOLERANCE_PERCENT);
    if (effectivePrice <= buyerMax && (!buyerMin || effectivePrice >= buyerMin * 0.85)) {
      budgetScore = NEW_PROJECT_MATCH_WEIGHTS.budget; // 25
      budgetReason = `Project pricing (₹${(effectivePrice / 100000).toFixed(0)}L) is within stated budget`;
      reasons.push(budgetReason);
    } else if (effectivePrice <= maxTolerable) {
      budgetScore = 18;
      budgetReason = `Project pricing is within 15% budget tolerance (₹${(effectivePrice / 100000).toFixed(0)}L)`;
      reasons.push(budgetReason);
    } else {
      budgetReason = `Project pricing exceeds buyer budget limit of ₹${(buyerMax / 100000).toFixed(0)}L`;
    }
  } else if (!buyerMax && effectivePrice > 0) {
    budgetScore = 15;
    budgetReason = 'Budget open; project pricing available';
    reasons.push(budgetReason);
  } else {
    budgetScore = 10;
    budgetReason = 'Budget open or pricing on request';
  }

  // 3. BHK CONFIGURATION (Max 15)
  let bhkScore = 0;
  let bhkReason = '';
  const buyerBhkPrefs = buyer.bhkPreferences || [];
  const projectConfigs = project.availableConfigurations || [];

  const hasBhkMatch = buyerBhkPrefs.some((pref) =>
    projectConfigs.some((cfg) => cfg.toLowerCase().includes(pref.toLowerCase()) || pref.toLowerCase().includes(cfg.toLowerCase()))
  ) || (matchedInv && buyerBhkPrefs.some((pref) => matchedInv.bhk.toLowerCase().includes(pref.toLowerCase())));

  if (hasBhkMatch) {
    bhkScore = NEW_PROJECT_MATCH_WEIGHTS.bhk; // 15
    bhkReason = `Matching BHK configuration available (${projectConfigs.join(', ')})`;
    reasons.push(bhkReason);
  } else if (buyerBhkPrefs.length === 0) {
    bhkScore = 10;
    bhkReason = 'Configuration flexible';
  } else {
    bhkReason = `Available project configurations (${projectConfigs.join(', ') || 'N/A'}) differ from preferences`;
  }

  // 4. PROPERTY TYPE (Max 10)
  let typeScore = 0;
  let typeReason = '';
  const buyerTypes = (buyer.propertyTypes || []).map((t) => t.toLowerCase());
  const projType = project.projectType.toLowerCase();

  if (buyerTypes.length === 0 || buyerTypes.some((t) => t.includes(projType) || projType.includes(t))) {
    typeScore = NEW_PROJECT_MATCH_WEIGHTS.propertyType; // 10
    typeReason = `Project type matches requirement (${project.projectType})`;
    reasons.push(typeReason);
  } else {
    typeReason = `Project type (${project.projectType}) does not match requested property type`;
  }

  // 5. AREA / CARPET SIZE (Max 5)
  let areaScore = 0;
  let areaReason = '';
  const buyerMinArea = buyer.minAreaSqFt ?? 0;
  const projectArea = matchedInv ? matchedInv.carpetAreaSqFt : 0;

  if (!buyerMinArea || (projectArea > 0 && projectArea >= buyerMinArea * 0.9)) {
    areaScore = NEW_PROJECT_MATCH_WEIGHTS.area; // 5
    areaReason = projectArea > 0 ? `Carpet area satisfies minimum requirement (${projectArea} sq.ft)` : 'Area flexible';
    if (projectArea > 0) reasons.push(areaReason);
  } else {
    areaReason = `Project unit area (${projectArea} sq.ft) is below requested ${buyerMinArea} sq.ft`;
  }

  // 6. POSSESSION TIMELINE (Max 5)
  let possessionScore = 0;
  let possessionReason = '';
  const buyerTimeline = buyer.purchaseTimeline;
  const projTimeline = project.possessionTimeline || 'Within 1 Year';

  if (
    buyerTimeline === 'Exploring' ||
    buyerTimeline === '3-6 Months' ||
    (buyerTimeline === 'Immediate' && projTimeline === 'Ready to Move') ||
    (buyerTimeline === 'Within 30 Days' && projTimeline === 'Ready to Move') ||
    (buyerTimeline === '1-3 Months' && (projTimeline === 'Ready to Move' || projTimeline === 'Within 6 Months'))
  ) {
    possessionScore = NEW_PROJECT_MATCH_WEIGHTS.possession; // 5
    possessionReason = `Possession timeline aligns (${projTimeline})`;
    reasons.push(possessionReason);
  } else {
    possessionScore = 2;
    possessionReason = `Project possession timeline is ${projTimeline}`;
  }

  // 7. FURNISHING (Max 5)
  let furnishingScore = 0;
  let furnishingReason = '';
  const rawFurnishing = buyer.furnishingPreference;
  const buyerFurnishing = Array.isArray(rawFurnishing)
    ? rawFurnishing
    : typeof rawFurnishing === 'string' && rawFurnishing
    ? [rawFurnishing]
    : [];
  const invFurnishing = matchedInv?.furnishing || 'Unfurnished';

  if (
    buyerFurnishing.length === 0 ||
    buyerFurnishing.some((f) => f.toLowerCase() === invFurnishing.toLowerCase())
  ) {
    furnishingScore = NEW_PROJECT_MATCH_WEIGHTS.furnishing; // 5
    furnishingReason = `Furnishing status aligned (${invFurnishing})`;
  } else {
    furnishingScore = 2;
    furnishingReason = `Project units are offered as ${invFurnishing}`;
  }

  // 8. PARKING (Max 5)
  let parkingScore = 0;
  let parkingReason = '';
  const invParking = matchedInv?.parking || 'Covered';

  if (!buyer.parkingRequired || invParking !== 'None') {
    parkingScore = NEW_PROJECT_MATCH_WEIGHTS.parking; // 5
    parkingReason = `Dedicated parking facility available (${invParking})`;
    reasons.push(parkingReason);
  } else {
    parkingReason = 'Parking availability limited or unallocated';
  }

  const overallScore = Math.min(
    100,
    Math.max(
      0,
      locationScore +
        budgetScore +
        bhkScore +
        typeScore +
        areaScore +
        possessionScore +
        furnishingScore +
        parkingScore
    )
  );

  const matchBand = getMatchBand(overallScore);

  const scoreBreakdown: DetailedScoreBreakdown = {
    location: { score: locationScore, max: NEW_PROJECT_MATCH_WEIGHTS.location, reason: locationReason },
    budget: { score: budgetScore, max: NEW_PROJECT_MATCH_WEIGHTS.budget, reason: budgetReason },
    bhk: { score: bhkScore, max: NEW_PROJECT_MATCH_WEIGHTS.bhk, reason: bhkReason },
    propertyType: { score: typeScore, max: NEW_PROJECT_MATCH_WEIGHTS.propertyType, reason: typeReason },
    area: { score: areaScore, max: NEW_PROJECT_MATCH_WEIGHTS.area, reason: areaReason },
    furnishing: { score: furnishingScore, max: NEW_PROJECT_MATCH_WEIGHTS.furnishing, reason: furnishingReason },
    parking: { score: parkingScore, max: NEW_PROJECT_MATCH_WEIGHTS.parking, reason: parkingReason },
    timeline: { score: possessionScore, max: NEW_PROJECT_MATCH_WEIGHTS.possession, reason: possessionReason },
  };

  const criteriaBreakdown: MatchCriteriaBreakdown = {
    locationMatch: locationScore >= 20,
    budgetMatch: budgetScore >= 18,
    configurationMatch: bhkScore >= 10,
    timelineMatch: possessionScore >= 3,
    scoreContribution: {
      location: locationScore,
      budget: budgetScore,
      bhk: bhkScore,
      propertyType: typeScore,
      area: areaScore,
      timeline: possessionScore,
      furnishing: furnishingScore,
      parking: parkingScore,
    },
  };

  return {
    overallScore,
    matchBand,
    scoreBreakdown,
    criteriaBreakdown,
    reasons,
    matchedInventoryId: matchedInv?.id,
  };
}
