import { IvfRequirement } from '@/types/ivfRequirement';
import { Partner } from '@/types/partner';
import { MatchRecord } from '@/types/match';
import {
  calculateIvfMatchScore,
  IvfCompatibilityScoreResult,
  IVF_SCORING_VERSION,
  MIN_IVF_MATCH_SCORE,
} from './ivfScoring';

export interface EvaluatedIvfCandidate {
  requirement: IvfRequirement;
  provider: Partner;
  scoreResult: IvfCompatibilityScoreResult;
}

/**
 * Checks strict operational eligibility of an IVF clinic provider for matching (Step 12).
 */
export function isIvfProviderEligibleForMatching(
  provider: Partner
): { eligible: boolean; reason?: string } {
  if (provider.partnerType !== 'ivf-clinic') {
    return {
      eligible: false,
      reason: `Partner type is "${provider.partnerType}" (requires ivf-clinic)`,
    };
  }

  if (provider.verificationStatus !== 'verified') {
    return {
      eligible: false,
      reason: `Provider verification status is "${provider.verificationStatus}" (requires verified)`,
    };
  }

  if (provider.partnershipStatus !== 'active') {
    return {
      eligible: false,
      reason: `Provider partnership status is "${provider.partnershipStatus}" (requires active)`,
    };
  }

  if (provider.marketingStatus !== 'live') {
    return {
      eligible: false,
      reason: `Provider marketing status is "${provider.marketingStatus}" (requires live)`,
    };
  }

  return { eligible: true };
}

/**
 * Evaluates a patient requirement against all active, verified IVF providers.
 */
export function matchPatientWithProviders(
  requirement: IvfRequirement,
  providers: Partner[],
  options: {
    minThreshold?: number;
    includeBelowThreshold?: boolean;
    limit?: number;
  } = {}
): EvaluatedIvfCandidate[] {
  const minThreshold = options.minThreshold ?? MIN_IVF_MATCH_SCORE;
  const candidates: EvaluatedIvfCandidate[] = [];

  for (const provider of providers) {
    const eligibility = isIvfProviderEligibleForMatching(provider);
    if (!eligibility.eligible) continue;

    const scoreResult = calculateIvfMatchScore(requirement, provider);

    if (scoreResult.overallScore >= minThreshold || options.includeBelowThreshold) {
      candidates.push({
        requirement,
        provider,
        scoreResult,
      });
    }
  }

  candidates.sort((a, b) => b.scoreResult.overallScore - a.scoreResult.overallScore);
  return options.limit ? candidates.slice(0, options.limit) : candidates;
}

/**
 * Constructs a clean MatchRecord payload for an IVF candidate (Step 13).
 */
export function buildIvfMatchRecordData(
  candidate: EvaluatedIvfCandidate,
  performedBy: string = 'System Engine'
): Omit<MatchRecord, 'id' | 'createdAt' | 'updatedAt'> {
  const { requirement, provider, scoreResult } = candidate;

  return {
    vertical: 'ivf',
    matchType: 'ivf',
    demandType: 'customer-inquiry',
    demandId: requirement.id,
    demandName: requirement.patientReference || 'Verified Patient Candidate',
    supplyType: 'partner-provider',
    supplyId: provider.id,
    supplyTitle: provider.clinicName || provider.brandName || provider.organizationName,

    // Phase 8 IVF linkage
    ivfProviderId: provider.id,
    ivfRequirementId: requirement.id,
    providerName: provider.clinicName || provider.brandName || provider.organizationName,
    serviceInterest: requirement.serviceInterest,

    matchScore: scoreResult.overallScore,
    overallScore: scoreResult.overallScore,
    matchBand: scoreResult.matchBand,
    scoringVersion: IVF_SCORING_VERSION,
    scoreBreakdown: scoreResult.scoreBreakdown,
    criteriaBreakdown: scoreResult.criteriaBreakdown,
    reasons: scoreResult.reasons,

    status: 'pending-review',
    generatedBy: performedBy,
  };
}
