import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isRealFirebaseConfigured } from './config';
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
import { calculateLeadScore, LeadScoringInput } from '../scoring/scoringEngine';
import { trackConversionEvent } from './tracking';

const STORAGE_KEYS = {
  LEADS: 'leadoosia_leads',
  CLIENTS: 'leadoosia_clients',
  CAMPAIGNS: 'leadoosia_campaigns',
  APPOINTMENTS: 'leadoosia_appointments',
  AUDITS: 'leadoosia_audits',
  BLOGS: 'leadoosia_blogs',
  ACTIVITIES: 'leadoosia_activities',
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

export const DataService = {
  // ---------------- LEADS ---------------- //
  async getLeads(): Promise<Lead[]> {
    if (isRealFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        if (!snap.empty) {
          return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Lead));
        }
      } catch (err) {
        console.warn('Firestore fetch failed, falling back to cached leads:', err);
      }
    }
    return getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, initialLeads);
  },

  async getLeadById(id: string): Promise<Lead | null> {
    const leads = await this.getLeads();
    return leads.find((l) => l.id === id) || null;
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

    const lead: Lead = {
      id: newLeadId,
      leadType: rawInput.leadType || 'general',
      name: rawInput.name,
      email: rawInput.email,
      phone: rawInput.phone,
      company: rawInput.company,
      industry: rawInput.industry,
      industryData: rawInput.industryData || {},
      budget: rawInput.budget,
      timeline: rawInput.timeline,
      location: rawInput.location,
      notes: rawInput.notes,
      source: rawInput.source || 'Website Organic / Direct',
      campaignId: rawInput.campaignId,
      campaignName: rawInput.campaignName,
      landingPage: rawInput.landingPage || '/',
      attribution: {
        utmSource: rawInput.utmSource || 'direct',
        utmMedium: rawInput.utmMedium,
        utmCampaign: rawInput.utmCampaign,
        utmTerm: rawInput.utmTerm,
        utmContent: rawInput.utmContent,
        landingPage: rawInput.landingPage || '/',
        referrer: rawInput.referrer,
        device: typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop',
        timestamp: now,
      },
      score: scoring.score,
      intent: scoring.intent,
      scoreBreakdown: scoring.breakdown,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };

    // 2. Save to Firestore if available
    if (isRealFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'leads', newLeadId), lead);
      } catch (err) {
        console.warn('Firestore write failed, saving locally:', err);
      }
    }

    // 3. Save to local storage cache
    const existing = getLocalItem<Lead[]>(STORAGE_KEYS.LEADS, initialLeads);
    setLocalItem(STORAGE_KEYS.LEADS, [lead, ...existing]);

    // 4. Log initial activity
    await this.logActivity({
      leadId: newLeadId,
      activityType: 'lead_created',
      description: `Lead created from ${lead.source} with score ${lead.score}/100 (${lead.intent} intent).`,
      performedBy: 'System',
    });

    // 5. Fire conversion event
    trackConversionEvent({
      eventName: 'lead_created',
      category: lead.industry,
      label: lead.name,
      value: lead.score,
      leadId: lead.id,
      industry: lead.industry,
    });

    return lead;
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
        performedBy: 'Aditya Roy (Admin)',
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
        if (!snap.empty) {
          return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Client));
        }
      } catch (err) {
        console.warn('Firestore clients fetch failed:', err);
      }
    }
    return getLocalItem<Client[]>(STORAGE_KEYS.CLIENTS, initialClients);
  },

  async getClientById(clientId: string): Promise<Client | null> {
    const clients = await this.getClients();
    return clients.find((c) => c.id === clientId) || null;
  },

  async createClient(client: Omit<Client, 'id' | 'createdAt' | 'updatedAt' | 'leadsDeliveredCount' | 'leadsConvertedCount'>): Promise<Client> {
    const newClient: Client = {
      ...client,
      id: `client-${Date.now()}`,
      leadsDeliveredCount: 0,
      leadsConvertedCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const clients = await this.getClients();
    setLocalItem(STORAGE_KEYS.CLIENTS, [newClient, ...clients]);
    return newClient;
  },

  // ---------------- CAMPAIGNS ---------------- //
  async getCampaigns(): Promise<Campaign[]> {
    return getLocalItem<Campaign[]>(STORAGE_KEYS.CAMPAIGNS, initialCampaigns);
  },

  // ---------------- APPOINTMENTS ---------------- //
  async getAppointments(): Promise<Appointment[]> {
    return getLocalItem<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
  },

  async createAppointment(appt: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Promise<Appointment> {
    const newAppt: Appointment = {
      ...appt,
      id: `appt-${Date.now()}`,
      status: 'upcoming',
      createdAt: new Date().toISOString(),
    };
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

  // ---------------- GROWTH AUDITS ---------------- //
  async getGrowthAudits(): Promise<GrowthAuditSubmission[]> {
    return getLocalItem<GrowthAuditSubmission[]>(STORAGE_KEYS.AUDITS, []);
  },

  async createGrowthAudit(audit: Omit<GrowthAuditSubmission, 'id' | 'createdAt'>): Promise<GrowthAuditSubmission> {
    const newAudit: GrowthAuditSubmission = {
      ...audit,
      id: `audit-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const list = await this.getGrowthAudits();
    setLocalItem(STORAGE_KEYS.AUDITS, [newAudit, ...list]);

    trackConversionEvent({
      eventName: 'growth_audit_completed',
      category: 'Audit',
      label: newAudit.companyName,
      value: newAudit.overallScore,
    });

    return newAudit;
  },

  // ---------------- CMS / BLOGS ---------------- //
  async getBlogPosts(): Promise<BlogPost[]> {
    return getLocalItem<BlogPost[]>(STORAGE_KEYS.BLOGS, initialBlogPosts);
  },

  async getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    const posts = await this.getBlogPosts();
    return posts.find((p) => p.slug === slug) || null;
  },

  async getCaseStudies(): Promise<CaseStudy[]> {
    return initialCaseStudies;
  },

  async getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
    return initialCaseStudies.find((c) => c.slug === slug) || null;
  },
};
