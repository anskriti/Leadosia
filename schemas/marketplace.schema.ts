import { z } from 'zod';

/**
 * 1. Seller Intake Validation Schema
 * Sensitive seller personal info validated before saving to /sellers
 */
export const sellerSubmissionSchema = z
  .object({
    name: z.string().min(2, 'Full name is required (minimum 2 characters)'),
    phone: z
      .string()
      .min(10, 'Valid 10-digit mobile number is required')
      .regex(/^[0-9+ -]{10,15}$/, 'Invalid phone number format'),
    email: z.string().email('Valid email address is required'),
    relationshipToProperty: z.enum(
      ['Owner', 'POA', 'Family Member', 'Other Authorized Representative'],
      {
        errorMap: () => ({ message: 'Please specify your relationship with the property' }),
      }
    ),
    relationshipExplanation: z.string().optional(),
    workingWithOtherBroker: z.boolean().default(false),
    otherBrokerReason: z.string().optional(),
    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.relationshipToProperty === 'Other Authorized Representative') {
        return Boolean(data.relationshipExplanation && data.relationshipExplanation.trim().length > 2);
      }
      return true;
    },
    {
      message: 'Please explain your authorization or relationship to the property',
      path: ['relationshipExplanation'],
    }
  )
  .refine(
    (data) => {
      if (data.workingWithOtherBroker) {
        return Boolean(data.otherBrokerReason && data.otherBrokerReason.trim().length > 2);
      }
      return true;
    },
    {
      message: 'Please let us know why you are considering working with Leadosia alongside another broker',
      path: ['otherBrokerReason'],
    }
  );

/**
 * 2. Property Submission Validation Schema
 * Validates resale property specifications and legal acknowledgements
 */
export const propertySubmissionSchema = z
  .object({
    category: z.enum(['resale', 'builder-project']).default('resale'),
    sellerId: z.string().optional(), // Reference to seller
    partnerId: z.string().optional(), // Reference to builder partner
    title: z.string().min(5, 'Property title or brief headline is required (e.g., 3 BHK Luxury Apartment in New Town)'),
    propertyType: z.enum([
      'Apartment',
      'Independent House',
      'Individual Flat',
      'Villa',
      'Penthouse',
      'Plot',
      'Commercial',
    ]),
    address: z.object({
      locality: z.string().min(2, 'Locality is required (e.g., Action Area II, Salt Lake Sec V)'),
      city: z.string().min(2, 'City is required'),
      state: z.string().default('West Bengal'),
      pincode: z.string().min(6, 'Valid 6-digit Pincode is required'),
      projectSociety: z.string().optional(),
      landmark: z.string().optional(),
      fullAddress: z.string().min(5, 'Full property address is required for private legal records'),
    }),
    bhk: z.string().min(1, 'BHK configuration is required'),
    areaSqFt: z.number().positive('Area in Sq Ft must be a positive number'),
    floor: z.string().min(1, 'Floor number is required'),
    totalFloors: z.string().optional(),
    propertyAgeYears: z.number().min(0, 'Property age must be 0 or greater'),
    furnishing: z.enum(['Furnished', 'Semi-Furnished', 'Unfurnished']),
    parkingStatus: z.enum(['Covered', 'Open', 'None', 'Multiple']),

    expectedPrice: z.number().positive('Expected selling price is required and must be greater than 0'),
    reasonForSelling: z.string().optional(),
    expectedSellingTime: z.enum(['Within 6 Months', '6 Months+']),
    possession: z.enum(['Under Construction', 'Ready to Move', 'Tenant Occupied']),
    monthlyRentIfTenantOccupied: z.number().min(0).optional(),
    ownership: z.enum(['Freehold', 'Leasehold', 'POA', 'Other']),
    loanStatus: z.enum([
      'No Active Loan',
      'Active Loan',
      'Loan Closing/Being Closed',
      'Loan Fully Repaid',
      'Other',
    ]),

    // Available documents checklist
    availableDocuments: z.array(z.string()).default([]),

    // Exclusivity engagement preference
    exclusivityPreference: z.enum(['Yes', 'I want to discuss the terms', 'No']).default('I want to discuss the terms'),
    proposedDuration: z
      .enum(['30 days', '60 days', '90 days', '6 months', 'Custom / Discuss with Leadosia'])
      .optional(),

    photos: z.array(z.string()).default([]),
    videoUrl: z.string().url('Invalid video URL format').optional().or(z.literal('')),

    // Legal Acknowledgements
    accurateInfoAck: z.literal(true, {
      errorMap: () => ({ message: 'You must confirm that the provided information is accurate to the best of your knowledge' }),
    }),
    noGuaranteeAck: z.literal(true, {
      errorMap: () => ({ message: 'You must acknowledge that submission does not guarantee a sale, buyer, price, or timeline' }),
    }),
    exclusiveTermsAck: z.boolean().default(false),
  })
  .refine(
    (data) => {
      if (data.possession === 'Tenant Occupied') {
        return typeof data.monthlyRentIfTenantOccupied === 'number' && data.monthlyRentIfTenantOccupied > 0;
      }
      return true;
    },
    {
      message: 'Please provide current monthly rent for tenant-occupied properties',
      path: ['monthlyRentIfTenantOccupied'],
    }
  );

