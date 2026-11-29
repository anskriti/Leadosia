import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isRealFirebaseConfigured, getFirebaseConnectionStatus, auth, app } from './config';
import {
  initialLeads,
  initialClients,
  initialCampaigns,
  initialAppointments,
  initialBlogPosts,
  initialCaseStudies,
} from './initialData';
import {
  Lead,
  LeadStatus,
  LeadActivity,
  ClientFeedback,
  LeadAssignment,
  LeadPriority,
  ContactAuthorizationStatus,
  AssignedRole,
  FinalDealOutcome,
} from '@/types/lead';
import { LeadEvent, LeadEventType, LeadEventStatus } from '@/types/leadEvent';
import { SiteVisit, SiteVisitStatus } from '@/types/siteVisit';
import { Client } from '@/types/client';
import { Campaign } from '@/types/campaign';
import { Appointment, GrowthAuditSubmission } from '@/types/appointment';
import { BlogPost, CaseStudy } from '@/types/cms';
import { Subscriber } from '@/types/subscriber';
import { PublicFeedback } from '@/types/feedback';
import { Seller } from '@/types/seller';
import { Property, PropertyVerificationStatus, PublicPropertyCard, PublicPropertyDetail } from '@/types/property';
import { BuyerRequirement, BuyerRequirementStatus } from '@/types/buyerRequirement';
import { Partner, PartnerStatus, CommercialTermsStatus, PartnerVerificationStatus, PartnershipStatus } from '@/types/partner';
import {
  Project,
  ProjectStatus,
  ProjectVerificationStatus,
  ProjectMarketingStatus,
  PublicProjectCard,
  PublicProjectDetail,
} from '@/types/project';
import {
  ProjectInventory,
  PublicInventoryItem,
  InventoryAvailabilityStatus,
} from '@/types/projectInventory';
import { MatchRecord, MatchStatus } from '@/types/match';
import { LegalAgreementRecord, AgreementStatus } from '@/types/agreement';
import { PropertyDocumentItem } from '@/types/property';
import { ResalePropertyIntakeInput, BuyerRequirementInput } from '@/schemas/marketplace.schema';
import { newsletterSchema, publicFeedbackSchema } from '@/schemas/form.schema';
import { calculateLeadScore, LeadScoringInput } from '../scoring/scoringEngine';
import { trackConversionEvent } from './tracking';
import { isTimeSlotPassed } from '@/lib/utils/appointmentValidation';
import {
  IvfProvider,
  PublicIvfProviderCard,
  PublicIvfProviderDetail,
  ConsultationMode,
  ProviderVerificationStatus as IvfVerificationStatus,
  ProviderPartnershipStatus as IvfPartnershipStatus,
  ProviderMarketingStatus as IvfMarketingStatus,
} from '@/types/ivfProvider';
import { IvfRequirement, IvfRequirementStatus } from '@/types/ivfRequirement';
import { ProviderConsultation, ConsultationStatus } from '@/types/providerConsultation';
import { SlaPolicy, SlaStatus, LeadSlaEvaluation, DEFAULT_SLA_POLICIES } from '@/types/sla';
import { LeadDispute, DisputeStatus, DisputeReason } from '@/types/dispute';
import { AuditLogEntry, AuditAction, AuditEntityType } from '@/types/auditLog';
import { OperationsCalendarItem, RescheduleHistoryEntry } from '@/types/operationsCalendar';

const STORAGE_KEYS = {
  LEADS: 'leadosia_leads_v2',
  CLIENTS: 'leadosia_clients_v2',
  CAMPAIGNS: 'leadosia_campaigns_v2',
  APPOINTMENTS: 'leadosia_appointments_v2',
  AUDITS: 'leadosia_audits_v2',
  BLOGS: 'leadosia_blogs_v2',
  ACTIVITIES: 'leadosia_activities_v2',
  SUBSCRIBERS: 'leadosia_subscribers_v2',
  FEEDBACK: 'leadosia_feedback_v2',
  SELLERS: 'leadosia_sellers_v2',
  PROPERTIES: 'leadosia_properties_v2',
  BUYER_REQUIREMENTS: 'leadosia_buyer_requirements_v2',
  PARTNERS: 'leadosia_partners_v2',
  MATCHES: 'leadosia_matches_v2',
  AGREEMENTS: 'leadosia_agreements_v2',
  SITE_VISITS: 'leadosia_site_visits_v2',
  LEAD_EVENTS: 'leadosia_lead_events_v2',
  LEAD_ASSIGNMENTS: 'leadosia_lead_assignments_v2',
  PROJECTS: 'leadosia_projects_v2',
  PROJECT_INVENTORY: 'leadosia_project_inventory_v2',
  IVF_REQUIREMENTS: 'leadosia_ivf_requirements_v2',
  PROVIDER_CONSULTATIONS: 'leadosia_provider_consultations_v2',
  SLA_POLICIES: 'leadosia_sla_policies_v2',
  LEAD_DISPUTES: 'leadosia_lead_disputes_v2',
  AUDIT_LOGS: 'leadosia_audit_logs_v2',
  AUTH_PROFILE: 'leadosia_auth_profile',
};

const inMemoryFallbackStore: Record<string, string> = {};

// Helper for localStorage state fallback (with in-memory store for Node/test/SSR)
function getLocalItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    const memItem = inMemoryFallbackStore[key];
    return memItem ? JSON.parse(memItem) : fallback;
  }
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocalItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') {
    inMemoryFallbackStore[key] = JSON.stringify(value);
    return;
  }
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving local item', e);
  }
}

/**
 * Safe Diagnostic Logger for Firestore Operations
 * Strictly avoids logging PII (passwords, OTPs, phone, email, full address, secrets).
 */
function logDiagnosticOp(
  operationName: string,
  collectionName: string,
  docPath: string,
  status: 'ATTEMPT' | 'SUCCESS' | 'ERROR',
  error?: any,
  operationType: string = 'setDoc'
) {
  const currentUser = auth?.currentUser;
  const authState = {
    authenticated: Boolean(currentUser),
    uid: currentUser ? currentUser.uid : null,
  };

  const payload: Record<string, any> = {
    operation: operationName,
    projectId: (app?.options as any)?.projectId || 'leadosia-ee9ad',
    database: '(default)',
    collection: collectionName,
    path: docPath,
    operationType,
    authStatus: authState.authenticated ? 'authenticated' : 'unauthenticated',
    uid: authState.uid,
    status,
  };

  if (error) {
    payload.errorCode = error?.code || 'unknown';
    payload.errorMessage = error?.message || String(error);
  }

  if (status === 'ERROR') {
    console.error('[DIAGNOSTIC_FIRESTORE_ERROR]', JSON.stringify(payload, null, 2));
  } else {
    console.info(`[DIAGNOSTIC_FIRESTORE_${status}]`, JSON.stringify(payload, null, 2));
  }
}

/**
 * Recursively removes any keys with `undefined` values from an object or array.
 * In Firestore, setDoc / addDoc / updateDoc rejects any field whose value is `undefined` with:
 * "Unsupported field value: undefined".
 * This function guarantees that only Firestore-safe values are passed.
 */
export function cleanFirestoreData<T>(input: T): T {
  if (input === null || input === undefined) {
    return input;
  }

  if (Array.isArray(input)) {
    return input
      .filter((item) => item !== undefined)
      .map((item) => (typeof item === 'object' && item !== null ? cleanFirestoreData(item) : item)) as unknown as T;
  }

  if (typeof input === 'object' && !(input instanceof Date)) {
    const output: Record<string, any> = {};
    for (const [key, value] of Object.entries(input as Record<string, any>)) {
      if (value !== undefined) {
        output[key] = typeof value === 'object' && value !== null ? cleanFirestoreData(value) : value;
      }
    }
    return output as T;
  }

  return input;
}

/**
 * Masks phone numbers to protect buyer and seller privacy until contact is authorized.
 * Example: "+91 98765 43210" -> "+91 XXXXX 43210"
 */
export function maskPhoneNumber(phone?: string | null): string {
  if (!phone) return '—';
  const clean = phone.trim();
  if (clean.length <= 4) return 'XXXX';
  const lastFour = clean.slice(-4);
  const prefix = clean.startsWith('+')
    ? clean.slice(0, clean.indexOf(' ') > 0 ? clean.indexOf(' ') : 3)
    : '';
  return prefix ? `${prefix} XXXXX ${lastFour}` : `XXXXX ${lastFour}`;
}

/**
 * Masks email addresses to protect buyer and seller privacy until contact is authorized.
 * Example: "ananya.sen@example.com" -> "a***@example.com"
 */
export function maskEmailAddress(email?: string | null): string {
  if (!email) return '—';
  const parts = email.trim().split('@');
  if (parts.length !== 2) return '***@***';
  const name = parts[0];
  const domain = parts[1];
  const maskedName = name.length <= 2 ? `${name[0]}*` : `${name[0]}***${name[name.length - 1]}`;
  return `${maskedName}@${domain}`;
}

/**
 * Validates lead lifecycle status transitions according to the Phase 6 state machine.
 */
export function canTransitionLeadStatus(
  currentStatus: LeadStatus,
  targetStatus: LeadStatus
): { allowed: boolean; reason?: string } {
  if (currentStatus === targetStatus) {
    return { allowed: true };
  }

  const validTransitions: Record<string, string[]> = {
    new: ['assigned', 'contact_pending', 'contacted', 'qualified', 'delivered', 'appointment', 'lost', 'invalid'],
    assigned: ['contact_pending', 'contact_authorized', 'contacted', 'assigned', 'lost'],
    contact_pending: ['contact_authorized', 'assigned', 'contacted', 'lost'],
    contact_authorized: ['contacted', 'visit_requested', 'visit_scheduled', 'assigned', 'lost'],
    contacted: ['visit_requested', 'visit_scheduled', 'negotiation', 'qualified', 'appointment', 'interested', 'lost', 'closed'],
    visit_requested: ['visit_scheduled', 'contacted', 'cancelled', 'lost'],
    visit_scheduled: ['visit_completed', 'visit_requested', 'rescheduled', 'no_show', 'cancelled', 'lost'],
    rescheduled: ['visit_scheduled', 'visit_completed', 'cancelled', 'lost'],
    visit_completed: ['negotiation', 'visit_scheduled', 'contacted', 'converted', 'closed', 'lost'],
    negotiation: ['converted', 'closed', 'visit_scheduled', 'contacted', 'lost'],
    qualified: ['delivered', 'appointment', 'contacted', 'negotiation', 'converted', 'lost'],
    delivered: ['appointment', 'contacted', 'negotiation', 'converted', 'lost'],
    appointment: ['visit_scheduled', 'visit_completed', 'contacted', 'converted', 'lost'],
    converted: ['closed'],
    closed: ['negotiation'],
    lost: ['new', 'assigned'],
    invalid: ['new'],
  };

  const allowedNext = validTransitions[currentStatus] || [];
  if (allowedNext.includes(targetStatus)) {
    return { allowed: true };
  }

  return {
    allowed: false,
    reason: `Cannot transition lead from "${currentStatus}" to "${targetStatus}". Allowed transitions: ${allowedNext.join(', ') || 'None (Terminal)'}.`,
  };
}

