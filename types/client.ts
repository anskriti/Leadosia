import { IndustryType } from './lead';

export interface ClientTargetCriteria {
  minBudget?: number;
  maxBudget?: number;
  targetLocations: string[];
  propertyTypes?: string[];
  healthcareSpecialties?: string[];
  targetIndustries?: string[];
  preferredLeadTypes: string[];
}

export interface Client {
  id: string;
  companyName: string;
  industry: IndustryType;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  status: 'active' | 'paused' | 'onboarding';
  monthlyCapacity: number;
  leadsDeliveredCount: number;
  leadsConvertedCount: number;
  pricingModel: 'pay_per_lead' | 'retainer' | 'performance_hybrid';
  pricePerLead?: number;
  targetCriteria: ClientTargetCriteria;
  partnerId?: string; // Optional bridge reference to Partner record
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