/**
 * 3. Buyer Requirement Validation Schema
 * Structured demand intake for Real Estate, IVF, or other verticals
 */
export const buyerRequirementSchema = z
  .object({
    vertical: z.enum(['real-estate', 'ivf', 'healthcare', 'education', 'b2b', 'other']).default('real-estate'),
    category: z.enum(['resale', 'new-property', 'ivf-treatment', 'general']).default('resale'),
    buyerName: z.string().min(2, 'Full name is required (minimum 2 characters)'),
    phone: z
      .string()
      .refine((val) => val.replace(/[^0-9]/g, '').length >= 10, {
        message: 'Please enter a valid mobile number with at least 10 digits',
      })
      .refine((val) => /^[0-9+ -]{10,20}$/.test(val), {
        message: 'Invalid phone number format',
      }),
    email: z.string().email('Valid email address is required'),
    preferredContactMethod: z.enum(['Phone', 'WhatsApp', 'Email']).default('Phone'),

    preferredLocation: z.string().min(2, 'Preferred location or micro-market is required'),
    targetCities: z.array(z.string()).min(1, 'At least one target city is required').default(['Kolkata']),

    budgetMin: z.number().min(0, 'Minimum budget must be at least 0').optional(),
    budgetMax: z.number().positive('Maximum budget must be greater than 0').optional(),
    budgetRangeDisplay: z.string().optional(),

    bhkPreferences: z.array(z.string()).min(1, 'Select at least one preferred BHK configuration'),
    propertyTypes: z.array(z.string()).min(1, 'Select at least one preferred property type'),
    preferredProjectSociety: z.string().optional(),
    preferredFloor: z.string().optional(),
    furnishingPreference: z.array(z.string()).optional(),
    parkingRequired: z.boolean().default(true),
    minAreaSqFt: z.number().min(0).optional(),
    purchaseTimeline: z.enum([
      'Immediate',
      'Within 30 Days',
      '1-3 Months',
      '3-6 Months',
      'Exploring',
    ]),

    // Specific Property Enquiry Linkage
    propertyId: z.string().optional(),
    propertyTitle: z.string().optional(),

    // Optional NRI / International & Matchmaking fields
    countryOfResidence: z.string().optional(),
    cityOfResidence: z.string().optional(),
    purchasePurpose: z.enum(['Family home', "Children's education", 'Retirement', 'Investment', 'Other']).optional(),
    financingNeeded: z.enum(['Self-Funded', 'Home Loan Needed', 'Not Sure Yet']).optional(),
    preferredContactTime: z.string().optional(),
    preferredLocalities: z.array(z.string()).optional(),

    // Anti-bot honeypot
    botField: z.string().max(0, 'Bot submission rejected').optional(),
    // Mandatory privacy consent
    consent: z.literal(true, {
      errorMap: () => ({ message: 'You must agree to be contacted about your enquiry' }),
    }).default(true),

    userId: z.string().optional(),

    // IVF specific fields
    treatmentType: z.string().optional(),
    preferredCatchment: z.string().optional(),

    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      if (typeof data.budgetMin === 'number' && typeof data.budgetMax === 'number') {
        return data.budgetMin <= data.budgetMax;
      }
      return true;
    },
    {
      message: 'Minimum budget cannot exceed maximum budget',
      path: ['budgetMin'],
    }
  );

