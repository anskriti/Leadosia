export type IndustryType =
  | 'real-estate'
  | 'ivf-fertility'
  | 'study-abroad-events'
  | 'healthcare'
  | 'b2b'
  | 'other';

export type LeadType = 'general' | 'specific' | 'business-enquiry' | 'growth-audit' | 'consultation-call';

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'interested'
  | 'qualified'
  | 'delivered'
  | 'appointment'
  | 'converted'
  | 'lost'
  | 'invalid';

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
    | 'note_added';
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
  createdAt: string;
  updatedAt: string;
}
