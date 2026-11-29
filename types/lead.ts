export type IndustryType =
  | 'real-estate'
  | 'ivf-fertility'
  | 'ivf'
  | 'study-abroad-events'
  | 'healthcare'
  | 'b2b'
  | 'other';

export type LeadType =
  | 'general'
  | 'specific'
  | 'business-enquiry'
  | 'growth-audit'
  | 'consultation-call'
  | 'buyer-property-match'
  | 'buyer-new-property-match'
  | 'project-enquiry'
  | 'ivf-provider-match'
  | 'ivf-enquiry';

export type MarketplaceLeadStatus =
  | 'new'
  | 'assigned'
  | 'contact_pending'
  | 'contact_authorized'
  | 'contacted'
  | 'visit_requested'
  | 'visit_scheduled'
  | 'visit_completed'
  | 'negotiation'
  | 'converted'
  | 'lost'
  | 'closed';

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'interested'
  | 'qualified'
  | 'delivered'
  | 'appointment'
  | 'converted'
  | 'lost'
  | 'invalid'
  | 'assigned'
  | 'contact_pending'
  | 'contact_authorized'
  | 'visit_requested'
  | 'visit_scheduled'
  | 'visit_completed'
  | 'negotiation'
  | 'closed';

export type LeadPriority = 'low' | 'medium' | 'high' | 'urgent';

export type ContactAuthorizationStatus =
  | 'not_requested'
  | 'requested'
  | 'approved'
  | 'declined'
  | 'revoked';

export type AssignedRole = 'admin' | 'sales' | 'partner' | 'client' | null;

export type FinalDealOutcome =
  | 'property_sold'
  | 'buyer_withdrew'
  | 'seller_withdrew'
  | 'price_mismatch'
  | 'duplicate'
  | 'not_interested'
  | 'property_unavailable'
  | 'other';

export interface LeadAssignment {
  id: string;
  leadId: string;
  assigneeId: string;
  assigneeName?: string;
  assigneeRole: 'admin' | 'sales' | 'partner' | 'client';
  assignedBy: string;
  assignedAt: string;
  status: 'active' | 'reassigned' | 'revoked';
  reason?: string;
  previousAssigneeId?: string | null;
  previousAssigneeName?: string | null;
  createdAt: string;
  updatedAt: string;
}

export type IntentLevel = 'very-high' | 'high' | 'medium' | 'low';

export interface ScoreFactor {
  label: string;
  points: number;
  maxPoints: number;
  matched: boolean;
  reason: string;
}

export interface ScoreBreakdown {
  budgetMatch: number;
  locationMatch: number;
  timelineMatch: number;
  requirementMatch: number;
  engagementMatch: number;
  factors: ScoreFactor[];
}

export interface MarketingAttribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingPage: string;
  referrer?: string;
  device?: 'mobile' | 'tablet' | 'desktop';
  ipApprox?: string;
  timestamp: string;
}

export interface LeadActivity {
  id: string;
  leadId: string;
  activityType:
    | 'lead_created'
    | 'qualified'
    | 'score_updated'
    | 'assigned'
    | 'delivered'
    | 'client_contacted'
    | 'status_changed'
    | 'appointment_booked'
    | 'feedback_received'
    | 'note_added'
    | 'assignment_changed'
    | 'contact_auth_requested'
    | 'contact_auth_approved'
    | 'contact_auth_revoked'
    | 'contact_event_recorded'
    | 'site_visit_created'
    | 'site_visit_updated'
    | 'follow_up_scheduled'
    | 'follow_up_completed'
    | 'meeting_scheduled'
    | 'deal_outcome_recorded';
  description: string;
  performedBy: string; // 'System' or user name
  timestamp: string;
  meta?: Record<string, any>;
}

export interface ClientFeedback {
  category: 'relevant' | 'not-relevant' | 'duplicate' | 'invalid' | 'wrong-requirement' | 'already-converted';
  comment?: string;
  submittedAt: string;
}

export interface Lead {
  id: string;
  leadType: LeadType;
  name: string;
  email: string;
  phone: string;
  company?: string;
  industry: IndustryType;
  industryData: Record<string, any>; // e.g. BHK, preferred location, treatment, company size
  budget?: string;
  timeline?: string;
  location?: string;
  notes?: string;
  source: string;
  campaignId?: string;
  campaignName?: string;
  landingPage: string;
  attribution: MarketingAttribution;
  score: number; // 0 - 100
  intent: IntentLevel;
  scoreBreakdown: ScoreBreakdown;
  status: LeadStatus;
  assignedClientId?: string;
  assignedClientName?: string;
  deliveredAt?: string;
  feedback?: ClientFeedback;

  // Marketplace & Matching linkage (Phase 2-6 - backward-compatible)
  vertical?: IndustryType | 'real-estate' | 'ivf-fertility' | 'study-abroad-events' | 'healthcare' | 'b2b' | 'other';
  demandType?: 'buyer-requirement' | 'property-seller' | 'builder-partner' | 'ivf-patient' | 'ivf-provider' | 'general';
  propertyId?: string;
  partnerId?: string;
  sellerId?: string;
  buyerRequirementId?: string;
  matchId?: string;
  matchScore?: number;
  matchBand?: string;
  projectId?: string;
  builderId?: string;
  inventoryId?: string;
  ivfProviderId?: string;
  ivfRequirementId?: string;
  consultationId?: string;

  // Phase 6 CRM extensions
  leadPriority?: LeadPriority;
  assignedTo?: string | null;
  assignedRole?: AssignedRole;
  assignedName?: string;
  assignedAt?: string | null;
  contactAuthorizationStatus?: ContactAuthorizationStatus;
  contactAuthorizedAt?: string | null;
  contactAuthorizedBy?: string | null;
  contactAuthReason?: string | null;
  lastContactedAt?: string | null;
  nextFollowUpAt?: string | null;
  followUpNotes?: string | null;

  // Deal Outcome tracking
  dealOutcome?:
    | 'pending'
    | 'site-visit'
    | 'negotiation'
    | 'token-received'
    | 'closed-won'
    | 'closed-lost'
    | 'converted'
    | 'lost'
    | 'on_hold';
  finalOutcome?: FinalDealOutcome;
  conversionDate?: string | null;
  conversionNotes?: string | null;
  lossReason?: string | null;

  // Phase 9 Operations & SLA extensions
  slaPolicyId?: string;
  slaDueAt?: string | null;
  firstResponseAt?: string | null;
  slaStatus?: 'on_track' | 'due_soon' | 'breached' | 'completed' | 'paused';
  escalatedAt?: string | null;
  escalatedBy?: string | null;
  escalationReason?: string | null;
  escalationLevel?: number | string;

  consent?: boolean;
  userId?: string;
  botField?: string;

  createdAt: string;
  updatedAt: string;
}
