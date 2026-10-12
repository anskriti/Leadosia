export type DisputeReason =
  | 'duplicate_lead'
  | 'invalid_contact'
  | 'wrong_assignment'
  | 'poor_qualification'
  | 'already_contacted'
  | 'not_interested'
  | 'property_unavailable'
  | 'provider_unavailable'
  | 'other';

export type DisputeStatus = 'open' | 'under_review' | 'resolved' | 'rejected' | 'closed';

export interface DisputeHistoryItem {
  fromStatus: DisputeStatus;
  toStatus: DisputeStatus;
  changedBy: string;
  changedAt: string;
  notes?: string;
}

export interface LeadDispute {
  id: string;
  leadId: string;
  leadName?: string;
  leadPhoneMasked?: string;
  vertical?: 'real-estate' | 'ivf' | 'healthcare' | 'other';
  partnerId?: string;
  partnerName?: string;
  raisedBy: string;
  raisedByRole: 'partner' | 'client' | 'sales' | 'admin';
  reason: DisputeReason;
  description: string;
  status: DisputeStatus;
  assignedTo?: string;
  resolution?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  history?: DisputeHistoryItem[];
  createdAt: string;
  updatedAt: string;
}

export const DISPUTE_REASONS: { value: DisputeReason; label: string; description: string }[] = [
  { value: 'duplicate_lead', label: 'Duplicate Lead', description: 'Lead was already received or exists in our pipeline' },
  { value: 'invalid_contact', label: 'Invalid Contact Information', description: 'Phone number unreachable or email bouncing' },
  { value: 'wrong_assignment', label: 'Wrong Assignment', description: 'Assigned to incorrect provider or specialty' },
  { value: 'poor_qualification', label: 'Poor Qualification', description: 'Lead requirements do not match stated minimum criteria' },
  { value: 'already_contacted', label: 'Already Contacted', description: 'Prospect was contacted through another channel recently' },
  { value: 'not_interested', label: 'Not Interested', description: 'Lead explicitly stated they did not request this service' },
  { value: 'property_unavailable', label: 'Property / Unit Unavailable', description: 'Requested property is no longer active' },
  { value: 'provider_unavailable', label: 'Provider Service Unavailable', description: 'Clinic or provider does not offer requested treatment' },
  { value: 'other', label: 'Other Operational Issue', description: 'Other non-standard dispute reason' },
];