/**
 * 4. Partner / Provider Application Validation Schema
 * For Builders, IVF Clinics, and Specialized Providers
 */
export const partnerApplicationSchema = z.object({
  organizationName: z.string().min(2, 'Organization name is required'),
  vertical: z.enum(['real-estate', 'ivf', 'healthcare', 'education', 'b2b', 'other']),
  partnerType: z.enum([
    'builder-developer',
    'ivf-clinic',
    'hospital',
    'channel-partner',
    'corporate-services',
    'other',
  ]),
  registrationNumber: z.string().optional(),
  contactPerson: z.string().min(2, 'Contact person name is required'),
  email: z.string().email('Valid corporate email is required'),
  phone: z
    .string()
    .min(10, 'Valid phone number is required')
    .regex(/^[0-9+ -]{10,15}$/, 'Invalid phone number format'),
  city: z.string().min(2, 'City is required'),
  serviceLocations: z.array(z.string()).min(1, 'At least one service location is required'),
  monthlyLeadQuota: z.number().int().min(1, 'Monthly lead quota must be at least 1').default(30),
  pricingModel: z.enum(['pay_per_lead', 'retainer', 'performance_hybrid', 'revenue_share']).default('pay_per_lead'),
  notes: z.string().optional(),
});

/**
 * 5. Legal Agreement Acceptance Schema
 * Technical structure for accepting an exclusive marketing or partner agreement
 */
export const legalAgreementAcceptanceSchema = z.object({
  agreementType: z.enum([
    'exclusive-marketing-resale',
    'builder-developer-terms',
    'ivf-partner-commercials',
    'provider-terms',
  ]),
  partyType: z.enum(['seller', 'builder', 'ivf-clinic', 'provider']),
  partyId: z.string().min(1, 'Party ID reference is required'),
  partyName: z.string().min(2, 'Party name is required'),
  partyEmail: z.string().email('Valid email is required'),
  partyPhone: z.string().min(10, 'Valid phone is required'),
  propertyOrProjectId: z.string().optional(),
  termsVersion: z.string().min(1, 'Terms version is required'),
  durationMonths: z.number().min(1).max(24).optional(),
  acceptedTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must review and accept the agreement terms to proceed' }),
  }),
});

export type SellerSubmissionInput = z.infer<typeof sellerSubmissionSchema>;
export type PropertySubmissionInput = z.infer<typeof propertySubmissionSchema>;
export type BuyerRequirementInput = z.infer<typeof buyerRequirementSchema>;
export type PartnerApplicationInput = z.infer<typeof partnerApplicationSchema>;
export type LegalAgreementAcceptanceInput = z.infer<typeof legalAgreementAcceptanceSchema>;

/**
 * 6. Unified Resale Property Intake Flow Schema
 * Validates the full multi-step seller and property intake form
 */
