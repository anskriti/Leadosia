import { BuyerRequirement } from '@/types/buyerRequirement';
import { Project } from '@/types/project';
import { Partner } from '@/types/partner';
import { ProjectInventory } from '@/types/projectInventory';
import { MatchRecord } from '@/types/match';
import {
  calculateNewProjectMatchScore,
  ProjectCompatibilityScoreResult,
  NEW_PROJECT_SCORING_VERSION,
} from './projectScoring';
import { MIN_MATCH_SCORE } from './scoring';

export interface EvaluatedProjectCandidate {
  buyer: BuyerRequirement;
  project: Project;
  builder?: Partner;
  inventory?: ProjectInventory;
  scoreResult: ProjectCompatibilityScoreResult;
}

/**
 * Checks strict operational eligibility of a builder project for marketplace buyer matching.
 */
export function isProjectEligibleForMatching(
  project: Project,
  builder?: Partner
): { eligible: boolean; reason?: string } {
  if (builder) {
    if (builder.verificationStatus !== 'verified') {
      return { eligible: false, reason: `Builder verification status is "${builder.verificationStatus}" (requires verified)` };
    }
    if (builder.partnershipStatus !== 'active') {
      return { eligible: false, reason: `Builder partnership status is "${builder.partnershipStatus}" (requires active)` };
    }
  }

  if (project.verificationStatus !== 'verified') {
    return { eligible: false, reason: `Project verification status is "${project.verificationStatus}"` };
  }

  if (project.marketingStatus !== 'live') {
    return { eligible: false, reason: `Project marketing visibility is "${project.marketingStatus}" (requires live)` };
  }

  if (['rejected', 'archived', 'sold_out'].includes(project.projectStatus)) {
    return { eligible: false, reason: `Project lifecycle status is "${project.projectStatus}"` };
  }

  return { eligible: true };
}

/**
 * Evaluates a buyer requirement against all verified new property projects.
 */
export function matchBuyerWithProjects(
  buyer: BuyerRequirement,
  projects: Project[],
  builders: Partner[] = [],
  inventories: ProjectInventory[] = [],
  options: {
    minThreshold?: number;
    includeBelowThreshold?: boolean;
    limit?: number;
  } = {}
): EvaluatedProjectCandidate[] {
  const minThreshold = options.minThreshold ?? MIN_MATCH_SCORE;
  const candidates: EvaluatedProjectCandidate[] = [];

  const builderMap = new Map(builders.map((b) => [b.id, b]));

  for (const project of projects) {
    const builder = builderMap.get(project.builderId);
    const eligibility = isProjectEligibleForMatching(project, builder);
    if (!eligibility.eligible) continue;

    const projectInvs = inventories.filter((inv) => inv.projectId === project.id);
    const scoreResult = calculateNewProjectMatchScore(buyer, project, projectInvs);

    if (scoreResult.overallScore >= minThreshold || options.includeBelowThreshold) {
      const matchedInv = projectInvs.find((inv) => inv.id === scoreResult.matchedInventoryId);
      candidates.push({
        buyer,
        project,
        builder,
        inventory: matchedInv,
        scoreResult,
      });
    }
  }

  candidates.sort((a, b) => b.scoreResult.overallScore - a.scoreResult.overallScore);
  return options.limit ? candidates.slice(0, options.limit) : candidates;
}

/**
 * Constructs a clean MatchRecord payload for a new-property candidate.
 */
export function buildNewProjectMatchRecordData(
  candidate: EvaluatedProjectCandidate,
  performedBy: string = 'System Engine'
): Omit<MatchRecord, 'id' | 'createdAt' | 'updatedAt'> {
  const { buyer, project, builder, inventory, scoreResult } = candidate;

  return {
    vertical: 'real-estate',
    matchType: 'new-property',
    demandType: 'buyer-requirement',
    demandId: buyer.id,
    demandName: buyer.buyerName || 'Verified Buyer Candidate',
    buyerRequirementId: buyer.id,

    supplyType: 'builder-project',
    supplyId: project.id,
    supplyTitle: project.projectName,
    projectId: project.id,
    projectTitle: project.projectName,
    builderId: project.builderId,
    inventoryId: inventory?.id,

    matchScore: scoreResult.overallScore,
    overallScore: scoreResult.overallScore,
    matchBand: scoreResult.matchBand,
    scoringVersion: NEW_PROJECT_SCORING_VERSION,
    scoreBreakdown: scoreResult.scoreBreakdown,
    criteriaBreakdown: scoreResult.criteriaBreakdown,
    reasons: scoreResult.reasons,

    status: 'pending-review',
    generatedBy: performedBy,
  };
}
