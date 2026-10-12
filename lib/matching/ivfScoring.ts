import { IvfRequirement } from '@/types/ivfRequirement';
import { Partner } from '@/types/partner';
import { MatchBand, DetailedScoreBreakdown, MatchCriteriaBreakdown } from '@/types/match';

/**
 * IVF & Fertility Marketplace Match Weights (Step 11).
 * Total points = 100.
 *
 * CRITICAL HEALTHCARE BOUNDARY:
 * These weights evaluate marketplace compatibility and non-medical logistics ONLY.
 * They do NOT measure or determine clinical suitability, medical effectiveness, or pregnancy success.
 */
export const IVF_MATCH_WEIGHTS = {
  location: 30,
  serviceInterest: 25,
  consultationMode: 10,
  language: 10,
  providerAvailability: 10,
  budgetRange: 5,
  timeline: 5,
  preferences: 5,
} as const;

export const IVF_SCORING_VERSION = 'v1-ivf';
export const MIN_IVF_MATCH_SCORE = 60;

export function getIvfMatchBand(score: number): MatchBand {
  if (score >= 90) return 'Excellent Match';
  if (score >= 75) return 'Strong Match';
  if (score >= 60) return 'Potential Match';
  if (score >= 40) return 'Weak Match';
  return 'Poor Match';
}

export interface IvfCompatibilityScoreResult {
  overallScore: number;
  matchBand: MatchBand;
  scoringVersion: string;
  scoreBreakdown: DetailedScoreBreakdown;
  criteriaBreakdown: MatchCriteriaBreakdown;
  reasons: string[];
}

/**
 * Calculates a transparent, deterministic 0–100 compatibility score
 * between a patient's non-medical logistical preferences and a verified IVF provider.
 */