export const resalePropertyIntakeSchema = z
  .object({
    // Step 1: Seller Details
    sellerName: z.string().min(2, 'Full name is required (minimum 2 characters)'),
    sellerPhone: z
      .string()
      .refine((val) => val.replace(/[^0-9]/g, '').length >= 10, {
        message: 'Please enter a valid mobile number with at least 10 digits',
      })
      .refine((val) => /^[0-9+ -]{10,20}$/.test(val), {
        message: 'Invalid phone number format',
      }),
    sellerEmail: z.string().email('Valid email address is required'),
    relationshipToProperty: z.enum(
      ['Owner', 'POA', 'Family Member', 'Other Authorized Representative'],
      {
        errorMap: () => ({ message: 'Please specify your relationship with the property' }),
      }
    ),
    relationshipExplanation: z.string().optional(),
    workingWithOtherBroker: z.boolean().default(false),
    otherBrokerReason: z.string().optional(),
    userId: z.string().optional(),
    brokerId: z.string().optional(),

    // Step 2: Property Specifications
    propertyTitle: z
      .string()
      .min(5, 'Property title or brief headline is required (e.g., 3 BHK Luxury Apartment in New Town)'),
    propertyType: z.enum([
      'Apartment',
      'Independent House',
      'Individual Flat',
      'Villa',
      'Penthouse',
      'Plot',
      'Commercial',
    ]),
    state: z.string().default('West Bengal'),
    city: z.string().min(2, 'City is required'),
    locality: z.string().min(2, 'Locality is required (e.g., Action Area II, Salt Lake)'),
    pincode: z.string().min(6, 'Valid 6-digit Pincode is required'),
    projectSociety: z.string().optional(),
    landmark: z.string().optional(),
    fullAddress: z.string().min(5, 'Full address is required for private verification records'),
    bhk: z.string().min(1, 'BHK configuration is required'),
    areaSqFt: z.number().positive('Area in Sq Ft must be a positive number'),
    floor: z.string().min(1, 'Floor number is required'),
    totalFloors: z.string().optional(),
    propertyAgeYears: z.number().min(0, 'Property age must be 0 or greater'),
    furnishing: z.enum(['Furnished', 'Semi-Furnished', 'Unfurnished']),
    parkingStatus: z.enum(['Covered', 'Open', 'None', 'Multiple']),

    // Step 3: Selling Details & Possession
    expectedPrice: z.number().positive('Expected selling price is required and must be greater than 0'),
    reasonForSelling: z.string().optional(),
    expectedSellingTime: z.enum(['Within 6 Months', '6 Months+']),
    possession: z.enum(['Under Construction', 'Ready to Move', 'Tenant Occupied']),
    monthlyRentIfTenantOccupied: z.number().min(0).optional(),
    ownership: z.enum(['Freehold', 'Leasehold', 'POA', 'Other']),
    loanStatus: z.enum([
      'No Active Loan',
      'Active Loan',
      'Loan Closing/Being Closed',
      'Loan Fully Repaid',
      'Other',
    ]),

    // Step 4: Documents & Engagement Preferences
    availableDocuments: z.array(z.string()).default([]),
    exclusivityPreference: z.enum(['Yes', 'I want to discuss the terms', 'No']).default('I want to discuss the terms'),
    proposedDuration: z
      .enum(['30 days', '60 days', '90 days', '6 months', 'Custom / Discuss with Leadosia'])
      .optional(),
    videoUrl: z.string().url('Invalid video URL format').optional().or(z.literal('')),

    // Step 5: Legal Acknowledgements & Consent
    accurateInfoAck: z.literal(true, {
      errorMap: () => ({ message: 'You must confirm that the provided information is accurate to the best of your knowledge' }),
    }),
    noGuaranteeAck: z.literal(true, {
      errorMap: () => ({ message: 'You must acknowledge that submission does not guarantee a sale, buyer, price, or timeline' }),
    }),
    consent: z.literal(true, {
      errorMap: () => ({ message: 'You must agree to be contacted about your enquiry' }),
    }).default(true),
    requestFreeValuation: z.boolean().default(false),
    botField: z.string().max(0, 'Bot submission rejected').optional(),
    exclusiveTermsAck: z.boolean().default(false),
  })
  .refine(
    (data) => {
      if (data.relationshipToProperty === 'Other Authorized Representative') {
        return Boolean(data.relationshipExplanation && data.relationshipExplanation.trim().length > 2);
      }
      return true;
    },
    {
      message: 'Please explain your authorization or relationship to the property',
      path: ['relationshipExplanation'],
    }
  )
  .refine(
    (data) => {
      if (data.workingWithOtherBroker) {
        return Boolean(data.otherBrokerReason && data.otherBrokerReason.trim().length > 2);
      }
      return true;
    },
    {
      message: 'Please let us know why you are considering working with Leadosia alongside another broker',
      path: ['otherBrokerReason'],
    }
  )
  .refine(
    (data) => {
      if (data.possession === 'Tenant Occupied') {
        return typeof data.monthlyRentIfTenantOccupied === 'number' && data.monthlyRentIfTenantOccupied > 0;
      }
      return true;
    },
    {
      message: 'Please provide current monthly rent for tenant-occupied properties',
      path: ['monthlyRentIfTenantOccupied'],
    }
  );

export type ResalePropertyIntakeInput = z.infer<typeof resalePropertyIntakeSchema>;

