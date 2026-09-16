export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  website?: string;
  monthlyAdSpend?: string;
  primaryGoal?: string;
  notes?: string;
  date: string;
  timeSlot: string;
  timezone: string;
  status: 'upcoming' | 'completed' | 'rescheduled' | 'no-show' | 'cancelled';
  assignedTo?: string;
  createdAt: string;
}

export interface GrowthAuditSubmission {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  monthlySpend: string;
  currentChannels: string[];
  primaryGoal: string;
  overallScore: number; // 0 - 100
  pillars: {
    acquisitionScore: number;
    creativeScore: number;
    croScore: number;
    leadQualityScore: number;
    analyticsScore: number;
    automationScore: number;
  };
  recommendations: string[];
  createdAt: string;
}