export function calculateIvfMatchScore(
  requirement: IvfRequirement,
  provider: Partner
): IvfCompatibilityScoreResult {
  const reasons: string[] = [];

  // 1. LOCATION SCORING (Max 30)
  let locationScore = 0;
  let locationReason = '';
  const patientCity = (requirement.cityPreference || '').toLowerCase().trim();
  const providerCity = (provider.city || '').toLowerCase().trim();
  const providerLocations = ((provider.operatingLocations || provider.serviceLocations || []) as string[]).map(
    (l: string) => l.toLowerCase().trim()
  );
  const preferredLocs = ((requirement.preferredLocations || []) as string[]).map((l: string) =>
    l.toLowerCase().trim()
  );

  const exactLocalityMatch = preferredLocs.some((prefLoc: string) =>
    providerLocations.some((provLoc: string) => provLoc.includes(prefLoc) || prefLoc.includes(provLoc))
  );

  if (exactLocalityMatch) {
    locationScore = IVF_MATCH_WEIGHTS.location; // 30
    locationReason = `Provider operates in preferred locality (${provider.city})`;
    reasons.push(locationReason);
  } else if (patientCity && (providerCity.includes(patientCity) || patientCity.includes(providerCity))) {
    locationScore = 24;
    locationReason = `Provider operates in preferred city (${provider.city})`;
    reasons.push(locationReason);
  } else if (providerLocations.some((loc: string) => loc.includes(patientCity) || patientCity.includes(loc))) {
    locationScore = 20;
    locationReason = `Provider has service coverage in ${requirement.cityPreference}`;
    reasons.push(locationReason);
  } else {
    locationScore = 5;
    locationReason = `Provider is located in ${provider.city || 'other region'}`;
  }

  // 2. SERVICE INTEREST (Max 25)
  let serviceScore = 0;
  let serviceReason = '';
  const requestedService = (requirement.serviceInterest || '').toLowerCase().trim();
  const providerServices = (provider.services || []).map((s) => s.toLowerCase().trim());

  const exactServiceMatch = providerServices.some(
    (s) => s === requestedService || s.includes(requestedService) || requestedService.includes(s)
  );

  if (exactServiceMatch) {
    serviceScore = IVF_MATCH_WEIGHTS.serviceInterest; // 25
    serviceReason = `Provider offers the requested service: "${requirement.serviceInterest}"`;
    reasons.push(serviceReason);
  } else {
    serviceScore = 0;
    serviceReason = `Provider services listing does not indicate "${requirement.serviceInterest}"`;
  }

  // 3. CONSULTATION MODE (Max 10)
  let modeScore = 0;
  let modeReason = '';
  const reqMode = requirement.consultationMode;
  const provModes = provider.consultationModes || ['in_person'];

  if (provModes.includes(reqMode)) {
    modeScore = IVF_MATCH_WEIGHTS.consultationMode; // 10
    const modeLabel = reqMode === 'video' ? 'Online Video' : reqMode === 'phone' ? 'Telephone' : 'In-Person';
    modeReason = `Provider supports your preferred consultation format (${modeLabel})`;
    reasons.push(modeReason);
  } else if (reqMode === 'in_person' && provModes.length > 0) {
    modeScore = 5;
    modeReason = 'Provider supports remote options; in-person schedule subject to clinic slots';
  } else {
    modeReason = `Provider primary mode differs from selected preference (${reqMode})`;
  }

  // 4. LANGUAGE PREFERENCE (Max 10)
  let langScore = 0;
  let langReason = '';
  const reqLang = (requirement.preferredLanguage || 'English').toLowerCase().trim();
  const provLangs = (provider.languagesSupported || ['English']).map((l) => l.toLowerCase().trim());

  if (provLangs.some((l) => l === reqLang || l.includes(reqLang) || reqLang.includes(l))) {
    langScore = IVF_MATCH_WEIGHTS.language; // 10
    langReason = `Provider supports communication in ${requirement.preferredLanguage}`;
    reasons.push(langReason);
  } else if (provLangs.includes('english')) {
    langScore = 6;
    langReason = `Provider supports English consultation (${requirement.preferredLanguage} subject to staff availability)`;
  } else {
    langScore = 3;
    langReason = `Provider languages: ${provider.languagesSupported?.join(', ') || 'English'}`;
  }

  // 5. PROVIDER AVAILABILITY (Max 10)
  let availScore = 0;
  let availReason = '';
  if (provider.partnershipStatus === 'active' && provider.verificationStatus === 'verified') {
    availScore = IVF_MATCH_WEIGHTS.providerAvailability; // 10
    availReason = 'Provider is actively onboarding and accepting consultation bookings';
    reasons.push(availReason);
  } else {
    availScore = 4;
    availReason = 'Provider availability is subject to seasonal review';
  }

  // 6. BUDGET RANGE (Max 5)
  let budgetScore = 0;
  let budgetReason = '';
  if (requirement.budgetRange) {
    budgetScore = IVF_MATCH_WEIGHTS.budgetRange; // 5
    budgetReason = 'Budget preference noted for pricing schedule comparison';
  } else {
    budgetScore = 4;
    budgetReason = 'Budget open; standard fee schedule applies';
  }

  // 7. TIMELINE (Max 5)
  let timelineScore = 0;
  let timelineReason = '';
  if (requirement.timeline === 'Immediate' || requirement.timeline === 'Within 1-3 Months') {
    timelineScore = IVF_MATCH_WEIGHTS.timeline; // 5
    timelineReason = `Timely consultation slots match requested timeline (${requirement.timeline})`;
    reasons.push(timelineReason);
  } else {
    timelineScore = 4;
    timelineReason = `Flexible planning timeline (${requirement.timeline || 'Flexible'})`;
  }

  // 8. PREFERENCES & FACILITIES (Max 5)
  let prefScore = 0;
  let prefReason = '';
  const provFacilities = provider.facilities || [];
  if (provFacilities.length > 0) {
    prefScore = IVF_MATCH_WEIGHTS.preferences; // 5
    prefReason = `Comprehensive clinic facilities available (${provFacilities.slice(0, 2).join(', ')})`;
    reasons.push(prefReason);
  } else {
    prefScore = 3;
    prefReason = 'Standard clinical facilities';
  }

  const overallScore = Math.min(
    100,
    Math.max(
      0,
      locationScore +
        serviceScore +
        modeScore +
        langScore +
        availScore +
        budgetScore +
        timelineScore +
        prefScore
    )
  );

  const matchBand = getIvfMatchBand(overallScore);

  const scoreBreakdown: DetailedScoreBreakdown = {
    location: { score: locationScore, max: IVF_MATCH_WEIGHTS.location, reason: locationReason },
    serviceInterest: { score: serviceScore, max: IVF_MATCH_WEIGHTS.serviceInterest, reason: serviceReason },
    consultationMode: { score: modeScore, max: IVF_MATCH_WEIGHTS.consultationMode, reason: modeReason },
    language: { score: langScore, max: IVF_MATCH_WEIGHTS.language, reason: langReason },
    availability: { score: availScore, max: IVF_MATCH_WEIGHTS.providerAvailability, reason: availReason },
    budget: { score: budgetScore, max: IVF_MATCH_WEIGHTS.budgetRange, reason: budgetReason },
    timeline: { score: timelineScore, max: IVF_MATCH_WEIGHTS.timeline, reason: timelineReason },
    preferences: { score: prefScore, max: IVF_MATCH_WEIGHTS.preferences, reason: prefReason },
    // Backward-compatible resale aliases
    bhk: { score: serviceScore, max: IVF_MATCH_WEIGHTS.serviceInterest, reason: serviceReason },
    propertyType: { score: modeScore, max: IVF_MATCH_WEIGHTS.consultationMode, reason: modeReason },
    area: { score: availScore, max: IVF_MATCH_WEIGHTS.providerAvailability, reason: availReason },
    furnishing: { score: langScore, max: IVF_MATCH_WEIGHTS.language, reason: langReason },
    parking: { score: prefScore, max: IVF_MATCH_WEIGHTS.preferences, reason: prefReason },
  };

  const criteriaBreakdown: MatchCriteriaBreakdown = {
    locationMatch: locationScore >= 20,
    budgetMatch: budgetScore >= 3,
    configurationMatch: serviceScore >= 15,
    timelineMatch: timelineScore >= 3,
    scoreContribution: {
      location: locationScore,
      serviceInterest: serviceScore,
      consultationMode: modeScore,
      language: langScore,
      availability: availScore,
      budget: budgetScore,
      timeline: timelineScore,
      preferences: prefScore,
    },
  };

  return {
    overallScore,
    matchBand,
    scoringVersion: IVF_SCORING_VERSION,
    scoreBreakdown,
    criteriaBreakdown,
    reasons,
  };
}