export const DataService = {
  getConnectionStatus() {
    return getFirebaseConnectionStatus();
  },

  // ---------------- LEADS ---------------- //
  async getLeads(): Promise<Lead[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Lead));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getLeads() failed on project leadosia-ee9ad:', err);
        throw err;
      }
    }
    const current = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    if (current.length === 0) {
      setLocalItem(STORAGE_KEYS.LEADS, initialLeads);
      return initialLeads;
    }
    return current;
  },

  async getLeadById(id: string): Promise<Lead | null> {
    const leads = await this.getLeads();
    return leads.find((l) => l.id === id) || null;
  },

  async deleteLead(id: string): Promise<void> {
    if (isRealFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'leads', id));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore deleteLead failed:', err);
        throw err;
      }
    }
    const current = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    setLocalItem(STORAGE_KEYS.LEADS, current.filter((l) => l.id !== id));
  },

  async createLead(rawInput: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    industry: Lead['industry'];
    industryData?: Record<string, any>;
    budget?: string;
    timeline?: string;
    location?: string;
    notes?: string;
    leadType?: Lead['leadType'];
    source?: string;
    campaignId?: string;
    campaignName?: string;
    landingPage?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmTerm?: string;
    utmContent?: string;
    referrer?: string;
    vertical?: Lead['vertical'];
    leadPriority?: Lead['leadPriority'];
    ivfRequirementId?: string;
    buyerRequirementId?: string;
    propertyId?: string;
    score?: number;
    intent?: Lead['intent'];
    scoreBreakdown?: Lead['scoreBreakdown'];
    id?: string;
    builderId?: string;
    partnerId?: string;
    assignedTo?: string;
    assignedRole?: Lead['assignedRole'];
    contactAuthorizationStatus?: Lead['contactAuthorizationStatus'];
    status?: Lead['status'];
    attribution?: Record<string, any>;
    consent?: boolean;
  }): Promise<Lead> {
    // 1. Calculate algorithmic 0-100 score & factors
    const scoringInput: LeadScoringInput = {
      industry: rawInput.industry,
      budget: rawInput.budget,
      location: rawInput.location,
      timeline: rawInput.timeline,
      phone: rawInput.phone,
      email: rawInput.email,
      requirements: rawInput.notes,
      customFields: rawInput.industryData,
    };
    const scoring = calculateLeadScore(scoringInput);

    const now = new Date().toISOString();
    const newLeadId = rawInput.id || `lead-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Clean industryData so it has no undefined values
    const cleanedIndustryData = cleanFirestoreData(rawInput.industryData || {});

    // Build clean attribution object (strictly omit undefined fields)
    const attribution: Record<string, any> = {
      utmSource: rawInput.utmSource || 'direct',
      landingPage: rawInput.landingPage || '/',
      device: typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop',
      timestamp: now,
    };
    if (rawInput.utmMedium) attribution.utmMedium = rawInput.utmMedium;
    if (rawInput.utmCampaign) attribution.utmCampaign = rawInput.utmCampaign;
    if (rawInput.utmTerm) attribution.utmTerm = rawInput.utmTerm;
    if (rawInput.utmContent) attribution.utmContent = rawInput.utmContent;
    if (rawInput.referrer) attribution.referrer = rawInput.referrer;

    // Build lead document without ANY undefined fields
    const leadDoc: Record<string, any> = {
      id: newLeadId,
      leadType: rawInput.leadType || 'general',
      name: rawInput.name.trim(),
      email: rawInput.email.trim(),
      phone: rawInput.phone.trim(),
      industry: rawInput.industry,
      industryData: cleanedIndustryData,
      source: rawInput.source || 'Website Organic / Direct',
      landingPage: rawInput.landingPage || '/',
      attribution,
      score: rawInput.score !== undefined ? rawInput.score : scoring.score,
      intent: rawInput.intent || scoring.intent,
      scoreBreakdown: rawInput.scoreBreakdown ? cleanFirestoreData(rawInput.scoreBreakdown) : cleanFirestoreData(scoring.breakdown),
      status: rawInput.status || 'new',
      consent: rawInput.consent !== undefined ? rawInput.consent : true,
      createdAt: now,
      updatedAt: now,
    };

    // Only add optional fields if they have a non-empty string or defined value
    if (rawInput.company && rawInput.company.trim()) {
      leadDoc.company = rawInput.company.trim();
    }
    if (rawInput.budget && rawInput.budget.trim()) {
      leadDoc.budget = rawInput.budget.trim();
    }
    if (rawInput.timeline && rawInput.timeline.trim()) {
      leadDoc.timeline = rawInput.timeline.trim();
    }
    if (rawInput.location && rawInput.location.trim()) {
      leadDoc.location = rawInput.location.trim();
    }
    if (rawInput.notes && rawInput.notes.trim()) {
      leadDoc.notes = rawInput.notes.trim();
    }
    if (rawInput.campaignId) {
      leadDoc.campaignId = rawInput.campaignId;
    }
    if (rawInput.campaignName) {
      leadDoc.campaignName = rawInput.campaignName;
    }
    if (rawInput.vertical) {
      leadDoc.vertical = rawInput.vertical;
    } else if (rawInput.industry) {
      leadDoc.vertical = rawInput.industry;
    }
    if (rawInput.leadPriority) {
      leadDoc.leadPriority = rawInput.leadPriority;
    }
    if (rawInput.ivfRequirementId) {
      leadDoc.ivfRequirementId = rawInput.ivfRequirementId;
    }
    if (rawInput.buyerRequirementId) {
      leadDoc.buyerRequirementId = rawInput.buyerRequirementId;
    }
    if (rawInput.propertyId) {
      leadDoc.propertyId = rawInput.propertyId;
    }
    if (rawInput.builderId) {
      leadDoc.builderId = rawInput.builderId;
    }
    if (rawInput.partnerId) {
      leadDoc.partnerId = rawInput.partnerId;
    }
    if (rawInput.assignedTo) {
      leadDoc.assignedTo = rawInput.assignedTo;
    }
    if (rawInput.assignedRole) {
      leadDoc.assignedRole = rawInput.assignedRole;
    }
    if (rawInput.contactAuthorizationStatus) {
      leadDoc.contactAuthorizationStatus = rawInput.contactAuthorizationStatus;
    }

    const safeLead = cleanFirestoreData(leadDoc) as Lead;

    // 2. Save to Firestore if available
    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('createLead (setDoc)', 'leads', `leads/${newLeadId}`, 'ATTEMPT');
      try {
        // Build public-safe lead payload strictly matching the public firestore rules whitelist:
        // ['id', 'name', 'phone', 'email', 'leadType', 'source', 'landingPage', 'notes', 'industry', 'vertical', 'company', 'industryData', 'consent', 'createdAt', 'botField', 'userId']
        const publicFirestoreLead: Record<string, any> = {
          id: newLeadId,
          name: safeLead.name,
          phone: safeLead.phone,
          email: safeLead.email,
          leadType: safeLead.leadType,
          source: safeLead.source,
          landingPage: safeLead.landingPage,
          industry: safeLead.industry,
          vertical: safeLead.vertical || safeLead.industry,
          consent: safeLead.consent !== undefined ? safeLead.consent : true,
          createdAt: safeLead.createdAt || now,
          industryData: {
            ...(safeLead.industryData || {}),
            ...(rawInput.budget ? { budget: rawInput.budget } : {}),
            ...(rawInput.timeline ? { timeline: rawInput.timeline } : {}),
            ...(rawInput.location ? { location: rawInput.location } : {}),
            ...(rawInput.propertyId ? { propertyId: rawInput.propertyId } : {}),
            ...(attribution ? { attribution } : {}),
          },
        };
        if (safeLead.notes) publicFirestoreLead.notes = safeLead.notes;
        if (safeLead.company) publicFirestoreLead.company = safeLead.company;
        if ((rawInput as any).botField !== undefined) publicFirestoreLead.botField = (rawInput as any).botField;
        if (auth?.currentUser?.uid) publicFirestoreLead.userId = auth.currentUser.uid;

        // Internal staff may persist complete operational fields (score, intent, status, assignments)
        const currentUserProfile = auth?.currentUser?.uid ? getLocalItem<any>(STORAGE_KEYS.AUTH_PROFILE, null) : null;
        const isStaffUser = currentUserProfile?.role && ['superAdmin', 'admin', 'marketing', 'sales', 'seo', 'editor', 'analyst'].includes(currentUserProfile.role);
        const payloadToWrite = isStaffUser ? safeLead : cleanFirestoreData(publicFirestoreLead);

        await setDoc(doc(db, 'leads', newLeadId), payloadToWrite);
        logDiagnosticOp('createLead (setDoc)', 'leads', `leads/${newLeadId}`, 'SUCCESS');
      } catch (err: any) {
        logDiagnosticOp('createLead (setDoc)', 'leads', `leads/${newLeadId}`, 'ERROR', err);
        console.error('[Firebase Error] Live Firestore createLead failed:', err);
        throw err;
      }
    }

    // 3. Save to local storage cache
    const existing = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    setLocalItem(STORAGE_KEYS.LEADS, [safeLead, ...existing]);

    // 4. Log initial activity
    await this.logActivity({
      leadId: newLeadId,
      activityType: 'lead_created',
      description: `Lead created from ${safeLead.source} with score ${safeLead.score}/100 (${safeLead.intent} intent).`,
      performedBy: 'System',
    });

    // 5. Fire conversion event
    trackConversionEvent({
      eventName: 'lead_created',
      category: safeLead.industry,
      label: safeLead.name,
      value: safeLead.score,
      leadId: safeLead.id,
      industry: safeLead.industry,
    });

    return safeLead;
  },

  async updateLeadStatus(id: string, newStatus: LeadStatus, performedBy = 'Admin User'): Promise<void> {
    const leads = await this.getLeads();
    const updated = leads.map((l) => {
      if (l.id === id) {
        return { ...l, status: newStatus, updatedAt: new Date().toISOString() };
      }
      return l;
    });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'leads', id), {
          status: newStatus,
          updatedAt: new Date().toISOString(),
        });
      } catch (err) {
        console.warn('Firestore update failed:', err);
      }
    }

    setLocalItem(STORAGE_KEYS.LEADS, updated);

    await this.logActivity({
      leadId: id,
      activityType: 'status_changed',
      description: `Status updated to "${newStatus.toUpperCase()}"`,
      performedBy,
    });
  },

  async assignLead(id: string, clientId: string, clientName: string, performedBy = 'Admin User'): Promise<void> {
    const now = new Date().toISOString();
    const leads = await this.getLeads();
    const updated = leads.map((l) => {
      if (l.id === id) {
        return {
          ...l,
          assignedClientId: clientId,
          assignedClientName: clientName,
          status: 'delivered' as LeadStatus,
          deliveredAt: now,
          updatedAt: now,
        };
      }
      return l;
    });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'leads', id), {
          assignedClientId: clientId,
          assignedClientName: clientName,
          status: 'delivered',
          deliveredAt: now,
          updatedAt: now,
        });
      } catch (err) {
        console.warn('Firestore update failed:', err);
      }
    }

    setLocalItem(STORAGE_KEYS.LEADS, updated);

    await this.logActivity({
      leadId: id,
      activityType: 'delivered',
      description: `Lead delivered to client: ${clientName}`,
      performedBy,
    });
  },

  async submitLeadFeedback(id: string, feedback: ClientFeedback): Promise<void> {
    const leads = await this.getLeads();
    const updated = leads.map((l) => {
      if (l.id === id) {
        return { ...l, feedback, updatedAt: new Date().toISOString() };
      }
      return l;
    });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'leads', id), {
          feedback,
          updatedAt: new Date().toISOString(),
        });
      } catch (err) {
        console.warn('Firestore feedback update failed:', err);
      }
    }

    setLocalItem(STORAGE_KEYS.LEADS, updated);

    await this.logActivity({
      leadId: id,
      activityType: 'feedback_received',
      description: `Client marked lead as "${feedback.category}". Note: ${feedback.comment || 'None'}`,
      performedBy: 'Client Portal',
    });
  },

  // ---------------- ACTIVITIES TIMELINE ---------------- //
  async getLeadActivities(leadId: string): Promise<LeadActivity[]> {
    const allActivities = getLocalItem<LeadActivity[]>(STORAGE_KEYS.ACTIVITIES, [
      {
        id: 'act-1',
        leadId: 'lead-re-101',
        activityType: 'lead_created',
        description: 'Lead submitted through Instagram Reel campaign with score 88/100',
        performedBy: 'System',
        timestamp: '2026-09-08T10:14:00Z',
      },
      {
        id: 'act-2',
        leadId: 'lead-re-101',
        activityType: 'qualified',
        description: 'Auto-qualified: Budget criteria exceeding ₹1 Cr and immediate buying timeframe verified',
        performedBy: 'Intelligence Engine',
        timestamp: '2026-09-08T10:15:00Z',
      },
      {
        id: 'act-3',
        leadId: 'lead-re-101',
        activityType: 'delivered',
        description: 'Assigned and delivered to Heritage Realty Developers (Match: 95%)',
        performedBy: 'Admin',
        timestamp: '2026-09-08T11:00:00Z',
      },
    ]);

    return allActivities.filter((a) => a.leadId === leadId).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  async logActivity(data: Omit<LeadActivity, 'id' | 'timestamp'>): Promise<LeadActivity> {
    const act: LeadActivity = {
      ...data,
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    const current = getLocalItem<LeadActivity[]>(STORAGE_KEYS.ACTIVITIES, []);
    setLocalItem(STORAGE_KEYS.ACTIVITIES, [act, ...current]);
    return act;
  },

  // ---------------- CLIENTS ---------------- //
  async getClients(): Promise<Client[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'clients'));
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Client));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getClients() failed:', err);
        throw err;
      }
    }
    return getLocalItem<Client[]>(STORAGE_KEYS.CLIENTS, []);
  },

  async getClientById(clientId: string): Promise<Client | null> {
    const clients = await this.getClients();
    return clients.find((c) => c.id === clientId) || null;
  },

  async createClient(client: Omit<Client, 'id' | 'createdAt' | 'updatedAt' | 'leadsDeliveredCount' | 'leadsConvertedCount'>): Promise<Client> {
    const now = new Date().toISOString();
    const newClientId = `client-${Date.now()}`;
    const newClient: Client = {
      ...client,
      id: newClientId,
      leadsDeliveredCount: 0,
      leadsConvertedCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'clients', newClientId), newClient);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createClient failed:', err);
        throw err;
      }
    }

    const clients = await this.getClients();
    setLocalItem(STORAGE_KEYS.CLIENTS, [newClient, ...clients]);
    return newClient;
  },

  async updateClient(id: string, updates: Partial<Client>): Promise<void> {
    const now = new Date().toISOString();
    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'clients', id), {
          ...updates,
          updatedAt: now,
        });
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateClient failed:', err);
        throw err;
      }
    }
    const clients = await this.getClients();
    setLocalItem(
      STORAGE_KEYS.CLIENTS,
      clients.map((c) => (c.id === id ? { ...c, ...updates, updatedAt: now } : c))
    );
  },

  async deleteClient(id: string): Promise<void> {
    if (isRealFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'clients', id));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore deleteClient failed:', err);
        throw err;
      }
    }
    const clients = await this.getClients();
    setLocalItem(
      STORAGE_KEYS.CLIENTS,
      clients.filter((c) => c.id !== id)
    );
  },

  // ---------------- CAMPAIGNS ---------------- //
  async getCampaigns(): Promise<Campaign[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'campaigns'));
        return snap.docs.map((d) => ({ ...d.data(), id: d.id } as Campaign));
      } catch (err) {
        console.warn('Firestore getCampaigns failed, falling back to local storage:', err);
      }
    }
    return getLocalItem<Campaign[]>(STORAGE_KEYS.CAMPAIGNS, []);
  },

  async createCampaign(camp: Omit<Campaign, 'id'> & { id?: string }): Promise<Campaign> {
    // 1. Ensure ONE generated ID consistently for both Firestore document path and id field
    const campaignId = camp.id && typeof camp.id === 'string' && camp.id.trim() !== ''
      ? camp.id.trim()
      : `camp-${Date.now()}`;

    // 2. Build base campaign object with valid, defined required fields
    const campaignDoc: Campaign = {
      id: campaignId,
      name: (camp.name || '').trim(),
      industry: camp.industry || 'real-estate',
      platform: camp.platform || 'Google Ads',
      landingPageUrl: (camp.landingPageUrl || '/contact').trim(),
      budgetMonthly: Number(camp.budgetMonthly) || 0,
      spendToDate: Number(camp.spendToDate) || 0,
      impressions: Number(camp.impressions) || 0,
      clicks: Number(camp.clicks) || 0,
      leadsGenerated: Number(camp.leadsGenerated) || 0,
      qualifiedLeads: Number(camp.qualifiedLeads) || 0,
      appointments: Number(camp.appointments) || 0,
      conversions: Number(camp.conversions) || 0,
      status: camp.status || 'active',
      startDate: (camp.startDate || '').trim() || new Date().toISOString().split('T')[0],
    };

    // 3. Check all optional campaign fields for undefined / empty values
    if (camp.clientId && typeof camp.clientId === 'string' && camp.clientId.trim() !== '') {
      campaignDoc.clientId = camp.clientId.trim();
    }
    if (camp.clientName && typeof camp.clientName === 'string' && camp.clientName.trim() !== '') {
      campaignDoc.clientName = camp.clientName.trim();
    }
    if (camp.endDate && typeof camp.endDate === 'string' && camp.endDate.trim() !== '') {
      campaignDoc.endDate = camp.endDate.trim();
    }

    // 4. Guarantee no field sent to Firestore contains undefined
    const safeCampaign = cleanFirestoreData(campaignDoc) as Campaign;
    // Strictly verify ID consistency
    safeCampaign.id = campaignId;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'campaigns', campaignId), safeCampaign);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createCampaign failed:', err);
        throw err;
      }
    }

    const list = await this.getCampaigns();
    setLocalItem(
      STORAGE_KEYS.CAMPAIGNS,
      [safeCampaign, ...list.filter((c) => c.id !== campaignId)]
    );
    return safeCampaign;
  },

  async updateCampaign(id: string, updates: Partial<Campaign>): Promise<void> {
    const safeUpdates = cleanFirestoreData(updates);
    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'campaigns', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateCampaign failed:', err);
        throw err;
      }
    }
    const list = await this.getCampaigns();
    setLocalItem(
      STORAGE_KEYS.CAMPAIGNS,
      list.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  },

  async deleteCampaign(id: string): Promise<void> {
    if (isRealFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'campaigns', id));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore deleteCampaign failed:', err);
        throw err;
      }
    }
    const list = await this.getCampaigns();
    setLocalItem(
      STORAGE_KEYS.CAMPAIGNS,
      list.filter((c) => c.id !== id)
    );
  },

  // ---------------- APPOINTMENTS ---------------- //
  async getAppointments(): Promise<Appointment[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Appointment));
      } catch (err) {
        console.warn('Firestore getAppointments failed, falling back to local storage:', err);
      }
    }
    return getLocalItem<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, []);
  },

  async createAppointment(appt: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Promise<Appointment> {
    if (isTimeSlotPassed(appt.date, appt.timeSlot)) {
      throw new Error('This time slot has already passed. Please choose a future time.');
    }

    const now = new Date().toISOString();
    const newApptId = `appt-${Date.now()}`;
    const newAppt: Appointment = {
      ...appt,
      id: newApptId,
      status: 'upcoming',
      createdAt: now,
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'appointments', newApptId), newAppt);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createAppointment failed:', err);
        throw err;
      }
    }

    const list = await this.getAppointments();
    setLocalItem(STORAGE_KEYS.APPOINTMENTS, [newAppt, ...list]);

    trackConversionEvent({
      eventName: 'appointment_booked',
      category: 'Appointment',
      label: newAppt.name,
      value: 250,
    });

    return newAppt;
  },

  async deleteAppointment(id: string): Promise<void> {
    if (isRealFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'appointments', id));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore deleteAppointment failed:', err);
        throw err;
      }
    }
    const list = await this.getAppointments();
    setLocalItem(
      STORAGE_KEYS.APPOINTMENTS,
      list.filter((a) => a.id !== id)
    );
  },

  // ---------------- GROWTH AUDITS ---------------- //
  async getGrowthAudits(): Promise<GrowthAuditSubmission[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'growthAudits'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        if (!snap.empty) {
          return snap.docs.map((d) => ({ id: d.id, ...d.data() } as GrowthAuditSubmission));
        }
      } catch (err) {
        console.warn('Firestore getGrowthAudits failed, falling back to local storage:', err);
      }
    }
    return getLocalItem<GrowthAuditSubmission[]>(STORAGE_KEYS.AUDITS, []);
  },

  async createGrowthAudit(audit: Omit<GrowthAuditSubmission, 'id' | 'createdAt'>): Promise<GrowthAuditSubmission> {
    const now = new Date().toISOString();
    const newAuditId = `audit-${Date.now()}`;
    const newAudit: GrowthAuditSubmission = {
      ...audit,
      id: newAuditId,
      createdAt: now,
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'growthAudits', newAuditId), newAudit);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createGrowthAudit failed:', err);
        throw err;
      }
    }

    const list = await this.getGrowthAudits();
    setLocalItem(STORAGE_KEYS.AUDITS, [newAudit, ...list]);

    // Also register audit in Leads pipeline so it appears in Leads & Scoring and Admin Overview
    try {
      await this.createLead({
        name: audit.contactName,
        email: audit.email,
        phone: audit.phone,
        company: audit.companyName,
        industry: (['real-estate', 'healthcare', 'b2b'].includes(audit.industry) ? audit.industry : 'other') as any,
        industryData: {
          overallScore: audit.overallScore,
          pillars: audit.pillars,
          website: audit.website,
          monthlySpend: audit.monthlySpend,
        },
        budget: audit.monthlySpend,
        notes: `Growth Audit Submission (Score: ${audit.overallScore}/100). Primary Goal: ${audit.primaryGoal}`,
        leadType: 'growth-audit',
        source: 'Interactive Growth Audit Engine',
        landingPage: '/growth-audit',
      });
    } catch (leadErr) {
      console.warn('Lead creation for growth audit encountered non-fatal issue:', leadErr);
    }

    trackConversionEvent({
      eventName: 'growth_audit_completed',
      category: 'Audit',
      label: newAudit.companyName,
      value: newAudit.overallScore,
    });

    return newAudit;
  },

  // ---------------- SUBSCRIBERS ---------------- //
  async createSubscriber(email: string, source = 'Website Footer'): Promise<Subscriber> {
    const validated = newsletterSchema.parse({ email });
    const now = new Date().toISOString();
    const subId = `sub-${Date.now()}`;
    const newSubscriber: Subscriber = {
      id: subId,
      email: validated.email.trim().toLowerCase(),
      source,
      status: 'active',
      createdAt: now,
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'subscribers', subId), newSubscriber);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createSubscriber failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<Subscriber[]>(STORAGE_KEYS.SUBSCRIBERS, []);
    setLocalItem(STORAGE_KEYS.SUBSCRIBERS, [newSubscriber, ...current]);

    return newSubscriber;
  },

  async getSubscribers(): Promise<Subscriber[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'subscribers'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Subscriber));
      } catch (err) {
        console.warn('Firestore getSubscribers failed, falling back to local storage:', err);
      }
    }
    return getLocalItem<Subscriber[]>(STORAGE_KEYS.SUBSCRIBERS, []);
  },

  // ---------------- PUBLIC FEEDBACK ---------------- //
  async createFeedback(
    input: Omit<PublicFeedback, 'id' | 'createdAt' | 'updatedAt' | 'isApproved' | 'status'>
  ): Promise<PublicFeedback> {
    const validated = publicFeedbackSchema.parse(input);
    const now = new Date().toISOString();
    const feedbackId = `feedback-${Date.now()}`;
    const newFeedback: PublicFeedback = {
      id: feedbackId,
      name: validated.name.trim(),
      email: validated.email?.trim() || undefined,
      company: validated.company?.trim() || undefined,
      rating: validated.rating || 5,
      message: validated.message.trim(),
      category: validated.category,
      isApproved: false,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'feedback', feedbackId), newFeedback);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createFeedback failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<PublicFeedback[]>(STORAGE_KEYS.FEEDBACK, []);
    setLocalItem(STORAGE_KEYS.FEEDBACK, [newFeedback, ...current]);

    return newFeedback;
  },

  async getApprovedFeedback(): Promise<PublicFeedback[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(
          collection(db, 'feedback'),
          where('isApproved', '==', true),
          where('status', '==', 'approved'),
          orderBy('createdAt', 'desc')
        );
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as PublicFeedback));
      } catch (err) {
        console.warn('Firestore getApprovedFeedback failed, falling back to local storage:', err);
      }
    }
    return getLocalItem<PublicFeedback[]>(STORAGE_KEYS.FEEDBACK, []);
  },

  // ---------------- CMS / BLOGS ---------------- //
  async getBlogPosts(includeDrafts = false): Promise<BlogPost[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'blogPosts'));
        const all = snap.docs.map((d) => ({ id: d.id, ...d.data() } as BlogPost));
        if (includeDrafts) {
          return all.sort((a, b) => new Date(b.publishDate || 0).getTime() - new Date(a.publishDate || 0).getTime());
        }
        const now = Date.now();
        return all
          .filter((p) => p.status === 'published' && (!p.publishDate || new Date(p.publishDate).getTime() <= now))
          .sort((a, b) => new Date(b.publishDate || 0).getTime() - new Date(a.publishDate || 0).getTime());
      } catch (err) {
        console.warn('Firestore getBlogPosts failed, falling back to local storage:', err);
      }
    }
    const local = getLocalItem<BlogPost[]>(STORAGE_KEYS.BLOGS, []);
    if (includeDrafts) return local;
    const now = Date.now();
    return local.filter((p) => p.status === 'published' && (!p.publishDate || new Date(p.publishDate).getTime() <= now));
  },

  async getBlogPostBySlug(slug: string, includeDrafts = false): Promise<BlogPost | null> {
    const posts = await this.getBlogPosts(includeDrafts);
    return posts.find((p) => p.slug === slug) || null;
  },

  async createBlogPost(post: Omit<BlogPost, 'id'>): Promise<BlogPost> {
    const newPostId = `post-${Date.now()}`;
    const newPost: BlogPost = {
      ...post,
      id: newPostId,
    };

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'blogPosts', newPostId), newPost);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createBlogPost failed:', err);
        throw err;
      }
    }

    const posts = await this.getBlogPosts(true);
    setLocalItem(STORAGE_KEYS.BLOGS, [newPost, ...posts]);
    return newPost;
  },

  async updateBlogPost(id: string, updates: Partial<BlogPost>): Promise<void> {
    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'blogPosts', id), updates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateBlogPost failed:', err);
        throw err;
      }
    }
    const posts = await this.getBlogPosts(true);
    setLocalItem(
      STORAGE_KEYS.BLOGS,
      posts.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  },

  async deleteBlogPost(id: string): Promise<void> {
    if (isRealFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'blogPosts', id));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore deleteBlogPost failed:', err);
        throw err;
      }
    }
    const posts = await this.getBlogPosts(true);
    setLocalItem(
      STORAGE_KEYS.BLOGS,
      posts.filter((p) => p.id !== id)
    );
  },

  async getCaseStudies(): Promise<CaseStudy[]> {
    return initialCaseStudies;
  },

  async getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
    return initialCaseStudies.find((c) => c.slug === slug) || null;
  },

  // ---------------- SELLERS ---------------- //
  async getSellers(): Promise<Seller[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'sellers'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Seller));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getSellers() failed:', err);
        throw err;
      }
    }
    return getLocalItem<Seller[]>(STORAGE_KEYS.SELLERS, []);
  },

  async getSellerById(id: string): Promise<Seller | null> {
    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('getSellerById (getDoc)', 'sellers', `sellers/${id}`, 'ATTEMPT');
      try {
        const snap = await getDoc(doc(db, 'sellers', id));
        logDiagnosticOp('getSellerById (getDoc)', 'sellers', `sellers/${id}`, 'SUCCESS');
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as Seller;
        }
      } catch (err: any) {
        logDiagnosticOp('getSellerById (getDoc)', 'sellers', `sellers/${id}`, 'ERROR', err);
        console.warn('Firestore getSellerById failed, falling back to local storage:', err);
      }
    }
    const sellers = await this.getSellers();
    return sellers.find((s) => s.id === id) || null;
  },

  async createSeller(input: {
    name: string;
    phone: string;
    email: string;
    relationshipToProperty: Seller['relationshipToProperty'];
    relationshipExplanation?: string;
    workingWithOtherBroker?: boolean;
    otherBrokerReason?: string;
    otpVerified?: boolean;
    notes?: string;
    propertyIds?: string[];
    consent?: boolean;
    botField?: string;
    userId?: string;
  }): Promise<Seller> {
    const now = new Date().toISOString();
    const sellerId = `seller-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const sellerDoc: Seller = {
      id: sellerId,
      name: input.name.trim(),
      phone: input.phone.trim(),
      email: input.email.trim(),
      relationshipToProperty: input.relationshipToProperty || 'Owner',
      verificationStatus: 'unverified',
      workingWithOtherBroker: Boolean(input.workingWithOtherBroker),
      status: 'active',
      propertyIds: input.propertyIds || [],
      consent: input.consent !== undefined ? input.consent : true,
      botField: input.botField || undefined,
      userId: input.userId || undefined,
      createdAt: now,
      updatedAt: now,
    };

    if (input.relationshipExplanation && input.relationshipExplanation.trim()) {
      sellerDoc.relationshipExplanation = input.relationshipExplanation.trim();
    }
    if (input.otherBrokerReason && input.otherBrokerReason.trim()) {
      sellerDoc.otherBrokerReason = input.otherBrokerReason.trim();
    }
    if (input.notes && input.notes.trim()) {
      sellerDoc.notes = input.notes.trim();
    }

    const safeSeller = cleanFirestoreData(sellerDoc) as Seller;

    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('createSeller (setDoc)', 'sellers', `sellers/${sellerId}`, 'ATTEMPT');
      try {
        await setDoc(doc(db, 'sellers', sellerId), safeSeller);
        logDiagnosticOp('createSeller (setDoc)', 'sellers', `sellers/${sellerId}`, 'SUCCESS');
      } catch (err: any) {
        logDiagnosticOp('createSeller (setDoc)', 'sellers', `sellers/${sellerId}`, 'ERROR', err);
        console.error('[Firebase Error] Live Firestore createSeller failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<Seller[]>(STORAGE_KEYS.SELLERS, []);
    setLocalItem(STORAGE_KEYS.SELLERS, [safeSeller, ...current]);
    return safeSeller;
  },

  async updateSeller(id: string, updates: Partial<Seller>): Promise<void> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('updateSeller (updateDoc)', 'sellers', `sellers/${id}`, 'ATTEMPT');
      try {
        await updateDoc(doc(db, 'sellers', id), safeUpdates);
        logDiagnosticOp('updateSeller (updateDoc)', 'sellers', `sellers/${id}`, 'SUCCESS');
      } catch (err: any) {
        logDiagnosticOp('updateSeller (updateDoc)', 'sellers', `sellers/${id}`, 'ERROR', err);
        console.error('[Firebase Error] Live Firestore updateSeller failed:', err);
        throw err;
      }
    }

    const sellers = await this.getSellers();
    setLocalItem(
      STORAGE_KEYS.SELLERS,
      sellers.map((s) => (s.id === id ? { ...s, ...safeUpdates } : s))
    );
  },

  async addPropertyToSeller(sellerId: string, propertyId: string): Promise<void> {
    const seller = await this.getSellerById(sellerId);
    if (!seller) return;
    const currentProps = seller.propertyIds || [];
    if (!currentProps.includes(propertyId)) {
      await this.updateSeller(sellerId, {
        propertyIds: [...currentProps, propertyId],
      });
    }
  },

  // ---------------- PROPERTIES ---------------- //
  async getProperties(): Promise<Property[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Property));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getProperties() failed:', err);
        throw err;
      }
    }
    return getLocalItem<Property[]>(STORAGE_KEYS.PROPERTIES, []);
  },

  async getPropertyById(id: string): Promise<Property | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, 'properties', id));
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as Property;
        }
      } catch (err) {
        console.warn('Firestore getPropertyById failed, checking local storage:', err);
      }
    }
    const props = await this.getProperties();
    return props.find((p) => p.id === id) || null;
  },

  async getPublicProperties(): Promise<PublicPropertyCard[]> {
    const allProps = await this.getProperties();
    return allProps
      .filter(
        (p) =>
          p.isPubliclyListed &&
          ['approved-for-marketing', 'live', 'matched'].includes(p.verificationStatus)
      )
      .map((p) => ({
        id: p.id,
        category: p.category,
        title: p.title,
        propertyType: p.propertyType,
        bhk: p.bhk,
        areaSqFt: p.areaSqFt,
        floor: p.floor,
        propertyAgeYears: p.propertyAgeYears,
        furnishing: p.furnishing,
        parkingStatus: p.parkingStatus,
        expectedPrice: p.expectedPrice,
        pricePerSqFt: p.pricePerSqFt,
        possession: p.possession,
        verificationStatus: p.verificationStatus,
        sellerConfirmed: p.sellerConfirmed || false,
        documentsSeen: p.documentsSeen || false,
        visitedByLeadoosia: p.visitedByLeadoosia || false,
        verificationTier: p.verificationTier,
        lastConfirmedAt: p.lastConfirmedAt,
        photos: p.photos || [],
        videoUrl: p.videoUrl,
        createdAt: p.createdAt,
        locationDisplay: {
          locality: p.address.locality,
          city: p.address.city,
          projectSociety: p.address.projectSociety,
        },
        isVerified: ['verified', 'approved-for-marketing', 'live', 'matched'].includes(p.verificationStatus),
      }));
  },

  async getPublicPropertyById(id: string): Promise<PublicPropertyDetail | null> {
    const p = await this.getPropertyById(id);
    if (!p) return null;
    const isPublic =
      p.isPubliclyListed &&
      ['approved-for-marketing', 'live', 'matched'].includes(p.verificationStatus);
    if (!isPublic) return null;

    return {
      id: p.id,
      category: p.category,
      title: p.title,
      propertyType: p.propertyType,
      bhk: p.bhk,
      areaSqFt: p.areaSqFt,
      floor: p.floor,
      totalFloors: p.totalFloors,
      propertyAgeYears: p.propertyAgeYears,
      furnishing: p.furnishing,
      parkingStatus: p.parkingStatus,
      expectedPrice: p.expectedPrice,
      pricePerSqFt: p.pricePerSqFt,
      possession: p.possession,
      verificationStatus: p.verificationStatus,
      sellerConfirmed: p.sellerConfirmed || false,
      documentsSeen: p.documentsSeen || false,
      visitedByLeadoosia: p.visitedByLeadoosia || false,
      verificationTier: p.verificationTier,
      lastConfirmedAt: p.lastConfirmedAt,
      photos: p.photos || [],
      videoUrl: p.videoUrl,
      createdAt: p.createdAt,
      locationDisplay: {
        locality: p.address.locality,
        city: p.address.city,
        projectSociety: p.address.projectSociety,
      },
      state: p.address.state,
      pincode: p.address.pincode,
      landmark: p.address.landmark,
      ownership: p.ownership,
      loanStatus: p.loanStatus,
      isVerified: ['verified', 'approved-for-marketing', 'live', 'matched'].includes(p.verificationStatus),
    };
  },

  async createProperty(rawInput: Omit<Property, 'id' | 'createdAt' | 'updatedAt' | 'verificationStatus' | 'legalReviewStatus' | 'isPubliclyListed' | 'matchedBuyersCount' | 'siteVisitsCount'> & { id?: string; verificationStatus?: PropertyVerificationStatus }): Promise<Property> {
    // -------------------------------------------------------------------------
    // 5-LISTING CAP FOR PENDING BROKERS
    // NOTE: This cap is enforced CLIENT-SIDE / APPLICATION LAYER ONLY.
    // Firestore security rules cannot perform cross-document aggregation queries
    // or count existing documents to enforce listing quotas. Therefore, this check
    // prevents submission in the UI and DataService layer. Production environments
    // desiring server-side enforcement must implement a Cloud Function trigger or
    // custom backend endpoint with an atomic counter document.
    // -------------------------------------------------------------------------
    const brokerId = rawInput.brokerId || (rawInput.userId ? rawInput.userId : undefined);
    if (brokerId) {
      const allProps = await this.getProperties();
      const pendingCount = allProps.filter(
        (p) =>
          (p.brokerId === brokerId || p.userId === brokerId) &&
          (p.verificationStatus === 'submitted' || p.verificationStatus === 'pending-review')
      ).length;

      if (pendingCount >= 5) {
        throw new Error(
          'Pending broker accounts are capped at a maximum of 5 listings under review at once. Please await property desk activation or approval of existing submissions before submitting more listings.'
        );
      }
    }

    const now = new Date().toISOString();
    const propertyId = rawInput.id && rawInput.id.trim() !== '' ? rawInput.id.trim() : `prop-${Date.now()}`;
    const initialStatus: PropertyVerificationStatus = rawInput.verificationStatus || 'submitted';

    const pricePerSqFt = rawInput.areaSqFt > 0 ? Math.round(rawInput.expectedPrice / rawInput.areaSqFt) : undefined;

    const propertyDoc: Property = {
      ...rawInput,
      id: propertyId,
      pricePerSqFt: rawInput.pricePerSqFt || pricePerSqFt,
      verificationStatus: initialStatus,
      legalReviewStatus: 'pending',
      isPubliclyListed: ['approved-for-marketing', 'live'].includes(initialStatus),
      matchedBuyersCount: 0,
      siteVisitsCount: 0,
      photos: rawInput.photos || [],
      documents: rawInput.documents || [],
      missingDocuments: rawInput.missingDocuments || [],
      exclusivity: rawInput.exclusivity || {
        isExclusive: false,
        agreementStatus: 'not_requested',
      },
      createdAt: now,
      updatedAt: now,
    };

    const safeProperty = cleanFirestoreData(propertyDoc) as Property;

    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('createProperty (setDoc)', 'properties', `properties/${propertyId}`, 'ATTEMPT');
      try {
        await setDoc(doc(db, 'properties', propertyId), safeProperty);
        logDiagnosticOp('createProperty (setDoc)', 'properties', `properties/${propertyId}`, 'SUCCESS');
      } catch (err: any) {
        logDiagnosticOp('createProperty (setDoc)', 'properties', `properties/${propertyId}`, 'ERROR', err);
        console.error('[Firebase Error] Live Firestore createProperty failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<Property[]>(STORAGE_KEYS.PROPERTIES, []);
    setLocalItem(STORAGE_KEYS.PROPERTIES, [safeProperty, ...current]);

    // If sellerId provided and user is authenticated staff, register property in seller record
    const currentUserProfile = auth?.currentUser?.uid ? getLocalItem<any>(STORAGE_KEYS.AUTH_PROFILE, null) : null;
    const isStaffUser = currentUserProfile?.role && ['superAdmin', 'admin', 'marketing', 'sales', 'seo', 'editor', 'analyst'].includes(currentUserProfile.role);
    if (rawInput.sellerId && isStaffUser) {
      try {
        await this.addPropertyToSeller(rawInput.sellerId, propertyId);
      } catch (sellerErr) {
        console.warn('Could not auto-link property to seller:', sellerErr);
      }
    }

    return safeProperty;
  },

  async updateProperty(id: string, updates: Partial<Property>): Promise<void> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'properties', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateProperty failed:', err);
        throw err;
      }
    }

    const props = await this.getProperties();
    setLocalItem(
      STORAGE_KEYS.PROPERTIES,
      props.map((p) => (p.id === id ? { ...p, ...safeUpdates } : p))
    );
  },

  async updatePropertyVerification(
    id: string,
    status: PropertyVerificationStatus,
    performedBy: string,
    remarks?: string
  ): Promise<void> {
    const now = new Date().toISOString();
    const isPublic = ['approved-for-marketing', 'live', 'matched'].includes(status);
    const updates: Partial<Property> = {
      verificationStatus: status,
      isPubliclyListed: isPublic,
      verifiedAt: ['verified', 'approved-for-marketing', 'live'].includes(status) ? now : undefined,
      verifiedBy: performedBy,
      verificationNotes: remarks,
      updatedAt: now,
    };

    await this.updateProperty(id, updates);
  },

  /**
   * Re-confirm property availability by broker or owner.
   * Updates lastConfirmedAt with server timestamp in Firestore.
   */
  async confirmPropertyAvailability(id: string): Promise<string> {
    const nowIso = new Date().toISOString();
    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'properties', id), {
          lastConfirmedAt: serverTimestamp(),
        });
      } catch (err) {
        console.error('[Firebase Error] confirmPropertyAvailability failed:', err);
        throw err;
      }
    }

    const props = await this.getProperties();
    setLocalItem(
      STORAGE_KEYS.PROPERTIES,
      props.map((p) => (p.id === id ? { ...p, lastConfirmedAt: nowIso } : p))
    );
    return nowIso;
  },

  /**
   * Returns count of properties currently in 'submitted' or 'pending-review'
   * for a specific broker partner.
   */
  async getPendingListingsCountForBroker(brokerId: string): Promise<number> {
    const allProps = await this.getProperties();
    return allProps.filter(
      (p) =>
        (p.brokerId === brokerId || p.userId === brokerId) &&
        (p.verificationStatus === 'submitted' || p.verificationStatus === 'pending-review')
    ).length;
  },

  // ---------------- BUYER REQUIREMENTS ---------------- //
  async getBuyerRequirements(): Promise<BuyerRequirement[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'buyerRequirements'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as BuyerRequirement));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getBuyerRequirements() failed:', err);
        throw err;
      }
    }
    return getLocalItem<BuyerRequirement[]>(STORAGE_KEYS.BUYER_REQUIREMENTS, []);
  },

  async getBuyerRequirementById(id: string): Promise<BuyerRequirement | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, 'buyerRequirements', id));
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as BuyerRequirement;
        }
      } catch (err) {
        console.warn('Firestore getBuyerRequirementById failed, checking local storage:', err);
      }
    }
    const list = await this.getBuyerRequirements();
    return list.find((r) => r.id === id) || null;
  },

  async createBuyerRequirement(input: Omit<BuyerRequirement, 'id' | 'createdAt' | 'updatedAt' | 'matchedCount' | 'score' | 'intent' | 'status'> & { score?: number; intent?: BuyerRequirement['intent']; status?: BuyerRequirementStatus }): Promise<BuyerRequirement> {
    const now = new Date().toISOString();
    const reqId = `req-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Auto-calculate 0-100 algorithmic score if not explicitly passed
    let calculatedScore = input.score;
    let calculatedIntent = input.intent;

    if (calculatedScore === undefined || calculatedIntent === undefined) {
      const scoring = calculateLeadScore({
        industry: input.vertical === 'ivf' ? 'ivf-fertility' : input.vertical === 'education' ? 'study-abroad-events' : (input.vertical as any) || 'real-estate',
        budget: input.budgetRangeDisplay || (input.budgetMax ? `₹${input.budgetMax}` : undefined),
        location: input.preferredLocation,
        timeline: input.purchaseTimeline,
        phone: input.phone,
        email: input.email,
        requirements: input.notes,
        customFields: {
          bhk: input.bhkPreferences?.join(', '),
          propertyType: input.propertyTypes?.join(', '),
          targetCities: input.targetCities,
        },
      });
      calculatedScore = scoring.score;
      calculatedIntent = scoring.intent;
    }

    const reqDoc: BuyerRequirement = {
      ...input,
      id: reqId,
      score: calculatedScore,
      intent: calculatedIntent,
      status: input.status || 'submitted',
      matchedCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    // Strip client-ineligible fields (score, intent, matchedCount, otpVerified) before saving to Firestore
    const { score, intent, matchedCount, otpVerified, ...firestorePayload } = reqDoc as any;
    const safeFirestoreData = cleanFirestoreData(firestorePayload);

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'buyerRequirements', reqId), safeFirestoreData);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createBuyerRequirement failed:', err);
        throw err;
      }
    }

    const safeReq = cleanFirestoreData(reqDoc) as BuyerRequirement;

    const current = getLocalItem<BuyerRequirement[]>(STORAGE_KEYS.BUYER_REQUIREMENTS, []);
    setLocalItem(STORAGE_KEYS.BUYER_REQUIREMENTS, [safeReq, ...current]);
    return safeReq;
  },

  async updateBuyerRequirementStatus(id: string, status: BuyerRequirementStatus): Promise<void> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ status, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'buyerRequirements', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateBuyerRequirementStatus failed:', err);
        throw err;
      }
    }

    const list = await this.getBuyerRequirements();
    setLocalItem(
      STORAGE_KEYS.BUYER_REQUIREMENTS,
      list.map((r) => (r.id === id ? { ...r, ...safeUpdates } : r))
    );
  },

  async submitBuyerRequirementIntake(data: BuyerRequirementInput): Promise<{
    requirement: BuyerRequirement;
    lead?: Lead;
  }> {
    const budgetDisplay =
      data.budgetMin && data.budgetMax
        ? `₹${data.budgetMin.toLocaleString('en-IN')} - ₹${data.budgetMax.toLocaleString('en-IN')}`
        : data.budgetMax
        ? `Up to ₹${data.budgetMax.toLocaleString('en-IN')}`
        : data.budgetMin
        ? `Min ₹${data.budgetMin.toLocaleString('en-IN')}`
        : undefined;

    const currentUid = auth?.currentUser?.uid || (data as any).userId || undefined;

    // 1. Create BuyerRequirement record (strictly private)
    const requirement = await this.createBuyerRequirement({
      vertical: data.vertical || 'real-estate',
      category: data.category || 'resale',
      buyerName: data.buyerName.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      otpVerified: false,
      preferredContactMethod: data.preferredContactMethod || 'Phone',
      preferredLocation: data.preferredLocation.trim(),
      targetCities: data.targetCities || ['Kolkata'],
      budgetMin: data.budgetMin,
      budgetMax: data.budgetMax,
      budgetRangeDisplay: budgetDisplay,
      bhkPreferences: data.bhkPreferences || [],
      propertyTypes: data.propertyTypes || [],
      preferredProjectSociety: data.preferredProjectSociety?.trim() || undefined,
      preferredFloor: data.preferredFloor?.trim() || undefined,
      furnishingPreference: data.furnishingPreference || [],
      parkingRequired: Boolean(data.parkingRequired),
      minAreaSqFt: data.minAreaSqFt,
      purchaseTimeline: data.purchaseTimeline || '3-6 Months',
      propertyId: data.propertyId || undefined,
      propertyTitle: data.propertyTitle || undefined,
      notes: data.notes?.trim() || undefined,
      countryOfResidence: data.countryOfResidence || undefined,
      cityOfResidence: data.cityOfResidence || undefined,
      purchasePurpose: data.purchasePurpose || undefined,
      financingNeeded: data.financingNeeded || undefined,
      preferredContactTime: data.preferredContactTime || undefined,
      preferredLocalities: data.preferredLocalities || undefined,
      consent: data.consent !== undefined ? data.consent : true,
      botField: data.botField || undefined,
      userId: currentUid,
      status: 'submitted',
    });

    // 2. Safely connect with CRM leads pipeline (demandType: 'buyer-requirement')
    let lead: Lead | undefined;
    try {
      lead = await this.createLead({
        name: requirement.buyerName,
        email: requirement.email,
        phone: requirement.phone,
        industry: 'real-estate',
        vertical: 'real-estate',
        industryData: {
          demandType: 'buyer-requirement',
          buyerRequirementId: requirement.id,
          propertyId: requirement.propertyId,
          propertyTitle: requirement.propertyTitle,
          bhk: requirement.bhkPreferences.join(', '),
          propertyType: requirement.propertyTypes.join(', '),
          preferredLocation: requirement.preferredLocation,
          timeline: requirement.purchaseTimeline,
          qualificationScore: requirement.score,
        },
        budget: requirement.budgetRangeDisplay || (requirement.budgetMax ? `₹${requirement.budgetMax.toLocaleString('en-IN')}` : 'Flexible'),
        location: `${requirement.preferredLocation}, ${requirement.targetCities.join('/')}`,
        timeline: requirement.purchaseTimeline,
        notes: requirement.propertyId
          ? `Specific Property Enquiry: ${requirement.propertyTitle || requirement.propertyId}. Score: ${requirement.score}/100. Contact: ${requirement.preferredContactMethod || 'Phone'}.`
          : `Buyer Requirement: ${requirement.bhkPreferences.join('/')} in ${requirement.preferredLocation}. Budget: ${budgetDisplay || 'Flexible'}. Score: ${requirement.score}/100.`,
        source: requirement.propertyId ? 'Property Enquiry Portal' : 'Buyer Requirement Portal',
        landingPage: requirement.propertyId ? `/real-estate/properties/${requirement.propertyId}` : '/real-estate/buy',
        leadType: requirement.propertyId ? 'specific' : 'general',
      });
    } catch (leadErr) {
      console.warn('Non-fatal: could not auto-create CRM lead for buyer requirement:', leadErr);
    }

    return { requirement, lead };
  },

  // ---------------- PARTNERS ---------------- //
  async getPartners(): Promise<Partner[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'partners'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Partner));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getPartners() failed:', err);
        throw err;
      }
    }
    return getLocalItem<Partner[]>(STORAGE_KEYS.PARTNERS, []);
  },

  async getPartnerById(id: string): Promise<Partner | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, 'partners', id));
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as Partner;
        }
      } catch (err) {
        console.warn('Firestore getPartnerById failed, checking local storage:', err);
      }
    }
    const list = await this.getPartners();
    return list.find((p) => p.id === id) || null;
  },

  async createPartner(input: Omit<Partner, 'id' | 'createdAt' | 'updatedAt' | 'leadsDeliveredCount' | 'leadsConvertedCount' | 'commercialTermsStatus' | 'status'> & { commercialTermsStatus?: CommercialTermsStatus; status?: PartnerStatus }): Promise<Partner> {
    const now = new Date().toISOString();
    const partnerId = `partner-${Date.now()}`;

    const partnerDoc: Partner = {
      ...input,
      id: partnerId,
      commercialTermsStatus: input.commercialTermsStatus || 'pending',
      status: input.status || 'pending-review',
      leadsDeliveredCount: 0,
      leadsConvertedCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    const safePartner = cleanFirestoreData(partnerDoc) as Partner;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'partners', partnerId), safePartner);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createPartner failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<Partner[]>(STORAGE_KEYS.PARTNERS, []);
    setLocalItem(STORAGE_KEYS.PARTNERS, [safePartner, ...current]);
    return safePartner;
  },

  async updatePartner(id: string, updates: Partial<Partner>): Promise<void> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'partners', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updatePartner failed:', err);
        throw err;
      }
    }

    const list = await this.getPartners();
    setLocalItem(
      STORAGE_KEYS.PARTNERS,
      list.map((p) => (p.id === id ? { ...p, ...safeUpdates } : p))
    );
  },

  // ---------------- MATCHES ---------------- //
  async getMatches(): Promise<MatchRecord[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'matches'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as MatchRecord));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getMatches() failed:', err);
        throw err;
      }
    }
    return getLocalItem<MatchRecord[]>(STORAGE_KEYS.MATCHES, []);
  },

  async getMatchById(id: string): Promise<MatchRecord | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, 'matches', id));
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as MatchRecord;
        }
      } catch (err) {
        console.warn('Firestore getMatchById failed, checking local storage:', err);
      }
    }
    const list = await this.getMatches();
    return list.find((m) => m.id === id) || null;
  },

  async getMatchesForDemand(demandId: string): Promise<MatchRecord[]> {
    const all = await this.getMatches();
    return all.filter((m) => m.demandId === demandId);
  },

  async getMatchesForSupply(supplyId: string): Promise<MatchRecord[]> {
    const all = await this.getMatches();
    return all.filter((m) => m.supplyId === supplyId);
  },

  async createMatch(input: Omit<MatchRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<MatchRecord> {
    const now = new Date().toISOString();
    const matchId = (input as any).id || `match-${Date.now()}`;

    const matchDoc: MatchRecord = {
      ...input,
      id: matchId,
      createdAt: now,
      updatedAt: now,
    };

    const safeMatch = cleanFirestoreData(matchDoc) as MatchRecord;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'matches', matchId), safeMatch);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createMatch failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<MatchRecord[]>(STORAGE_KEYS.MATCHES, []);
    setLocalItem(STORAGE_KEYS.MATCHES, [safeMatch, ...current]);
    return safeMatch;
  },

  async updateMatchStatus(id: string, status: MatchStatus, adminNotes?: string): Promise<void> {
    const now = new Date().toISOString();
    const updates: Partial<MatchRecord> = { status, updatedAt: now };
    if (adminNotes !== undefined) updates.adminNotes = adminNotes;
    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'matches', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateMatchStatus failed:', err);
        throw err;
      }
    }

    const list = await this.getMatches();
    setLocalItem(
      STORAGE_KEYS.MATCHES,
      list.map((m) => (m.id === id ? { ...m, ...safeUpdates } : m))
    );
  },

  async updateMatch(id: string, updates: Partial<MatchRecord>): Promise<void> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'matches', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateMatch failed:', err);
        throw err;
      }
    }

    const list = await this.getMatches();
    setLocalItem(
      STORAGE_KEYS.MATCHES,
      list.map((m) => (m.id === id ? { ...m, ...safeUpdates } : m))
    );
  },

  // ---------------- AGREEMENTS ---------------- //
  async getAgreements(): Promise<LegalAgreementRecord[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'agreements'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as LegalAgreementRecord));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getAgreements() failed:', err);
        throw err;
      }
    }
    return getLocalItem<LegalAgreementRecord[]>(STORAGE_KEYS.AGREEMENTS, []);
  },

  async getAgreementById(id: string): Promise<LegalAgreementRecord | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, 'agreements', id));
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as LegalAgreementRecord;
        }
      } catch (err) {
        console.warn('Firestore getAgreementById failed, checking local storage:', err);
      }
    }
    const list = await this.getAgreements();
    return list.find((a) => a.id === id) || null;
  },

  async createAgreement(input: Omit<LegalAgreementRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<LegalAgreementRecord> {
    const now = new Date().toISOString();
    const agreementId = `agr-${Date.now()}`;

    const agreementDoc: LegalAgreementRecord = {
      ...input,
      id: agreementId,
      createdAt: now,
      updatedAt: now,
    };

    const safeAgreement = cleanFirestoreData(agreementDoc) as LegalAgreementRecord;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'agreements', agreementId), safeAgreement);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createAgreement failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<LegalAgreementRecord[]>(STORAGE_KEYS.AGREEMENTS, []);
    setLocalItem(STORAGE_KEYS.AGREEMENTS, [safeAgreement, ...current]);
    return safeAgreement;
  },

  async updateAgreementStatus(id: string, status: AgreementStatus, notes?: string): Promise<void> {
    const now = new Date().toISOString();
    const updates: Partial<LegalAgreementRecord> = { status, updatedAt: now };
    if (notes !== undefined) updates.notes = notes;
    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'agreements', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateAgreementStatus failed:', err);
        throw err;
      }
    }

    const list = await this.getAgreements();
    setLocalItem(
      STORAGE_KEYS.AGREEMENTS,
      list.map((a) => (a.id === id ? { ...a, ...safeUpdates } : a))
    );
  },

  // ---------------- RESALE INTAKE COMPOSITE FLOW ---------------- //
  async submitResalePropertyIntake(data: ResalePropertyIntakeInput): Promise<{
    seller: Seller;
    property: Property;
    lead?: Lead;
  }> {
    // Pre-generate property ID so seller and lead records can link cleanly upon creation
    const propertyId = `prop-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentUid = auth?.currentUser?.uid || (data as any).userId || undefined;

    // 1. Create Seller record in /sellers/{sellerId} with pre-linked property ID
    const seller = await this.createSeller({
      name: data.sellerName,
      phone: data.sellerPhone,
      email: data.sellerEmail,
      relationshipToProperty: data.relationshipToProperty,
      relationshipExplanation: data.relationshipExplanation,
      workingWithOtherBroker: data.workingWithOtherBroker,
      otherBrokerReason: data.otherBrokerReason,
      propertyIds: [propertyId],
      otpVerified: false, // Strict: Genuine phone verification pending gateway
      consent: data.consent !== undefined ? data.consent : true,
      botField: data.botField || undefined,
      userId: currentUid,
      notes: data.workingWithOtherBroker
        ? `Seller currently working with another broker. Reason: ${data.otherBrokerReason}`
        : undefined,
    });

    // 2. Prepare document availability checklist (Document Available, NOT Document Verified)
    const docItems: PropertyDocumentItem[] = (data.availableDocuments || []).map((docName, idx) => ({
      id: `doc-${Date.now()}-${idx}`,
      docType: 'other',
      label: docName,
      status: 'available', // Available by seller claim, awaiting Leadosia legal team verification
    }));

    // 3. Create Property record in /properties/{propertyId}
    const property = await this.createProperty({
      id: propertyId,
      category: 'resale',
      sellerId: seller.id,
      brokerId: (data as any).brokerId || undefined,
      userId: currentUid,
      title: data.propertyTitle.trim(),
      propertyType: data.propertyType,
      address: {
        locality: data.locality.trim(),
        city: data.city.trim(),
        state: data.state.trim() || 'West Bengal',
        pincode: data.pincode.trim(),
        projectSociety: data.projectSociety?.trim() || undefined,
        landmark: data.landmark?.trim() || undefined,
        fullAddress: data.fullAddress.trim(),
      },
      bhk: data.bhk,
      areaSqFt: Number(data.areaSqFt),
      floor: data.floor.trim(),
      totalFloors: data.totalFloors?.trim() || undefined,
      propertyAgeYears: Number(data.propertyAgeYears) || 0,
      furnishing: data.furnishing,
      parkingStatus: data.parkingStatus,
      expectedPrice: Number(data.expectedPrice),
      reasonForSelling: data.reasonForSelling?.trim() || undefined,
      expectedSellingTime: data.expectedSellingTime,
      possession: data.possession,
      monthlyRentIfTenantOccupied:
        data.possession === 'Tenant Occupied' ? Number(data.monthlyRentIfTenantOccupied) : undefined,
      ownership: data.ownership,
      loanStatus: data.loanStatus,
      documents: docItems,
      missingDocuments: [],
      exclusivity: {
        isExclusive: data.exclusivityPreference === 'Yes',
        preference: data.exclusivityPreference,
        proposedDuration: data.proposedDuration,
        agreementStatus: data.exclusivityPreference === 'Yes' ? 'sent' : 'not_requested',
        acknowledgementAccepted: data.accurateInfoAck && data.noGuaranteeAck,
        acknowledgementTimestamp: new Date().toISOString(),
      },
      photos: [],
      videoUrl: data.videoUrl?.trim() || undefined,
      consent: data.consent !== undefined ? data.consent : true,
      requestFreeValuation: data.requestFreeValuation !== false,
      botField: data.botField || undefined,
      verificationStatus: 'submitted',
    });

    // 4. Safely connect with CRM leads pipeline using non-breaking marketplace fields
    let lead: Lead | undefined;
    try {
      lead = await this.createLead({
        name: seller.name,
        email: seller.email,
        phone: seller.phone,
        industry: 'real-estate',
        vertical: 'real-estate',
        propertyId: property.id,
        industryData: {
          demandType: 'property-seller',
          propertyId: property.id,
          sellerId: seller.id,
          propertyTitle: property.title,
          propertyType: property.propertyType,
          bhk: property.bhk,
          locality: property.address.locality,
          city: property.address.city,
          expectedPrice: property.expectedPrice,
          exclusivityPreference: data.exclusivityPreference,
          relationship: seller.relationshipToProperty,
        },
        budget: `₹${property.expectedPrice.toLocaleString('en-IN')}`,
        location: `${property.address.locality}, ${property.address.city}`,
        timeline: property.expectedSellingTime,
        notes: `Resale Property Intake: ${property.title}. Status: SUBMITTED. Seller: ${seller.name} (${seller.relationshipToProperty}). Exclusivity: ${data.exclusivityPreference}.`,
        source: 'Sell My Property Intake Portal',
        landingPage: '/real-estate/sell',
        leadType: 'specific',
      });
    } catch (leadErr) {
      console.warn('Non-fatal: could not auto-create CRM lead for resale property submission:', leadErr);
    }

    return { seller, property, lead };
  },

  // ---------------- PHASE 6: LEAD MANAGEMENT & CONTROLLED ROUTING ---------------- //

  async getMarketplaceLeads(): Promise<Lead[]> {
    const allLeads = await this.getLeads();
    return allLeads.filter(
      (l) =>
        l.leadType === 'buyer-property-match' ||
        Boolean(l.matchId) ||
        l.vertical === 'real-estate' ||
        l.demandType === 'buyer-requirement' ||
        l.demandType === 'property-seller'
    );
  },

  async updateLeadFields(id: string, updates: Partial<Lead>): Promise<Lead> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'leads', id), safeUpdates);
      } catch (err) {
        console.warn('Firestore updateLeadFields failed:', err);
      }
    }

    const leads = await this.getLeads();
    let updatedLead: Lead | null = null;
    const updatedList = leads.map((l) => {
      if (l.id === id) {
        updatedLead = { ...l, ...safeUpdates };
        return updatedLead;
      }
      return l;
    });

    setLocalItem(STORAGE_KEYS.LEADS, updatedList);
    if (!updatedLead) throw new Error(`Lead with ID ${id} not found to update`);
    return updatedLead;
  },

  /**
   * Idempotently creates or updates a CRM lead from an admin-approved MatchRecord.
   * Prevents duplicate leads for the same approved match.
   */
  async createLeadFromApprovedMatch(
    matchId: string,
    actorId: string = 'Super Admin',
    actorRole: string = 'admin'
  ): Promise<Lead> {
    // 1. Idempotency Check: if lead already exists with this matchId, return existing
    const leads = await this.getLeads();
    const existing = leads.find((l) => l.matchId === matchId);
    if (existing) {
      return existing;
    }

    // 2. Fetch MatchRecord
    const match = await this.getMatchById(matchId);
    if (!match) {
      throw new Error(`MatchRecord with ID "${matchId}" not found`);
    }

    if (match.status !== 'admin-approved') {
      throw new Error(
        `Cannot create CRM lead from match with status "${match.status}". Only admin-approved matches qualify.`
      );
    }

    // 3. Fetch Buyer Requirement and Property details
    const [buyer, property] = await Promise.all([
      this.getBuyerRequirementById(match.demandId || match.buyerRequirementId || ''),
      this.getPropertyById(match.supplyId || match.propertyId || ''),
    ]);

    const now = new Date().toISOString();
    const newLeadId = `lead-match-${match.id}`;

    // Determine priority based on matchScore
    let priority: LeadPriority = 'medium';
    if (match.matchScore >= 90) priority = 'urgent';
    else if (match.matchScore >= 75) priority = 'high';
    else if (match.matchScore >= 60) priority = 'medium';
    else priority = 'low';

    // Construct clean backward-compatible Lead document
    const leadDoc: Record<string, any> = {
      id: newLeadId,
      leadType: 'buyer-property-match',
      name: buyer?.buyerName || 'Verified Buyer Candidate',
      email: buyer?.email || 'buyer@marketplace.leadosia.com',
      phone: buyer?.phone || '+910000000000',
      industry: 'real-estate',
      vertical: 'real-estate',
      demandType: 'buyer-requirement',
      propertyId: match.supplyId || match.propertyId,
      sellerId: match.sellerId,
      buyerRequirementId: match.demandId || match.buyerRequirementId,
      matchId: match.id,
      matchScore: match.matchScore,
      matchBand: match.matchBand,
      source: 'Marketplace Match Engine',
      landingPage: '/admin/matches',
      attribution: {
        utmSource: 'marketplace-match',
        landingPage: '/admin/matches',
        device: 'desktop',
        timestamp: now,
      },
      score: match.matchScore,
      intent: match.matchScore >= 80 ? 'very-high' : match.matchScore >= 60 ? 'high' : 'medium',
      scoreBreakdown: {
        budgetMatch: match.scoreBreakdown?.budget || 25,
        locationMatch: match.scoreBreakdown?.location || 30,
        timelineMatch: match.scoreBreakdown?.timeline || 5,
        requirementMatch: match.scoreBreakdown?.bhk || 15,
        engagementMatch: 10,
        factors: (match.reasons || []).map((r, idx) => ({
          label: `Criterion ${idx + 1}`,
          points: 10,
          maxPoints: 10,
          matched: true,
          reason: r,
        })),
      },
      status: 'new',
      leadPriority: priority,
      contactAuthorizationStatus: 'not_requested',
      contactAuthorizedAt: null,
      contactAuthorizedBy: null,
      contactAuthReason: null,
      notes: `Approved Match: ${match.supplyTitle} with score ${match.matchScore}/100 (${match.matchBand}). Candidate reasons: ${(match.reasons || []).join('; ')}`,
      industryData: {
        propertyTitle: match.supplyTitle,
        propertyType: property?.propertyType,
        bhk: property?.bhk || (buyer?.bhkPreferences && buyer.bhkPreferences[0]),
        expectedPrice: property?.expectedPrice,
        locality: property?.address?.locality || buyer?.preferredLocation,
        budgetRange: buyer?.budgetRangeDisplay || (buyer?.budgetMin && buyer?.budgetMax ? `₹${(buyer.budgetMin / 100000).toFixed(0)}L - ₹${(buyer.budgetMax / 100000).toFixed(0)}L` : undefined),
        matchReasons: match.reasons,
      },
      createdAt: now,
      updatedAt: now,
    };

    const safeLead = cleanFirestoreData(leadDoc) as Lead;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leads', newLeadId), safeLead);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createLeadFromApprovedMatch failed:', err);
        throw err;
      }
    }

    const currentLeads = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    setLocalItem(STORAGE_KEYS.LEADS, [safeLead, ...currentLeads]);

    // Link leadId back to MatchRecord
    await this.updateMatch(match.id, { leadId: safeLead.id });

    // Audit log activity
    await this.logActivity({
      leadId: newLeadId,
      activityType: 'lead_created',
      description: `CRM Lead created from approved Match #${match.id} (Score: ${match.matchScore}/100, Band: ${match.matchBand}) for property "${match.supplyTitle}" by ${actorId}`,
      performedBy: actorId,
      meta: {
        matchId: match.id,
        matchScore: match.matchScore,
        propertyId: match.supplyId,
        sellerId: match.sellerId,
        buyerRequirementId: match.demandId,
      },
    });

    return safeLead;
  },

  // ---------------- LEAD ASSIGNMENT ---------------- //

  async getLeadAssignments(leadId?: string): Promise<LeadAssignment[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = leadId
          ? query(collection(db, 'leadAssignments'), where('leadId', '==', leadId), orderBy('createdAt', 'desc'))
          : query(collection(db, 'leadAssignments'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as LeadAssignment));
      } catch (err) {
        console.warn('Firestore getLeadAssignments failed, checking local storage:', err);
      }
    }
    const all = getLocalItem<LeadAssignment[]>(STORAGE_KEYS.LEAD_ASSIGNMENTS, []);
    return leadId ? all.filter((a) => a.leadId === leadId) : all;
  },

  async assignMarketplaceLead(
    leadId: string,
    assigneeId: string,
    assigneeName: string,
    assigneeRole: 'admin' | 'sales' | 'partner' | 'client',
    assignedBy: string = 'Super Admin',
    reason?: string
  ): Promise<LeadAssignment> {
    const lead = await this.getLeadById(leadId);
    if (!lead) throw new Error(`Lead with ID "${leadId}" not found`);

    const now = new Date().toISOString();
    const assignmentId = `assign-${Date.now()}`;

    // Mark previous active assignments for this lead as reassigned
    const allAssignments = await this.getLeadAssignments();
    const updatedAssignments = allAssignments.map((a) => {
      if (a.leadId === leadId && a.status === 'active') {
        return { ...a, status: 'reassigned' as const, updatedAt: now };
      }
      return a;
    });

    const newAssignment: LeadAssignment = {
      id: assignmentId,
      leadId,
      assigneeId,
      assigneeName,
      assigneeRole,
      assignedBy,
      assignedAt: now,
      status: 'active',
      reason: reason || 'Marketplace lead routed for qualified contact and site coordination',
      previousAssigneeId: lead.assignedTo || null,
      previousAssigneeName: lead.assignedName || null,
      createdAt: now,
      updatedAt: now,
    };

    updatedAssignments.unshift(newAssignment);

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leadAssignments', assignmentId), cleanFirestoreData(newAssignment));
      } catch (err) {
        console.warn('Firestore setDoc leadAssignments failed:', err);
      }
    }
    setLocalItem(STORAGE_KEYS.LEAD_ASSIGNMENTS, updatedAssignments);

    // Update lead record
    const nextStatus: LeadStatus = lead.status === 'new' ? 'assigned' : lead.status;
    const leadUpdates: Partial<Lead> = {
      assignedTo: assigneeId,
      assignedName: assigneeName,
      assignedRole: assigneeRole,
      assignedAt: now,
      status: nextStatus,
      updatedAt: now,
    };

    if (assigneeRole === 'client') {
      leadUpdates.assignedClientId = assigneeId;
      leadUpdates.assignedClientName = assigneeName;
    }

    await this.updateLeadFields(leadId, leadUpdates);

    await this.logActivity({
      leadId,
      activityType: 'assignment_changed',
      description: `Lead assigned to ${assigneeName} (${assigneeRole.toUpperCase()}) by ${assignedBy}. Reason: ${reason || 'Routing for site visit coordination'}`,
      performedBy: assignedBy,
      meta: { assigneeId, assigneeRole, reason },
    });

    return newAssignment;
  },

  // ---------------- CONTROLLED CONTACT AUTHORIZATION ---------------- //

  async requestContactAuthorization(
    leadId: string,
    requestedBy: string = 'Sales Qualifier',
    reason: string
  ): Promise<Lead> {
    const lead = await this.getLeadById(leadId);
    if (!lead) throw new Error(`Lead with ID "${leadId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<Lead> = {
      contactAuthorizationStatus: 'requested',
      contactAuthReason: reason,
      updatedAt: now,
    };
    if (lead.status === 'new' || lead.status === 'assigned') {
      updates.status = 'contact_pending';
    }

    const updated = await this.updateLeadFields(leadId, updates);

    await this.logActivity({
      leadId,
      activityType: 'contact_auth_requested',
      description: `Contact authorization requested by ${requestedBy}. Justification: ${reason}`,
      performedBy: requestedBy,
      meta: { reason },
    });

    return updated;
  },

  async approveContactAuthorization(
    leadId: string,
    approvedBy: string = 'Super Admin',
    reason: string,
    actorRole: string = 'admin'
  ): Promise<Lead> {
    if (!['superAdmin', 'admin', 'sales'].includes(actorRole)) {
      throw new Error(
        `Unauthorized: User role "${actorRole}" does not have clearance to authorize direct contact exchange.`
      );
    }

    const lead = await this.getLeadById(leadId);
    if (!lead) throw new Error(`Lead with ID "${leadId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<Lead> = {
      contactAuthorizationStatus: 'approved',
      contactAuthorizedAt: now,
      contactAuthorizedBy: approvedBy,
      contactAuthReason: reason,
      updatedAt: now,
    };

    if (lead.status === 'contact_pending' || lead.status === 'assigned' || lead.status === 'new') {
      updates.status = 'contact_authorized';
    }

    const updated = await this.updateLeadFields(leadId, updates);

    await this.logActivity({
      leadId,
      activityType: 'contact_auth_approved',
      description: `Contact authorization APPROVED by ${approvedBy} (${actorRole.toUpperCase()}). Reason: ${reason}`,
      performedBy: approvedBy,
      meta: { approvedBy, reason, actorRole },
    });

    return updated;
  },

  async revokeContactAuthorization(
    leadId: string,
    revokedBy: string = 'Super Admin',
    reason: string,
    actorRole: string = 'admin'
  ): Promise<Lead> {
    if (!['superAdmin', 'admin', 'sales'].includes(actorRole)) {
      throw new Error(`Unauthorized: User role "${actorRole}" cannot revoke contact authorization.`);
    }

    const lead = await this.getLeadById(leadId);
    if (!lead) throw new Error(`Lead with ID "${leadId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<Lead> = {
      contactAuthorizationStatus: 'revoked',
      contactAuthorizedAt: null,
      contactAuthorizedBy: null,
      contactAuthReason: reason,
      updatedAt: now,
    };

    const updated = await this.updateLeadFields(leadId, updates);

    await this.logActivity({
      leadId,
      activityType: 'contact_auth_revoked',
      description: `Contact authorization REVOKED by ${revokedBy}. Reason: ${reason}`,
      performedBy: revokedBy,
      meta: { revokedBy, reason },
    });

    return updated;
  },

  // ---------------- CONTACT EVENTS ---------------- //

  async addLeadContactEvent(
    input: Omit<LeadEvent, 'id' | 'createdAt'>
  ): Promise<LeadEvent> {
    const lead = await this.getLeadById(input.leadId);
    if (!lead) throw new Error(`Lead with ID "${input.leadId}" not found`);

    const now = new Date().toISOString();
    const eventId = `event-${Date.now()}`;
    const eventDoc: LeadEvent = {
      ...input,
      id: eventId,
      createdAt: now,
    };

    const safeEvent = cleanFirestoreData(eventDoc) as LeadEvent;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leadEvents', eventId), safeEvent);
      } catch (err) {
        console.warn('Firestore setDoc leadEvents failed:', err);
      }
    }

    const existingEvents = getLocalItem<LeadEvent[]>(STORAGE_KEYS.LEAD_EVENTS, []);
    setLocalItem(STORAGE_KEYS.LEAD_EVENTS, [safeEvent, ...existingEvents]);

    // Update lead's lastContactedAt and status
    const leadUpdates: Partial<Lead> = {
      lastContactedAt: input.occurredAt || now,
      updatedAt: now,
    };
    if (lead.status === 'contact_authorized' && input.status === 'connected') {
      leadUpdates.status = 'contacted';
    }

    await this.updateLeadFields(input.leadId, leadUpdates);

    await this.logActivity({
      leadId: input.leadId,
      activityType: 'contact_event_recorded',
      description: `Communication event: ${input.type.toUpperCase()} (${input.status}) by ${input.actorName || input.actorId}. Notes: ${input.notes || 'None'}`,
      performedBy: input.actorName || input.actorId,
      meta: { eventId, type: input.type, status: input.status },
    });

    return safeEvent;
  },

  async getLeadEvents(leadId?: string): Promise<LeadEvent[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = leadId
          ? query(collection(db, 'leadEvents'), where('leadId', '==', leadId), orderBy('createdAt', 'desc'))
          : query(collection(db, 'leadEvents'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as LeadEvent));
      } catch (err) {
        console.warn('Firestore getLeadEvents failed, checking local storage:', err);
      }
    }
    const all = getLocalItem<LeadEvent[]>(STORAGE_KEYS.LEAD_EVENTS, []);
    return leadId ? all.filter((e) => e.leadId === leadId) : all;
  },

  // ---------------- SITE VISITS ---------------- //

  async getSiteVisits(): Promise<SiteVisit[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'siteVisits'), orderBy('scheduledAt', 'asc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SiteVisit));
      } catch (err) {
        console.warn('Firestore getSiteVisits failed, checking local storage:', err);
      }
    }
    return getLocalItem<SiteVisit[]>(STORAGE_KEYS.SITE_VISITS, []);
  },

  async getSiteVisitById(id: string): Promise<SiteVisit | null> {
    const list = await this.getSiteVisits();
    return list.find((v) => v.id === id) || null;
  },

  async getSiteVisitsForLead(leadId: string): Promise<SiteVisit[]> {
    const list = await this.getSiteVisits();
    return list.filter((v) => v.leadId === leadId);
  },

  async createSiteVisit(
    input: Omit<SiteVisit, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<SiteVisit> {
    // Duplicate Protection: Prevent duplicate active site visits for the same lead within a close time window
    const existingVisits = await this.getSiteVisitsForLead(input.leadId);
    const hasDuplicate = existingVisits.some((v) => {
      if (['cancelled', 'no_show', 'completed'].includes(v.status)) return false;
      const diff = Math.abs(new Date(v.scheduledAt).getTime() - new Date(input.scheduledAt).getTime());
      return diff < 60 * 60 * 1000; // within 1 hour
    });

    if (hasDuplicate) {
      throw new Error(`An active site visit is already scheduled for this lead at or near this time.`);
    }

    const now = new Date().toISOString();
    const visitId = `visit-${Date.now()}`;
    const visitDoc: SiteVisit = {
      ...input,
      id: visitId,
      createdAt: now,
      updatedAt: now,
    };

    const safeVisit = cleanFirestoreData(visitDoc) as SiteVisit;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'siteVisits', visitId), safeVisit);
      } catch (err) {
        console.warn('Firestore setDoc siteVisits failed:', err);
      }
    }

    const currentVisits = getLocalItem<SiteVisit[]>(STORAGE_KEYS.SITE_VISITS, []);
    setLocalItem(STORAGE_KEYS.SITE_VISITS, [safeVisit, ...currentVisits]);

    // Update lead status
    const targetStatus: LeadStatus = input.status === 'requested' ? 'visit_requested' : 'visit_scheduled';
    await this.updateLeadFields(input.leadId, {
      status: targetStatus,
      updatedAt: now,
    });

    await this.logActivity({
      leadId: input.leadId,
      activityType: 'site_visit_created',
      description: `Site visit scheduled for ${new Date(input.scheduledAt).toLocaleString()} at ${input.meetingLocation} by ${input.scheduledBy}`,
      performedBy: input.scheduledBy,
      meta: { visitId, scheduledAt: input.scheduledAt, location: input.meetingLocation },
    });

    return safeVisit;
  },

  async rescheduleSiteVisit(
    visitId: string,
    newDate: string,
    reason: string,
    actorId: string = 'Staff'
  ): Promise<SiteVisit> {
    const visit = await this.getSiteVisitById(visitId);
    if (!visit) throw new Error(`Site visit with ID "${visitId}" not found`);

    const now = new Date().toISOString();
    const historyItem = {
      previousDate: visit.scheduledAt,
      newDate,
      reason,
      rescheduledBy: actorId,
      rescheduledAt: now,
    };

    const updates: Partial<SiteVisit> = {
      scheduledAt: newDate,
      status: 'rescheduled',
      rescheduleReason: reason,
      rescheduleHistory: [...(visit.rescheduleHistory || []), historyItem],
      updatedAt: now,
    };

    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'siteVisits', visitId), safeUpdates);
      } catch (err) {
        console.warn('Firestore updateDoc siteVisits failed:', err);
      }
    }

    const allVisits = await this.getSiteVisits();
    const updatedList = allVisits.map((v) => (v.id === visitId ? { ...v, ...safeUpdates } : v));
    setLocalItem(STORAGE_KEYS.SITE_VISITS, updatedList);

    await this.logActivity({
      leadId: visit.leadId,
      activityType: 'site_visit_updated',
      description: `Site visit rescheduled to ${new Date(newDate).toLocaleString()} by ${actorId}. Reason: ${reason}`,
      performedBy: actorId,
      meta: { visitId, newDate, reason },
    });

    await this.createAuditLog({
      actorId,
      actorRole: 'staff',
      action: 'visit_rescheduled',
      entityType: 'site_visit',
      entityId: visitId,
      metadata: { previousDate: visit.scheduledAt, newDate, reason },
    });

    return { ...visit, ...safeUpdates } as SiteVisit;
  },

  async cancelSiteVisit(
    visitId: string,
    reason: string,
    actorId: string = 'Staff'
  ): Promise<SiteVisit> {
    const visit = await this.getSiteVisitById(visitId);
    if (!visit) throw new Error(`Site visit with ID "${visitId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<SiteVisit> = {
      status: 'cancelled',
      cancellationReason: reason,
      updatedAt: now,
    };

    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'siteVisits', visitId), safeUpdates);
      } catch (err) {
        console.warn('Firestore updateDoc siteVisits failed:', err);
      }
    }

    const allVisits = await this.getSiteVisits();
    const updatedList = allVisits.map((v) => (v.id === visitId ? { ...v, ...safeUpdates } : v));
    setLocalItem(STORAGE_KEYS.SITE_VISITS, updatedList);

    await this.logActivity({
      leadId: visit.leadId,
      activityType: 'site_visit_updated',
      description: `Site visit cancelled by ${actorId}. Reason: ${reason}`,
      performedBy: actorId,
      meta: { visitId, reason },
    });

    await this.createAuditLog({
      actorId,
      actorRole: 'staff',
      action: 'visit_cancelled',
      entityType: 'site_visit',
      entityId: visitId,
      metadata: { reason },
    });

    return { ...visit, ...safeUpdates } as SiteVisit;
  },

  async completeSiteVisit(
    visitId: string,
    completionNotes: string,
    actorId: string = 'Staff'
  ): Promise<SiteVisit> {
    const visit = await this.getSiteVisitById(visitId);
    if (!visit) throw new Error(`Site visit with ID "${visitId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<SiteVisit> = {
      status: 'completed',
      completionNotes,
      updatedAt: now,
    };

    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'siteVisits', visitId), safeUpdates);
      } catch (err) {
        console.warn('Firestore updateDoc siteVisits failed:', err);
      }
    }

    const allVisits = await this.getSiteVisits();
    const updatedList = allVisits.map((v) => (v.id === visitId ? { ...v, ...safeUpdates } : v));
    setLocalItem(STORAGE_KEYS.SITE_VISITS, updatedList);

    // Update lead status to visit_completed
    await this.updateLeadFields(visit.leadId, {
      status: 'visit_completed',
      updatedAt: now,
    });

    await this.logActivity({
      leadId: visit.leadId,
      activityType: 'site_visit_updated',
      description: `Site visit completed. Staff outcome notes: ${completionNotes}`,
      performedBy: actorId,
      meta: { visitId, completionNotes },
    });

    await this.createAuditLog({
      actorId,
      actorRole: 'staff',
      action: 'visit_completed',
      entityType: 'site_visit',
      entityId: visitId,
      metadata: { completionNotes },
    });

    return { ...visit, ...safeUpdates } as SiteVisit;
  },

  async markSiteVisitNoShow(
    visitId: string,
    notes: string,
    actorId: string = 'Staff'
  ): Promise<SiteVisit> {
    const visit = await this.getSiteVisitById(visitId);
    if (!visit) throw new Error(`Site visit with ID "${visitId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<SiteVisit> = {
      status: 'no_show',
      notes,
      updatedAt: now,
    };

    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'siteVisits', visitId), safeUpdates);
      } catch (err) {
        console.warn('Firestore updateDoc siteVisits failed:', err);
      }
    }

    const allVisits = await this.getSiteVisits();
    const updatedList = allVisits.map((v) => (v.id === visitId ? { ...v, ...safeUpdates } : v));
    setLocalItem(STORAGE_KEYS.SITE_VISITS, updatedList);

    await this.logActivity({
      leadId: visit.leadId,
      activityType: 'site_visit_updated',
      description: `Site visit marked as NO-SHOW by ${actorId}. Notes: ${notes}`,
      performedBy: actorId,
      meta: { visitId, notes },
    });

    await this.createAuditLog({
      actorId,
      actorRole: 'staff',
      action: 'visit_no_show',
      entityType: 'site_visit',
      entityId: visitId,
      metadata: { notes },
    });

    return { ...visit, ...safeUpdates } as SiteVisit;
  },

  async updateSiteVisit(
    visitId: string,
    updates: Partial<SiteVisit>,
    actorId: string = 'Staff'
  ): Promise<SiteVisit> {
    const visit = await this.getSiteVisitById(visitId);
    if (!visit) throw new Error(`Site visit with ID "${visitId}" not found`);

    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'siteVisits', visitId), safeUpdates);
      } catch (err) {
        console.warn(`Firestore updateDoc siteVisits(${visitId}) failed:`, err);
      }
    }

    const allVisits = await this.getSiteVisits();
    const updatedList = allVisits.map((v) => (v.id === visitId ? { ...v, ...safeUpdates } : v));
    setLocalItem(STORAGE_KEYS.SITE_VISITS, updatedList);

    if (updates.status === 'completed') {
      await this.createAuditLog({
        actorId,
        actorRole: 'staff',
        action: 'visit_completed',
        entityType: 'site_visit',
        entityId: visitId,
        metadata: { notes: updates.completionNotes },
      });
    } else if (updates.status === 'no_show') {
      await this.createAuditLog({
        actorId,
        actorRole: 'staff',
        action: 'visit_no_show',
        entityType: 'site_visit',
        entityId: visitId,
        metadata: { notes: updates.notes || updates.completionNotes },
      });
    }

    return updatedList.find((v) => v.id === visitId)!;
  },

  // ---------------- FOLLOW-UP MANAGEMENT ---------------- //

  async scheduleFollowUp(
    leadId: string,
    followUpDate: string,
    notes: string,
    actorId: string = 'Staff'
  ): Promise<Lead> {
    const now = new Date().toISOString();
    const updated = await this.updateLeadFields(leadId, {
      nextFollowUpAt: followUpDate,
      followUpNotes: notes,
      updatedAt: now,
    });

    await this.logActivity({
      leadId,
      activityType: 'follow_up_scheduled',
      description: `Follow-up scheduled for ${new Date(followUpDate).toLocaleString()} by ${actorId}. Agenda: ${notes}`,
      performedBy: actorId,
      meta: { followUpDate, notes },
    });

    return updated;
  },

  async completeFollowUp(
    leadId: string,
    notes: string,
    actorId: string = 'Staff'
  ): Promise<Lead> {
    const now = new Date().toISOString();
    const updated = await this.updateLeadFields(leadId, {
      lastContactedAt: now,
      nextFollowUpAt: null,
      followUpNotes: `Completed on ${new Date().toLocaleDateString()}: ${notes}`,
      updatedAt: now,
    });

    await this.logActivity({
      leadId,
      activityType: 'follow_up_completed',
      description: `Follow-up completed by ${actorId}. Notes: ${notes}`,
      performedBy: actorId,
      meta: { notes },
    });

    return updated;
  },

  // ---------------- DEAL OUTCOME TRACKING ---------------- //

  async recordDealOutcome(
    leadId: string,
    outcome: 'converted' | 'lost' | 'on_hold',
    outcomeReason?: string,
    notes?: string,
    actorId: string = 'Staff'
  ): Promise<Lead> {
    const now = new Date().toISOString();
    const updates: Partial<Lead> = {
      dealOutcome: outcome,
      updatedAt: now,
    };

    if (outcome === 'converted') {
      updates.status = 'converted';
      updates.conversionDate = now;
      updates.conversionNotes = notes || 'Deal successfully closed & converted';
      updates.finalOutcome = (outcomeReason as FinalDealOutcome) || 'property_sold';
    } else if (outcome === 'lost') {
      updates.status = 'lost';
      updates.lossReason = outcomeReason || notes || 'Deal marked lost';
      updates.finalOutcome = (outcomeReason as FinalDealOutcome) || 'not_interested';
    }

    const updated = await this.updateLeadFields(leadId, updates);

    await this.logActivity({
      leadId,
      activityType: 'deal_outcome_recorded',
      description: `Deal outcome recorded: ${outcome.toUpperCase()} (${outcomeReason || 'Standard'}) by ${actorId}. Notes: ${notes || 'None'}`,
      performedBy: actorId,
      meta: { outcome, outcomeReason, notes },
    });

    return updated;
  },

  // =========================================================================
  // PHASE 7: BUILDER PARTNER, PROJECT, INVENTORY & LEAD ROUTING
  // =========================================================================

  // ---------------- BUILDER PARTNERS ---------------- //

  async getBuilders(): Promise<Partner[]> {
    const list = await this.getPartners();
    return list.filter(
      (p) => p.partnerType === 'builder' || p.partnerType === 'builder-developer'
    );
  },

  async getBuilderById(id: string): Promise<Partner | null> {
    const p = await this.getPartnerById(id);
    if (!p) return null;
    if (p.partnerType === 'builder' || p.partnerType === 'builder-developer') {
      return p;
    }
    return null;
  },

  async createBuilder(input: Partial<Partner>): Promise<Partner> {
    const now = new Date().toISOString();
    const builderId = `builder-${Date.now()}`;
    const orgName = input.companyName || input.organizationName || 'Builder Partner';

    const builderDoc: Partner = {
      id: builderId,
      organizationName: orgName,
      companyName: input.companyName || orgName,
      brandName: input.brandName || input.companyName || orgName,
      vertical: 'real-estate',
      partnerType: 'builder',
      contactPerson: input.contactPerson || '',
      designation: input.designation || '',
      email: input.businessEmail || input.email || '',
      businessEmail: input.businessEmail || input.email || '',
      phone: input.businessPhone || input.phone || '',
      businessPhone: input.businessPhone || input.phone || '',
      website: input.website || '',
      city: input.city || '',
      serviceLocations: input.operatingMarkets || input.serviceLocations || (input.city ? [input.city] : []),
      operatingMarkets: input.operatingMarkets || (input.city ? [input.city] : []),
      companyDescription: input.companyDescription || '',
      yearsInBusiness: input.yearsInBusiness,
      registrationDetails: input.registrationDetails || input.registrationNumber,
      // Phase 7 Step 3: Submission must always start as submitted / pending
      verificationStatus: 'submitted',
      partnershipStatus: 'pending',
      commercialTermsStatus: 'pending',
      status: 'pending-review',
      monthlyLeadQuota: input.monthlyLeadQuota || 50,
      leadsDeliveredCount: 0,
      leadsConvertedCount: 0,
      projectsCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    const safeBuilder = cleanFirestoreData(builderDoc) as Partner;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'partners', builderId), safeBuilder);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createBuilder failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<Partner[]>(STORAGE_KEYS.PARTNERS, []);
    setLocalItem(STORAGE_KEYS.PARTNERS, [safeBuilder, ...current]);
    return safeBuilder;
  },

  async updateBuilderVerification(
    id: string,
    status: PartnerVerificationStatus,
    notes?: string,
    verifiedBy: string = 'Staff'
  ): Promise<Partner> {
    const now = new Date().toISOString();
    const updates: Partial<Partner> = {
      verificationStatus: status,
      verificationNotes: notes || '',
      verifiedBy,
      verifiedAt: status === 'verified' ? now : undefined,
      rejectionReason: status === 'rejected' ? notes : undefined,
      updatedAt: now,
    };

    if (status === 'verified') {
      updates.status = 'active';
    } else if (status === 'rejected' || status === 'suspended') {
      updates.status = 'paused';
      // If suspended, unpublish any live projects
      if (status === 'suspended') {
        const projects = await this.getProjectsForBuilder(id);
        for (const proj of projects) {
          if (proj.marketingStatus === 'live') {
            await this.updateProject(proj.id, {
              marketingStatus: 'paused',
              projectStatus: 'on_hold',
            });
          }
        }
      }
    }

    await this.updatePartner(id, updates);
    const updated = await this.getPartnerById(id);
    return updated!;
  },

  async updateBuilderPartnership(
    id: string,
    status: PartnershipStatus,
    notes?: string
  ): Promise<Partner> {
    const now = new Date().toISOString();
    const updates: Partial<Partner> = {
      partnershipStatus: status,
      partnershipNotes: notes || '',
      updatedAt: now,
    };

    if (status === 'active') {
      updates.status = 'active';
    } else if (status === 'paused' || status === 'terminated') {
      updates.status = 'paused';
      // Step 7: Live projects cannot remain publicly live if partnership is paused/terminated
      const projects = await this.getProjectsForBuilder(id);
      for (const proj of projects) {
        if (proj.marketingStatus === 'live') {
          await this.updateProject(proj.id, {
            marketingStatus: 'paused',
            projectStatus: 'on_hold',
          });
        }
      }
    }

    await this.updatePartner(id, updates);
    const updated = await this.getPartnerById(id);
    return updated!;
  },

  // ---------------- NEW PROPERTY PROJECTS ---------------- //

  async getProjects(): Promise<Project[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getProjects() failed:', err);
        throw err;
      }
    }
    return getLocalItem<Project[]>(STORAGE_KEYS.PROJECTS, []);
  },

  async getProjectById(id: string): Promise<Project | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, 'projects', id));
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as Project;
        }
      } catch (err) {
        console.warn('Firestore getProjectById failed, falling back to local store:', err);
      }
    }
    const projects = await this.getProjects();
    return projects.find((p) => p.id === id) || null;
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const projects = await this.getProjects();
    return projects.find((p) => p.projectSlug === slug) || null;
  },

  async getProjectsForBuilder(builderId: string): Promise<Project[]> {
    const projects = await this.getProjects();
    return projects.filter((p) => p.builderId === builderId);
  },

  async createProject(input: Partial<Project>): Promise<Project> {
    const now = new Date().toISOString();
    const projectId = `proj-${Date.now()}`;
    const baseSlug = input.projectSlug || (input.projectName ? input.projectName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : `project-${Date.now()}`);
    const slug = baseSlug || `project-${Date.now()}`;

    const projectDoc: Project = {
      id: projectId,
      builderId: input.builderId || '',
      projectName: input.projectName || 'Untitled Project',
      projectSlug: slug,
      projectType: input.projectType || 'apartment',
      city: input.city || '',
      locality: input.locality || '',
      microMarket: input.microMarket,
      fullAddress: input.fullAddress,
      latitude: input.latitude,
      longitude: input.longitude,
      description: input.description || '',
      developerName: input.developerName || '',
      // Step 7: controlled lifecycle defaults
      projectStatus: 'submitted',
      verificationStatus: 'submitted',
      marketingStatus: 'draft',
      reraNumber: input.reraNumber,
      reraState: input.reraState,
      possessionDate: input.possessionDate,
      possessionTimeline: input.possessionTimeline,
      totalLandArea: input.totalLandArea,
      totalUnits: input.totalUnits,
      numberOfTowers: input.numberOfTowers,
      amenities: input.amenities || [],
      highlights: input.highlights || [],
      images: input.images || [],
      brochureUrl: input.brochureUrl,
      websiteUrl: input.websiteUrl,
      minPrice: input.minPrice,
      maxPrice: input.maxPrice,
      priceRangeDisplay: input.priceRangeDisplay,
      availableConfigurations: input.availableConfigurations || [],
      createdAt: now,
      updatedAt: now,
    };

    const safeProject = cleanFirestoreData(projectDoc) as Project;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'projects', projectId), safeProject);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createProject failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<Project[]>(STORAGE_KEYS.PROJECTS, []);
    setLocalItem(STORAGE_KEYS.PROJECTS, [safeProject, ...current]);

    // Increment builder projectsCount if builderId exists
    if (safeProject.builderId) {
      try {
        const builder = await this.getBuilderById(safeProject.builderId);
        if (builder) {
          await this.updatePartner(builder.id, {
            projectsCount: (builder.projectsCount || 0) + 1,
          });
        }
      } catch (bErr) {
        console.warn('Non-fatal: could not update builder project count:', bErr);
      }
    }

    return safeProject;
  },

  async updateProject(id: string, updates: Partial<Project>): Promise<void> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'projects', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateProject failed:', err);
        throw err;
      }
    }

    const list = await this.getProjects();
    setLocalItem(
      STORAGE_KEYS.PROJECTS,
      list.map((p) => (p.id === id ? { ...p, ...safeUpdates } : p))
    );
  },

  async verifyProject(
    id: string,
    status: ProjectVerificationStatus,
    notes?: string,
    verifiedBy: string = 'Staff'
  ): Promise<void> {
    const now = new Date().toISOString();
    const updates: Partial<Project> = {
      verificationStatus: status,
      verificationNotes: notes || '',
      approvedBy: verifiedBy,
      approvedAt: status === 'verified' ? now : undefined,
      rejectionReason: status === 'rejected' ? notes : undefined,
      updatedAt: now,
    };

    if (status === 'verified') {
      updates.projectStatus = 'approved';
    } else if (status === 'rejected') {
      updates.projectStatus = 'rejected';
      updates.marketingStatus = 'draft';
    }

    await this.updateProject(id, updates);
  },

  async publishProject(id: string, actorId: string = 'Staff'): Promise<void> {
    const project = await this.getProjectById(id);
    if (!project) {
      throw new Error(`Project with ID "${id}" not found`);
    }

    // Step 7: Public visibility strictly requires:
    // 1. builder partnership is active
    // 2. builder verification is verified
    // 3. project verificationStatus = verified
    // 4. projectStatus is not rejected/archived/sold_out
    const builder = await this.getBuilderById(project.builderId);
    if (!builder) {
      throw new Error(`Cannot publish project: Builder partner "${project.builderId}" not found`);
    }

    if (builder.verificationStatus !== 'verified') {
      throw new Error(`Cannot publish project: Builder "${builder.brandName || builder.companyName}" is not verified (status: ${builder.verificationStatus})`);
    }

    if (builder.partnershipStatus !== 'active') {
      throw new Error(`Cannot publish project: Builder partnership is not active (status: ${builder.partnershipStatus})`);
    }

    if (project.verificationStatus !== 'verified') {
      throw new Error(`Cannot publish project: Project verification status is "${project.verificationStatus}" (requires verified)`);
    }

    if (['rejected', 'archived', 'sold_out'].includes(project.projectStatus)) {
      throw new Error(`Cannot publish project with status "${project.projectStatus}"`);
    }

    const now = new Date().toISOString();
    await this.updateProject(id, {
      marketingStatus: 'live',
      projectStatus: 'live',
      publishedAt: now,
      updatedAt: now,
    });
  },

  async unpublishProject(id: string, reason?: string): Promise<void> {
    const now = new Date().toISOString();
    await this.updateProject(id, {
      marketingStatus: 'paused',
      projectStatus: 'on_hold',
      verificationNotes: reason ? `Unpublished: ${reason}` : undefined,
      updatedAt: now,
    });
  },

  async getPublicProjects(filters?: {
    city?: string;
    locality?: string;
    projectType?: string;
    bhk?: string;
    maxBudget?: number;
  }): Promise<PublicProjectCard[]> {
    const [allProjects, allBuilders] = await Promise.all([
      this.getProjects(),
      this.getBuilders(),
    ]);

    const activeVerifiedBuilderIds = new Set(
      allBuilders
        .filter((b) => b.verificationStatus === 'verified' && b.partnershipStatus === 'active')
        .map((b) => b.id)
    );

    let eligible = allProjects.filter((p) => {
      if (!activeVerifiedBuilderIds.has(p.builderId)) return false;
      if (p.verificationStatus !== 'verified') return false;
      if (p.marketingStatus !== 'live') return false;
      if (['rejected', 'archived', 'sold_out'].includes(p.projectStatus)) return false;
      return true;
    });

    if (filters?.city && filters.city !== 'all') {
      const c = filters.city.toLowerCase().trim();
      eligible = eligible.filter((p) => p.city.toLowerCase().includes(c));
    }
    if (filters?.locality) {
      const loc = filters.locality.toLowerCase().trim();
      eligible = eligible.filter((p) => p.locality.toLowerCase().includes(loc));
    }
    if (filters?.projectType && filters.projectType !== 'all') {
      eligible = eligible.filter((p) => p.projectType === filters.projectType);
    }
    if (filters?.bhk && filters.bhk !== 'all') {
      eligible = eligible.filter((p) =>
        p.availableConfigurations?.some((cfg) => cfg.includes(filters.bhk!))
      );
    }
    if (filters?.maxBudget) {
      eligible = eligible.filter((p) => !p.minPrice || p.minPrice <= filters.maxBudget!);
    }

    // Step 10 & 22: Strictly sanitized representation without internal notes or contact details
    return eligible.map((p) => ({
      id: p.id,
      projectName: p.projectName,
      projectSlug: p.projectSlug,
      projectType: p.projectType,
      city: p.city,
      locality: p.locality,
      developerName: p.developerName,
      reraNumber: p.reraNumber,
      possessionDate: p.possessionDate,
      images: p.images || [],
      priceRangeDisplay: p.priceRangeDisplay,
      availableConfigurations: p.availableConfigurations || [],
      highlights: p.highlights || [],
      amenities: p.amenities || [],
    }));
  },

  async getPublicProjectDetailBySlug(slug: string): Promise<{
    project: PublicProjectDetail;
    inventory: PublicInventoryItem[];
  } | null> {
    const p = await this.getProjectBySlug(slug);
    if (!p) return null;

    const builder = await this.getBuilderById(p.builderId);
    if (
      !builder ||
      builder.verificationStatus !== 'verified' ||
      builder.partnershipStatus !== 'active' ||
      p.verificationStatus !== 'verified' ||
      p.marketingStatus !== 'live' ||
      ['rejected', 'archived', 'sold_out'].includes(p.projectStatus)
    ) {
      return null;
    }

    const allInventories = await this.getProjectInventories(p.id);
    const publicInventories: PublicInventoryItem[] = allInventories
      .filter((inv) => inv.availabilityStatus !== 'hidden')
      .map((inv) => ({
        id: inv.id,
        unitType: inv.unitType,
        configuration: inv.configuration,
        bhk: inv.bhk,
        carpetAreaSqFt: inv.carpetAreaSqFt,
        priceRangeDisplay: inv.priceRangeDisplay,
        parking: inv.parking,
        furnishing: inv.furnishing,
        possessionStatus: inv.possessionStatus,
        availabilityStatus: inv.availabilityStatus,
      }));

    const publicDetail: PublicProjectDetail = {
      id: p.id,
      projectName: p.projectName,
      projectSlug: p.projectSlug,
      projectType: p.projectType,
      city: p.city,
      locality: p.locality,
      developerName: p.developerName,
      reraNumber: p.reraNumber,
      possessionDate: p.possessionDate,
      images: p.images || [],
      priceRangeDisplay: p.priceRangeDisplay,
      availableConfigurations: p.availableConfigurations || [],
      highlights: p.highlights || [],
      amenities: p.amenities || [],
      description: p.description,
      totalLandArea: p.totalLandArea,
      totalUnits: p.totalUnits,
      numberOfTowers: p.numberOfTowers,
      brochureUrl: p.brochureUrl,
      websiteUrl: p.websiteUrl,
      possessionTimeline: p.possessionTimeline,
    };

    return { project: publicDetail, inventory: publicInventories };
  },

  // ---------------- PROJECT INVENTORY ---------------- //

  async getProjectInventories(projectId?: string): Promise<ProjectInventory[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        let q;
        if (projectId) {
          q = query(collection(db, 'projectInventory'), where('projectId', '==', projectId));
        } else {
          q = query(collection(db, 'projectInventory'), orderBy('createdAt', 'desc'));
        }
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as ProjectInventory));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getProjectInventories failed:', err);
        throw err;
      }
    }
    const all = getLocalItem<ProjectInventory[]>(STORAGE_KEYS.PROJECT_INVENTORY, []);
    return projectId ? all.filter((inv) => inv.projectId === projectId) : all;
  },

  async getProjectInventoryById(id: string): Promise<ProjectInventory | null> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, 'projectInventory', id));
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as ProjectInventory;
        }
      } catch (err) {
        console.warn('Firestore getProjectInventoryById failed, using local store:', err);
      }
    }
    const list = await this.getProjectInventories();
    return list.find((i) => i.id === id) || null;
  },

  async createProjectInventory(input: Partial<ProjectInventory>): Promise<ProjectInventory> {
    const now = new Date().toISOString();
    const inventoryId = `inv-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;

    const inventoryDoc: ProjectInventory = {
      id: inventoryId,
      projectId: input.projectId || '',
      unitType: input.unitType || 'Unit',
      configuration: input.configuration || '2 BHK',
      bhk: input.bhk || input.configuration || '2 BHK',
      carpetAreaSqFt: input.carpetAreaSqFt || 1000,
      builtUpAreaSqFt: input.builtUpAreaSqFt,
      floorRange: input.floorRange,
      tower: input.tower,
      unitCount: input.unitCount || 1,
      availableCount: input.availableCount !== undefined ? input.availableCount : (input.unitCount || 1),
      priceFrom: input.priceFrom || 0,
      priceTo: input.priceTo,
      priceRangeDisplay: input.priceRangeDisplay,
      parking: input.parking || 'Covered',
      furnishing: input.furnishing || 'Unfurnished',
      possessionStatus: input.possessionStatus || 'Under Construction',
      availabilityStatus: input.availabilityStatus || 'available',
      createdAt: now,
      updatedAt: now,
    };

    const safeInv = cleanFirestoreData(inventoryDoc) as ProjectInventory;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'projectInventory', inventoryId), safeInv);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createProjectInventory failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<ProjectInventory[]>(STORAGE_KEYS.PROJECT_INVENTORY, []);
    setLocalItem(STORAGE_KEYS.PROJECT_INVENTORY, [safeInv, ...current]);
    return safeInv;
  },

  async updateProjectInventory(id: string, updates: Partial<ProjectInventory>): Promise<void> {
    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'projectInventory', id), safeUpdates);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore updateProjectInventory failed:', err);
        throw err;
      }
    }

    const list = await this.getProjectInventories();
    setLocalItem(
      STORAGE_KEYS.PROJECT_INVENTORY,
      list.map((inv) => (inv.id === id ? { ...inv, ...safeUpdates } : inv))
    );
  },

  async deleteProjectInventory(id: string): Promise<void> {
    if (isRealFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'projectInventory', id));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore deleteProjectInventory failed:', err);
      }
    }

    const list = await this.getProjectInventories();
    setLocalItem(
      STORAGE_KEYS.PROJECT_INVENTORY,
      list.filter((inv) => inv.id !== id)
    );
  },

  // ---------------- BUILDER LEAD CREATION & ROUTING ---------------- //

  async createLeadFromApprovedNewProjectMatch(
    matchId: string,
    actorId: string = 'Staff',
    actorRole: string = 'admin'
  ): Promise<Lead> {
    // 1. Idempotency Check: if lead already exists with this matchId, return existing
    const leads = await this.getLeads();
    const existing = leads.find((l) => l.matchId === matchId);
    if (existing) {
      return existing;
    }

    // 2. Fetch MatchRecord
    const match = await this.getMatchById(matchId);
    if (!match) {
      throw new Error(`MatchRecord with ID "${matchId}" not found`);
    }

    if (match.status !== 'admin-approved') {
      throw new Error(
        `Cannot create CRM lead from match with status "${match.status}". Only admin-approved matches qualify.`
      );
    }

    if (match.matchType !== 'new-property') {
      throw new Error(
        `createLeadFromApprovedNewProjectMatch only applies to new-property matches (got "${match.matchType}")`
      );
    }

    // 3. Fetch Buyer Requirement and Project details
    const [buyer, project] = await Promise.all([
      this.getBuyerRequirementById(match.demandId || match.buyerRequirementId || ''),
      this.getProjectById(match.projectId || match.supplyId || ''),
    ]);

    const inventory = match.inventoryId ? await this.getProjectInventoryById(match.inventoryId) : undefined;
    const now = new Date().toISOString();
    const newLeadId = `lead-match-proj-${match.id}`;

    let priority: LeadPriority = 'medium';
    if (match.matchScore >= 90) priority = 'urgent';
    else if (match.matchScore >= 75) priority = 'high';
    else if (match.matchScore >= 60) priority = 'medium';
    else priority = 'low';

    const builderId = match.builderId || project?.builderId || '';
    const builder = builderId ? await this.getBuilderById(builderId) : null;

    const leadDoc: Record<string, any> = {
      id: newLeadId,
      leadType: 'buyer-new-property-match',
      name: buyer?.buyerName || 'Verified Buyer Candidate',
      email: buyer?.email || 'buyer@marketplace.leadosia.com',
      phone: buyer?.phone || '+910000000000',
      industry: 'real-estate',
      vertical: 'real-estate',
      demandType: 'buyer-requirement',
      projectId: project?.id || match.projectId || match.supplyId,
      builderId: builderId,
      inventoryId: match.inventoryId,
      buyerRequirementId: match.demandId || match.buyerRequirementId,
      matchId: match.id,
      matchScore: match.matchScore,
      matchBand: match.matchBand,
      source: 'marketplace-match',
      landingPage: '/admin/matches',
      attribution: {
        utmSource: 'marketplace-match',
        landingPage: '/admin/matches',
        device: 'desktop',
        timestamp: now,
      },
      score: match.matchScore,
      intent: match.matchScore >= 80 ? 'very-high' : match.matchScore >= 60 ? 'high' : 'medium',
      scoreBreakdown: {
        budgetMatch: match.scoreBreakdown?.budget?.score || 25,
        locationMatch: match.scoreBreakdown?.location?.score || 30,
        timelineMatch: match.scoreBreakdown?.timeline?.score || 5,
        requirementMatch: match.scoreBreakdown?.bhk?.score || 15,
        engagementMatch: 10,
        factors: (match.reasons || []).map((r, idx) => ({
          label: `Criterion ${idx + 1}`,
          points: 10,
          maxPoints: 10,
          matched: true,
          reason: r,
        })),
      },
      status: 'assigned',
      leadPriority: priority,
      // Step 17: Controlled contact authorization
      contactAuthorizationStatus: 'not_requested',
      contactAuthorizedAt: null,
      contactAuthorizedBy: null,
      contactAuthReason: null,
      // Controlled routing directly to builder partner
      assignedTo: builderId,
      assignedRole: 'partner',
      assignedName: builder?.brandName || builder?.companyName || project?.developerName || 'Builder Partner',
      assignedAt: now,
      notes: `Approved New-Property Match: ${project?.projectName || match.supplyTitle} with score ${match.matchScore}/100 (${match.matchBand}).`,
      industryData: {
        projectName: project?.projectName,
        developerName: project?.developerName,
        unitType: inventory?.unitType,
        configuration: inventory?.configuration || (buyer?.bhkPreferences && buyer.bhkPreferences[0]),
        priceRange: inventory?.priceRangeDisplay || project?.priceRangeDisplay,
        city: project?.city,
        locality: project?.locality,
        matchReasons: match.reasons,
      },
      createdAt: now,
      updatedAt: now,
    };

    const safeLead = cleanFirestoreData(leadDoc) as Lead;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leads', newLeadId), safeLead);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createLeadFromApprovedNewProjectMatch failed:', err);
        throw err;
      }
    }

    const currentLeads = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    setLocalItem(STORAGE_KEYS.LEADS, [safeLead, ...currentLeads]);

    // Link leadId back to MatchRecord
    await this.updateMatch(match.id, { leadId: safeLead.id });

    // Record assignment audit entry
    try {
      await this.assignMarketplaceLead(
        safeLead.id,
        builderId,
        builder?.brandName || builder?.companyName || 'Builder Partner',
        'partner',
        actorId,
        'Automated controlled routing for approved new-property match'
      );
    } catch (assignErr) {
      console.warn('Assignment logging note:', assignErr);
    }

    return safeLead;
  },

  async createProjectEnquiry(input: {
    projectId: string;
    name: string;
    email: string;
    phone: string;
    preferredBhk?: string;
    budget?: string;
    notes?: string;
    buyerRequirementId?: string;
  }): Promise<Lead> {
    const project = await this.getProjectById(input.projectId);
    if (!project) {
      throw new Error(`Project with ID "${input.projectId}" not found`);
    }

    const now = new Date().toISOString();
    const newLeadId = `lead-enq-${Date.now()}`;
    const builderId = project.builderId;
    const builder = builderId ? await this.getBuilderById(builderId) : null;

    const leadDoc: Record<string, any> = {
      id: newLeadId,
      leadType: 'project-enquiry',
      name: input.name,
      email: input.email,
      phone: input.phone,
      industry: 'real-estate',
      vertical: 'real-estate',
      demandType: 'buyer-requirement',
      projectId: project.id,
      builderId: builderId,
      buyerRequirementId: input.buyerRequirementId,
      source: 'project-showcase',
      landingPage: `/real-estate/projects/${project.projectSlug}`,
      attribution: {
        utmSource: 'project-showcase',
        landingPage: `/real-estate/projects/${project.projectSlug}`,
        device: 'desktop',
        timestamp: now,
      },
      score: 75,
      intent: 'high',
      scoreBreakdown: {
        budgetMatch: 20,
        locationMatch: 25,
        timelineMatch: 15,
        requirementMatch: 15,
        engagementMatch: 20,
        factors: [
          {
            label: 'Direct Project Enquiry',
            points: 75,
            maxPoints: 100,
            matched: true,
            reason: `Direct enquiry for ${project.projectName}`,
          },
        ],
      },
      status: 'assigned',
      leadPriority: 'high',
      contactAuthorizationStatus: 'not_requested',
      assignedTo: builderId,
      assignedRole: 'partner',
      assignedName: builder?.brandName || project.developerName || 'Builder Partner',
      assignedAt: now,
      budget: input.budget,
      location: `${project.locality}, ${project.city}`,
      notes: input.notes || `Enquiry for ${project.projectName} (${input.preferredBhk || 'Any BHK'})`,
      industryData: {
        projectName: project.projectName,
        developerName: project.developerName,
        preferredBhk: input.preferredBhk,
        city: project.city,
        locality: project.locality,
      },
      createdAt: now,
      updatedAt: now,
    };

    const safeLead = cleanFirestoreData(leadDoc) as Lead;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leads', newLeadId), safeLead);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createProjectEnquiry failed:', err);
        throw err;
      }
    }

    const currentLeads = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    setLocalItem(STORAGE_KEYS.LEADS, [safeLead, ...currentLeads]);

    await this.logActivity({
      leadId: safeLead.id,
      activityType: 'lead_created',
      description: `Project enquiry lead created for ${project.projectName} and routed to builder.`,
      performedBy: 'Public Visitor',
    });

    return safeLead;
  },

  async getBuilderLeads(builderId: string): Promise<Lead[]> {
    const allLeads = await this.getLeads();
    const builderLeads = allLeads.filter(
      (l) => l.builderId === builderId || l.assignedTo === builderId
    );

    // Step 17/18: Mask raw phone and email unless contact authorization has been explicitly approved
    return builderLeads.map((lead) => {
      if (lead.contactAuthorizationStatus === 'approved') {
        return lead;
      }
      const rawPhone = lead.phone || '';
      const maskedPhone =
        rawPhone.length > 4
          ? `+91 XXXXX ${rawPhone.slice(-4)}`
          : '+91 XXXXX XXXXX';
      const rawEmail = lead.email || '';
      const parts = rawEmail.split('@');
      const maskedEmail =
        parts.length === 2
          ? `${parts[0].charAt(0)}***@${parts[1]}`
          : 'masked@buyer.leadosia.com';

      return {
        ...lead,
        phone: maskedPhone,
        email: maskedEmail,
      };
    });
  },

  async getProjectLeadStats(projectId: string): Promise<{
    totalMatchedBuyers: number;
    approvedMatches: number;
    leadsGenerated: number;
    leadsContacted: number;
    siteVisits: number;
    negotiations: number;
    conversions: number;
  }> {
    const [allMatches, allLeads, allSiteVisits] = await Promise.all([
      this.getMatches(),
      this.getLeads(),
      this.getSiteVisits(),
    ]);

    const projectMatches = allMatches.filter(
      (m) =>
        m.projectId === projectId ||
        (m.matchType === 'new-property' && m.supplyId === projectId)
    );

    const approvedMatches = projectMatches.filter(
      (m) => m.status === 'admin-approved'
    ).length;

    const projectLeads = allLeads.filter((l) => l.projectId === projectId);
    const leadsGenerated = projectLeads.length;

    const leadsContacted = projectLeads.filter(
      (l) =>
        l.status === 'contacted' ||
        Boolean(l.lastContactedAt) ||
        [
          'contacted',
          'visit_requested',
          'visit_scheduled',
          'visit_completed',
          'negotiation',
          'converted',
        ].includes(l.status)
    ).length;

    const projectLeadIds = new Set(projectLeads.map((l) => l.id));
    const siteVisits = allSiteVisits.filter((sv) =>
      projectLeadIds.has(sv.leadId)
    ).length;

    const negotiations = projectLeads.filter(
      (l) => l.status === 'negotiation' || l.dealOutcome === 'negotiation'
    ).length;

    const conversions = projectLeads.filter(
      (l) =>
        l.status === 'converted' ||
        l.dealOutcome === 'converted' ||
        l.dealOutcome === 'closed-won'
    ).length;

    return {
      totalMatchedBuyers: projectMatches.length,
      approvedMatches,
      leadsGenerated,
      leadsContacted,
      siteVisits,
      negotiations,
      conversions,
    };
  },

  // =========================================================================
  // PHASE 8: IVF & FERTILITY VERTICAL MARKETPLACE
  // =========================================================================

  /**
   * Fetches all IVF clinic partners.
   */
  async getIvfProviders(): Promise<Partner[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(
          collection(db, 'partners'),
          where('partnerType', '==', 'ivf-clinic'),
          orderBy('createdAt', 'desc')
        );
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Partner));
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getIvfProviders failed:', err);
      }
    }
    const all = getLocalItem<Partner[]>(STORAGE_KEYS.PARTNERS, []);
    return all.filter((p) => p.partnerType === 'ivf-clinic');
  },

  /**
   * Fetches a single IVF clinic partner by ID.
   */
  async getIvfProviderById(id: string): Promise<Partner | null> {
    const providers = await this.getIvfProviders();
    return providers.find((p) => p.id === id) || null;
  },

  /**
   * Fetches an IVF clinic partner by slug.
   */
  async getIvfProviderBySlug(slug: string): Promise<Partner | null> {
    const providers = await this.getIvfProviders();
    return providers.find((p) => (p.slug || p.id) === slug) || null;
  },

  /**
   * Submits a new IVF Provider application.
   * By rule, provider is ALWAYS initialized as 'submitted' and cannot self-verify.
   */
  async createIvfProvider(input: {
    organizationName: string;
    brandName: string;
    clinicName?: string;
    slug?: string;
    contactPerson: string;
    designation?: string;
    businessEmail: string;
    businessPhone: string;
    website?: string;
    city: string;
    operatingLocations: string[];
    description: string;
    services: string[];
    facilities?: string[];
    languagesSupported?: string[];
    consultationModes?: ConsultationMode[];
    operatingHours?: string;
    images?: string[];
  }): Promise<Partner> {
    const now = new Date().toISOString();
    const providerId = `ivf-prov-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentList = getLocalItem<Partner[]>(STORAGE_KEYS.PARTNERS, []);
    let baseSlug = (input.slug || input.clinicName || input.brandName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    if (!baseSlug) {
      baseSlug = providerId;
    } else if (currentList.some((p) => (p.slug || p.id) === baseSlug)) {
      baseSlug = `${baseSlug}-${Math.floor(1000 + Math.random() * 9000)}`;
    }

    const providerDoc: Record<string, any> = {
      id: providerId,
      partnerType: 'ivf-clinic',
      companyName: input.organizationName,
      brandName: input.brandName,
      clinicName: input.clinicName || input.brandName,
      slug: baseSlug,
      contactPerson: input.contactPerson,
      designation: input.designation || 'Clinic Director',
      email: input.businessEmail,
      phone: input.businessPhone,
      website: input.website || '',
      city: input.city,
      operatingLocations: input.operatingLocations || [input.city],
      description: input.description,
      services: input.services || [],
      facilities: input.facilities || [],
      languagesSupported: input.languagesSupported || ['English', 'Hindi'],
      consultationModes: input.consultationModes || ['in_person'],
      operatingHours: input.operatingHours || 'Mon-Sat: 09:00 AM - 06:00 PM',
      images: input.images || [],
      
      // Strict state initialization (cannot self-verify)
      verificationStatus: 'submitted',
      partnershipStatus: 'pending',
      marketingStatus: 'draft',
      status: 'pending',
      
      createdAt: now,
      updatedAt: now,
    };

    const safeProvider = cleanFirestoreData(providerDoc) as Partner;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'partners', providerId), safeProvider);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createIvfProvider failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<Partner[]>(STORAGE_KEYS.PARTNERS, []);
    setLocalItem(STORAGE_KEYS.PARTNERS, [safeProvider, ...current]);
    return safeProvider;
  },

  /**
   * Updates an IVF Provider's verification status (Admin action only).
   */
  async updateIvfProviderVerification(
    id: string,
    status: IvfVerificationStatus,
    notes?: string,
    verifiedBy: string = 'Authorized Admin'
  ): Promise<Partner> {
    const now = new Date().toISOString();
    const updates: Partial<Partner> = {
      verificationStatus: status,
      verificationNotes: notes || '',
      verifiedBy,
      verifiedAt: status === 'verified' ? now : undefined,
      rejectionReason: status === 'rejected' ? notes : undefined,
      updatedAt: now,
    };

    if (status === 'verified') {
      updates.status = 'active';
    } else if (status === 'rejected' || status === 'suspended') {
      updates.status = 'paused';
      updates.marketingStatus = 'paused';
    }

    await this.updatePartner(id, updates);
    const updated = await this.getPartnerById(id);
    return updated!;
  },

  /**
   * Updates an IVF Provider's partnership status (Admin action only).
   */
  async updateIvfProviderPartnership(
    id: string,
    status: IvfPartnershipStatus,
    notes?: string
  ): Promise<Partner> {
    const now = new Date().toISOString();
    const updates: Partial<Partner> = {
      partnershipStatus: status,
      partnershipNotes: notes || '',
      updatedAt: now,
    };

    if (status === 'active') {
      updates.status = 'active';
    } else if (status === 'paused' || status === 'terminated') {
      updates.status = 'paused';
      updates.marketingStatus = 'paused';
    }

    await this.updatePartner(id, updates);
    const updated = await this.getPartnerById(id);
    return updated!;
  },

  /**
   * Updates marketing visibility status.
   * Provider must be verified and active to be 'live'.
   */
  async updateIvfProviderMarketingStatus(
    id: string,
    status: IvfMarketingStatus
  ): Promise<Partner> {
    const provider = await this.getPartnerById(id);
    if (!provider) {
      throw new Error(`Provider ${id} not found`);
    }

    if (status === 'live' && (provider.verificationStatus !== 'verified' || provider.partnershipStatus !== 'active')) {
      throw new Error('Provider must be verified and have an active partnership before going live.');
    }

    await this.updatePartner(id, { marketingStatus: status, updatedAt: new Date().toISOString() });
    const updated = await this.getPartnerById(id);
    return updated!;
  },

  /**
   * Public Sanitized Provider Discovery (Step 24).
   * Strips private contact info (phone, email, internal notes).
   * Only returns providers where verificationStatus === 'verified' && partnershipStatus === 'active' && marketingStatus === 'live'.
   */
  async getPublicIvfProviders(filters?: {
    city?: string;
    service?: string;
    consultationMode?: ConsultationMode | string;
    language?: string;
    searchQuery?: string;
  }): Promise<PublicIvfProviderCard[]> {
    const all = await this.getIvfProviders();
    const active = all.filter(
      (p) =>
        p.verificationStatus === 'verified' &&
        p.partnershipStatus === 'active' &&
        p.marketingStatus === 'live'
    );

    let filtered = active;

    if (filters?.city && filters.city !== 'all') {
      const c = filters.city.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.city?.toLowerCase() === c ||
          p.operatingLocations?.some((loc: string) => loc.toLowerCase().includes(c))
      );
    }

    if (filters?.service && filters.service !== 'all') {
      filtered = filtered.filter((p) => p.services?.includes(filters.service!));
    }

    if (filters?.consultationMode && (filters.consultationMode as string) !== 'all') {
      filtered = filtered.filter((p) =>
        p.consultationModes?.includes(filters.consultationMode as ConsultationMode)
      );
    }

    if (filters?.language && filters.language !== 'all') {
      filtered = filtered.filter((p) =>
        p.languagesSupported?.includes(filters.language!)
      );
    }

    if (filters?.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          (p.clinicName || p.brandName || '').toLowerCase().includes(q) ||
          p.city?.toLowerCase().includes(q) ||
          p.services?.some((s) => s.toLowerCase().includes(q))
      );
    }

    // Sanitize cards: NO private phone, email, notes
    return filtered.map((p) => ({
      id: p.id,
      clinicName: p.clinicName || p.brandName || p.companyName || 'Verified Fertility Clinic',
      brandName: p.brandName || p.companyName || '',
      organizationName: p.companyName || '',
      slug: p.slug || p.id,
      city: p.city || '',
      operatingLocations: p.operatingLocations || [p.city || ''],
      description: p.description || '',
      services: p.services || [],
      facilities: p.facilities || [],
      languagesSupported: p.languagesSupported || [],
      consultationModes: p.consultationModes || ['in_person'],
      verificationStatus: 'verified',
      isVerified: true,
      website: p.website,
      images: p.images || [],
    }));
  },

  /**
   * Public Sanitized Provider Detail by slug (Step 25).
   */
  async getPublicIvfProviderDetailBySlug(slug: string): Promise<PublicIvfProviderDetail | null> {
    const provider = await this.getIvfProviderBySlug(slug);
    if (
      !provider ||
      provider.verificationStatus !== 'verified' ||
      provider.partnershipStatus !== 'active' ||
      provider.marketingStatus !== 'live'
    ) {
      return null;
    }

    return {
      id: provider.id,
      clinicName: provider.clinicName || provider.brandName || provider.companyName || 'Verified Fertility Clinic',
      brandName: provider.brandName || provider.companyName || '',
      organizationName: provider.companyName || '',
      slug: provider.slug || provider.id,
      city: provider.city || '',
      operatingLocations: provider.operatingLocations || [provider.city || ''],
      description: provider.description || '',
      services: provider.services || [],
      facilities: provider.facilities || [],
      languagesSupported: provider.languagesSupported || [],
      consultationModes: provider.consultationModes || ['in_person'],
      verificationStatus: 'verified',
      isVerified: true,
      operatingHours: provider.operatingHours,
      website: provider.website,
      images: provider.images || [],
    };
  },

  // ---------------- IVF PATIENT REQUIREMENTS (CONFIDENTIAL) ---------------- //

  /**
   * Creates a patient requirement record (Step 6 & 7).
   * Confidential: strictly no lab reports or diagnostic medical notes.
   */
  async createIvfRequirement(input: {
    leadId?: string;
    patientReference?: string;
    cityPreference: string;
    preferredLocations?: string[];
    serviceInterest: string;
    treatmentInterest?: string;
    consultationMode: ConsultationMode;
    preferredLanguage?: string;
    budgetRange?: string;
    timeline?: string;
    ageRangeOptional?: string;
    donorProgramInterestOptional?: boolean;
    insuranceInterestOptional?: boolean;
    additionalPreferences?: string;
    status?: IvfRequirementStatus;
  }): Promise<IvfRequirement> {
    const now = new Date().toISOString();
    const patientRef = input.patientReference || `PAT-${Math.floor(100000 + Math.random() * 900000)}`;
    const reqId = patientRef;

    const reqDoc: Record<string, any> = {
      id: reqId,
      leadId: input.leadId,
      patientReference: patientRef,
      cityPreference: input.cityPreference,
      preferredLocations: input.preferredLocations || [input.cityPreference],
      serviceInterest: input.serviceInterest,
      treatmentInterest: input.treatmentInterest,
      consultationMode: input.consultationMode,
      preferredLanguage: input.preferredLanguage || 'English',
      budgetRange: input.budgetRange,
      timeline: input.timeline || 'Flexible',
      ageRangeOptional: input.ageRangeOptional,
      donorProgramInterestOptional: input.donorProgramInterestOptional,
      insuranceInterestOptional: input.insuranceInterestOptional,
      additionalPreferences: input.additionalPreferences,
      status: input.status || 'active',
      createdAt: now,
      updatedAt: now,
    };

    const safeReq = cleanFirestoreData(reqDoc) as IvfRequirement;

    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('createIvfRequirement', 'ivfRequirements', `ivfRequirements/${reqId}`, 'ATTEMPT', undefined, 'setDoc');
      try {
        await setDoc(doc(db, 'ivfRequirements', reqId), safeReq);
        logDiagnosticOp('createIvfRequirement', 'ivfRequirements', `ivfRequirements/${reqId}`, 'SUCCESS', undefined, 'setDoc');
      } catch (err: any) {
        logDiagnosticOp('createIvfRequirement', 'ivfRequirements', `ivfRequirements/${reqId}`, 'ERROR', err, 'setDoc');
        console.error('[Firebase Error] Live Firestore createIvfRequirement failed:', err);
        throw err;
      }
    } else {
      // Offline benchmark or test runner mode: persist to local/in-memory storage
      logDiagnosticOp('createIvfRequirement (test-offline-mode)', 'ivfRequirements', `ivfRequirements/${reqId}`, 'SUCCESS', undefined, 'setDoc');
    }

    const current = getLocalItem<IvfRequirement[]>(STORAGE_KEYS.IVF_REQUIREMENTS, []);
    setLocalItem(STORAGE_KEYS.IVF_REQUIREMENTS, [safeReq, ...current]);
    return safeReq;
  },

  async getIvfRequirements(): Promise<IvfRequirement[]> {
    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('getIvfRequirements', 'ivfRequirements', 'ivfRequirements', 'ATTEMPT', undefined, 'query');
      try {
        const q = query(collection(db, 'ivfRequirements'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        logDiagnosticOp('getIvfRequirements', 'ivfRequirements', 'ivfRequirements', 'SUCCESS', undefined, 'query');
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as IvfRequirement));
      } catch (err: any) {
        logDiagnosticOp('getIvfRequirements', 'ivfRequirements', 'ivfRequirements', 'ERROR', err, 'query');
        console.error('[Firebase Error] Live Firestore getIvfRequirements failed:', err);
      }
    }
    return getLocalItem<IvfRequirement[]>(STORAGE_KEYS.IVF_REQUIREMENTS, []);
  },

  async getIvfRequirementById(id: string): Promise<IvfRequirement | null> {
    if (isRealFirebaseConfigured && db) {
      logDiagnosticOp('getIvfRequirementById', 'ivfRequirements', `ivfRequirements/${id}`, 'ATTEMPT', undefined, 'getDoc');
      try {
        const snap = await getDoc(doc(db, 'ivfRequirements', id));
        logDiagnosticOp('getIvfRequirementById', 'ivfRequirements', `ivfRequirements/${id}`, 'SUCCESS', undefined, 'getDoc');
        if (snap.exists()) {
          return { id: snap.id, ...snap.data() } as IvfRequirement;
        }
      } catch (err: any) {
        logDiagnosticOp('getIvfRequirementById', 'ivfRequirements', `ivfRequirements/${id}`, 'ERROR', err, 'getDoc');
        console.error(`[Firebase Error] Live Firestore getIvfRequirementById(${id}) failed:`, err);
      }
    }
    const all = getLocalItem<IvfRequirement[]>(STORAGE_KEYS.IVF_REQUIREMENTS, []);
    return all.find((r) => r.id === id) || null;
  },

  async updateIvfRequirement(id: string, updates: Partial<IvfRequirement>): Promise<IvfRequirement> {
    const now = new Date().toISOString();
    const cleanUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'ivfRequirements', id), cleanUpdates);
      } catch (err) {
        console.error(`[Firebase Error] Live Firestore updateIvfRequirement(${id}) failed:`, err);
        throw err;
      }
    }

    const current = getLocalItem<IvfRequirement[]>(STORAGE_KEYS.IVF_REQUIREMENTS, []);
    const updated = current.map((r) => (r.id === id ? { ...r, ...cleanUpdates } : r));
    setLocalItem(STORAGE_KEYS.IVF_REQUIREMENTS, updated);
    return (await this.getIvfRequirementById(id))!;
  },

  // ---------------- IVF CRM LEADS & ROUTING ---------------- //

  /**
   * Creates a CRM lead from an approved IVF match (Step 17).
   * Fully idempotent: duplicate calls will not create duplicate leads.
   */
  async createLeadFromApprovedIvfMatch(
    matchId: string,
    actorId: string = 'admin',
    actorRole: string = 'admin'
  ): Promise<Lead> {
    const match = await this.getMatchById(matchId);
    if (!match) {
      throw new Error(`Match with ID "${matchId}" not found`);
    }

    if (match.matchType !== 'ivf') {
      throw new Error(`Match "${matchId}" is not an IVF match (found "${match.matchType}")`);
    }

    // Idempotency: return existing lead if already created for this match
    if (match.leadId) {
      const existing = await this.getLeadById(match.leadId);
      if (existing) return existing;
    }
    const allLeads = await this.getLeads();
    const duplicate = allLeads.find((l) => l.matchId === matchId);
    if (duplicate) {
      if (!match.leadId) {
        await this.updateMatch(match.id, { leadId: duplicate.id });
      }
      return duplicate;
    }

    const requirementId = match.ivfRequirementId || match.demandId;
    const providerId = match.ivfProviderId || match.supplyId;

    const [requirement, provider] = await Promise.all([
      requirementId ? this.getIvfRequirementById(requirementId) : null,
      providerId ? this.getIvfProviderById(providerId) : null,
    ]);

    const now = new Date().toISOString();
    const newLeadId = `lead-ivf-${Date.now()}`;
    const priority = match.matchScore >= 80 ? 'high' : 'medium';

    const leadDoc: Record<string, any> = {
      id: newLeadId,
      leadType: 'ivf-provider-match',
      name: `Patient Candidate (${requirement?.patientReference || 'Confidential Patient'})`,
      email: '',
      phone: '',
      industry: 'healthcare',
      vertical: 'ivf',
      demandType: 'customer-inquiry',
      ivfProviderId: providerId,
      ivfRequirementId: requirementId,
      matchId: match.id,
      matchScore: match.matchScore,
      matchBand: match.matchBand,
      source: 'marketplace-match',
      landingPage: '/admin/matches',
      attribution: {
        utmSource: 'marketplace-match',
        landingPage: '/admin/matches',
        device: 'desktop',
        timestamp: now,
      },
      score: match.matchScore,
      intent: match.matchScore >= 80 ? 'very-high' : match.matchScore >= 60 ? 'high' : 'medium',
      scoreBreakdown: {
        budgetMatch: match.scoreBreakdown?.budget?.score || 5,
        locationMatch: match.scoreBreakdown?.location?.score || 30,
        timelineMatch: match.scoreBreakdown?.timeline?.score || 5,
        requirementMatch: match.scoreBreakdown?.serviceInterest?.score || 25,
        engagementMatch: 10,
        factors: (match.reasons || []).map((r, idx) => ({
          label: `Preference Factor ${idx + 1}`,
          points: 10,
          maxPoints: 10,
          matched: true,
          reason: r,
        })),
      },
      status: 'assigned',
      leadPriority: priority,
      contactAuthorizationStatus: 'not_requested',
      contactAuthorizedAt: null,
      contactAuthorizedBy: null,
      contactAuthReason: null,
      assignedTo: providerId,
      assignedRole: 'partner',
      assignedName: provider?.clinicName || provider?.brandName || provider?.companyName || 'IVF Provider',
      assignedAt: now,
      location: requirement?.cityPreference || 'Location confidential',
      notes: `Approved IVF Match for ${provider?.clinicName || provider?.brandName || 'Clinic'}: ${match.serviceInterest || 'IVF Consultation'} (Score ${match.matchScore}/100, Band: ${match.matchBand}).`,
      industryData: {
        serviceInterest: match.serviceInterest,
        cityPreference: requirement?.cityPreference,
        consultationMode: requirement?.consultationMode,
        preferredLanguage: requirement?.preferredLanguage,
        budgetRange: requirement?.budgetRange,
        timeline: requirement?.timeline,
        patientReference: requirement?.patientReference,
        providerName: provider?.clinicName || provider?.brandName,
        matchReasons: match.reasons,
      },
      createdAt: now,
      updatedAt: now,
    };

    const safeLead = cleanFirestoreData(leadDoc) as Lead;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leads', newLeadId), safeLead);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createLeadFromApprovedIvfMatch failed:', err);
        throw err;
      }
    }

    const currentLeads = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    setLocalItem(STORAGE_KEYS.LEADS, [safeLead, ...currentLeads]);

    // Link leadId back to MatchRecord
    await this.updateMatch(match.id, { leadId: safeLead.id });

    // Record assignment audit entry
    try {
      await this.assignMarketplaceLead(
        safeLead.id,
        providerId,
        provider?.clinicName || provider?.brandName || 'IVF Provider',
        'partner',
        actorId,
        'Automated controlled routing for approved IVF preference match'
      );
    } catch (assignErr) {
      console.warn('Assignment logging note:', assignErr);
    }

    return safeLead;
  },

  /**
   * Direct IVF Enquiry Submission (Step 18).
   * Routed to the provider with contact masking enforced.
   */
  async createIvfEnquiry(input: {
    providerId: string;
    name: string;
    email: string;
    phone: string;
    serviceInterest?: string;
    preferredLocation?: string;
    consultationMode?: ConsultationMode;
    preferredLanguage?: string;
    notes?: string;
    ivfRequirementId?: string;
  }): Promise<Lead> {
    const provider = await this.getIvfProviderById(input.providerId);
    if (!provider) {
      throw new Error(`IVF Provider with ID "${input.providerId}" not found`);
    }

    const now = new Date().toISOString();
    const newLeadId = `lead-enq-ivf-${Date.now()}`;

    const leadDoc: Record<string, any> = {
      id: newLeadId,
      leadType: 'ivf-enquiry',
      name: input.name,
      email: input.email,
      phone: input.phone,
      industry: 'healthcare',
      vertical: 'ivf',
      demandType: 'customer-inquiry',
      ivfProviderId: provider.id,
      ivfRequirementId: input.ivfRequirementId,
      source: 'ivf-showcase',
      landingPage: `/ivf/providers/${provider.slug || provider.id}`,
      attribution: {
        utmSource: 'ivf-showcase',
        landingPage: `/ivf/providers/${provider.slug || provider.id}`,
        device: 'desktop',
        timestamp: now,
      },
      score: 75,
      intent: 'high',
      scoreBreakdown: {
        budgetMatch: 15,
        locationMatch: 25,
        timelineMatch: 15,
        requirementMatch: 20,
        engagementMatch: 20,
        factors: [
          {
            label: 'Direct Consultation Enquiry',
            points: 75,
            maxPoints: 100,
            matched: true,
            reason: `Direct enquiry for ${provider.clinicName || provider.brandName}`,
          },
        ],
      },
      status: 'assigned',
      leadPriority: 'high',
      contactAuthorizationStatus: 'not_requested',
      assignedTo: provider.id,
      assignedRole: 'partner',
      assignedName: provider.clinicName || provider.brandName || 'IVF Provider',
      assignedAt: now,
      location: input.preferredLocation || provider.city,
      notes: input.notes || `Direct consultation enquiry for ${input.serviceInterest || 'Fertility Consultation'}`,
      industryData: {
        providerName: provider.clinicName || provider.brandName,
        serviceInterest: input.serviceInterest,
        consultationMode: input.consultationMode || 'in_person',
        preferredLanguage: input.preferredLanguage || 'English',
        preferredLocation: input.preferredLocation,
      },
      createdAt: now,
      updatedAt: now,
    };

    const safeLead = cleanFirestoreData(leadDoc) as Lead;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leads', newLeadId), safeLead);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createIvfEnquiry failed:', err);
        throw err;
      }
    }

    const currentLeads = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
    setLocalItem(STORAGE_KEYS.LEADS, [safeLead, ...currentLeads]);

    await this.logActivity({
      leadId: safeLead.id,
      activityType: 'lead_created',
      description: `IVF direct consultation enquiry created for ${provider.clinicName || provider.brandName} and routed.`,
      performedBy: 'Public Visitor',
    });

    return safeLead;
  },

  /**
   * Retrieves leads assigned to an IVF provider (Step 20).
   * Masks patient phone and email unless contact authorization has been approved.
   */
  async getIvfProviderLeads(providerId: string): Promise<Lead[]> {
    const allLeads = await this.getLeads();
    const providerLeads = allLeads.filter(
      (l) => l.ivfProviderId === providerId || (l.assignedTo === providerId && l.vertical === 'ivf')
    );

    return providerLeads.map((lead) => {
      if (lead.contactAuthorizationStatus === 'approved') {
        return lead;
      }
      const rawPhone = lead.phone || '';
      const maskedPhone =
        rawPhone.length > 4
          ? `+91 XXXXX ${rawPhone.slice(-4)}`
          : '+91 XXXXX XXXXX';
      const rawEmail = lead.email || '';
      const parts = rawEmail.split('@');
      const maskedEmail =
        parts.length === 2
          ? `${parts[0].charAt(0)}***@${parts[1]}`
          : 'masked@patient.leadosia.com';

      return {
        ...lead,
        phone: maskedPhone,
        email: maskedEmail,
      };
    });
  },

  // ---------------- IVF CONSULTATION COORDINATION ---------------- //

  /**
   * Creates a provider consultation coordination record (Step 21).
   * Logistical scheduling only - strictly no medical records or diagnosis.
   */
  async createProviderConsultation(input: {
    leadId?: string;
    matchId?: string;
    ivfRequirementId?: string;
    ivfProviderId: string;
    providerName?: string;
    patientReference?: string;
    scheduledAt: string;
    consultationMode: ConsultationMode;
    status?: ConsultationStatus;
    scheduledBy: string;
    notes?: string;
  }): Promise<ProviderConsultation> {
    const now = new Date().toISOString();
    const consId = `cons-${Date.now()}`;

    const consDoc: Record<string, any> = {
      id: consId,
      leadId: input.leadId,
      matchId: input.matchId,
      ivfRequirementId: input.ivfRequirementId,
      ivfProviderId: input.ivfProviderId,
      providerName: input.providerName || 'Fertility Clinic',
      patientReference: input.patientReference || (input.leadId ? `PAT-${input.leadId.slice(-6).toUpperCase()}` : 'Patient Candidate'),
      scheduledAt: input.scheduledAt,
      consultationMode: input.consultationMode,
      status: input.status || 'requested',
      scheduledBy: input.scheduledBy,
      notes: input.notes,
      createdAt: now,
      updatedAt: now,
    };

    const safeCons = cleanFirestoreData(consDoc) as ProviderConsultation;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'providerConsultations', consId), safeCons);
      } catch (err) {
        console.error('[Firebase Error] Live Firestore createProviderConsultation failed:', err);
        throw err;
      }
    }

    const current = getLocalItem<ProviderConsultation[]>(STORAGE_KEYS.PROVIDER_CONSULTATIONS, []);
    setLocalItem(STORAGE_KEYS.PROVIDER_CONSULTATIONS, [safeCons, ...current]);

    if (input.leadId) {
      await this.updateLeadStatus(input.leadId, 'contacted', 'Consultation coordinated');
      await this.logActivity({
        leadId: input.leadId,
        activityType: 'meeting_scheduled',
        description: `Consultation (${input.consultationMode}) scheduled for ${input.scheduledAt}`,
        performedBy: input.scheduledBy,
      });
    }

    return safeCons;
  },

  async getProviderConsultations(
    providerId?: string,
    leadId?: string
  ): Promise<ProviderConsultation[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        let q = query(collection(db, 'providerConsultations'), orderBy('createdAt', 'desc'));
        if (providerId) {
          q = query(q, where('ivfProviderId', '==', providerId));
        }
        const snap = await getDocs(q);
        let docs = snap.docs.map((d) => ({ id: d.id, ...d.data() } as ProviderConsultation));
        if (leadId) {
          docs = docs.filter((d) => d.leadId === leadId);
        }
        return docs;
      } catch (err) {
        console.error('[Firebase Error] Live Firestore getProviderConsultations failed:', err);
      }
    }

    let all = getLocalItem<ProviderConsultation[]>(STORAGE_KEYS.PROVIDER_CONSULTATIONS, []);
    if (providerId) {
      all = all.filter((c) => c.ivfProviderId === providerId);
    }
    if (leadId) {
      all = all.filter((c) => c.leadId === leadId);
    }
    return all;
  },

  async updateConsultationStatus(
    id: string,
    status: ConsultationStatus,
    notes?: string
  ): Promise<ProviderConsultation> {
    const now = new Date().toISOString();
    const cleanUpdates = cleanFirestoreData({
      status,
      notes: notes || undefined,
      updatedAt: now,
    });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'providerConsultations', id), cleanUpdates);
      } catch (err) {
        console.error(`[Firebase Error] Live Firestore updateConsultationStatus(${id}) failed:`, err);
        throw err;
      }
    }

    const current = getLocalItem<ProviderConsultation[]>(STORAGE_KEYS.PROVIDER_CONSULTATIONS, []);
    const updated = current.map((c) => (c.id === id ? { ...c, ...cleanUpdates } : c));
    setLocalItem(STORAGE_KEYS.PROVIDER_CONSULTATIONS, updated);

    const found = updated.find((c) => c.id === id);
    if (!found) {
      throw new Error(`Consultation ${id} not found`);
    }

    // Sync outcome back to lead if completed or cancelled
    if (found.leadId) {
      if (status === 'completed') {
        await this.updateLeadStatus(found.leadId, 'converted', 'Consultation completed');
      } else if (status === 'cancelled') {
        await this.updateLeadStatus(found.leadId, 'lost', 'Consultation cancelled');
      }
    }

    const auditAction =
      status === 'completed'
        ? ('consultation_completed' as const)
        : status === 'cancelled'
        ? ('consultation_cancelled' as const)
        : status === 'no_show'
        ? ('consultation_no_show' as const)
        : null;

    if (auditAction) {
      await this.createAuditLog({
        actorId: 'Staff',
        actorRole: 'staff',
        action: auditAction,
        entityType: 'consultation',
        entityId: id,
        metadata: { status, notes },
      });
    }

    return found;
  },

  async getIvfProviderStats(providerId: string): Promise<{
    totalMatchedPatients: number;
    approvedMatches: number;
    leadsGenerated: number;
    leadsContacted: number;
    consultations: number;
    completedConsultations: number;
    conversions: number;
  }> {
    const [allMatches, allLeads, allConsultations] = await Promise.all([
      this.getMatches(),
      this.getLeads(),
      this.getProviderConsultations(providerId),
    ]);

    const providerMatches = allMatches.filter(
      (m) =>
        m.ivfProviderId === providerId ||
        (m.matchType === 'ivf' && m.supplyId === providerId)
    );

    const approvedMatches = providerMatches.filter(
      (m) => m.status === 'admin-approved'
    ).length;

    const providerLeads = allLeads.filter(
      (l) => l.ivfProviderId === providerId || (l.assignedTo === providerId && l.vertical === 'ivf')
    );

    const leadsGenerated = providerLeads.length;

    const leadsContacted = providerLeads.filter(
      (l) =>
        l.status === 'contacted' ||
        Boolean(l.lastContactedAt) ||
        ['contacted', 'converted', 'lost'].includes(l.status)
    ).length;

    const consultations = allConsultations.length;
    const completedConsultations = allConsultations.filter((c) => c.status === 'completed').length;

    const conversions = providerLeads.filter(
      (l) =>
        l.status === 'converted' ||
        l.dealOutcome === 'converted' ||
        l.dealOutcome === 'closed-won'
    ).length;

    return {
      totalMatchedPatients: providerMatches.length,
      approvedMatches,
      leadsGenerated,
      leadsContacted,
      consultations,
      completedConsultations,
      conversions,
    };
  },

  // ---------------------------------------------------- //
  // PHASE 9: OPERATIONS, SLA, DISPUTES, AUDIT & REPORTING
  // ---------------------------------------------------- //

  /**
   * Records an immutable operational audit log entry (Step 26).
   */
  async createAuditLog(entry: {
    actorId: string;
    actorRole: string;
    action: AuditAction;
    entityType: AuditEntityType;
    entityId: string;
    metadata?: Record<string, any>;
  }): Promise<AuditLogEntry> {
    const now = new Date().toISOString();
    const logId = `audit-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const logDoc: AuditLogEntry = {
      id: logId,
      actorId: entry.actorId,
      actorRole: entry.actorRole,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId,
      timestamp: now,
      metadata: entry.metadata || {},
    };

    const safeLog = cleanFirestoreData(logDoc) as AuditLogEntry;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'auditLogs', logId), safeLog);
      } catch (err) {
        console.warn('Firestore setDoc auditLogs failed, using local store:', err);
      }
    }

    const current = getLocalItem<AuditLogEntry[]>(STORAGE_KEYS.AUDIT_LOGS, []);
    setLocalItem(STORAGE_KEYS.AUDIT_LOGS, [safeLog, ...current]);
    return safeLog;
  },

  /**
   * Retrieves operational audit logs with optional filtering.
   */
  async getAuditLogs(filters?: {
    entityType?: string;
    entityId?: string;
    actorId?: string;
    limit?: number;
  }): Promise<AuditLogEntry[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        let q = query(collection(db, 'auditLogs'), orderBy('timestamp', 'desc'));
        if (filters?.entityType) {
          q = query(q, where('entityType', '==', filters.entityType));
        }
        if (filters?.entityId) {
          q = query(q, where('entityId', '==', filters.entityId));
        }
        if (filters?.limit) {
          q = query(q, limit(filters.limit));
        }
        const snap = await getDocs(q);
        return snap.docs.map((d) => ({ id: d.id, ...d.data() } as AuditLogEntry));
      } catch (err) {
        console.warn('Firestore getAuditLogs failed, using local store:', err);
      }
    }

    let all = getLocalItem<AuditLogEntry[]>(STORAGE_KEYS.AUDIT_LOGS, []);
    if (filters?.entityType) {
      all = all.filter((l) => l.entityType === filters.entityType);
    }
    if (filters?.entityId) {
      all = all.filter((l) => l.entityId === filters.entityId);
    }
    if (filters?.actorId) {
      all = all.filter((l) => l.actorId === filters.actorId);
    }
    return filters?.limit ? all.slice(0, filters.limit) : all;
  },

  /**
   * Fetches active SLA policies (Step 5 & 6).
   */
  async getSlaPolicies(): Promise<SlaPolicy[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const snap = await getDocs(query(collection(db, 'slaPolicies'), orderBy('createdAt', 'asc')));
        if (!snap.empty) {
          return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SlaPolicy));
        }
      } catch (err) {
        console.warn('Firestore getSlaPolicies failed, using fallback:', err);
      }
    }

    const current = getLocalItem<SlaPolicy[]>(STORAGE_KEYS.SLA_POLICIES, []);
    if (current.length === 0) {
      setLocalItem(STORAGE_KEYS.SLA_POLICIES, DEFAULT_SLA_POLICIES);
      return DEFAULT_SLA_POLICIES;
    }
    return current;
  },

  async getSlaPolicyById(id: string): Promise<SlaPolicy | null> {
    const policies = await this.getSlaPolicies();
    return policies.find((p) => p.id === id) || null;
  },

  /**
   * Creates a new SLA policy (Step 23).
   */
  async createSlaPolicy(
    input: Omit<SlaPolicy, 'id' | 'createdAt' | 'updatedAt'>,
    actorId: string = 'admin',
    actorRole: string = 'admin'
  ): Promise<SlaPolicy> {
    if (actorRole !== 'admin' && actorRole !== 'superAdmin') {
      throw new Error(`Role "${actorRole}" is not authorized to create SLA policies.`);
    }

    const now = new Date().toISOString();
    const policyId = `sla-policy-${Date.now()}`;
    const policyDoc: SlaPolicy = {
      ...input,
      id: policyId,
      createdAt: now,
      updatedAt: now,
    };

    const safePolicy = cleanFirestoreData(policyDoc) as SlaPolicy;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'slaPolicies', policyId), safePolicy);
      } catch (err) {
        console.error('Firestore createSlaPolicy failed:', err);
        throw err;
      }
    }

    const current = await this.getSlaPolicies();
    setLocalItem(STORAGE_KEYS.SLA_POLICIES, [...current, safePolicy]);

    await this.createAuditLog({
      actorId,
      actorRole: actorRole || 'admin',
      action: 'sla_policy_created',
      entityType: 'sla_policy',
      entityId: policyId,
      metadata: { name: safePolicy.name, priority: safePolicy.priority },
    });

    return safePolicy;
  },

  /**
   * Updates an SLA policy (Step 23).
   */
  async updateSlaPolicy(
    id: string,
    updates: Partial<SlaPolicy>,
    actorId: string = 'admin',
    actorRole: string = 'admin'
  ): Promise<SlaPolicy> {
    if (actorRole !== 'admin' && actorRole !== 'superAdmin') {
      throw new Error(`Role "${actorRole}" is not authorized to update SLA policies.`);
    }

    const now = new Date().toISOString();
    const safeUpdates = cleanFirestoreData({ ...updates, updatedAt: now });

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'slaPolicies', id), safeUpdates);
      } catch (err) {
        console.error(`Firestore updateSlaPolicy(${id}) failed:`, err);
        throw err;
      }
    }

    const current = await this.getSlaPolicies();
    const updatedList = current.map((p) => (p.id === id ? { ...p, ...safeUpdates } : p));
    setLocalItem(STORAGE_KEYS.SLA_POLICIES, updatedList);

    await this.createAuditLog({
      actorId,
      actorRole: actorRole || 'admin',
      action: 'sla_policy_updated',
      entityType: 'sla_policy',
      entityId: id,
      metadata: { updates },
    });

    const updated = updatedList.find((p) => p.id === id);
    return updated!;
  },

  /**
   * Records first contact response for SLA closure (Step 8 & 10).
   */
  async recordFirstResponse(
    leadId: string,
    respondedBy: string,
    channelOrNotes?: string,
    notes?: string
  ): Promise<Lead> {
    const lead = await this.getLeadById(leadId);
    if (!lead) throw new Error(`Lead "${leadId}" not found`);

    const now = new Date().toISOString();
    const actualNotes = notes
      ? `[${channelOrNotes}] ${notes}`
      : channelOrNotes;

    const updates: Partial<Lead> = {
      firstResponseAt: now,
      slaStatus: 'completed',
      lastContactedAt: now,
      status: lead.status === 'new' || lead.status === 'assigned' ? 'contacted' : lead.status,
      updatedAt: now,
    };
    if (actualNotes) {
      updates.followUpNotes = actualNotes;
    }

    await this.updateLeadFields(leadId, updates);

    await this.createAuditLog({
      actorId: respondedBy,
      actorRole: 'sales',
      action: 'first_response_recorded',
      entityType: 'lead',
      entityId: leadId,
      metadata: { leadId, respondedBy, channel: notes ? channelOrNotes : undefined, notes: actualNotes },
    });

    const updated = await this.getLeadById(leadId);
    return updated!;
  },

  /**
   * Escalates an overdue or troubled lead (Step 11).
   */
  async escalateLead(
    leadId: string,
    escalatedBy: string,
    reason: string,
    level: number | string = 1,
    actorRole: string = 'admin'
  ): Promise<Lead> {
    if (actorRole === 'analyst' || actorRole === 'client') {
      throw new Error(`Role "${actorRole}" has read-only clearance and cannot escalate leads.`);
    }

    const lead = await this.getLeadById(leadId);
    if (!lead) throw new Error(`Lead "${leadId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<Lead> = {
      escalatedAt: now,
      escalatedBy,
      escalationReason: reason,
      escalationLevel: level,
      leadPriority: 'urgent',
      updatedAt: now,
    };

    await this.updateLeadFields(leadId, updates);

    await this.createAuditLog({
      actorId: escalatedBy,
      actorRole: actorRole || 'admin',
      action: 'lead_escalated',
      entityType: 'lead',
      entityId: leadId,
      metadata: { reason, level, previousPriority: lead.leadPriority },
    });

    const updated = await this.getLeadById(leadId);
    return updated!;
  },

  /**
   * Reassigns lead to a new agent or partner with full audit trail.
   */
  async reassignLead(
    leadId: string,
    newAssigneeId: string,
    newAssigneeName: string,
    newAssigneeRole: 'admin' | 'sales' | 'partner' | 'client',
    actorId: string,
    reason?: string,
    actorRole: string = 'admin'
  ): Promise<Lead> {
    if (actorRole === 'analyst' || actorRole === 'client') {
      throw new Error(`Role "${actorRole}" has read-only clearance and cannot reassign leads.`);
    }

    const lead = await this.getLeadById(leadId);
    if (!lead) throw new Error(`Lead "${leadId}" not found`);

    const now = new Date().toISOString();
    const previousAssigneeId = lead.assignedTo;
    const previousAssigneeName = lead.assignedName;

    const updates: Partial<Lead> = {
      assignedTo: newAssigneeId,
      assignedName: newAssigneeName,
      assignedRole: newAssigneeRole,
      assignedAt: now,
      updatedAt: now,
    };

    await this.updateLeadFields(leadId, updates);

    await this.createAuditLog({
      actorId,
      actorRole: actorRole || 'admin',
      action: 'lead_reassigned',
      entityType: 'lead',
      entityId: leadId,
      metadata: {
        previousAssigneeId,
        previousAssigneeName,
        newAssigneeId,
        newAssigneeName,
        reason,
      },
    });

    const updated = await this.getLeadById(leadId);
    return updated!;
  },

  /**
   * Creates a new lead dispute (Step 12 & 13).
   */
  async createLeadDispute(
    input: {
      leadId: string;
      reason: DisputeReason;
      description: string;
      partnerId?: string;
      partnerName?: string;
      vertical?: 'real-estate' | 'ivf' | 'healthcare' | 'other';
    },
    actorId: string,
    actorRole: 'partner' | 'client' | 'sales' | 'admin'
  ): Promise<LeadDispute> {
    const lead = await this.getLeadById(input.leadId);
    const now = new Date().toISOString();
    const disputeId = `disp-${Date.now()}`;

    const leadName = lead ? lead.name : 'Unknown Lead';
    const leadPhoneMasked = lead ? lead.phone.replace(/(\+?\d{2})\d{5}(\d{3})/, '$1 XXXXX $2') : 'XXXXX';
    const vertical = input.vertical || (lead?.vertical as any) || 'real-estate';

    const disputeDoc: LeadDispute = {
      id: disputeId,
      leadId: input.leadId,
      leadName,
      leadPhoneMasked,
      vertical,
      partnerId: input.partnerId,
      partnerName: input.partnerName,
      raisedBy: actorId,
      raisedByRole: actorRole,
      reason: input.reason,
      description: input.description,
      status: 'open',
      history: [
        {
          fromStatus: 'open',
          toStatus: 'open',
          changedBy: actorId,
          changedAt: now,
          notes: 'Dispute submitted',
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    const safeDispute = cleanFirestoreData(disputeDoc) as LeadDispute;

    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leadDisputes', disputeId), safeDispute);
      } catch (err) {
        console.warn('Firestore setDoc leadDisputes failed:', err);
      }
    }

    const current = getLocalItem<LeadDispute[]>(STORAGE_KEYS.LEAD_DISPUTES, []);
    setLocalItem(STORAGE_KEYS.LEAD_DISPUTES, [safeDispute, ...current]);

    await this.createAuditLog({
      actorId,
      actorRole,
      action: 'dispute_created',
      entityType: 'dispute',
      entityId: disputeId,
      metadata: { leadId: input.leadId, reason: input.reason },
    });

    return safeDispute;
  },

  async getLeadDisputes(filters?: {
    status?: DisputeStatus;
    vertical?: string;
    partnerId?: string;
    leadId?: string;
    actorRole?: string;
    actorId?: string;
  }): Promise<LeadDispute[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        let q = query(collection(db, 'leadDisputes'), orderBy('createdAt', 'desc'));
        if (filters?.status) {
          q = query(q, where('status', '==', filters.status));
        }
        if (filters?.partnerId) {
          q = query(q, where('partnerId', '==', filters.partnerId));
        }
        const snap = await getDocs(q);
        let docs = snap.docs.map((d) => ({ id: d.id, ...d.data() } as LeadDispute));
        if (filters?.vertical) {
          docs = docs.filter((d) => d.vertical === filters.vertical);
        }
        if (filters?.leadId) {
          docs = docs.filter((d) => d.leadId === filters.leadId);
        }
        if (filters?.actorRole === 'partner' || filters?.actorRole === 'client') {
          const allowedId = filters.partnerId || filters.actorId;
          if (!allowedId) return [];
          docs = docs.filter((d) => d.partnerId === allowedId);
        }
        return docs;
      } catch (err) {
        console.warn('Firestore getLeadDisputes failed, checking local store:', err);
      }
    }

    let all = getLocalItem<LeadDispute[]>(STORAGE_KEYS.LEAD_DISPUTES, []);
    if (filters?.status) {
      all = all.filter((d) => d.status === filters.status);
    }
    if (filters?.vertical) {
      all = all.filter((d) => d.vertical === filters.vertical);
    }
    if (filters?.partnerId) {
      all = all.filter((d) => d.partnerId === filters.partnerId);
    }
    if (filters?.leadId) {
      all = all.filter((d) => d.leadId === filters.leadId);
    }
    if (filters?.actorRole === 'partner' || filters?.actorRole === 'client') {
      const allowedId = filters.partnerId || filters.actorId;
      if (!allowedId) return [];
      all = all.filter((d) => d.partnerId === allowedId);
    }
    return all;
  },

  async getLeadDisputeById(id: string): Promise<LeadDispute | null> {
    const all = await this.getLeadDisputes();
    return all.find((d) => d.id === id) || null;
  },

  /**
   * Updates dispute status with audit trail and resolution note (Step 15).
   */
  async updateDisputeStatus(
    id: string,
    newStatus: DisputeStatus,
    actorId: string,
    notes?: string,
    resolution?: string,
    actorRole: string = 'admin'
  ): Promise<LeadDispute> {
    if (actorRole === 'analyst' || actorRole === 'client' || actorRole === 'partner') {
      throw new Error(`Role "${actorRole}" is not authorized to resolve or update disputes.`);
    }

    const dispute = await this.getLeadDisputeById(id);
    if (!dispute) throw new Error(`Dispute "${id}" not found`);

    const now = new Date().toISOString();
    const historyItem = {
      fromStatus: dispute.status,
      toStatus: newStatus,
      changedBy: actorId,
      changedAt: now,
      notes,
    };

    const updates: Partial<LeadDispute> = {
      status: newStatus,
      history: [...(dispute.history || []), historyItem],
      updatedAt: now,
    };

    if (newStatus === 'resolved') {
      updates.resolution = resolution || notes || 'Dispute resolved by admin.';
      updates.resolvedBy = actorId;
      updates.resolvedAt = now;
    } else if (newStatus === 'rejected') {
      updates.resolution = resolution || notes || 'Dispute rejected upon operational review.';
      updates.resolvedBy = actorId;
      updates.resolvedAt = now;
    }

    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'leadDisputes', id), safeUpdates);
      } catch (err) {
        console.warn(`Firestore updateDoc leadDisputes(${id}) failed:`, err);
      }
    }

    const all = await this.getLeadDisputes();
    const updatedList = all.map((d) => (d.id === id ? { ...d, ...safeUpdates } : d));
    setLocalItem(STORAGE_KEYS.LEAD_DISPUTES, updatedList);

    const auditAction: AuditAction =
      newStatus === 'resolved'
        ? 'dispute_resolved'
        : newStatus === 'rejected'
        ? 'dispute_rejected'
        : 'dispute_status_changed';

    await this.createAuditLog({
      actorId,
      actorRole: 'admin',
      action: auditAction,
      entityType: 'dispute',
      entityId: id,
      metadata: { previousStatus: dispute.status, newStatus, resolution, notes },
    });

    const updated = updatedList.find((d) => d.id === id);
    return updated!;
  },

  /**
   * Reschedules an IVF consultation, recording previous date in history and logging audit (Step 17).
   */
  async rescheduleProviderConsultation(
    consultationId: string,
    newDate: string,
    reason: string,
    actorId: string = 'Staff'
  ): Promise<ProviderConsultation> {
    const consultations = await this.getProviderConsultations();
    const consultation = consultations.find((c) => c.id === consultationId);
    if (!consultation) throw new Error(`Consultation with ID "${consultationId}" not found`);

    const now = new Date().toISOString();
    const historyItem: RescheduleHistoryEntry = {
      previousDate: consultation.scheduledAt,
      newDate,
      reason,
      rescheduledBy: actorId,
      rescheduledAt: now,
    };

    const updates: Partial<ProviderConsultation> = {
      scheduledAt: newDate,
      status: 'scheduled',
      rescheduleReason: reason,
      rescheduleHistory: [...(consultation.rescheduleHistory || []), historyItem],
      updatedAt: now,
    };

    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'providerConsultations', consultationId), safeUpdates);
      } catch (err) {
        console.warn(`Firestore updateDoc providerConsultations(${consultationId}) failed:`, err);
      }
    }

    const updatedList = consultations.map((c) =>
      c.id === consultationId ? { ...c, ...safeUpdates } : c
    );
    setLocalItem(STORAGE_KEYS.PROVIDER_CONSULTATIONS, updatedList);

    await this.createAuditLog({
      actorId,
      actorRole: 'staff',
      action: 'consultation_rescheduled',
      entityType: 'consultation',
      entityId: consultationId,
      metadata: { previousDate: consultation.scheduledAt, newDate, reason },
    });

    return updatedList.find((c) => c.id === consultationId)!;
  },

  /**
   * Cancels a consultation with reason and audit.
   */
  async cancelProviderConsultation(
    consultationId: string,
    reason: string,
    actorId: string = 'Staff'
  ): Promise<ProviderConsultation> {
    const consultations = await this.getProviderConsultations();
    const consultation = consultations.find((c) => c.id === consultationId);
    if (!consultation) throw new Error(`Consultation with ID "${consultationId}" not found`);

    const now = new Date().toISOString();
    const updates: Partial<ProviderConsultation> = {
      status: 'cancelled',
      cancellationReason: reason,
      updatedAt: now,
    };

    const safeUpdates = cleanFirestoreData(updates);

    if (isRealFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'providerConsultations', consultationId), safeUpdates);
      } catch (err) {
        console.warn(`Firestore cancelProviderConsultation failed:`, err);
      }
    }

    const updatedList = consultations.map((c) =>
      c.id === consultationId ? { ...c, ...safeUpdates } : c
    );
    setLocalItem(STORAGE_KEYS.PROVIDER_CONSULTATIONS, updatedList);

    await this.createAuditLog({
      actorId,
      actorRole: 'staff',
      action: 'consultation_cancelled',
      entityType: 'consultation',
      entityId: consultationId,
      metadata: { reason },
    });

    return updatedList.find((c) => c.id === consultationId)!;
  },

  /**
   * Unified Operational Calendar aggregator (Step 16).
   */
  async getOperationsCalendar(filters?: {
    date?: string;
    vertical?: string;
    status?: string;
    assignedStaff?: string;
  }): Promise<OperationsCalendarItem[]> {
    const [visits, consultations, leads] = await Promise.all([
      this.getSiteVisits(),
      this.getProviderConsultations(),
      this.getLeads(),
    ]);

    const leadMap = new Map(leads.map((l) => [l.id, l]));
    const items: OperationsCalendarItem[] = [];

    // Real Estate Site Visits
    for (const v of visits) {
      const lead = leadMap.get(v.leadId);
      items.push({
        id: v.id,
        type: 'site_visit',
        vertical: 'real-estate',
        title: `Site Visit: ${v.propertyTitle || 'Property'}`,
        leadId: v.leadId,
        leadReference: lead?.id ? `LEAD-${lead.id.slice(-6).toUpperCase()}` : undefined,
        partyA: v.buyerName || 'Prospective Buyer',
        partyB: v.sellerName || 'Verified Seller / Builder',
        scheduledAt: v.scheduledAt,
        status: v.status,
        locationOrMode: v.meetingLocation || 'On-site',
        assignedStaff: v.scheduledBy,
        rescheduleReason: v.rescheduleReason,
        rescheduleHistory: v.rescheduleHistory,
        originalVisit: v,
      });
    }

    // IVF Consultations
    for (const c of consultations) {
      const lead = leadMap.get(c.leadId);
      items.push({
        id: c.id,
        type: 'ivf_consultation',
        vertical: 'ivf',
        title: `Consultation (${c.consultationMode}): ${c.providerName || 'Fertility Clinic'}`,
        leadId: c.leadId,
        leadReference: c.patientReference || (lead?.id ? `LEAD-${lead.id.slice(-6).toUpperCase()}` : undefined),
        partyA: c.patientReference || 'Patient Candidate',
        partyB: c.providerName || 'Verified Clinic',
        scheduledAt: c.scheduledAt,
        status: c.status,
        locationOrMode:
          c.consultationMode === 'in_person'
            ? 'In-Clinic'
            : c.consultationMode === 'video'
            ? 'Video Call'
            : 'Phone Call',
        assignedStaff: c.scheduledBy,
        rescheduleReason: c.rescheduleReason,
        rescheduleHistory: c.rescheduleHistory,
        originalConsultation: c,
      });
    }

    // Apply filters
    let filtered = items;
    if (filters?.vertical) {
      filtered = filtered.filter((i) => i.vertical === filters.vertical);
    }
    if (filters?.status) {
      filtered = filtered.filter((i) => i.status === filters.status);
    }
    if (filters?.date) {
      filtered = filtered.filter((i) => i.scheduledAt.startsWith(filters.date!));
    }
    if (filters?.assignedStaff) {
      filtered = filtered.filter((i) => i.assignedStaff === filters.assignedStaff);
    }

    // Sort chronologically ascending
    filtered.sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
    return filtered;
  },

  /**
   * Centralized Partner & Provider Operations Overview (Step 18 & 19).
   */
  async getPartnerOperationsOverview() {
    const [partners, leads, disputes] = await Promise.all([
      this.getPartners(),
      this.getLeads(),
      this.getLeadDisputes(),
    ]);

    return partners.map((p) => {
      const isBuilder = p.partnerType === 'builder';
      const isIvf = p.partnerType === 'ivf-clinic';
      const vertical = isBuilder ? 'real-estate' : isIvf ? 'ivf' : 'general';

      const partnerLeads = leads.filter(
        (l) => l.partnerId === p.id || l.builderId === p.id || l.ivfProviderId === p.id || l.assignedTo === p.id
      );

      const activeLeads = partnerLeads.filter(
        (l) => !['converted', 'lost', 'closed'].includes(l.status)
      );

      const partnerDisputes = disputes.filter(
        (d) => d.partnerId === p.id && (d.status === 'open' || d.status === 'under_review')
      );

      const slaBreaches = partnerLeads.filter((l) => l.slaStatus === 'breached').length;

      // Operational health indicator (Step 19)
      let healthStatus: 'active' | 'needs_attention' | 'suspended' | 'paused' = 'active';
      if (p.verificationStatus === 'suspended' || p.partnershipStatus === 'terminated') {
        healthStatus = 'suspended';
      } else if (p.partnershipStatus === 'paused' || p.marketingStatus === 'paused') {
        healthStatus = 'paused';
      } else if (partnerDisputes.length > 0 || slaBreaches > 0 || p.verificationStatus === 'submitted') {
        healthStatus = 'needs_attention';
      }

      const recentLeads = [...partnerLeads].sort(
        (a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime()
      );
      const lastActivityAt = recentLeads[0]?.updatedAt || p.updatedAt || p.createdAt;

      return {
        partner: p,
        partnerId: p.id,
        name: p.clinicName || p.brandName || p.companyName || 'Partner',
        vertical,
        verificationStatus: p.verificationStatus || 'submitted',
        partnershipStatus: p.partnershipStatus || 'pending',
        marketingStatus: p.marketingStatus || 'draft',
        activeLeadsCount: activeLeads.length,
        totalLeadsCount: partnerLeads.length,
        openDisputesCount: partnerDisputes.length,
        slaBreachesCount: slaBreaches,
        healthStatus,
        lastActivityAt,
      };
    });
  },

  /**
   * Multi-entity operational search (Step 21).
   * Respects privacy: never exposes raw contact coordinates.
   */
  async searchOperations(
    queryText: string,
    options: { limit?: number; actorRole?: string; actorId?: string } = {}
  ): Promise<{ type: string; entityType: string; id: string; reference: string; title: string; subtitle: string; status: string; link: string }[]> {
    const q = (queryText || '').toLowerCase().trim();
    if (!q) return [];

    const isPartnerOrClient = options.actorRole === 'client' || options.actorRole === 'partner';

    const [leads, matches, properties, projects, partners, disputes] = await Promise.all([
      this.getLeads(),
      this.getMatches(),
      this.getProperties(),
      this.getProjects(),
      this.getPartners(),
      isPartnerOrClient
        ? this.getLeadDisputes({ partnerId: options.actorId, actorRole: options.actorRole, actorId: options.actorId })
        : this.getLeadDisputes(),
    ]);

    const results: { type: string; entityType: string; id: string; reference: string; title: string; subtitle: string; status: string; link: string }[] = [];

    // 1. Leads (respect permissions if partner/client)
    const accessibleLeads = isPartnerOrClient && options.actorId
      ? leads.filter(
          (l) =>
            l.assignedTo === options.actorId ||
            l.partnerId === options.actorId ||
            l.assignedClientId === options.actorId
        )
      : isPartnerOrClient
      ? []
      : leads;

    for (const l of accessibleLeads) {
      if (
        l.id.toLowerCase().includes(q) ||
        l.name.toLowerCase().includes(q) ||
        (l.buyerRequirementId && l.buyerRequirementId.toLowerCase().includes(q)) ||
        (l.ivfRequirementId && l.ivfRequirementId.toLowerCase().includes(q))
      ) {
        results.push({
          type: 'Lead',
          entityType: 'lead',
          id: l.id,
          reference: l.id.slice(-6).toUpperCase(),
          title: l.name,
          subtitle: `Vertical: ${l.vertical || l.industry} | Status: ${l.status}`,
          status: l.status,
          link: `/admin/leads/${l.id}`,
        });
      }
    }

    // 2. Matches (staff only)
    if (!isPartnerOrClient) {
      for (const m of matches) {
        if (m.id.toLowerCase().includes(q) || (m.supplyTitle && m.supplyTitle.toLowerCase().includes(q))) {
          results.push({
            type: 'Match',
            entityType: 'match',
            id: m.id,
            reference: m.id.slice(-6).toUpperCase(),
            title: `Match: ${m.supplyTitle}`,
            subtitle: `Score: ${m.matchScore}% | Type: ${m.matchType || 'resale'}`,
            status: m.status,
            link: `/admin/matches`,
          });
        }
      }
    }

    // 3. Properties
    for (const p of properties) {
      const city = p.address?.city || '';
      if (p.id.toLowerCase().includes(q) || p.title.toLowerCase().includes(q) || city.toLowerCase().includes(q)) {
        results.push({
          type: 'Property',
          entityType: 'property',
          id: p.id,
          reference: p.id.slice(-6).toUpperCase(),
          title: p.title,
          subtitle: `${city || 'Location'} - ${p.bhk || p.propertyType} | ₹${p.expectedPrice?.toLocaleString() || 'N/A'}`,
          status: p.verificationStatus,
          link: `/admin/properties`,
        });
      }
    }

    // 4. Projects
    for (const pr of projects) {
      const pName = pr.projectName || '';
      const city = pr.city || '';
      if (pr.id.toLowerCase().includes(q) || pName.toLowerCase().includes(q) || city.toLowerCase().includes(q)) {
        results.push({
          type: 'Project',
          entityType: 'project',
          id: pr.id,
          reference: pr.id.slice(-6).toUpperCase(),
          title: pName,
          subtitle: `Builder: ${pr.developerName || 'Partner'} | ${city}`,
          status: pr.verificationStatus,
          link: `/admin/projects/${pr.id}`,
        });
      }
    }

    // 5. Partners & IVF Clinics
    for (const pt of partners) {
      const name = pt.clinicName || pt.brandName || pt.companyName || '';
      if (pt.id.toLowerCase().includes(q) || name.toLowerCase().includes(q) || (pt.city && pt.city.toLowerCase().includes(q))) {
        const link = pt.partnerType === 'ivf-clinic' ? `/admin/ivf-providers/${pt.id}` : `/admin/builders/${pt.id}`;
        results.push({
          type: pt.partnerType === 'ivf-clinic' ? 'IVF Clinic' : 'Builder Partner',
          entityType: 'partner',
          id: pt.id,
          reference: pt.id.slice(-6).toUpperCase(),
          title: name,
          subtitle: `${pt.city || 'National'} | Partnership: ${pt.partnershipStatus}`,
          status: pt.verificationStatus || 'submitted',
          link,
        });
      }
    }

    // 6. Disputes (only permitted disputes)
    for (const d of disputes) {
      if (d.id.toLowerCase().includes(q) || d.leadId.toLowerCase().includes(q) || d.reason.toLowerCase().includes(q)) {
        results.push({
          type: 'Dispute',
          entityType: 'dispute',
          id: d.id,
          reference: d.id.slice(-6).toUpperCase(),
          title: `Dispute: ${d.reason.replace(/_/g, ' ')}`,
          subtitle: `Lead: ${d.leadName || d.leadId} | Status: ${d.status}`,
          status: d.status,
          link: `/admin/disputes`,
        });
      }
    }

    const limit = options.limit || 20;
    return results.slice(0, limit);
  },

  /**
   * Exports sanitized operational dataset to CSV (Step 25).
   * Strictly respects RBAC, masks contact details, and records audit entry.
   */
  async exportOperationalData(
    entityType: 'leads' | 'disputes' | 'sla' | 'calendar' | 'partners',
    filters: Record<string, any> = {},
    actorRole: string = 'admin',
    actorId: string = 'staff'
  ): Promise<string> {
    const isAuthorized = ['superAdmin', 'admin', 'marketing', 'analyst'].includes(actorRole);
    if (!isAuthorized) {
      throw new Error(`Role "${actorRole}" is not authorized to perform operational data export.`);
    }

    let csvContent = '';

    if (entityType === 'leads') {
      const leads = await this.getLeads();
      const filtered = filters.vertical
        ? leads.filter((l) => (l.vertical || l.industry) === filters.vertical)
        : leads;

      const headers = ['Lead ID', 'Vertical', 'Lead Type', 'Score', 'Intent', 'Priority', 'Status', 'SLA Status', 'Assigned Role', 'Created At'];
      const rows = filtered.map((l) => [
        l.id,
        l.vertical || l.industry,
        l.leadType,
        l.score,
        l.intent,
        l.leadPriority || 'medium',
        l.status,
        l.slaStatus || 'on_track',
        l.assignedRole || 'unassigned',
        l.createdAt,
      ]);
      csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');
    } else if (entityType === 'disputes') {
      const disputes = await this.getLeadDisputes(filters);
      const headers = ['Dispute ID', 'Lead ID', 'Vertical', 'Raised By', 'Role', 'Reason', 'Status', 'Created At', 'Resolved At'];
      const rows = disputes.map((d) => [
        d.id,
        d.leadId,
        d.vertical || 'real-estate',
        d.raisedBy,
        d.raisedByRole,
        d.reason,
        d.status,
        d.createdAt,
        d.resolvedAt || 'N/A',
      ]);
      csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');
    } else if (entityType === 'calendar') {
      const calendarItems = await this.getOperationsCalendar(filters);
      const headers = ['Event ID', 'Type', 'Vertical', 'Title', 'Scheduled At', 'Status', 'Location/Mode', 'Assigned Staff'];
      const rows = calendarItems.map((c) => [
        c.id,
        c.type,
        c.vertical,
        c.title,
        c.scheduledAt,
        c.status,
        c.locationOrMode,
        c.assignedStaff || 'N/A',
      ]);
      csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');
    } else if (entityType === 'sla') {
      const policies = await this.getSlaPolicies();
      const headers = ['Policy ID', 'Name', 'Vertical', 'Priority', 'First Response Minutes', 'Follow Up Hours', 'Active'];
      const rows = policies.map((p) => [
        p.id,
        p.name,
        p.vertical,
        p.priority,
        p.firstResponseMinutes,
        p.followUpHours,
        p.active ? 'YES' : 'NO',
      ]);
      csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');
    } else if (entityType === 'partners') {
      const partnerOps = await this.getPartnerOperationsOverview();
      const headers = ['Partner ID', 'Name', 'Vertical', 'Verification Status', 'Partnership Status', 'Marketing Status', 'Active Leads', 'Open Disputes', 'Health Status'];
      const rows = partnerOps.map((p) => [
        p.partnerId,
        p.name,
        p.vertical,
        p.verificationStatus,
        p.partnershipStatus,
        p.marketingStatus,
        p.activeLeadsCount,
        p.openDisputesCount,
        p.healthStatus,
      ]);
      csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');
    } else {
      csvContent = 'ID,Type,Status,CreatedAt\n';
    }

    await this.createAuditLog({
      actorId,
      actorRole,
      action: 'export_performed',
      entityType: 'export',
      entityId: `export-${entityType}-${Date.now()}`,
      metadata: { entityType, rowCount: csvContent.split('\n').length - 1, filters },
    });

    return csvContent;
  },

};

if (typeof window !== 'undefined') {
  (window as any).DataService = DataService;
}
