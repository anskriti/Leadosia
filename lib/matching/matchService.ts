import { DataService, cleanFirestoreData } from '@/lib/firebase/firestore';
import { MatchRecord, MatchStatus } from '@/types/match';
import {
  matchBuyerWithProperties,
  matchPropertyWithBuyers,
  buildMatchRecordData,
  EvaluatedMatchCandidate,
} from './propertyMatcher';
import {
  matchBuyerWithProjects,
  buildNewProjectMatchRecordData,
  EvaluatedProjectCandidate,
} from './projectMatcher';
import {
  matchPatientWithProviders,
  buildIvfMatchRecordData,
  EvaluatedIvfCandidate,
} from './ivfMatcher';
import { MIN_MATCH_SCORE } from './scoring';
import { MIN_IVF_MATCH_SCORE } from './ivfScoring';

export interface MatchGenerationResult {
  evaluatedCount: number;
  qualifiedCount: number;
  createdCount: number;
  updatedCount: number;
  matches: MatchRecord[];
}

/**
 * Service orchestrator for generating, persisting, and auditing MatchRecords.
 */
export const MatchService = {
  /**
   * Generates matches for a specific buyer requirement against all verified properties.
   * Prevents duplicates and only creates records if matchScore >= MIN_MATCH_SCORE.
   */
  async generateMatchesForBuyer(
    buyerId: string,
    performedBy: string = 'Authorized Admin'
  ): Promise<MatchGenerationResult> {
    const [buyer, allProperties, existingMatches] = await Promise.all([
      DataService.getBuyerRequirementById(buyerId),
      DataService.getProperties(),
      DataService.getMatchesForDemand(buyerId),
    ]);

    if (!buyer) {
      throw new Error(`Buyer requirement with ID ${buyerId} not found`);
    }

    const evaluated = matchBuyerWithProperties(buyer, allProperties, {
      minThreshold: MIN_MATCH_SCORE,
      includeBelowThreshold: false,
    });

    return await this.persistEvaluatedMatches(evaluated, existingMatches, performedBy);
  },

  /**
   * Generates matches for a specific verified property against all active buyers.
   */
  async generateMatchesForProperty(
    propertyId: string,
    performedBy: string = 'Authorized Admin'
  ): Promise<MatchGenerationResult> {
    const [property, allBuyers, existingMatches] = await Promise.all([
      DataService.getPropertyById(propertyId),
      DataService.getBuyerRequirements(),
      DataService.getMatchesForSupply(propertyId),
    ]);

    if (!property) {
      throw new Error(`Property with ID ${propertyId} not found`);
    }

    const evaluated = matchPropertyWithBuyers(property, allBuyers, {
      minThreshold: MIN_MATCH_SCORE,
      includeBelowThreshold: false,
    });

    return await this.persistEvaluatedMatches(evaluated, existingMatches, performedBy);
  },

  /**
   * Generates matches across all active buyer requirements and verified properties.
   * Processes in controlled in-memory batches to avoid browser/network freezing.
   */
  async generateAllMatches(
    performedBy: string = 'System Admin'
  ): Promise<MatchGenerationResult> {
    const [allBuyers, allProperties, allMatches] = await Promise.all([
      DataService.getBuyerRequirements(),
      DataService.getProperties(),
      DataService.getMatches(),
    ]);

    let totalEvaluated = 0;
    const allEvaluated: EvaluatedMatchCandidate[] = [];

    for (const buyer of allBuyers) {
      const candidates = matchBuyerWithProperties(buyer, allProperties, {
        minThreshold: MIN_MATCH_SCORE,
        includeBelowThreshold: false,
      });
      totalEvaluated += candidates.length;
      allEvaluated.push(...candidates);
    }

    const result = await this.persistEvaluatedMatches(allEvaluated, allMatches, performedBy);
    result.evaluatedCount = totalEvaluated;
    return result;
  },

  /**
   * Helper that checks for duplicates, updates pending matches, or creates new MatchRecords.
   */
  async persistEvaluatedMatches(
    evaluatedCandidates: EvaluatedMatchCandidate[],
    existingMatches: MatchRecord[],
    performedBy: string
  ): Promise<MatchGenerationResult> {
    let createdCount = 0;
    let updatedCount = 0;
    const persistedMatches: MatchRecord[] = [];

    for (const candidate of evaluatedCandidates) {
      const buyerId = candidate.buyer.id;
      const propId = candidate.property.id;

      // Duplicate Check: Check if a match for this pair already exists
      const existing = existingMatches.find(
        (m) =>
          (m.demandId === buyerId || m.buyerRequirementId === buyerId) &&
          (m.supplyId === propId || m.propertyId === propId)
      );

      const recordInput = buildMatchRecordData(candidate, performedBy);

      if (existing) {
        // If match already exists and has not been reviewed yet (pending-review/candidate), update with fresh score
        if (existing.status === 'pending-review' || existing.status === 'candidate') {
          const now = new Date().toISOString();
          const updates: Partial<MatchRecord> = {
            matchScore: recordInput.matchScore,
            overallScore: recordInput.overallScore,
            matchBand: recordInput.matchBand,
            scoringVersion: recordInput.scoringVersion,
            scoreBreakdown: recordInput.scoreBreakdown,
            criteriaBreakdown: recordInput.criteriaBreakdown,
            reasons: recordInput.reasons,
            updatedAt: now,
          };

          await DataService.updateMatch(existing.id, updates);
          updatedCount++;
          persistedMatches.push({ ...existing, ...updates });
        } else {
          // If already approved or rejected, preserve manual decision
          persistedMatches.push(existing);
        }
      } else {
        // Create new MatchRecord
        const created = await DataService.createMatch(recordInput);
        createdCount++;
        persistedMatches.push(created);
      }
    }

    return {
      evaluatedCount: evaluatedCandidates.length,
      qualifiedCount: evaluatedCandidates.length,
      createdCount,
      updatedCount,
      matches: persistedMatches,
    };
  },

  /**
   * Approves a MatchRecord (Step 25).
   * Moves status to 'admin-approved' and records audit timestamp & staff identity.
   */
  async approveMatch(
    matchId: string,
    approvedBy: string,
    adminNotes?: string
  ): Promise<void> {
    const now = new Date().toISOString();
    const updates: Partial<MatchRecord> = {
      status: 'admin-approved',
      approvedBy,
      approvedAt: now,
      adminNotes: adminNotes || undefined,
      updatedAt: now,
    };

    await DataService.updateMatch(matchId, cleanFirestoreData(updates));

    // Automatically & idempotently create CRM lead from approved match (Steps 16 & 17)
    try {
      const match = await DataService.getMatchById(matchId);
      if (match?.matchType === 'ivf') {
        await DataService.createLeadFromApprovedIvfMatch(matchId, approvedBy, 'admin');
      } else if (match?.matchType === 'new-property') {
        await DataService.createLeadFromApprovedNewProjectMatch(matchId, approvedBy, 'admin');
      } else {
        await DataService.createLeadFromApprovedMatch(matchId, approvedBy, 'admin');
      }
    } catch (leadErr) {
      console.warn('Non-fatal: could not create CRM lead from approved match:', leadErr);
    }
  },

  /**
   * Rejects a MatchRecord with mandatory auditable reason (Step 25).
   * Never deletes the record.
   */
  async rejectMatch(
    matchId: string,
    rejectedBy: string,
    reason: string,
    adminNotes?: string
  ): Promise<void> {
    const now = new Date().toISOString();
    const updates: Partial<MatchRecord> = {
      status: 'rejected',
      rejectedBy,
      rejectedAt: now,
      rejectionReason: reason,
      adminNotes: adminNotes || undefined,
      updatedAt: now,
    };

    await DataService.updateMatch(matchId, cleanFirestoreData(updates));
  },

  /**
   * Generates matches for a specific buyer requirement against all verified new property projects.
   */
  async generateMatchesForNewProjects(
    buyerId: string,
    performedBy: string = 'Authorized Admin'
  ): Promise<MatchGenerationResult> {
    const [buyer, allProjects, allBuilders, allInventories, existingMatches] = await Promise.all([
      DataService.getBuyerRequirementById(buyerId),
      DataService.getProjects(),
      DataService.getBuilders(),
      DataService.getProjectInventories(),
      DataService.getMatchesForDemand(buyerId),
    ]);

    if (!buyer) {
      throw new Error(`Buyer requirement with ID ${buyerId} not found`);
    }

    const evaluated = matchBuyerWithProjects(buyer, allProjects, allBuilders, allInventories, {
      minThreshold: MIN_MATCH_SCORE,
      includeBelowThreshold: false,
    });

    return await this.persistEvaluatedProjectMatches(evaluated, existingMatches, performedBy);
  },

  /**
   * Generates matches for a specific verified project against all active buyers.
   */
  async generateMatchesForProject(
    projectId: string,
    performedBy: string = 'Authorized Admin'
  ): Promise<MatchGenerationResult> {
    const [project, allBuyers, allBuilders, allInventories, existingMatches] = await Promise.all([
      DataService.getProjectById(projectId),
      DataService.getBuyerRequirements(),
      DataService.getBuilders(),
      DataService.getProjectInventories(projectId),
      DataService.getMatchesForSupply(projectId),
    ]);

    if (!project) {
      throw new Error(`Project with ID ${projectId} not found`);
    }

    const builder = allBuilders.find((b) => b.id === project.builderId);
    let totalEvaluated: EvaluatedProjectCandidate[] = [];

    for (const buyer of allBuyers) {
      const candidates = matchBuyerWithProjects(buyer, [project], builder ? [builder] : [], allInventories, {
        minThreshold: MIN_MATCH_SCORE,
        includeBelowThreshold: false,
      });
      totalEvaluated.push(...candidates);
    }

    return await this.persistEvaluatedProjectMatches(totalEvaluated, existingMatches, performedBy);
  },

  /**
   * Persists evaluated new-property candidates into MatchRecords.
   */
  async persistEvaluatedProjectMatches(
    evaluatedCandidates: EvaluatedProjectCandidate[],
    existingMatches: MatchRecord[],
    performedBy: string
  ): Promise<MatchGenerationResult> {
    let createdCount = 0;
    let updatedCount = 0;
    const persistedMatches: MatchRecord[] = [];

    for (const candidate of evaluatedCandidates) {
      const buyerId = candidate.buyer.id;
      const projId = candidate.project.id;

      // Duplicate Check
      const existing = existingMatches.find(
        (m) =>
          (m.demandId === buyerId || m.buyerRequirementId === buyerId) &&
          (m.supplyId === projId || m.projectId === projId)
      );

      const recordInput = buildNewProjectMatchRecordData(candidate, performedBy);

      if (existing) {
        if (existing.status === 'pending-review' || existing.status === 'candidate') {
          const now = new Date().toISOString();
          const updates: Partial<MatchRecord> = {
            matchScore: recordInput.matchScore,
            overallScore: recordInput.overallScore,
            matchBand: recordInput.matchBand,
            scoringVersion: recordInput.scoringVersion,
            scoreBreakdown: recordInput.scoreBreakdown,
            criteriaBreakdown: recordInput.criteriaBreakdown,
            reasons: recordInput.reasons,
            inventoryId: recordInput.inventoryId,
            builderId: recordInput.builderId,
            updatedAt: now,
          };

          await DataService.updateMatch(existing.id, updates);
          updatedCount++;
          persistedMatches.push({ ...existing, ...updates });
        } else {
          persistedMatches.push(existing);
        }
      } else {
        const created = await DataService.createMatch(recordInput);
        createdCount++;
        persistedMatches.push(created);
      }
    }

    return {
      evaluatedCount: evaluatedCandidates.length,
      qualifiedCount: evaluatedCandidates.length,
      createdCount,
      updatedCount,
      matches: persistedMatches,
    };
  },

  /**
   * Generates preference-based matches for an IVF patient requirement against all verified, active IVF providers.
   */
  async generateMatchesForIvf(
    requirementId: string,
    performedBy: string = 'Authorized Admin'
  ): Promise<MatchGenerationResult> {
    const [requirement, allProviders, existingMatches] = await Promise.all([
      DataService.getIvfRequirementById(requirementId),
      DataService.getIvfProviders(),
      DataService.getMatchesForDemand(requirementId),
    ]);

    if (!requirement) {
      throw new Error(`IVF Patient requirement with ID ${requirementId} not found`);
    }

    const evaluated = matchPatientWithProviders(requirement, allProviders, {
      minThreshold: MIN_IVF_MATCH_SCORE,
      includeBelowThreshold: false,
    });

    return await this.persistEvaluatedIvfMatches(evaluated, existingMatches, performedBy);
  },

  /**
   * Generates matches for a specific verified IVF provider against all active patient requirements.
   */
  async generateMatchesForIvfProvider(
    providerId: string,
    performedBy: string = 'Authorized Admin'
  ): Promise<MatchGenerationResult> {
    const [provider, allRequirements, existingMatches] = await Promise.all([
      DataService.getIvfProviderById(providerId),
      DataService.getIvfRequirements(),
      DataService.getMatchesForSupply(providerId),
    ]);

    if (!provider) {
      throw new Error(`IVF Provider with ID ${providerId} not found`);
    }

    let totalEvaluated: EvaluatedIvfCandidate[] = [];

    for (const req of allRequirements) {
      const candidates = matchPatientWithProviders(req, [provider], {
        minThreshold: MIN_IVF_MATCH_SCORE,
        includeBelowThreshold: false,
      });
      totalEvaluated.push(...candidates);
    }

    return await this.persistEvaluatedIvfMatches(totalEvaluated, existingMatches, performedBy);
  },

  /**
   * Generates matches across all active IVF patient requirements and verified IVF providers.
   */
  async generateAllIvfMatches(
    performedBy: string = 'Authorized Admin'
  ): Promise<MatchGenerationResult> {
    const [allRequirements, allProviders, existingMatches] = await Promise.all([
      DataService.getIvfRequirements(),
      DataService.getIvfProviders(),
      DataService.getMatches(),
    ]);

    let totalEvaluated: EvaluatedIvfCandidate[] = [];

    for (const req of allRequirements) {
      if (req.status && req.status !== 'active') continue;
      const candidates = matchPatientWithProviders(req, allProviders, {
        minThreshold: MIN_IVF_MATCH_SCORE,
        includeBelowThreshold: false,
      });
      totalEvaluated.push(...candidates);
    }

    return await this.persistEvaluatedIvfMatches(totalEvaluated, existingMatches, performedBy);
  },

  /**
   * Persists evaluated IVF candidates into MatchRecords (Step 13).
   */
  async persistEvaluatedIvfMatches(
    evaluatedCandidates: EvaluatedIvfCandidate[],
    existingMatches: MatchRecord[],
    performedBy: string
  ): Promise<MatchGenerationResult> {
    let createdCount = 0;
    let updatedCount = 0;
    const persistedMatches: MatchRecord[] = [];

    for (const candidate of evaluatedCandidates) {
      const reqId = candidate.requirement.id;
      const provId = candidate.provider.id;

      // Duplicate Check
      const existing = existingMatches.find(
        (m) =>
          (m.demandId === reqId || m.ivfRequirementId === reqId) &&
          (m.supplyId === provId || m.ivfProviderId === provId)
      );

      const recordInput = buildIvfMatchRecordData(candidate, performedBy);

      if (existing) {
        if (existing.status === 'pending-review' || existing.status === 'candidate') {
          const now = new Date().toISOString();
          const updates: Partial<MatchRecord> = {
            matchScore: recordInput.matchScore,
            overallScore: recordInput.overallScore,
            matchBand: recordInput.matchBand,
            scoringVersion: recordInput.scoringVersion,
            scoreBreakdown: recordInput.scoreBreakdown,
            criteriaBreakdown: recordInput.criteriaBreakdown,
            reasons: recordInput.reasons,
            ivfProviderId: recordInput.ivfProviderId,
            ivfRequirementId: recordInput.ivfRequirementId,
            providerName: recordInput.providerName,
            serviceInterest: recordInput.serviceInterest,
            updatedAt: now,
          };

          await DataService.updateMatch(existing.id, updates);
          updatedCount++;
          persistedMatches.push({ ...existing, ...updates });
        } else {
          persistedMatches.push(existing);
        }
      } else {
        const created = await DataService.createMatch(recordInput);
        createdCount++;
        persistedMatches.push(created);
      }
    }

    return {
      evaluatedCount: evaluatedCandidates.length,
      qualifiedCount: evaluatedCandidates.length,
      createdCount,
      updatedCount,
      matches: persistedMatches,
    };
  },
};
