import { z } from 'zod';

export const generalLeadSchema = z.object({
  name: z.string().min(2, 'Name is required (minimum 2 characters)'),
  email: z.string().email('Please enter a valid business or personal email address'),
  phone: z.string().min(10, 'Please enter a valid phone number (at least 10 digits)'),
  company: z.string().optional(),
  industry: z.enum(['real-estate', 'healthcare', 'b2b', 'other']),
  location: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().optional(),
  // Real estate custom fields
  bhk: z.string().optional(),
  propertyType: z.string().optional(),
  purpose: z.string().optional(),
  // Healthcare custom fields
  serviceRequired: z.string().optional(),
  preferredDate: z.string().optional(),
  urgency: z.string().optional(),
  // B2B custom fields
  companySize: z.string().optional(),
  jobTitle: z.string().optional(),
});

export const businessEnquirySchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  contactName: z.string().min(2, 'Contact person name is required'),
  email: z.string().email('Valid corporate email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  industry: z.enum(['real-estate', 'healthcare', 'b2b', 'other']),
  location: z.string().min(2, 'Target geography is required'),
  targetAudience: z.string().optional(),
  expectedLeadVolume: z.string().min(1, 'Expected lead volume is required'),
  monthlyBudget: z.string().min(1, 'Monthly budget range is required'),
  servicesInterested: z.array(z.string()).min(1, 'Please select at least one service'),
  notes: z.string().optional(),
});

import { isTimeSlotPassed, DEFAULT_APPOINTMENT_TIMEZONE } from '@/lib/utils/appointmentValidation';

export const appointmentSchema = z
  .object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().min(10, 'Valid phone number is required'),
    company: z.string().optional(),
    website: z.string().optional(),
    monthlyAdSpend: z.string().min(1, 'Current monthly ad spend is required'),
    primaryGoal: z.string().min(1, 'Please select your primary growth objective'),
    date: z.string().min(1, 'Please select a date'),
    timeSlot: z.string().min(1, 'Please select a time slot'),
    timezone: z.string().default(DEFAULT_APPOINTMENT_TIMEZONE),
    notes: z.string().optional(),
  })
  .refine((data) => !isTimeSlotPassed(data.date, data.timeSlot), {
    message: 'This time slot has already passed. Please choose a future time.',
    path: ['timeSlot'],
  });

export const growthAuditSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  contactName: z.string().min(2, 'Your name is required'),
  email: z.string().email('Work email is required'),
  phone: z.string().min(10, 'Phone number is required'),
  website: z.string().url('Please enter a valid website URL (https://...)').or(z.string().min(3)),
  industry: z.string().min(1, 'Please select your industry'),
  monthlySpend: z.string().min(1, 'Monthly marketing budget is required'),
  currentChannels: z.array(z.string()).min(1, 'Select at least one active channel'),
  primaryGoal: z.string().min(1, 'Primary goal is required'),
  conversionChallenge: z.string().optional(),
  crmSystem: z.string().optional(),
});

export const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const publicFeedbackSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email address').optional().or(z.literal('')),
  company: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
  message: z.string().min(5, 'Message must be at least 5 characters'),
  category: z.enum(['general', 'service', 'testimonial', 'suggestion']).default('general'),
});

export type GeneralLeadFormData = z.infer<typeof generalLeadSchema>;
export type BusinessEnquiryFormData = z.infer<typeof businessEnquirySchema>;
export type AppointmentFormData = z.infer<typeof appointmentSchema>;
export type GrowthAuditFormData = z.infer<typeof growthAuditSchema>;
export type NewsletterFormData = z.infer<typeof newsletterSchema>;
export type PublicFeedbackFormData = z.infer<typeof publicFeedbackSchema>;
