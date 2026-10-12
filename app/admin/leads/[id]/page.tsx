'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Unlock,
  CheckCircle2,
  Clock,
  Building2,
  MapPin,
  Calendar,
  Phone,
  Mail,
  User,
  Sparkles,
  AlertCircle,
  TrendingUp,
  Award,
  RefreshCw,
  Plus,
  Send,
  MessageSquare,
  FileText,
  UserCheck,
  Home,
  CheckSquare,
  XCircle,
  Tag,
  AlertTriangle,
} from 'lucide-react';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';
import {
  DataService,
  maskPhoneNumber,
  maskEmailAddress,
  canTransitionLeadStatus,
} from '@/lib/firebase/firestore';
import {
  Lead,
  LeadStatus,
  LeadActivity,
  LeadPriority,
  ContactAuthorizationStatus,
  LeadAssignment,
  AssignedRole,
  FinalDealOutcome,
} from '@/types/lead';
import { MatchRecord } from '@/types/match';
import { Property } from '@/types/property';
import { Seller } from '@/types/seller';
import { BuyerRequirement } from '@/types/buyerRequirement';
import { LeadEvent, LeadEventType, LeadEventStatus } from '@/types/leadEvent';
import { SiteVisit, SiteVisitStatus } from '@/types/siteVisit';
import { Client } from '@/types/client';
import { AuditLogEntry } from '@/types/auditLog';

