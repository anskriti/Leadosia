import { BuyerRequirement } from '@/types/buyerRequirement';
import { Property } from '@/types/property';
import {
  calculatePropertyMatchScore,
  MIN_MATCH_SCORE,
  SCORING_VERSION,
  CompatibilityScoreResult,
} from './scoring';
import {
  findCandidatePropertiesForBuyer,
  findCandidateBuyersForProperty,
  isPropertyEligibleForMatching,
  isBuyerEligibleForMatching,
} from './candidateSelector';
import { MatchRecord } from '@/types/match';

export interface EvaluatedMatchCandidate {
  buyer: BuyerRequirement;
  property: Property;
  scoreResult: CompatibilityScoreResult;
  isAboveThreshold: boolean;
}

/**
 * Evaluates a single buyer and property pair
 */
export function evaluatePair(
  buyer: BuyerRequirement,
  property: Property,
  minThreshold: number = MIN_MATCH_SCORE
): EvaluatedMatchCandidate {
  const scoreResult = calculatePropertyMatchScore(buyer, property);
  return {
    buyer,
    property,
    scoreResult,
    isAboveThreshold: scoreResult.overallScore >= minThreshold,
  };
}

/**
 * Finds and scores candidate properties for a given buyer requirement.
 * Returns evaluated candidates sorted by score descending.
 */
export function matchBuyerWithProperties(
  buyer: BuyerRequirement,
  allProperties: Property[],
  options?: {
    minThreshold?: number;
    includeBelowThreshold?: boolean;
  }
): EvaluatedMatchCandidate[] {
  const minThreshold = options?.minThreshold ?? MIN_MATCH_SCORE;
  const includeBelowThreshold = options?.includeBelowThreshold ?? false;

  const candidates = findCandidatePropertiesForBuyer(buyer, allProperties);

  const results = candidates.map((prop) => evaluatePair(buyer, prop, minThreshold));

  // Filter if below threshold not requested
  const filtered = includeBelowThreshold
    ? results
    : results.filter((r) => r.isAboveThreshold);

  // Sort highest score first
  return filtered.sort((a, b) => b.scoreResult.overallScore - a.scoreResult.overallScore);
}

/**
 * Finds and scores candidate buyers for a given verified property.
 * Returns evaluated candidates sorted by score descending.
 */
export function matchPropertyWithBuyers(
  property: Property,
  allBuyers: BuyerRequirement[],
  options?: {
    minThreshold?: number;
    includeBelowThreshold?: boolean;
  }
): EvaluatedMatchCandidate[] {
  const minThreshold = options?.minThreshold ?? MIN_MATCH_SCORE;
  const includeBelowThreshold = options?.includeBelowThreshold ?? false;

  const candidates = findCandidateBuyersForProperty(property, allBuyers);

  const results = candidates.map((buyer) => evaluatePair(buyer, property, minThreshold));

  const filtered = includeBelowThreshold
    ? results
    : results.filter((r) => r.isAboveThreshold);

  return filtered.sort((a, b) => b.scoreResult.overallScore - a.scoreResult.overallScore);
}

/**
 * Prepares a MatchRecord object from an evaluated candidate.
 * Guarantees no sensitive seller/buyer contact data is duplicated in the record.
 */
export function buildMatchRecordData(
  candidate: EvaluatedMatchCandidate,
  generatedBy: string = 'system'
): Omit<MatchRecord, 'id' | 'createdAt' | 'updatedAt'> {
  const { buyer, property, scoreResult } = candidate;

  return {
    vertical: 'real-estate',
    demandType: 'buyer-requirement',
    demandId: buyer.id,
    demandName: buyer.buyerName,
    buyerRequirementId: buyer.id,

    supplyType: 'property',
    supplyId: property.id,
    supplyTitle: property.title,
    propertyId: property.id,
    sellerId: property.sellerId,

    matchScore: scoreResult.overallScore,
    overallScore: scoreResult.overallScore,
    matchBand: scoreResult.matchBand,
    scoringVersion: SCORING_VERSION,
    scoreBreakdown: scoreResult.scoreBreakdown,
    criteriaBreakdown: scoreResult.criteriaBreakdown,
    reasons: scoreResult.reasons,

    status: 'pending-review',
    generatedBy,
  };
}
