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
import { db, isRealFirebaseConfigured, getFirebaseConnectionStatus } from './config';
import {
  initialLeads,
  initialClients,
  initialCampaigns,
  initialAppointments,
  initialBlogPosts,
  initialCaseStudies,
} from './initialData';
import { Lead, LeadStatus, LeadActivity, ClientFeedback } from '@/types/lead';
import { Client } from '@/types/client';
import { Campaign } from '@/types/campaign';
import { Appointment, GrowthAuditSubmission } from '@/types/appointment';
import { BlogPost, CaseStudy } from '@/types/cms';
import { Subscriber } from '@/types/subscriber';
import { PublicFeedback } from '@/types/feedback';
import { newsletterSchema, publicFeedbackSchema } from '@/schemas/form.schema';
import { calculateLeadScore, LeadScoringInput } from '../scoring/scoringEngine';
import { trackConversionEvent } from './tracking';
import { isTimeSlotPassed } from '@/lib/utils/appointmentValidation';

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
};

// Helper for localStorage state fallback
function getLocalItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocalItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving local item', e);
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
        console.error('[Firebase Error] Live Firestore getLeads() failed on project leadoosia-ee9ad:', err);
        throw err;
      }
    }
    return getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, []);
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
    const newLeadId = `lead-${Date.now()}`;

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
      score: scoring.score,
      intent: scoring.intent,
      scoreBreakdown: cleanFirestoreData(scoring.breakdown),
      status: 'new',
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

    const safeLead = cleanFirestoreData(leadDoc) as Lead;

    // 2. Save to Firestore if available
    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leads', newLeadId), safeLead);
      } catch (err) {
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
};

if (typeof window !== 'undefined') {
  (window as any).DataService = DataService;
}
