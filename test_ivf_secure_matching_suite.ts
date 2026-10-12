import fs from 'fs';
import path from 'path';
import { DataService } from './lib/firebase/firestore';
import { MatchService } from './lib/matching/matchService';
import {
  calculateIvfMatchScore,
  IVF_SCORING_VERSION,
  MIN_IVF_MATCH_SCORE,
  IVF_MATCH_WEIGHTS,
} from './lib/matching/ivfScoring';
import {
  isIvfProviderEligibleForMatching,
  matchPatientWithProviders,
} from './lib/matching/ivfMatcher';
import { isInternalStaffRole, isAdminRole } from './types/auth';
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

async function runSecureIvfMatchingSuite() {
  console.log('====================================================');
  console.log('STARTING SECURE IVF MATCHING ARCHITECTURE TEST SUITE');
  console.log('====================================================\n');

  const rulesContent = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');
  const publicPageContent = fs.readFileSync(
    path.join(process.cwd(), 'app', 'ivf', 'find-provider', 'page.tsx'),
    'utf8'
  );
  const adminMatchesPageContent = fs.readFileSync(
    path.join(process.cwd(), 'app', 'admin', 'matches', 'page.tsx'),
    'utf8'
  );

  // A. Public unauthenticated user CAN create /ivfRequirements
  const uniqueSuffix = Date.now();
  const testPatientRef = `PAT-SEC-${uniqueSuffix}`;
  const createdReq = await DataService.createIvfRequirement({
    patientReference: testPatientRef,
    cityPreference: 'Kolkata',
    preferredLocations: ['Salt Lake', 'New Town'],
    serviceInterest: 'IVF (In Vitro Fertilization)',
    consultationMode: 'in_person',
    preferredLanguage: 'English',
    budgetRange: '₹1,50,000 - ₹2,50,000',
    timeline: 'Within 1-3 months',
  });

  const ruleAllowsPublicCreate =
    rulesContent.includes('match /ivfRequirements/{reqId}') &&
    rulesContent.includes('allow create: if true;');

  assert(
    Boolean(createdReq.id) &&
      createdReq.patientReference === testPatientRef &&
      ruleAllowsPublicCreate,
    'A. Public unauthenticated user CAN create /ivfRequirements',
    `Expected valid requirement doc and public create rule. Created ID: ${createdReq.id}`
  );

  // B. Public unauthenticated user CANNOT read /ivfRequirements
  const ruleRestrictsReqRead =
    rulesContent.includes('match /ivfRequirements/{reqId}') &&
    rulesContent.includes('allow read, update: if isInternalStaff();') &&
    !rulesContent.includes('match /ivfRequirements/{reqId} {\n      allow read: if true');

  assert(
    ruleRestrictsReqRead,
    'B. Public unauthenticated user CANNOT read /ivfRequirements',
    'Firestore rules must strictly require isInternalStaff() for reading IVF requirements'
  );

  // C. Public unauthenticated user CANNOT read /matches
  const ruleRestrictsMatchesRead =
    rulesContent.includes('match /matches/{matchId}') &&
    rulesContent.includes('allow read, write: if isInternalStaff();');

  assert(
    ruleRestrictsMatchesRead,
    'C. Public unauthenticated user CANNOT read /matches',
    'Firestore rules must strictly require isInternalStaff() for reading matches'
  );

  // D. Public unauthenticated user CANNOT create /matches
  const ruleRestrictsMatchesCreate =
    rulesContent.includes('match /matches/{matchId}') &&
    !rulesContent.includes('match /matches/{matchId} {\n      allow create: if true') &&
    rulesContent.includes('allow read, write: if isInternalStaff();');

  assert(
    ruleRestrictsMatchesCreate,
    'D. Public unauthenticated user CANNOT create /matches',
    'Firestore rules must strictly forbid unauthenticated match creation'
  );

  // E. Public IVF page DOES NOT invoke the matching engine
  const publicPageHasNoMatchingCall =
    !publicPageContent.includes('generateMatchesForIvf') &&
    !publicPageContent.includes('MatchService');

  const publicPageStopsAfterCreate =
    publicPageContent.includes('createIvfRequirement') &&
    publicPageContent.includes('setSubmittedReq(req)');

  assert(
    publicPageHasNoMatchingCall && publicPageStopsAfterCreate,
    'E. Public IVF page DOES NOT invoke the matching engine',
    'Public intake page must not call generateMatchesForIvf or import MatchService'
  );

  // Seed a verified active IVF clinic provider for testing
  const clinicId = `clinic-sec-${uniqueSuffix}`;
  const testClinic: Partner = {
    id: clinicId,
    organizationName: 'Advanced Reproductive Center Kolkata',
    brandName: 'Advanced Reproductive Care',
    clinicName: 'Advanced IVF Center Kolkata',
    companyName: 'Advanced Reproductive Healthcare Pvt Ltd',
    vertical: 'ivf',
    partnerType: 'ivf-clinic',
    contactPerson: 'Dr. Mukherjee',
    email: 'clinical@advrepro.com',
    phone: '+91 98300 44556',
    city: 'Kolkata',
    operatingLocations: ['Kolkata', 'Salt Lake', 'New Town'],
    serviceLocations: ['Kolkata', 'Salt Lake'],
    services: ['IVF', 'IVF (In Vitro Fertilization)', 'ICSI', 'IUI'],
    facilities: ['Cleanroom Lab', 'Andrology Suite'],
    languagesSupported: ['English', 'Hindi', 'Bengali'],
    consultationModes: ['in_person', 'video'],
    verificationStatus: 'verified',
    partnershipStatus: 'active',
    marketingStatus: 'live',
    status: 'active',
    commercialTermsStatus: 'agreed',
    monthlyLeadQuota: 30,
    leadsDeliveredCount: 0,
    leadsConvertedCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Save the test clinic provider
  const savedClinic = await DataService.createPartner(testClinic);

  // F. Authenticated internal staff CAN run matching
  const internalStaffRoles = ['superAdmin', 'admin', 'marketing', 'sales', 'seo', 'editor', 'analyst'];
  const allStaffValid = internalStaffRoles.every((role) => isInternalStaffRole(role));

  const matchGenResult = await MatchService.generateMatchesForIvf(
    createdReq.id,
    'Super Admin Sharma'
  );

  assert(
    allStaffValid &&
      matchGenResult.evaluatedCount >= 1 &&
      matchGenResult.createdCount >= 1,
    'F. Authenticated internal staff CAN run matching',
    `Expected at least 1 match created, got evaluated: ${matchGenResult.evaluatedCount}, created: ${matchGenResult.createdCount}`
  );

  // G. Non-internal authenticated users CANNOT run matching
  const nonInternalRoles = ['client', 'partner', 'public', 'unauthenticated', 'guest'];
  const allNonInternalBlocked = nonInternalRoles.every((role) => !isInternalStaffRole(role));

  // Check that admin matches page enforces isInternalStaffRole
  const adminPageEnforcesRole =
    adminMatchesPageContent.includes('isInternalStaffRole(adminUser.role)') &&
    adminMatchesPageContent.includes('handleRunIvfMatching');

  assert(
    allNonInternalBlocked && adminPageEnforcesRole,
    'G. Non-internal authenticated users CANNOT run matching',
    'Non-internal roles must not pass isInternalStaffRole check and must be blocked from running matching'
  );

  // H. Verified/active eligible IVF providers are considered
  const clinicEligibility = isIvfProviderEligibleForMatching(testClinic);
  const candidatesEvaluated = matchPatientWithProviders(createdReq, [testClinic], {
    minThreshold: MIN_IVF_MATCH_SCORE,
    includeBelowThreshold: false,
  });

  assert(
    clinicEligibility.eligible && candidatesEvaluated.length === 1,
    'H. Verified/active eligible IVF providers are considered',
    'Eligible clinic must be approved by isIvfProviderEligibleForMatching and evaluated by matchPatientWithProviders'
  );

  // I. Suspended/unverified providers are excluded
  const suspendedClinic: Partner = {
    ...testClinic,
    id: `suspended-${uniqueSuffix}`,
    verificationStatus: 'suspended',
  };
  const unverifiedClinic: Partner = {
    ...testClinic,
    id: `unverified-${uniqueSuffix}`,
    verificationStatus: 'submitted',
  };
  const pendingPartnerClinic: Partner = {
    ...testClinic,
    id: `pending-partner-${uniqueSuffix}`,
    partnershipStatus: 'pending',
  };
  const pausedMarketingClinic: Partner = {
    ...testClinic,
    id: `paused-marketing-${uniqueSuffix}`,
    marketingStatus: 'paused',
  };

  const suspendedElig = isIvfProviderEligibleForMatching(suspendedClinic);
  const unverifiedElig = isIvfProviderEligibleForMatching(unverifiedClinic);
  const pendingPartnerElig = isIvfProviderEligibleForMatching(pendingPartnerClinic);
  const pausedMarketingElig = isIvfProviderEligibleForMatching(pausedMarketingClinic);

  const excludedCandidates = matchPatientWithProviders(
    createdReq,
    [suspendedClinic, unverifiedClinic, pendingPartnerClinic, pausedMarketingClinic],
    {
      minThreshold: MIN_IVF_MATCH_SCORE,
      includeBelowThreshold: false,
    }
  );

  assert(
    !suspendedElig.eligible &&
      !unverifiedElig.eligible &&
      !pendingPartnerElig.eligible &&
      !pausedMarketingElig.eligible &&
      excludedCandidates.length === 0,
    'I. Suspended/unverified providers are excluded',
    'Ineligible providers must be rejected by eligibility guard and excluded from candidate list'
  );

  // J. v1-ivf scoring is preserved
  const scoreResult = calculateIvfMatchScore(createdReq, testClinic);
  const createdMatchRecord = matchGenResult.matches[0];

  assert(
    IVF_SCORING_VERSION === 'v1-ivf' &&
      scoreResult.scoringVersion === 'v1-ivf' &&
      createdMatchRecord?.scoringVersion === 'v1-ivf',
    'J. v1-ivf scoring is preserved',
    `Expected scoringVersion "v1-ivf", got ${createdMatchRecord?.scoringVersion}`
  );

  // K. Threshold >= 60 is preserved
  // Create an out-of-city, mismatched provider that scores below threshold
  const mismatchedClinic: Partner = {
    ...testClinic,
    id: `mismatch-${uniqueSuffix}`,
    city: 'Ahmedabad',
    operatingLocations: ['Ahmedabad'],
    serviceLocations: ['Ahmedabad'],
    services: ['Egg Freezing Only'],
    consultationModes: ['video'],
    languagesSupported: ['Gujarati'],
  };
  const lowScoreResult = calculateIvfMatchScore(createdReq, mismatchedClinic);
  const lowScoreCandidates = matchPatientWithProviders(createdReq, [mismatchedClinic], {
    minThreshold: MIN_IVF_MATCH_SCORE,
    includeBelowThreshold: false,
  });

  assert(
    MIN_IVF_MATCH_SCORE === 60 &&
      lowScoreResult.overallScore < 60 &&
      lowScoreCandidates.length === 0,
    'K. Threshold >= 60 is preserved',
    `Expected MIN_IVF_MATCH_SCORE == 60 and sub-60 candidates excluded. Score was ${lowScoreResult.overallScore}`
  );

  // L. MatchRecords are created with pending-review
  assert(
    createdMatchRecord?.status === 'pending-review',
    'L. MatchRecords are created with pending-review',
    `Expected status "pending-review", got "${createdMatchRecord?.status}"`
  );

  // M. Running matching twice does not create duplicates
  const secondRunResult = await MatchService.generateMatchesForIvf(
    createdReq.id,
    'Super Admin Sharma'
  );

  assert(
    secondRunResult.createdCount === 0 &&
      (secondRunResult.updatedCount === 1 || secondRunResult.matches.length >= 1),
    'M. Running matching twice does not create duplicates',
    `Expected createdCount == 0 on second run. Got createdCount: ${secondRunResult.createdCount}, updatedCount: ${secondRunResult.updatedCount}`
  );

  // N. Patient private data remains protected
  const matchExposesPhone = Boolean((createdMatchRecord as any).phone);
  const matchExposesEmail = Boolean((createdMatchRecord as any).email);
  const matchExposesAddress = Boolean((createdMatchRecord as any).patientAddress);
  const matchDemandNameIsRef = createdMatchRecord.demandName === testPatientRef;

  assert(
    !matchExposesPhone &&
      !matchExposesEmail &&
      !matchExposesAddress &&
      matchDemandNameIsRef,
    'N. Patient private data remains protected',
    'MatchRecord must not expose patient phone, email, or address; demandName must be patientReference'
  );

  // O. Phase 11 security tests remain intact
  const phase11Assertions = [
    rulesContent.includes('match /settings/{docId}'),
    rulesContent.includes('match /partners/{partnerId}'),
    rulesContent.includes('match /matches/{matchId}'),
    rulesContent.includes('match /ivfRequirements/{reqId}'),
    rulesContent.includes('match /buyerRequirements/{reqId}'),
    rulesContent.includes('match /sellers/{sellerId}'),
    rulesContent.includes('match /auditLogs/{logId}'),
    rulesContent.includes('match /users/{userId}'),
  ];

  assert(
    phase11Assertions.every(Boolean),
    'O. Phase 11 security tests remain intact',
    'All core Phase 11 Firestore security match rules must be preserved intact'
  );

  console.log('\n====================================================');
  console.log(`SECURE IVF MATCHING SUITE COMPLETE: ${passCount} Passed, ${failCount} Failed.`);
  console.log('====================================================');

  if (failCount > 0) {
    process.exit(1);
  }
}

runSecureIvfMatchingSuite().catch((err) => {
  console.error('[FATAL] Suite execution encountered unhandled error:', err);
  process.exit(1);
});
