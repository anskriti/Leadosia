const { initializeApp } = require('firebase/app');
const {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  setDoc,
  getDoc,
  updateDoc,
} = require('firebase/firestore');
const {
  getAuth,
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} = require('firebase/auth');

const PROJECT_ID = 'leadosia-test';

const firebaseConfig = {
  apiKey: 'fake-api-key',
  authDomain: `${PROJECT_ID}.firebaseapp.com`,
  projectId: PROJECT_ID,
  storageBucket: `${PROJECT_ID}.appspot.com`,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

connectFirestoreEmulator(db, '127.0.0.1', 8088);
connectAuthEmulator(auth, 'http://127.0.0.1:9098');

const results = [];

function recordResult(testGroup, testName, expectedSuccess, actualError) {
  const succeeded = !actualError;
  const passed = expectedSuccess ? succeeded : (!succeeded && (actualError.code === 'permission-denied' || actualError.message.includes('PERMISSION_DENIED') || actualError.code === 'auth/permission-denied'));
  
  results.push({
    group: testGroup,
    name: testName,
    expected: expectedSuccess ? 'ALLOW' : 'DENY',
    actual: succeeded ? 'ALLOW' : `DENY (${actualError.code || actualError.message})`,
    pass: passed,
  });

  const statusLabel = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${statusLabel} | [${testGroup}] ${testName} -> Expected: ${expectedSuccess ? 'ALLOW' : 'DENY'}, Got: ${succeeded ? 'ALLOW' : 'DENY'}`);
}

async function runTests() {
  console.log('\n======================================================');
  console.log('STARTING FIRESTORE SECURITY RULES EMULATOR TEST SUITE');
  console.log('======================================================\n');

  const now = new Date().toISOString();

  // 1. CONTACT FORM (leads)
  console.log('--- 1. Testing Contact Form (leads collection) ---');
  try {
    const id = `lead-${Date.now()}`;
    await setDoc(doc(db, 'leads', id), {
      id,
      name: 'Anirban Sengupta',
      phone: '+919830012345',
      email: 'anirban@example.com',
      leadType: 'general',
      source: 'Contact Page',
      landingPage: '/contact',
      notes: 'Interested in resale flats in South Kolkata',
      industry: 'real-estate',
      consent: true,
      createdAt: now,
    });
    recordResult('Contact Form', 'Valid submission', true, null);
  } catch (err) {
    recordResult('Contact Form', 'Valid submission', true, err);
  }

  try {
    const id = `lead-extra-${Date.now()}`;
    await setDoc(doc(db, 'leads', id), {
      id,
      name: 'Anirban Sengupta',
      phone: '+919830012345',
      consent: true,
      createdAt: now,
      unwhitelistedExploitField: 'malicious-data',
    });
    recordResult('Contact Form', 'Reject extra field', false, null);
  } catch (err) {
    recordResult('Contact Form', 'Reject extra field', false, err);
  }

  try {
    const id = `lead-noconsent-${Date.now()}`;
    await setDoc(doc(db, 'leads', id), {
      id,
      name: 'Anirban Sengupta',
      phone: '+919830012345',
      consent: false,
      createdAt: now,
    });
    recordResult('Contact Form', 'Reject consent=false', false, null);
  } catch (err) {
    recordResult('Contact Form', 'Reject consent=false', false, err);
  }

  try {
    const id = `lead-bot-${Date.now()}`;
    await setDoc(doc(db, 'leads', id), {
      id,
      name: 'Spam Bot',
      phone: '+919830012345',
      consent: true,
      createdAt: now,
      botField: 'I am a spambot',
    });
    recordResult('Contact Form', 'Reject botField non-empty', false, null);
  } catch (err) {
    recordResult('Contact Form', 'Reject botField non-empty', false, err);
  }

  // 2. BUYER REQUIREMENT FORM (buyerRequirements)
  console.log('\n--- 2. Testing Buyer Requirement Form (buyerRequirements collection) ---');
  try {
    const id = `req-${Date.now()}`;
    await setDoc(doc(db, 'buyerRequirements', id), {
      id,
      buyerName: 'Priyanka Ghosh',
      phone: '+919830054321',
      email: 'priyanka@example.com',
      preferredContactMethod: 'WhatsApp',
      preferredLocation: 'New Town Action Area II',
      targetCities: ['Kolkata'],
      budgetMin: 7000000,
      budgetMax: 11000000,
      budgetRangeDisplay: '₹70 Lakhs - ₹1.1 Crore',
      bhkPreferences: ['3 BHK'],
      propertyTypes: ['Apartment'],
      countryOfResidence: 'India',
      cityOfResidence: 'Kolkata',
      purchasePurpose: 'Family home',
      financingNeeded: 'Self-Funded',
      preferredContactTime: 'Evening',
      preferredLocalities: ['Rajarhat & New Town'],
      consent: true,
      createdAt: now,
      status: 'submitted',
      score: 85,
      intent: 'high',
      matchedCount: 0,
      otpVerified: false,
      vertical: 'real-estate',
      category: 'resale',
    });
    recordResult('Buyer Requirement', 'Valid submission with Phase 2 fields', true, null);
  } catch (err) {
    recordResult('Buyer Requirement', 'Valid submission with Phase 2 fields', true, err);
  }

  try {
    const id = `req-extra-${Date.now()}`;
    await setDoc(doc(db, 'buyerRequirements', id), {
      id,
      buyerName: 'Priyanka Ghosh',
      phone: '+919830054321',
      consent: true,
      createdAt: now,
      fakeAdminField: 'exploit',
    });
    recordResult('Buyer Requirement', 'Reject extra field', false, null);
  } catch (err) {
    recordResult('Buyer Requirement', 'Reject extra field', false, err);
  }

  try {
    const id = `req-noconsent-${Date.now()}`;
    await setDoc(doc(db, 'buyerRequirements', id), {
      id,
      buyerName: 'Priyanka Ghosh',
      phone: '+919830054321',
      consent: false,
      createdAt: now,
    });
    recordResult('Buyer Requirement', 'Reject consent=false', false, null);
  } catch (err) {
    recordResult('Buyer Requirement', 'Reject consent=false', false, err);
  }

  // 3. SELLER PROPERTY INTAKE (sellers)
  console.log('\n--- 3. Testing Seller Intake (sellers collection) ---');
  try {
    const id = `seller-${Date.now()}`;
    await setDoc(doc(db, 'sellers', id), {
      id,
      name: 'Debashis Roy',
      phone: '+919831122334',
      email: 'debashis@example.com',
      relationshipToProperty: 'Owner',
      workingWithOtherBroker: false,
      propertyIds: [`prop-${Date.now()}`],
      otpVerified: false,
      consent: true,
      createdAt: now,
      status: 'active',
    });
    recordResult('Seller Intake', 'Valid seller submission', true, null);
  } catch (err) {
    recordResult('Seller Intake', 'Valid seller submission', true, err);
  }

  try {
    const id = `seller-extra-${Date.now()}`;
    await setDoc(doc(db, 'sellers', id), {
      id,
      name: 'Debashis Roy',
      phone: '+919831122334',
      consent: true,
      createdAt: now,
      unauthorizedField: 'bad',
    });
    recordResult('Seller Intake', 'Reject extra field', false, null);
  } catch (err) {
    recordResult('Seller Intake', 'Reject extra field', false, err);
  }

  try {
    const id = `seller-noconsent-${Date.now()}`;
    await setDoc(doc(db, 'sellers', id), {
      id,
      name: 'Debashis Roy',
      phone: '+919831122334',
      consent: false,
      createdAt: now,
    });
    recordResult('Seller Intake', 'Reject consent=false', false, null);
  } catch (err) {
    recordResult('Seller Intake', 'Reject consent=false', false, err);
  }

  // 4. PROPERTY RECORD & BADGES (properties)
  console.log('\n--- 4. Testing Property Record & Staff Badges (properties collection) ---');
  try {
    const id = `prop-${Date.now()}`;
    await setDoc(doc(db, 'properties', id), {
      id,
      category: 'resale',
      sellerId: `seller-${Date.now()}`,
      title: '3 BHK Lakeview Apartment in New Town',
      propertyType: 'Apartment',
      address: {
        locality: 'New Town Action Area II',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700156',
        fullAddress: 'Tower 4, Flat 6B',
      },
      bhk: '3 BHK',
      areaSqFt: 1450,
      floor: '6',
      totalFloors: '14',
      propertyAgeYears: 4,
      furnishing: 'Semi-Furnished',
      parkingStatus: 'Covered',
      expectedPrice: 9200000,
      possession: 'Ready to Move',
      ownership: 'Freehold',
      loanStatus: 'No Active Loan',
      documents: [],
      missingDocuments: [],
      exclusivity: {
        isExclusive: false,
        preference: 'No',
        agreementStatus: 'not_requested',
        acknowledgementAccepted: true,
      },
      photos: [],
      verificationStatus: 'submitted',
      legalReviewStatus: 'pending',
      isPubliclyListed: false,
      matchedBuyersCount: 0,
      siteVisitsCount: 0,
      requestFreeValuation: true,
      consent: true,
      createdAt: now,
    });
    recordResult('Property Creation', 'Valid property submission', true, null);
  } catch (err) {
    recordResult('Property Creation', 'Valid property submission', true, err);
  }

  try {
    const id = `prop-badge-${Date.now()}`;
    await setDoc(doc(db, 'properties', id), {
      id,
      title: '3 BHK Luxury Flat',
      createdAt: now,
      sellerConfirmed: true, // Forbidden for non-staff
    });
    recordResult('Property Creation', 'Reject self-assigned badge (sellerConfirmed)', false, null);
  } catch (err) {
    recordResult('Property Creation', 'Reject self-assigned badge (sellerConfirmed)', false, err);
  }

  try {
    const id = `prop-publish-${Date.now()}`;
    await setDoc(doc(db, 'properties', id), {
      id,
      title: '3 BHK Luxury Flat',
      createdAt: now,
      isPubliclyListed: true, // Forbidden for non-staff
      verificationStatus: 'live',
    });
    recordResult('Property Creation', 'Reject self-publishing (isPubliclyListed=true)', false, null);
  } catch (err) {
    recordResult('Property Creation', 'Reject self-publishing (isPubliclyListed=true)', false, err);
  }

  // 5. BROKER INTEREST FORM (brokerEnquiries)
  console.log('\n--- 5. Testing Broker Interest Form (brokerEnquiries collection) ---');
  try {
    const id = `broker-enq-${Date.now()}`;
    await setDoc(doc(db, 'brokerEnquiries', id), {
      name: 'Subhashish Mukherjee',
      phone: '+919830099887',
      brokerType: 'independent',
      localities: ['South Kolkata (Ballygunge, Alipore, Gariahat, Jadavpur, Tollygunge)'],
      listingCount: '6-15',
      notes: 'Active in South Kolkata residential properties',
      consent: true,
      createdAt: now,
      source: 'partners_broker_interest_form',
    });
    recordResult('Broker Interest', 'Valid broker intake', true, null);
  } catch (err) {
    recordResult('Broker Interest', 'Valid broker intake', true, err);
  }

  try {
    const id = `broker-enq-extra-${Date.now()}`;
    await setDoc(doc(db, 'brokerEnquiries', id), {
      name: 'Subhashish Mukherjee',
      phone: '+919830099887',
      brokerType: 'independent',
      consent: true,
      createdAt: now,
      unapprovedKey: 'test',
    });
    recordResult('Broker Interest', 'Reject extra field', false, null);
  } catch (err) {
    recordResult('Broker Interest', 'Reject extra field', false, err);
  }

  try {
    const id = `broker-enq-noconsent-${Date.now()}`;
    await setDoc(doc(db, 'brokerEnquiries', id), {
      name: 'Subhashish Mukherjee',
      phone: '+919830099887',
      brokerType: 'independent',
      consent: false,
      createdAt: now,
    });
    recordResult('Broker Interest', 'Reject consent=false', false, null);
  } catch (err) {
    recordResult('Broker Interest', 'Reject consent=false', false, err);
  }

  // 6. BUSINESS WAITLIST (waitlistEnquiries)
  console.log('\n--- 6. Testing Business Waitlist (waitlistEnquiries collection) ---');
  try {
    const id = `waitlist-${Date.now()}`;
    await setDoc(doc(db, 'waitlistEnquiries', id), {
      contact: 'legaldesk@kolkataproperties.in',
      businessName: 'Bengal Legal Associates',
      businessCategory: 'Real Estate Conveyancing',
      sector: 'real-estate',
      consent: true,
      createdAt: now,
      source: 'partners_waitlist',
    });
    recordResult('Waitlist', 'Valid waitlist intake', true, null);
  } catch (err) {
    recordResult('Waitlist', 'Valid waitlist intake', true, err);
  }

  try {
    const id = `waitlist-extra-${Date.now()}`;
    await setDoc(doc(db, 'waitlistEnquiries', id), {
      contact: 'test@business.com',
      consent: true,
      createdAt: now,
      fakeParam: 'injected',
    });
    recordResult('Waitlist', 'Reject extra field', false, null);
  } catch (err) {
    recordResult('Waitlist', 'Reject extra field', false, err);
  }

  try {
    const id = `waitlist-noconsent-${Date.now()}`;
    await setDoc(doc(db, 'waitlistEnquiries', id), {
      contact: 'test@business.com',
      consent: false,
      createdAt: now,
    });
    recordResult('Waitlist', 'Reject consent=false', false, null);
  } catch (err) {
    recordResult('Waitlist', 'Reject consent=false', false, err);
  }

  // 7. USER SIGNUP & PRIVILEGE ESCALATION (users)
  console.log('\n--- 7. Testing User Signup & Privilege Escalation (users collection) ---');
  const testUserEmail = `buyer-${Date.now()}@test.com`;
  let userCred;
  try {
    userCred = await createUserWithEmailAndPassword(auth, testUserEmail, 'SecurePassword123!');
    const uid = userCred.user.uid;

    // 7.1 Valid buyer profile
    try {
      await setDoc(doc(db, 'users', uid), {
        uid,
        email: testUserEmail,
        fullName: 'Test Buyer',
        role: 'buyer',
        status: 'active',
        createdAt: now,
      });
      recordResult('User Signup', 'Valid buyer profile creation', true, null);
    } catch (err) {
      recordResult('User Signup', 'Valid buyer profile creation', true, err);
    }

    // 7.2 Attempt self-escalation to admin role
    const adminUserEmail = `fakeadmin-${Date.now()}@test.com`;
    const adminCred = await createUserWithEmailAndPassword(auth, adminUserEmail, 'SecurePassword123!');
    try {
      await setDoc(doc(db, 'users', adminCred.user.uid), {
        uid: adminCred.user.uid,
        email: adminUserEmail,
        fullName: 'Attacker Admin',
        role: 'admin', // FORBIDDEN
        createdAt: now,
      });
      recordResult('User Privilege', 'Reject self-assignment role=admin', false, null);
    } catch (err) {
      recordResult('User Privilege', 'Reject self-assignment role=admin', false, err);
    }

    // 7.3 Broker signup attempting active status
    const brokerEmail = `broker-${Date.now()}@test.com`;
    const brokerCred = await createUserWithEmailAndPassword(auth, brokerEmail, 'SecurePassword123!');
    try {
      await setDoc(doc(db, 'users', brokerCred.user.uid), {
        uid: brokerCred.user.uid,
        email: brokerEmail,
        fullName: 'Broker Roy',
        role: 'broker',
        status: 'active', // FORBIDDEN: Brokers must start pending
        createdAt: now,
      });
      recordResult('Broker Signup', 'Reject broker active status without admin', false, null);
    } catch (err) {
      recordResult('Broker Signup', 'Reject broker active status without admin', false, err);
    }

    // 7.4 Broker signup with pending status (Valid)
    try {
      await setDoc(doc(db, 'users', brokerCred.user.uid), {
        uid: brokerCred.user.uid,
        email: brokerEmail,
        fullName: 'Broker Roy',
        role: 'broker',
        status: 'pending', // ALLOWED
        createdAt: now,
      });
      recordResult('Broker Signup', 'Allow broker with status=pending', true, null);
    } catch (err) {
      recordResult('Broker Signup', 'Allow broker with status=pending', true, err);
    }

    // 7.5 User updating to broker with status=pending (Allowed onboarding transition)
    try {
      // First sign back in as testUser (uid)
      await signInWithEmailAndPassword(auth, testUserEmail, 'SecurePassword123!');
      await updateDoc(doc(db, 'users', uid), {
        role: 'broker',
        status: 'pending',
      });
      recordResult('User Onboarding', 'Allow user onboarding transition to role=broker status=pending', true, null);
    } catch (err) {
      recordResult('User Onboarding', 'Allow user onboarding transition to role=broker status=pending', true, err);
    }

    // 7.6 Broker attempting self-activation to active status (Denied)
    try {
      await updateDoc(doc(db, 'users', uid), {
        status: 'active',
      });
      recordResult('User Onboarding', 'Reject broker self-activation to status=active', false, null);
    } catch (err) {
      recordResult('User Onboarding', 'Reject broker self-activation to status=active', false, err);
    }

  } catch (authErr) {
    console.error('Auth setup failed:', authErr);
  }

  console.log('\n======================================================');
  console.log('SUMMARY OF RULES EMULATOR TEST RESULTS');
  console.log('======================================================');
  const allPassed = results.every((r) => r.pass);
  console.log(`Total tests: ${results.length}`);
  console.log(`Passed: ${results.filter((r) => r.pass).length}`);
  console.log(`Failed: ${results.filter((r) => !r.pass).length}`);
  console.log(`Result: ${allPassed ? 'ALL TESTS PASSED ✅' : 'SOME TESTS FAILED ❌'}\n`);

  process.exit(allPassed ? 0 : 1);
}

runTests().catch((err) => {
  console.error('Test suite failed with unexpected error:', err);
  process.exit(1);
});
