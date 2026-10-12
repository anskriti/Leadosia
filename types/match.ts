export type MatchVertical =
  | 'real-estate'
  | 'ivf'
  | 'healthcare'
  | 'education'
  | 'b2b'
  | 'other';

export type DemandType = 'buyer-requirement' | 'patient-requirement' | 'customer-inquiry';

export type SupplyType = 'property' | 'builder-project' | 'partner-provider';

export type MatchStatus =
  | 'candidate'
  | 'pending-review'
  | 'admin-approved'
  | 'rejected'
  | 'potential'
  | 'suggested'
  | 'connected'
  | 'site-visit'
  | 'converted';

export type MatchBand =
  | 'Excellent Match'
  | 'Strong Match'
  | 'Potential Match'
  | 'Weak Match'
  | 'Poor Match';

export interface ScoreItemBreakdown {
  score: number;
  max: number;
  reason: string;
}

export interface DetailedScoreBreakdown {
  location?: ScoreItemBreakdown;
  budget?: ScoreItemBreakdown;
  bhk?: ScoreItemBreakdown;
  propertyType?: ScoreItemBreakdown;
  area?: ScoreItemBreakdown;
  furnishing?: ScoreItemBreakdown;
  parking?: ScoreItemBreakdown;
  timeline?: ScoreItemBreakdown;
  serviceInterest?: ScoreItemBreakdown;
  consultationMode?: ScoreItemBreakdown;
  language?: ScoreItemBreakdown;
  availability?: ScoreItemBreakdown;
  preferences?: ScoreItemBreakdown;
  [key: string]: ScoreItemBreakdown | any;
}

export interface MatchCriteriaBreakdown {
  locationMatch?: boolean;
  budgetMatch?: boolean;
  configurationMatch?: boolean;
  timelineMatch?: boolean;
  scoreContribution?: Record<string, number>;
  [key: string]: any;
}

export interface MatchRecord {
  id: string;
  vertical: MatchVertical;

  // Demand Side
  demandType: DemandType;
  demandId: string; // e.g. buyerRequirement ID
  demandName: string;
  buyerRequirementId?: string; // alias for demandId

  // Supply Side
  supplyType: SupplyType;
  supplyId: string; // e.g. Property ID or Partner ID or Project ID
  supplyTitle: string;
  propertyId?: string; // alias for supplyId
  sellerId?: string; // Reference to seller ID (never seller contact details)

  // Phase 7 New Property Project linkage & Phase 8 IVF linkage
  matchType?: 'resale' | 'new-property' | 'ivf';
  projectId?: string;
  projectTitle?: string;
  inventoryId?: string;
  builderId?: string;
  ivfProviderId?: string;
  ivfRequirementId?: string;
  providerName?: string;
  serviceInterest?: string;

  // Calculation & Scoring
  matchScore: number; // 0 - 100
  overallScore?: number; // alias for matchScore
  matchBand: MatchBand;
  scoringVersion: string; // e.g. "v1"
  scoreBreakdown?: DetailedScoreBreakdown;
  criteriaBreakdown: MatchCriteriaBreakdown | any;
  reasons: string[];

  // State & Outcome
  status: MatchStatus;
  adminNotes?: string;
  rejectionReason?: string;
  generatedBy: string; // 'system' | user identifier
  approvedBy?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  leadId?: string; // Links to created / assigned Lead if connection is initiated

  createdAt: string;
  updatedAt: string;
}
