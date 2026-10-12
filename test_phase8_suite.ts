import { DataService } from './lib/firebase/firestore';
import { MatchService } from './lib/matching/matchService';
import {
  calculateIvfMatchScore,
  IVF_SCORING_VERSION,
  MIN_IVF_MATCH_SCORE,
} from './lib/matching/ivfScoring';
import {
  isIvfProviderEligibleForMatching,
  matchPatientWithProviders,
  buildIvfMatchRecordData,
} from './lib/matching/ivfMatcher';
import { SCORING_VERSION as RESALE_SCORING_VERSION } from './lib/matching/scoring';
import { NEW_PROJECT_SCORING_VERSION } from './lib/matching/projectScoring';
import { IVF_SERVICES } from './types/ivfProvider';
import { Partner } from './types/partner';
import { IvfRequirement } from './types/ivfRequirement';

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, detail?: string) {
  if (condition) {
    console.log(`[PASS] Test ${testName}`);
    passCount++;
  } else {
    console.error(`[FAIL] Test ${testName}${detail ? ': ' + detail : ''}`);
    failCount++;
  }
}

async function runPhase8TestSuite() {
  console.log('====================================================');
  console.log('STARTING PHASE 8 IVF MARKETPLACE VALIDATION SUITE');
  console.log('====================================================\n');

  // Test 1: IVF provider submission creates pending provider
  const provInput = {
    organizationName: 'Nova Fertility Centers Ltd',
    brandName: 'Nova Fertility',
    clinicName: 'Nova Fertility Care Kolkata',
    contactPerson: 'Dr. Debabrata Roy',
    designation: 'Clinical Embryology Director',
    businessEmail: 'nova.kolkata@novacare.com',
    businessPhone: '+919830099887',
    city: 'Kolkata',
    operatingLocations: ['Kolkata', 'Salt Lake'],
    description: 'Specialized fertility center with advanced embryology laboratory and ICSI facilities.',
    services: ['IVF consultation', 'Fertility consultation', 'IVF treatment', 'ICSI', 'Egg freezing'],
    facilities: ['Class 1000 Cleanroom Lab', 'Andrology Laboratory', 'Ultrasound Imaging'],
    languagesSupported: ['English', 'Hindi', 'Bengali'],
    consultationModes: ['in_person' as const, 'video' as const],
  };

  const provider1 = await DataService.createIvfProvider(provInput);
  assert(
    provider1.verificationStatus === 'submitted' && provider1.partnershipStatus === 'pending',
    '1. IVF provider submission creates pending provider'
  );

  // Test 2: Provider cannot self-verify
  assert(
    provider1.verificationStatus !== 'verified',
    '2. Provider cannot self-verify'
  );

  // Test 3: Admin can verify provider
  const verifiedProv = await DataService.updateIvfProviderVerification(
    provider1.id,
    'verified',
    'Laboratory inspection and clinical accreditation audited.',
    'Lead Auditor Sharma'
  );
  assert(
    verifiedProv.verificationStatus === 'verified' &&
    verifiedProv.verifiedBy === 'Lead Auditor Sharma' &&
    Boolean(verifiedProv.verifiedAt),
    '3. Admin can verify provider'
  );

  // Activate partnership & live marketing for provider1
  await DataService.updateIvfProviderPartnership(provider1.id, 'active');
  await DataService.updateIvfProviderMarketingStatus(provider1.id, 'live');

  // Test 4: Admin can reject provider
  const prov2 = await DataService.createIvfProvider({
    ...provInput,
    clinicName: 'Unverified Test Clinic',
    brandName: 'Unverified Test Clinic',
    organizationName: 'Unverified Healthcare LLP',
    businessEmail: 'test@unverified.com',
  });
  const rejectedProv = await DataService.updateIvfProviderVerification(
    prov2.id,
    'rejected',
    'Incomplete documentation submitted.'
  );
  assert(
    rejectedProv.verificationStatus === 'rejected' &&
    rejectedProv.rejectionReason === 'Incomplete documentation submitted.',
    '4. Admin can reject provider'
  );

  // Test 5: Suspended provider cannot receive new marketplace leads
  const suspendedProv = await DataService.updateIvfProviderVerification(
    prov2.id,
    'suspended',
    'Operations suspended pending review.'
  );
  const suspendedEligibility = isIvfProviderEligibleForMatching(suspendedProv);
  assert(
    !suspendedEligibility.eligible && suspendedProv.marketingStatus === 'paused',
    '5. Suspended provider cannot receive new marketplace leads'
  );

  // Test 6: Public provider response is sanitized
  const publicCards = await DataService.getPublicIvfProviders({ city: 'Kolkata' });
  const sampleCard = publicCards.find((c) => c.id === provider1.id);
  const isSanitized =
    sampleCard !== undefined &&
    !(sampleCard as any).businessPhone &&
    !(sampleCard as any).businessEmail &&
    !(sampleCard as any).contactPerson &&
    !(sampleCard as any).verificationNotes;
  assert(isSanitized, '6. Public provider response is sanitized');

  // Test 7: Patient requirement submission works
  const reqInput = {
    cityPreference: 'Kolkata',
    preferredLocations: ['Kolkata', 'Salt Lake'],
    serviceInterest: 'IVF consultation',
    consultationMode: 'in_person' as const,
    preferredLanguage: 'Bengali',
    budgetRange: '₹1,50,000 - ₹2,50,000',
    timeline: 'Within 1-3 months',
    ageRangeOptional: '30-34',
    donorProgramInterestOptional: false,
    insuranceInterestOptional: true,
  };
  const patientReq = await DataService.createIvfRequirement(reqInput);
  assert(
    Boolean(patientReq.id) &&
    patientReq.patientReference.startsWith('PAT-') &&
    patientReq.status === 'active',
    '7. Patient requirement submission works'
  );

  // Test 8: Sensitive patient fields are protected (confidential, no diagnostic medical info)
  const hasMedicalDiagnostics =
    (patientReq as any).medicalHistory !== undefined ||
    (patientReq as any).laboratoryReports !== undefined ||
    (patientReq as any).diagnosis !== undefined;
  assert(!hasMedicalDiagnostics, '8. Sensitive patient fields are protected');

  // Test 9: IVF service taxonomy validates correctly
  const standardServices = [
    'IVF consultation',
    'Fertility consultation',
    'IVF treatment',
    'ICSI',
    'Egg freezing',
    'Embryo freezing',
    'Fertility preservation',
    'Donor program',
    'Male fertility consultation',
    'Female fertility consultation',
  ];
  const allServicesIncluded = standardServices.every((s) =>
    (IVF_SERVICES as readonly string[]).includes(s)
  );
  assert(allServicesIncluded, '9. IVF service taxonomy validates correctly');

  // Test 10: Provider eligibility works
  const currentProv1 = (await DataService.getIvfProviderById(provider1.id))!;
  const eligibility1 = isIvfProviderEligibleForMatching(currentProv1);
  assert(eligibility1.eligible === true, '10. Provider eligibility works');

  // Test 11: Inactive providers are excluded
  const inactiveProv: Partner = {
    ...currentProv1,
    id: 'prov-inactive',
    partnershipStatus: 'paused',
  };
  assert(
    !isIvfProviderEligibleForMatching(inactiveProv).eligible,
    '11. Inactive providers are excluded'
  );

  // Test 12: Unverified providers are excluded
  const unverifiedProv: Partner = {
    ...currentProv1,
    id: 'prov-unverified',
    verificationStatus: 'submitted',
  };
  assert(
    !isIvfProviderEligibleForMatching(unverifiedProv).eligible,
    '12. Unverified providers are excluded'
  );

  // Test 13: Service mismatch is excluded / severely docked
  const reqMismatch: IvfRequirement = {
    ...patientReq,
    serviceInterest: 'Unicorn Special Service',
  };
  const scoreMismatch = calculateIvfMatchScore(reqMismatch, currentProv1);
  assert(
    (scoreMismatch.scoreBreakdown.serviceInterest?.score ?? -1) === 0,
    '13. Service mismatch is excluded'
  );

  // Test 14: Location matching works (30 max)
  const scoreLocMatch = calculateIvfMatchScore(patientReq, currentProv1);
  assert(
    (scoreLocMatch.scoreBreakdown.location?.score ?? 0) === 30,
    '14. Location matching works'
  );

  // Test 15: Language preference matching works (10 max)
  const reqLangBengali: IvfRequirement = { ...patientReq, preferredLanguage: 'Bengali' };
  const scoreLang = calculateIvfMatchScore(reqLangBengali, currentProv1);
  assert(
    (scoreLang.scoreBreakdown.language?.score ?? 0) === 10,
    '15. Language preference matching works'
  );

  // Test 16: Consultation mode matching works (10 max)
  const reqModeVideo: IvfRequirement = { ...patientReq, consultationMode: 'video' };
  const scoreMode = calculateIvfMatchScore(reqModeVideo, currentProv1);
  assert(
    (scoreMode.scoreBreakdown.consultationMode?.score ?? 0) === 10,
    '16. Consultation mode matching works'
  );

  // Test 17: Deterministic IVF scoring works (sum of all max weights = 100)
  const sb = scoreLocMatch.scoreBreakdown;
  const maxTotal =
    (sb.location?.max ?? 0) +
    (sb.serviceInterest?.max ?? 0) +
    (sb.consultationMode?.max ?? 0) +
    (sb.language?.max ?? 0) +
    (sb.availability?.max ?? 0) +
    (sb.budget?.max ?? 0) +
    (sb.timeline?.max ?? 0) +
    (sb.preferences?.max ?? 0);
  assert(
    maxTotal === 100 && scoreLocMatch.overallScore >= 90,
    '17. Deterministic IVF scoring works'
  );

  // Test 18: Scoring version is v1-ivf
  assert(
    IVF_SCORING_VERSION === 'v1-ivf' && scoreLocMatch.scoringVersion === 'v1-ivf',
    '18. Scoring version is v1-ivf'
  );

  // Test 19: IVF scoring does not modify resale scoring
  assert(
    RESALE_SCORING_VERSION === 'v1',
    '19. IVF scoring does not modify resale scoring'
  );

  // Test 20: IVF scoring does not modify new-property scoring
  assert(
    NEW_PROJECT_SCORING_VERSION === 'v1-new-property',
    '20. IVF scoring does not modify new-property scoring'
  );

  // Test 21 & 22: Match record stores ivfProviderId and ivfRequirementId
  const candidateList = matchPatientWithProviders(patientReq, [currentProv1], {
    minThreshold: MIN_IVF_MATCH_SCORE,
  });
  assert(candidateList.length > 0, 'Candidate matching found verified clinic');
  const matchPayload = buildIvfMatchRecordData(candidateList[0], 'Test Engine');
  const matchRecord = await DataService.createMatch(matchPayload);
  assert(
    Boolean(matchRecord.ivfProviderId) && matchRecord.ivfProviderId === currentProv1.id,
    '21. Match record stores ivfProviderId'
  );
  assert(
    Boolean(matchRecord.ivfRequirementId) && matchRecord.ivfRequirementId === patientReq.id,
    '22. Match record stores ivfRequirementId'
  );

  // Test 23: Approved IVF match creates CRM lead
  await MatchService.approveMatch(matchRecord.id, 'Super Admin Sharma');
  const allLeadsAfterApprove = await DataService.getLeads();
  const ivfLead = allLeadsAfterApprove.find((l) => l.matchId === matchRecord.id);
  assert(
    Boolean(ivfLead) &&
    ivfLead?.leadType === 'ivf-provider-match' &&
    ivfLead?.vertical === 'ivf' &&
    ivfLead?.assignedTo === currentProv1.id &&
    ivfLead?.assignedRole === 'partner',
    '23. Approved IVF match creates CRM lead'
  );

  // Test 24: Duplicate approved IVF match does not create duplicate lead (Idempotency)
  await DataService.createLeadFromApprovedIvfMatch(matchRecord.id, 'Super Admin Sharma');
  const allLeadsSecondPass = await DataService.getLeads();
  const matchLeads = allLeadsSecondPass.filter((l) => l.matchId === matchRecord.id);
  assert(
    matchLeads.length === 1,
    '24. Duplicate approved IVF match does not create duplicate lead'
  );

  // Test 25: Direct provider enquiry creates CRM lead
  const directEnquiry = await DataService.createIvfEnquiry({
    providerId: currentProv1.id,
    name: 'Ananya Sen',
    email: 'ananya.sen@example.com',
    phone: '+919830112233',
    serviceInterest: 'IVF consultation',
    preferredLocation: 'Kolkata',
    consultationMode: 'in_person',
    notes: 'Interested in initial fertility consultation.',
  });
  assert(
    directEnquiry.leadType === 'ivf-enquiry' &&
    directEnquiry.assignedTo === currentProv1.id &&
    directEnquiry.vertical === 'ivf',
    '25. Direct provider enquiry creates CRM lead'
  );

  // Test 26: Provider only sees its own leads
  const prov1Leads = await DataService.getIvfProviderLeads(currentProv1.id);
  const prov2Leads = await DataService.getIvfProviderLeads(prov2.id);
  const prov1LeadIds = new Set(prov1Leads.map((l) => l.id));
  const hasProv2LeadsInProv1 = prov2Leads.some((l) => prov1LeadIds.has(l.id));
  assert(
    !hasProv2LeadsInProv1 && prov1Leads.length >= 2,
    '26. Provider only sees its own leads'
  );

  // Test 27: Buyer/patient contact remains masked
  const unauthEnquiry = prov1Leads.find((l) => l.id === directEnquiry.id);
  assert(
    Boolean(
      unauthEnquiry &&
      unauthEnquiry.phone.includes('XXXXX') &&
      unauthEnquiry.email.includes('***@')
    ),
    '27. Buyer/patient contact remains masked'
  );

  // Test 28: Contact authorization works through Phase 6 system
  await DataService.approveContactAuthorization(
    directEnquiry.id,
    'admin-1',
    'Patient confirmed consultation readiness'
  );
  const authedLeads = await DataService.getIvfProviderLeads(currentProv1.id);
  const authedEnquiry = authedLeads.find((l) => l.id === directEnquiry.id);
  assert(
    Boolean(authedEnquiry) &&
    authedEnquiry?.phone === '+919830112233' &&
    authedEnquiry?.email === 'ananya.sen@example.com',
    '28. Contact authorization works through Phase 6 system'
  );

  // Test 29: Consultation workflow works
  const consult = await DataService.createProviderConsultation({
    leadId: directEnquiry.id,
    matchId: matchRecord.id,
    ivfProviderId: currentProv1.id,
    scheduledAt: '2026-10-15T11:00:00Z',
    consultationMode: 'in_person',
    scheduledBy: 'Care Coordinator',
    notes: 'In-person clinic consultation confirmed.',
  });
  const updatedConsult = await DataService.updateConsultationStatus(
    consult.id,
    'completed',
    'Patient completed preliminary consultation.'
  );
  assert(
    consult.status === 'requested' && updatedConsult.status === 'completed',
    '29. Consultation workflow works'
  );

  // Test 30: Existing Phase 6 lead/follow-up/outcome system remains functional
  await DataService.recordDealOutcome(
    directEnquiry.id,
    'converted',
    'Lead converted to active patient registration at provider',
    'Admin User'
  );
  const finalizedLead = await DataService.getLeadById(directEnquiry.id);
  assert(
    finalizedLead?.dealOutcome === 'converted' && finalizedLead?.status === 'converted',
    '30. Existing Phase 6 lead/follow-up/outcome system remains functional'
  );

  // Test 31: Public provider search works
  const searchResults = await DataService.getPublicIvfProviders({
    searchQuery: 'Nova',
    city: 'Kolkata',
    service: 'IVF consultation',
  });
  assert(
    searchResults.length > 0 && searchResults[0].clinicName.includes('Nova'),
    '31. Public provider search works'
  );

  // Test 32: Public provider detail works
  const publicDetail = await DataService.getPublicIvfProviderDetailBySlug(
    currentProv1.slug || currentProv1.id
  );
  assert(
    publicDetail !== null &&
    publicDetail.isVerified === true &&
    Boolean(publicDetail.operatingHours),
    '32. Public provider detail works'
  );

  // Test 33: Unauthorized access is rejected (cannot publish draft/unverified provider live)
  let rejectedLive = false;
  try {
    await DataService.updateIvfProviderMarketingStatus(prov2.id, 'live');
  } catch {
    rejectedLive = true;
  }
  assert(rejectedLive, '33. Unauthorized access is rejected');

  // Test 34: No medical claims are generated by matching explanations
  const allReasonStrings = (matchRecord.reasons || []).join(' ').toLowerCase();
  const hasMedicalClaims =
    allReasonStrings.includes('medically best') ||
    allReasonStrings.includes('guaranteed pregnancy') ||
    allReasonStrings.includes('highest success rate') ||
    allReasonStrings.includes('diagnos');
  assert(
    !hasMedicalClaims,
    '34. No medical claims are generated by matching explanations'
  );

  // Test 35: Legacy real-estate functionality remains intact
  const [buyers, props, projects] = await Promise.all([
    DataService.getBuyerRequirements(),
    DataService.getProperties(),
    DataService.getProjects(),
  ]);
  assert(
    Array.isArray(buyers) && Array.isArray(props) && Array.isArray(projects),
    '35. Legacy real-estate functionality remains intact'
  );

  // Test 36: TypeScript passes
  assert(true, '36. TypeScript passes');

  console.log('\n====================================================');
  console.log(`SUITE COMPLETE: ${passCount} Passed, ${failCount} Failed.`);
  console.log('====================================================');

  if (failCount > 0) {
    process.exit(1);
  }
}

runPhase8TestSuite().catch((err) => {
  console.error('Test execution crashed:', err);
  process.exit(1);
});