export default function LeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const leadId = params?.id as string;
  const { adminUser } = useAdminAuth();

  const [lead, setLead] = useState<Lead | null>(null);
  const [match, setMatch] = useState<MatchRecord | null>(null);
  const [property, setProperty] = useState<Property | null>(null);
  const [seller, setSeller] = useState<Seller | null>(null);
  const [buyerReq, setBuyerReq] = useState<BuyerRequirement | null>(null);
  const [activities, setActivities] = useState<LeadActivity[]>([]);
  const [assignments, setAssignments] = useState<LeadAssignment[]>([]);
  const [events, setEvents] = useState<LeadEvent[]>([]);
  const [visits, setVisits] = useState<SiteVisit[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals & Action States
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Controlled Contact Auth Dialog
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authAction, setAuthAction] = useState<'request' | 'approve' | 'revoke'>('request');
  const [authReason, setAuthReason] = useState('');

  // Lead Assignment Dialog
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assigneeId, setAssigneeId] = useState('');
  const [assigneeName, setAssigneeName] = useState('');
  const [assigneeRole, setAssigneeRole] = useState<'sales' | 'partner' | 'client'>('sales');
  const [assignReason, setAssignReason] = useState('');

  // Contact Event Form State
  const [showEventModal, setShowEventModal] = useState(false);
  const [eventType, setEventType] = useState<LeadEventType>('call');
  const [eventStatus, setEventStatus] = useState<LeadEventStatus>('connected');
  const [eventNotes, setEventNotes] = useState('');

  // Site Visit Modal
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [visitDate, setVisitDate] = useState('');
  const [visitDuration, setVisitDuration] = useState('45');
  const [visitLocation, setVisitLocation] = useState('');
  const [visitNotes, setVisitNotes] = useState('');

  // Follow-up Form
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [followUpDate, setFollowUpDate] = useState('');
  const [followUpNotes, setFollowUpNotes] = useState('');

  // Deal Outcome Dialog
  const [showOutcomeModal, setShowOutcomeModal] = useState(false);
  const [dealOutcome, setDealOutcome] = useState<'converted' | 'lost' | 'on_hold'>('converted');
  const [outcomeReason, setOutcomeReason] = useState('property_sold');
  const [dealNotes, setDealNotes] = useState('');

  // Operational Escalation Dialog
  const [showEscalateModal, setShowEscalateModal] = useState(false);
  const [escalationReason, setEscalationReason] = useState('');
  const [escalationLevel, setEscalationLevel] = useState<'supervisor' | 'executive' | 'urgent'>('supervisor');

  // SLA First Response Dialog
  const [showFirstResponseModal, setShowFirstResponseModal] = useState(false);
  const [firstResponseChannel, setFirstResponseChannel] = useState<'call' | 'whatsapp' | 'email'>('call');
  const [firstResponseNotes, setFirstResponseNotes] = useState('');

  useEffect(() => {
    if (leadId) {
      loadLeadDetails();
    }
  }, [leadId]);

  async function loadLeadDetails() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const leadData = await DataService.getLeadById(leadId);
      if (!leadData) {
        setErrorMsg(`Lead with ID "${leadId}" was not found.`);
        setLoading(false);
        return;
      }
      setLead(leadData);

      const [acts, assigns, evs, vsts, cls, aLogs] = await Promise.all([
        DataService.getLeadActivities(leadId),
        DataService.getLeadAssignments(leadId),
        DataService.getLeadEvents(leadId),
        DataService.getSiteVisitsForLead(leadId),
        DataService.getClients(),
        DataService.getAuditLogs({ entityId: leadId }),
      ]);

      setActivities(acts);
      setAssignments(assigns);
      setEvents(evs);
      setVisits(vsts);
      setClients(cls);
      setAuditLogs(aLogs);

      // Fetch linked marketplace records
      if (leadData.matchId) {
        const m = await DataService.getMatchById(leadData.matchId);
        setMatch(m);
      }
      if (leadData.propertyId) {
        const p = await DataService.getPropertyById(leadData.propertyId);
        setProperty(p);
      }
      if (leadData.sellerId) {
        const s = await DataService.getSellerById(leadData.sellerId);
        setSeller(s);
      }
      if (leadData.buyerRequirementId) {
        const b = await DataService.getBuyerRequirementById(leadData.buyerRequirementId);
        setBuyerReq(b);
      }
    } catch (err: any) {
      console.error('Failed to load lead details:', err);
      setErrorMsg(err.message || 'Error loading lead details');
    } finally {
      setLoading(false);
    }
  }

  // ---------------- STATUS TRANSITION HANDLER ---------------- //
  const handleTransitionStatus = async (targetStatus: LeadStatus) => {
    if (!lead) return;
    const validation = canTransitionLeadStatus(lead.status, targetStatus);
    if (!validation.allowed) {
      setErrorMsg(validation.reason || 'Invalid status transition');
      return;
    }

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const updated = await DataService.updateLeadFields(lead.id, { status: targetStatus });
      setLead(updated);
      setSuccessMsg(`Status successfully transitioned to ${targetStatus.replace('_', ' ').toUpperCase()}`);
      const freshActs = await DataService.getLeadActivities(lead.id);
      setActivities(freshActs);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- CONTROLLED CONTACT AUTHORIZATION ---------------- //
  const handleContactAuthSubmit = async () => {
    if (!lead || !authReason.trim()) {
      setErrorMsg('Please specify a valid operational justification for this authorization action.');
      return;
    }

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const actorName = adminUser?.name || 'Super Admin';
      const actorRole = adminUser?.role || 'admin';

      let updated: Lead;
      if (authAction === 'request') {
        updated = await DataService.requestContactAuthorization(lead.id, actorName, authReason);
        setSuccessMsg('Contact authorization request submitted for supervisor approval.');
      } else if (authAction === 'approve') {
        updated = await DataService.approveContactAuthorization(lead.id, actorName, authReason, actorRole);
        setSuccessMsg('Contact exchange explicitly AUTHORIZED. Private coordinates unlocked for internal staff.');
      } else {
        updated = await DataService.revokeContactAuthorization(lead.id, actorName, authReason, actorRole);
        setSuccessMsg('Contact authorization REVOKED. Coordinates masked again.');
      }

      setLead(updated);
      setShowAuthModal(false);
      setAuthReason('');
      const freshActs = await DataService.getLeadActivities(lead.id);
      setActivities(freshActs);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed contact authorization action');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- LEAD ASSIGNMENT HANDLER ---------------- //
  const handleAssignmentSubmit = async () => {
    if (!lead || !assigneeName.trim() || !assignReason.trim()) {
      setErrorMsg('Please provide assignee name and a clear operational assignment reason.');
      return;
    }

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const assignedBy = adminUser?.name || 'Super Admin';
      const assId = assigneeId || `staff-${Date.now()}`;

      await DataService.assignMarketplaceLead(
        lead.id,
        assId,
        assigneeName,
        assigneeRole,
        assignedBy,
        assignReason
      );

      setSuccessMsg(`Lead successfully assigned to ${assigneeName} (${assigneeRole.toUpperCase()})`);
      setShowAssignModal(false);
      setAssigneeName('');
      setAssignReason('');

      // Reload fresh data
      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to assign lead');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- CONTACT EVENT LOGGER ---------------- //
  const handleEventSubmit = async () => {
    if (!lead) return;

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const actorId = adminUser?.email || 'staff';
      const actorName = adminUser?.name || 'Staff Member';
      const actorRole = adminUser?.role || 'sales';

      await DataService.addLeadContactEvent({
        leadId: lead.id,
        type: eventType,
        status: eventStatus,
        actorId,
        actorName,
        actorRole,
        notes: eventNotes.trim() || undefined,
        occurredAt: new Date().toISOString(),
      });

      setSuccessMsg(`Communication event (${eventType.toUpperCase()} - ${eventStatus}) recorded.`);
      setShowEventModal(false);
      setEventNotes('');

      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to record event');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- SITE VISIT CREATION ---------------- //
  const handleVisitSubmit = async () => {
    if (!lead || !visitDate) {
      setErrorMsg('Please select a valid scheduled date & time.');
      return;
    }

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const staffName = adminUser?.name || 'Staff Facilitator';
      const loc = visitLocation.trim() || property?.address?.locality || 'Property Site (On Location)';

      await DataService.createSiteVisit({
        leadId: lead.id,
        matchId: lead.matchId,
        buyerRequirementId: lead.buyerRequirementId,
        propertyId: lead.propertyId || property?.id || 'prop-default',
        propertyTitle: lead.industryData?.propertyTitle || property?.title || 'Verified Property',
        sellerId: lead.sellerId || seller?.id,
        sellerName: seller?.name || 'Verified Property Owner',
        buyerName: lead.name,
        scheduledAt: new Date(visitDate).toISOString(),
        durationMinutes: parseInt(visitDuration, 10) || 45,
        status: 'scheduled',
        meetingLocation: loc,
        buyerConfirmed: false,
        sellerConfirmed: false,
        scheduledBy: staffName,
        notes: visitNotes.trim() || undefined,
      });

      setSuccessMsg('Site visit successfully scheduled. Lead moved to VISIT SCHEDULED.');
      setShowVisitModal(false);
      setVisitDate('');
      setVisitNotes('');

      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to schedule visit');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- FOLLOW-UP MANAGEMENT ---------------- //
  const handleFollowUpSubmit = async () => {
    if (!lead || !followUpDate) {
      setErrorMsg('Please select a date and time for next follow-up.');
      return;
    }

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const staffName = adminUser?.name || 'Staff Member';
      await DataService.scheduleFollowUp(
        lead.id,
        new Date(followUpDate).toISOString(),
        followUpNotes.trim(),
        staffName
      );

      setSuccessMsg('Follow-up scheduled.');
      setShowFollowUpModal(false);
      setFollowUpNotes('');

      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to schedule follow-up');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCompleteFollowUp = async () => {
    if (!lead) return;
    setActionLoading(true);
    try {
      const staffName = adminUser?.name || 'Staff Member';
      await DataService.completeFollowUp(lead.id, 'Follow-up marked completed via portal', staffName);
      setSuccessMsg('Follow-up completed.');
      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to complete follow-up');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- DEAL OUTCOME HANDLER ---------------- //
  const handleDealOutcomeSubmit = async () => {
    if (!lead) return;
    setActionLoading(true);
    setErrorMsg(null);
    try {
      const staffName = adminUser?.name || 'Staff Member';
      await DataService.recordDealOutcome(
        lead.id,
        dealOutcome,
        outcomeReason,
        dealNotes.trim() || undefined,
        staffName
      );

      setSuccessMsg(`Deal outcome successfully recorded as ${dealOutcome.toUpperCase()}`);
      setShowOutcomeModal(false);
      setDealNotes('');

      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to record deal outcome');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- LEAD ESCALATION HANDLER ---------------- //
  const handleEscalateSubmit = async () => {
    if (!lead || !escalationReason.trim()) {
      setErrorMsg('Please specify an operational reason for escalation.');
      return;
    }

    setActionLoading(true);
    setErrorMsg(null);
    try {
      const escalatedBy = adminUser?.name || 'Supervisor Admin';
      const updated = await DataService.escalateLead(
        lead.id,
        escalatedBy,
        escalationReason.trim(),
        escalationLevel
      );
      setLead(updated);
      setSuccessMsg(`Lead has been escalated to ${escalationLevel.toUpperCase()} level.`);
      setShowEscalateModal(false);
      setEscalationReason('');
      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to escalate lead');
    } finally {
      setActionLoading(false);
    }
  };

  // ---------------- RECORD FIRST RESPONSE HANDLER ---------------- //
  const handleFirstResponseSubmit = async () => {
    if (!lead) return;
    setActionLoading(true);
    setErrorMsg(null);
    try {
      const responder = adminUser?.name || 'Staff Member';
      const updated = await DataService.recordFirstResponse(
        lead.id,
        responder,
        firstResponseChannel,
        firstResponseNotes.trim() || undefined
      );
      setLead(updated);
      setSuccessMsg('First response recorded and SLA timer closed.');
      setShowFirstResponseModal(false);
      setFirstResponseNotes('');
      await loadLeadDetails();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to record first response');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[500px] flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mb-3" />
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider font-heading">
          Loading 360° Lead Profile...
        </p>
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold font-heading text-slate-900">Lead Not Found</h2>
        <p className="text-xs text-slate-500">{errorMsg || 'Could not locate the requested lead.'}</p>
        <Link
          href="/admin/leads"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Leads</span>
        </Link>
      </div>
    );
  }

  const isContactAuthorized = lead.contactAuthorizationStatus === 'approved';
  const displayScore = lead.matchScore ?? lead.score;
  const isMarketplace = Boolean(lead.matchId || lead.leadType === 'buyer-property-match');

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/leads"
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 shadow-soft-sm transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
                {lead.name}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-800">
                #{lead.id}
              </span>
              {isMarketplace && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-purple-100 text-purple-800">
                  Marketplace Match
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Source: {lead.source} • Created {new Date(lead.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Top Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Contact Auth Trigger */}
          <button
            onClick={() => {
              setAuthAction(isContactAuthorized ? 'revoke' : 'approve');
              setShowAuthModal(true);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-soft-sm ${
              isContactAuthorized
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-amber-500 hover:bg-amber-600 text-white'
            }`}
          >
            {isContactAuthorized ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Contact Authorized</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span>Authorize Contact</span>
              </>
            )}
          </button>

          {/* Record First Response */}
          {!lead.firstResponseAt && (
            <button
              onClick={() => setShowFirstResponseModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-soft-sm transition-all"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Record First Response</span>
            </button>
          )}

          {/* Lead Escalation Button */}
          <button
            onClick={() => setShowEscalateModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100 shadow-soft-sm transition-all"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            <span>{lead.escalatedAt ? 'Escalated' : 'Escalate Lead'}</span>
          </button>

          {/* Lead Assignment Button */}
          <button
            onClick={() => setShowAssignModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft-sm transition-all"
          >
            <UserCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>{lead.assignedName ? 'Reassign Lead' : 'Assign Lead'}</span>
          </button>

          {/* Schedule Visit Button */}
          <button
            onClick={() => setShowVisitModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-soft-sm transition-all"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Schedule Site Visit</span>
          </button>

          {/* Record Deal Outcome */}
          <button
            onClick={() => setShowOutcomeModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-soft-sm transition-all"
          >
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Record Deal Outcome</span>
          </button>
        </div>
      </div>

      {/* Escalation Active Banner */}
      {lead.escalatedAt && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-900 animate-in fade-in">
          <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1 space-y-0.5">
            <div className="font-bold text-rose-950 uppercase tracking-wide">
              Lead Escalated ({lead.escalationLevel || 'supervisor'} tier)
            </div>
            <div>Reason: {lead.escalationReason || 'Flagged for operational review'}</div>
            <div className="text-[10px] text-rose-600">
              Escalated by {lead.escalatedBy || 'Staff'} on {new Date(lead.escalatedAt).toLocaleString()}
            </div>
          </div>
        </div>
      )}

      {/* Notifications / Alerts */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3 text-xs text-red-800 animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1 font-medium">{errorMsg}</div>
          <button onClick={() => setErrorMsg(null)} className="text-red-600 hover:text-red-900">
            ×
          </button>
        </div>
      )}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1 font-medium">{successMsg}</div>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-600 hover:text-emerald-900">
            ×
          </button>
        </div>
      )}

      {/* Top Metrics / Pipeline Banner */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Score & Quality Band */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Match / Lead Score
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold font-heading text-slate-900">
                {displayScore}
              </span>
              <span className="text-xs text-slate-400">/ 100</span>
            </div>
            <span className="text-[11px] font-semibold text-blue-600 block mt-0.5">
              {lead.matchBand ? `${lead.matchBand.toUpperCase()} MATCH` : `${lead.intent} INTENT`}
            </span>
          </div>
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg text-white ${
              displayScore >= 90
                ? 'bg-purple-600'
                : displayScore >= 75
                ? 'bg-blue-600'
                : displayScore >= 60
                ? 'bg-emerald-600'
                : 'bg-slate-400'
            }`}
          >
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        {/* Current Pipeline Status */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Current Stage
            </span>
            <div className="mt-1">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  lead.status === 'converted'
                    ? 'bg-emerald-100 text-emerald-800'
                    : lead.status === 'negotiation'
                    ? 'bg-amber-100 text-amber-800'
                    : lead.status === 'visit_scheduled' || lead.status === 'visit_completed'
                    ? 'bg-purple-100 text-purple-800'
                    : lead.status === 'contact_authorized' || lead.status === 'contacted'
                    ? 'bg-blue-100 text-blue-800'
                    : lead.status === 'lost'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {lead.status.replace('_', ' ')}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 block mt-1">
              Priority: <strong className="uppercase text-slate-700">{lead.leadPriority || 'medium'}</strong>
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Contact Authorization Status */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Privacy & Clearance
            </span>
            <div className="mt-1">
              {isContactAuthorized ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Authorized
                </span>
              ) : lead.contactAuthorizationStatus === 'requested' ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                  <Clock className="w-3.5 h-3.5" />
                  Pending Approval
                </span>
              ) : lead.contactAuthorizationStatus === 'revoked' ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Revoked
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                  <Lock className="w-3.5 h-3.5" />
                  Masked Privacy
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400 block mt-1">
              {isContactAuthorized
                ? `Authorized by ${lead.contactAuthorizedBy || 'Admin'}`
                : 'Controlled contact protection active'}
            </span>
          </div>
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${
              isContactAuthorized ? 'bg-emerald-600' : 'bg-amber-500'
            }`}
          >
            {isContactAuthorized ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
          </div>
        </div>

        {/* Assigned Staff */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Lead Assignee
            </span>
            <div className="font-bold text-slate-900 text-sm mt-1 truncate max-w-[140px]">
              {lead.assignedName || lead.assignedClientName || 'Unassigned'}
            </div>
            <span className="text-[10px] text-blue-600 font-semibold uppercase block mt-0.5">
              {lead.assignedRole ? `Role: ${lead.assignedRole}` : 'Open Pool'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
        </div>

        {/* Operational SLA Status */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Operational SLA
            </span>
            <div className="mt-1">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                  lead.slaStatus === 'breached'
                    ? 'bg-rose-100 text-rose-800'
                    : lead.slaStatus === 'due_soon'
                    ? 'bg-amber-100 text-amber-800'
                    : lead.slaStatus === 'completed'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {(lead.slaStatus || 'on_track').replace('_', ' ')}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 block mt-1 truncate max-w-[140px]">
              {lead.firstResponseAt
                ? `Responded: ${new Date(lead.firstResponseAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                : lead.slaDueAt
                ? `Due: ${new Date(lead.slaDueAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                : 'Policy default'}
            </span>
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
            lead.slaStatus === 'breached'
              ? 'bg-rose-50 text-rose-600'
              : lead.slaStatus === 'due_soon'
              ? 'bg-amber-50 text-amber-600'
              : lead.slaStatus === 'completed'
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-blue-50 text-blue-600'
          }`}>
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Controlled Lifecycle Transitions Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-soft-sm space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-heading">
            Controlled Lifecycle State Transitions
          </span>
          <span className="text-[11px] text-slate-400">
            Validated against Phase 6 CRM State Machine
          </span>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {(
            [
              'new',
              'assigned',
              'contact_pending',
              'contact_authorized',
              'contacted',
              'visit_requested',
              'visit_scheduled',
              'visit_completed',
              'negotiation',
              'converted',
              'lost',
              'closed',
            ] as LeadStatus[]
          ).map((st) => {
            const isCurrent = lead.status === st;
            const check = canTransitionLeadStatus(lead.status, st);
            const canMove = check.allowed && !isCurrent;

            return (
              <button
                key={st}
                disabled={isCurrent || !canMove || actionLoading}
                onClick={() => handleTransitionStatus(st)}
                title={check.reason || `Transition to ${st}`}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${
                  isCurrent
                    ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-300'
                    : canMove
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer'
                    : 'bg-slate-50 text-slate-300 cursor-not-allowed border border-slate-100'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols wide on Desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Match & Algorithm Breakdown */}
          {match && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <h3 className="text-base font-bold font-heading text-slate-900">
                    Phase 5 Deterministic Match #{match.id}
                  </h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold uppercase">
                  {match.matchBand} ({match.matchScore} pts)
                </span>
              </div>

              {/* Match Criteria Breakdown Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Location (Max 30)</span>
                  <span className="text-base font-bold text-slate-900">
                    {match.scoreBreakdown?.location?.score ?? 30} pts
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Budget (Max 25)</span>
                  <span className="text-base font-bold text-slate-900">
                    {match.scoreBreakdown?.budget?.score ?? 25} pts
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">BHK (Max 15)</span>
                  <span className="text-base font-bold text-slate-900">
                    {match.scoreBreakdown?.bhk?.score ?? 15} pts
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Type & Specs</span>
                  <span className="text-base font-bold text-slate-900">
                    {(match.scoreBreakdown?.propertyType?.score ?? 10) + (match.scoreBreakdown?.area?.score ?? 5)} pts
                  </span>
                </div>
              </div>

              {/* Match Reasons */}
              {match.reasons && match.reasons.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Compatibility Factors
                  </h4>
                  <ul className="space-y-1">
                    {match.reasons.map((r, i) => (
                      <li key={i} className="text-xs text-slate-700 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Buyer Requirement & Property Inspection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Buyer Requirements */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-900 font-heading flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  Buyer Criteria
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {lead.buyerRequirementId || 'Buyer Profile'}
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Buyer Name</span>
                  <span className="font-bold text-slate-900">{lead.name}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Budget Preference</span>
                  <span className="font-semibold text-slate-900">
                    {buyerReq?.budgetRangeDisplay || lead.budget || 'Indicative Budget'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">BHK & Property Type</span>
                  <span className="font-semibold text-slate-900">
                    {buyerReq?.bhkPreferences?.join(', ') || lead.industryData?.bhk || '2, 3 BHK'} •{' '}
                    {buyerReq?.propertyTypes?.join(', ') || 'Apartment'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Preferred Locality</span>
                  <span className="font-semibold text-slate-900">
                    {buyerReq?.preferredLocation || lead.location || 'Kolkata Metropolitan'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Purchase Horizon</span>
                  <span className="font-semibold text-slate-900">
                    {buyerReq?.purchaseTimeline || lead.timeline || 'Immediate / 30 Days'}
                  </span>
                </div>
              </div>
            </div>

            {/* Target Property Details */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-900 font-heading flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5 text-purple-600" />
                  Target Resale Property
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {lead.propertyId || 'Property Ref'}
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Property Title</span>
                  <span className="font-bold text-slate-900">
                    {property?.title || lead.industryData?.propertyTitle || 'Verified Property'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Expected Price</span>
                  <span className="font-bold text-emerald-700">
                    {property?.expectedPrice
                      ? `₹${property.expectedPrice.toLocaleString('en-IN')}`
                      : lead.budget || 'Price on Application'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Configuration & Area</span>
                  <span className="font-semibold text-slate-900">
                    {property?.bhk || lead.industryData?.bhk || '3 BHK'} • {property?.areaSqFt || 1450} sq.ft
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Address & Locality</span>
                  <span className="font-semibold text-slate-900">
                    {property?.address?.locality || lead.location || 'Salt Lake'}, {property?.address?.city || 'Kolkata'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Seller Verification Status</span>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {seller ? `${seller.name} (${seller.relationshipToProperty}) • Verified` : 'Owner Verified'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Controlled Contact Disclosure Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                {isContactAuthorized ? (
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Lock className="w-5 h-5 text-amber-500" />
                )}
                <div>
                  <h3 className="text-sm font-bold font-heading text-slate-900">
                    Buyer & Seller Controlled Contact Routing
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Privacy protection is strictly enforced until supervisor clearance is auditably recorded.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Buyer Contact */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider text-blue-600">
                  Buyer Coordinates
                </span>
                <div>
                  <span className="text-slate-400 text-[10px] block">Full Name</span>
                  <span className="font-semibold text-slate-900">{lead.name}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Phone Number</span>
                  <span className="font-mono font-bold text-slate-900">
                    {isContactAuthorized ? lead.phone : maskPhoneNumber(lead.phone)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Email Address</span>
                  <span className="font-mono text-slate-900">
                    {isContactAuthorized ? lead.email : maskEmailAddress(lead.email)}
                  </span>
                </div>
              </div>

              {/* Seller Contact */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider text-purple-600">
                  Seller Coordinates
                </span>
                <div>
                  <span className="text-slate-400 text-[10px] block">Seller Reference</span>
                  <span className="font-semibold text-slate-900">
                    {seller?.name || 'Verified Property Owner'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Phone Number</span>
                  <span className="font-mono font-bold text-slate-900">
                    {isContactAuthorized && seller?.phone
                      ? seller.phone
                      : maskPhoneNumber(seller?.phone || '+919876543210')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Email Address</span>
                  <span className="font-mono text-slate-900">
                    {isContactAuthorized && seller?.email
                      ? seller.email
                      : maskEmailAddress(seller?.email || 'owner@leadosia.com')}
                  </span>
                </div>
              </div>
            </div>

            {lead.contactAuthReason && (
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900">
                <strong className="block text-[10px] uppercase font-bold text-blue-700">
                  Clearance Justification Log:
                </strong>
                {lead.contactAuthReason} (by {lead.contactAuthorizedBy || 'Staff'} on{' '}
                {lead.contactAuthorizedAt ? new Date(lead.contactAuthorizedAt).toLocaleString() : 'N/A'})
              </div>
            )}
          </div>

          {/* Site Visits Section */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold font-heading text-slate-900">
                  Scheduled Site Visits ({visits.length})
                </h3>
              </div>
              <button
                onClick={() => setShowVisitModal(true)}
                className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Visit</span>
              </button>
            </div>

            {visits.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="font-semibold text-slate-600">No site visits scheduled yet</p>
                <p className="text-[11px]">Click "New Visit" above to schedule a buyer-seller property walkthrough.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {visits.map((v) => (
                  <div
                    key={v.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">
                          {new Date(v.scheduledAt).toLocaleDateString([], {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                          {' at '}
                          {new Date(v.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            v.status === 'completed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : v.status === 'cancelled'
                              ? 'bg-red-100 text-red-800'
                              : v.status === 'no_show'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {v.status}
                        </span>
                      </div>
                      <div className="text-slate-600 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{v.meetingLocation}</span>
                      </div>
                      {v.notes && <div className="text-[11px] text-slate-500">Notes: {v.notes}</div>}
                    </div>

                    <div className="flex items-center gap-2">
                      {v.status !== 'completed' && v.status !== 'cancelled' && (
                        <>
                          <button
                            onClick={async () => {
                              const notes = prompt('Enter site visit outcome notes:');
                              if (notes !== null) {
                                await DataService.completeSiteVisit(v.id, notes, adminUser?.name || 'Staff');
                                loadLeadDetails();
                              }
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                          >
                            Complete
                          </button>
                          <button
                            onClick={async () => {
                              const reason = prompt('Reason for cancellation:');
                              if (reason) {
                                await DataService.cancelSiteVisit(v.id, reason, adminUser?.name || 'Staff');
                                loadLeadDetails();
                              }
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-red-50 hover:text-red-600 text-slate-700 font-bold text-xs"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Contact Communication Events */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-bold font-heading text-slate-900">
                  Communication & Contact Events ({events.length})
                </h3>
              </div>
              <button
                onClick={() => setShowEventModal(true)}
                className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Log Contact Event</span>
              </button>
            </div>

            {events.length === 0 ? (
              <div className="py-6 text-center text-slate-400 text-xs">
                No communication attempts recorded yet.
              </div>
            ) : (
              <div className="space-y-2.5">
                {events.map((e) => (
                  <div
                    key={e.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 uppercase">
                          {e.type} ({e.status})
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(e.occurredAt).toLocaleString()}
                        </span>
                      </div>
                      {e.notes && <div className="text-slate-600">{e.notes}</div>}
                      <div className="text-[10px] text-slate-400">Logged by {e.actorName || e.actorId}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Follow-up, Assignments & Audit */}
        <div className="space-y-6">
          {/* Follow-up Card */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-heading flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                Next Scheduled Follow-up
              </h3>
            </div>
            {lead.nextFollowUpAt ? (
              <div className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-200 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-900">
                    {new Date(lead.nextFollowUpAt).toLocaleString()}
                  </span>
                  <button
                    onClick={handleCompleteFollowUp}
                    className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[10px] hover:bg-emerald-500"
                  >
                    Mark Done
                  </button>
                </div>
                {lead.followUpNotes && (
                  <p className="text-[11px] text-blue-800">Agenda: {lead.followUpNotes}</p>
                )}
              </div>
            ) : (
              <div className="text-xs text-slate-400 py-2">No follow-up currently scheduled.</div>
            )}

            <button
              onClick={() => setShowFollowUpModal(true)}
              className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
            >
              {lead.nextFollowUpAt ? 'Reschedule Follow-up' : 'Set Next Follow-up'}
            </button>
          </div>

          {/* Assignment History Log */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-heading flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                Assignment Audit Trail
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">{assignments.length}</span>
            </div>

            {assignments.length === 0 ? (
              <div className="text-xs text-slate-400 py-2">No assignment history.</div>
            ) : (
              <div className="space-y-2 text-xs">
                {assignments.map((a) => (
                  <div
                    key={a.id}
                    className={`p-3 rounded-2xl border ${
                      a.status === 'active'
                        ? 'bg-blue-50/60 border-blue-200'
                        : 'bg-slate-50 border-slate-100 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span className={a.status === 'active' ? 'text-blue-900' : 'text-slate-600'}>
                        {a.assigneeName} ({a.assigneeRole.toUpperCase()})
                      </span>
                      <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-white">
                        {a.status}
                      </span>
                    </div>
                    <div className="text-[11px] mt-0.5">{a.reason}</div>
                    <div className="text-[10px] text-slate-400 mt-1">
                      Assigned by {a.assignedBy} • {new Date(a.assignedAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Deal Outcome Summary */}
          {lead.dealOutcome && (
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-900 font-heading block">
                Recorded Deal Outcome
              </span>
              <div
                className={`p-3.5 rounded-2xl border ${
                  lead.dealOutcome === 'converted'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                <div className="font-bold text-sm uppercase">
                  {lead.dealOutcome} • {lead.finalOutcome?.replace('_', ' ')}
                </div>
                {lead.conversionNotes && (
                  <p className="text-xs mt-1">Notes: {lead.conversionNotes}</p>
                )}
                {lead.lossReason && <p className="text-xs mt-1">Reason: {lead.lossReason}</p>}
                {lead.conversionDate && (
                  <span className="text-[10px] text-slate-400 block mt-1">
                    Closed on: {new Date(lead.conversionDate).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Immutable Audit Trail & Chronological Operational Timeline (Step 20) */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-heading">
                Operational Timeline & Audit Trail
              </h3>
              <span className="text-[10px] font-semibold text-slate-400">
                {activities.length + auditLogs.length} Events
              </span>
            </div>

            {activities.length === 0 && auditLogs.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400 font-medium">
                No recorded activity yet
              </div>
            ) : (
              <div className="space-y-3.5 pl-2 border-l-2 border-slate-200">
                {[
                  ...activities.map((act) => ({
                    id: act.id,
                    title: act.activityType.replace(/_/g, ' '),
                    description: act.description,
                    actor: act.performedBy,
                    timestamp: act.timestamp,
                    isAudit: false,
                  })),
                  ...auditLogs.map((log) => ({
                    id: log.id,
                    title: log.action.replace(/_/g, ' '),
                    description:
                      log.metadata?.reason ||
                      log.metadata?.notes ||
                      (log.metadata?.updates ? JSON.stringify(log.metadata.updates) : `Audit action: ${log.action.replace(/_/g, ' ')}`),
                    actor: `${log.actorId} (${log.actorRole})`,
                    timestamp: log.timestamp,
                    isAudit: true,
                  })),
                ]
                  .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                  .map((item) => (
                    <div key={item.id} className="relative pl-4 text-xs">
                      <span
                        className={`absolute -left-[11px] top-1.5 w-2 h-2 rounded-full ${
                          item.isAudit ? 'bg-amber-500 ring-2 ring-amber-100' : 'bg-blue-600'
                        }`}
                      />
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-800 capitalize">{item.title}</span>
                        {item.isAudit && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            Audit
                          </span>
                        )}
                      </div>
                      <div className="text-slate-600 mt-0.5">{item.description}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        By {item.actor} • {new Date(item.timestamp).toLocaleString()}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- CONTROLLED CONTACT AUTH MODAL ---------------- */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                <span>Contact Authorization Clearance</span>
              </h3>
              <button onClick={() => setShowAuthModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              In accordance with Leadosia marketplace policy, personal contact coordinates for both buyer and seller remain private until explicitly approved.
            </p>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">Clearance Action:</label>
              <div className="flex gap-2">
                {(['approve', 'request', 'revoke'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setAuthAction(mode)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold uppercase transition-all ${
                      authAction === mode
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Operational Justification / Reason: <span className="text-red-500">*</span>
              </label>
              <textarea
                value={authReason}
                onChange={(e) => setAuthReason(e.target.value)}
                placeholder="e.g. Buyer confirmed interest in prestige property; scheduled for verified coordination call..."
                rows={3}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowAuthModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleContactAuthSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Confirm {authAction.toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- LEAD ASSIGNMENT MODAL ---------------- */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-600" />
                <span>Controlled Lead Assignment</span>
              </h3>
              <button onClick={() => setShowAssignModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Assignee Role:</label>
                <select
                  value={assigneeRole}
                  onChange={(e) => setAssigneeRole(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                >
                  <option value="sales">Internal Sales Qualifier</option>
                  <option value="partner">Authorized Channel Partner</option>
                  <option value="client">Client CRM Account</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Assignee Name / User: <span className="text-red-500">*</span>
                </label>
                {assigneeRole === 'client' && clients.length > 0 ? (
                  <select
                    value={assigneeId}
                    onChange={(e) => {
                      const sel = clients.find((c) => c.id === e.target.value);
                      if (sel) {
                        setAssigneeId(sel.id);
                        setAssigneeName(sel.companyName);
                      }
                    }}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                  >
                    <option value="">Select an active client...</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.companyName} ({c.industry})
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={assigneeName}
                    onChange={(e) => {
                      setAssigneeName(e.target.value);
                      setAssigneeId(`user-${e.target.value.toLowerCase().replace(/\s+/g, '-')}`);
                    }}
                    placeholder="e.g. Rajesh Sharma (Lead Qualifier)"
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                  />
                )}
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Mandatory Assignment Reason: <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={assignReason}
                  onChange={(e) => setAssignReason(e.target.value)}
                  placeholder="Operational justification for routing this lead..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowAssignModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAssignmentSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Assign Lead
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- CONTACT EVENT MODAL ---------------- */}
      {showEventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <span>Log Communication Event</span>
              </h3>
              <button onClick={() => setShowEventModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Communication Channel:</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                >
                  <option value="call">Phone Call</option>
                  <option value="whatsapp">WhatsApp Outreach</option>
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="in_person">In-Person Meeting</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Event Outcome / Status:</label>
                <select
                  value={eventStatus}
                  onChange={(e) => setEventStatus(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                >
                  <option value="connected">Connected & Conversed</option>
                  <option value="attempted">Attempted / No Answer</option>
                  <option value="completed">Completed Successfully</option>
                  <option value="failed">Failed / Wrong Number</option>
                  <option value="scheduled">Scheduled for Later</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-slate-700 block">Notes & Discussion Summary:</label>
              <textarea
                value={eventNotes}
                onChange={(e) => setEventNotes(e.target.value)}
                placeholder="Discussed property budget and scheduled on-site visit for weekend..."
                rows={3}
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowEventModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleEventSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Save Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- SITE VISIT MODAL ---------------- */}
      {showVisitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span>Schedule Property Site Visit</span>
              </h3>
              <button onClick={() => setShowVisitModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Scheduled Date & Time: <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Duration (Minutes):</label>
                  <input
                    type="number"
                    value={visitDuration}
                    onChange={(e) => setVisitDuration(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Meeting Location:</label>
                  <input
                    type="text"
                    value={visitLocation}
                    onChange={(e) => setVisitLocation(e.target.value)}
                    placeholder={property?.address?.locality || 'Property Reception / Gate'}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Visit Coordination Notes:</label>
                <textarea
                  value={visitNotes}
                  onChange={(e) => setVisitNotes(e.target.value)}
                  placeholder="Provide instructions for the site executive or property owner..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowVisitModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleVisitSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Schedule Visit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- FOLLOW-UP MODAL ---------------- */}
      {showFollowUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span>Schedule Next Follow-Up</span>
              </h3>
              <button onClick={() => setShowFollowUpModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Follow-Up Date & Time: <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Follow-Up Agenda / Notes:</label>
                <textarea
                  value={followUpNotes}
                  onChange={(e) => setFollowUpNotes(e.target.value)}
                  placeholder="Check buyer feedback on site visit..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowFollowUpModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleFollowUpSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Save Follow-Up
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- DEAL OUTCOME MODAL ---------------- */}
      {showOutcomeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-heading text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Record Deal Outcome</span>
              </h3>
              <button onClick={() => setShowOutcomeModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Deal Outcome:</label>
                <div className="flex gap-2">
                  {(['converted', 'lost', 'on_hold'] as const).map((out) => (
                    <button
                      key={out}
                      onClick={() => setDealOutcome(out)}
                      className={`flex-1 py-1.5 rounded-xl font-bold uppercase text-xs transition-all ${
                        dealOutcome === out
                          ? out === 'converted'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : out === 'lost'
                            ? 'bg-red-600 text-white shadow-sm'
                            : 'bg-amber-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {out.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Outcome Specific Reason:</label>
                <select
                  value={outcomeReason}
                  onChange={(e) => setOutcomeReason(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none"
                >
                  {dealOutcome === 'converted' ? (
                    <>
                      <option value="property_sold">Property Sold & Token Finalized</option>
                      <option value="agreement_signed">Agreement Signed</option>
                      <option value="other">Other Positive Conversion</option>
                    </>
                  ) : (
                    <>
                      <option value="price_mismatch">Price / Valuation Mismatch</option>
                      <option value="buyer_withdrew">Buyer Withdrew Interest</option>
                      <option value="seller_withdrew">Seller Withdrew Property</option>
                      <option value="property_unavailable">Property No Longer Available</option>
                      <option value="duplicate">Duplicate Entry</option>
                      <option value="not_interested">Not Interested</option>
                      <option value="other">Other Loss Reason</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Outcome Notes:</label>
                <textarea
                  value={dealNotes}
                  onChange={(e) => setDealNotes(e.target.value)}
                  placeholder="Record relevant closing details or buyer feedback..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowOutcomeModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleDealOutcomeSubmit}
                disabled={actionLoading}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all"
              >
                Finalize Outcome
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
