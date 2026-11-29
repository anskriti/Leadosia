const { initializeApp } = require('firebase/app');
const {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
} = require('firebase/firestore');
const {
  getAuth,
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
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

// Helper to seed documents bypassing security rules in emulator (REST with Bearer owner)
async function seedDocViaAdminRest(collectionName, docId, fields) {
  const url = `http://127.0.0.1:8088/v1/projects/${PROJECT_ID}/databases/(default)/documents/${collectionName}/${docId}`;
  
  // Convert JS object to Firestore REST values format
  function toFirestoreValue(val) {
    if (val === null || val === undefined) return { nullValue: null };
    if (typeof val === 'boolean') return { booleanValue: val };
    if (typeof val === 'number') {
      return Number.isInteger(val) ? { integerValue: val.toString() } : { doubleValue: val };
    }
    if (typeof val === 'string') return { stringValue: val };
    if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreValue) } };
    if (typeof val === 'object') {
      const fieldsObj = {};
      for (const [k, v] of Object.entries(val)) {
        fieldsObj[k] = toFirestoreValue(v);
      }
      return { mapValue: { fields: fieldsObj } };
    }
    return { stringValue: String(val) };
  }

  const restFields = {};
  for (const [k, v] of Object.entries(fields)) {
    restFields[k] = toFirestoreValue(v);
  }

  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer owner',
    },
    body: JSON.stringify({ fields: restFields }),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`seedDocViaAdminRest failed for ${collectionName}/${docId}: ${txt}`);
  }
}

const results = [];

function recordResult(testGroup, testName, expectedSuccess, actualError) {
  const succeeded = !actualError;
  const passed = expectedSuccess
    ? succeeded
    : (!succeeded && (
        actualError.code === 'permission-denied' ||
        actualError.message.includes('PERMISSION_DENIED') ||
        actualError.code === 'auth/permission-denied'
      ));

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
  console.log('\n================================================================');
  console.log('STARTING EXTENDED FIRESTORE SECURITY RULES EMULATOR TEST SUITE');
  console.log('================================================================\n');

  const now = new Date().toISOString();

  // =========================================================================
  // 1A. REAL APP FORM PAYLOADS (CREATE ALLOW TESTS)
  // =========================================================================
  console.log('--- 1A. Testing Real App Form Payloads (Create ALLOW) ---');

  // 1A.1 Contact Form
  try {
    const id = `lead-real-${Date.now()}`;
    await setDoc(doc(db, 'leads', id), {
      id,
      name: 'Rohan Ghosh',
      phone: '+919830111222',
      email: 'rohan.ghosh@example.com',
      leadType: 'general',
      source: 'Contact Page Inquiry',
      landingPage: '/contact',
      notes: 'Looking for verified 3 BHK in Salt Lake Sector V',
      industry: 'real-estate',
      consent: true,
      botField: '',
      createdAt: now,
    });
    recordResult('1A Real Forms', 'Contact form real payload', true, null);
  } catch (err) {
    recordResult('1A Real Forms', 'Contact form real payload', true, err);
  }

  // 1A.2 Buyer Requirement Intake
  try {
    const id = `req-real-${Date.now()}`;
    await setDoc(doc(db, 'buyerRequirements', id), {
      id,
      buyerName: 'Debolina Banerjee',
      phone: '+919830222333',
      email: 'debolina.banerjee@example.com',
      preferredContactMethod: 'WhatsApp',
      preferredLocation: 'New Town Action Area II',
      targetCities: ['Kolkata'],
      budgetMin: 7000000,
      budgetMax: 9500000,
      budgetRangeDisplay: '₹70L - ₹95L',
      bhkPreferences: ['3 BHK'],
      propertyTypes: ['Apartment / Flat'],
      furnishingPreference: 'Semi-Furnished',
      parkingRequired: '1 Covered',
      purchaseTimeline: 'Within 30 days',
      countryOfResidence: 'India',
      cityOfResidence: 'Kolkata',
      purchasePurpose: 'Self-Use / Family Home',
      financingNeeded: 'Home Loan Approved',
      preferredContactTime: 'Evening (6 PM - 9 PM)',
      preferredLocalities: ['New Town', 'Rajarhat'],
      consent: true,
      botField: '',
      createdAt: now,
      updatedAt: now,
      status: 'submitted',
    });
    recordResult('1A Real Forms', 'Buyer requirement intake real payload', true, null);
  } catch (err) {
    recordResult('1A Real Forms', 'Buyer requirement intake real payload', true, err);
  }

  // 1A.3 Seller Intake
  const sellerId = `seller-real-${Date.now()}`;
  try {
    await setDoc(doc(db, 'sellers', sellerId), {
      id: sellerId,
      name: 'Dr. Amitabha Mukherjee',
      phone: '+919830333444',
      email: 'amitabha.m@example.com',
      relationshipToProperty: 'Owner',
      verificationStatus: 'unverified',
      workingWithOtherBroker: false,
      status: 'active',
      propertyIds: [`prop-linked-${Date.now()}`],
      consent: true,
      botField: '',
      createdAt: now,
      updatedAt: now,
    });
    recordResult('1A Real Forms', 'Seller intake real payload', true, null);
  } catch (err) {
    recordResult('1A Real Forms', 'Seller intake real payload', true, err);
  }

  // 1A.4 Property Creation (Authenticated Owner with consent)
  const sellerAuthEmail = `seller-prop-1a-${Date.now()}@test.com`;
  const sellerAuthCred = await createUserWithEmailAndPassword(auth, sellerAuthEmail, 'Password123!');
  const sellerAuthUid = sellerAuthCred.user.uid;
  const propertyId = `prop-real-${Date.now()}`;
  try {
    await setDoc(doc(db, 'properties', propertyId), {
      id: propertyId,
      category: 'resale',
      sellerId: sellerAuthUid,
      title: 'Spacious 3 BHK in South City Residency',
      propertyType: 'Apartment / Flat',
      address: {
        locality: 'Prince Anwar Shah Road',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700068',
        projectSociety: 'South City Residency',
        fullAddress: 'Tower 3, Flat 14B, 375 Prince Anwar Shah Road, Kolkata 700068',
      },
      bhk: '3 BHK',
      areaSqFt: 1850,
      floor: '14',
      totalFloors: '35',
      propertyAgeYears: 6,
      furnishing: 'Semi-Furnished',
      parkingStatus: '1 Covered Covered',
      expectedPrice: 16500000,
      pricePerSqFt: 8918,
      reasonForSelling: 'Relocating to Bangalore',
      expectedSellingTime: 'Within 6 Months',
      possession: 'Ready to Move',
      ownership: 'Freehold',
      loanStatus: 'No Existing Loan (Clear)',
      documents: [{ id: 'doc-1', docType: 'title_deed', label: 'Mother Deed Copy', status: 'available' }],
      missingDocuments: [],
      photos: [],
      verificationStatus: 'submitted',
      legalReviewStatus: 'pending',
      isPubliclyListed: false,
      matchedBuyersCount: 0,
      siteVisitsCount: 0,
      consent: true,
      botField: '',
      createdAt: now,
      updatedAt: now,
    });
    recordResult('1A Real Forms', 'Property intake real payload', true, null);
  } catch (err) {
    recordResult('1A Real Forms', 'Property intake real payload', true, err);
  }

  // 1A.5 Broker Interest Intake
  try {
    const id = `broker-enq-${Date.now()}`;
    await setDoc(doc(db, 'brokerEnquiries', id), {
      name: 'Subhashish Roy',
      phone: '+919830555666',
      brokerType: 'agency',
      agencyName: 'Kolkata Realty Associates',
      localities: ['Ballygunge', 'Alipore'],
      listingCount: '1-5',
      notes: 'Interested in partner listing',
      consent: true,
      source: 'partners_broker_interest_form',
      createdAt: now,
    });
    recordResult('1A Real Forms', 'Broker interest intake real payload', true, null);
  } catch (err) {
    recordResult('1A Real Forms', 'Broker interest intake real payload', true, err);
  }

  // 1A.6 Business Waitlist Intake
  try {
    const id = `waitlist-real-${Date.now()}`;
    await setDoc(doc(db, 'waitlistEnquiries', id), {
      contact: 'partner@bengalrealty.in',
      businessName: 'Bengal Realty Network',
      businessCategory: 'Corporate Real Estate Advisory',
      consent: true,
      source: 'partners_waitlist',
      createdAt: now,
    });
    recordResult('1A Real Forms', 'Business waitlist real payload', true, null);
  } catch (err) {
    recordResult('1A Real Forms', 'Business waitlist real payload', true, err);
  }

  // =========================================================================
  // 1B. READ-DENIAL TESTS (ISOLATION & PRIVACY BOUNDARIES)
  // =========================================================================
  console.log('\n--- 1B. Testing Read-Denial Safeguards ---');

  // 1. Provision Broker A
  const brokerAEmail = `brokerA-${Date.now()}@test.com`;
  const brokerACred = await createUserWithEmailAndPassword(auth, brokerAEmail, 'Password123!');
  const brokerAUid = brokerACred.user.uid;
  await setDoc(doc(db, 'users', brokerAUid), {
    uid: brokerAUid,
    email: brokerAEmail,
    role: 'broker',
    status: 'pending',
    createdAt: now,
  });

  // 2. Provision Broker B
  const brokerBEmail = `brokerB-${Date.now()}@test.com`;
  const brokerBCred = await createUserWithEmailAndPassword(auth, brokerBEmail, 'Password123!');
  const brokerBUid = brokerBCred.user.uid;
  await setDoc(doc(db, 'users', brokerBUid), {
    uid: brokerBUid,
    email: brokerBEmail,
    role: 'broker',
    status: 'pending',
    createdAt: now,
  });

  // 3. While signed in as Broker B, create Broker B's private unapproved listing
  const brokerBPropId = `prop-brokerB-${Date.now()}`;
  await setDoc(doc(db, 'properties', brokerBPropId), {
    id: brokerBPropId,
    title: "Broker B Confidential Flat",
    brokerId: brokerBUid,
    userId: brokerBUid,
    expectedPrice: 7500000,
    areaSqFt: 1200,
    bhk: '2 BHK',
    isPubliclyListed: false,
    verificationStatus: 'pending-review',
    consent: true,
    createdAt: now,
  });

  // 4. Seed Broker B's private lead via admin rest
  const brokerBLeadId = `lead-brokerB-${Date.now()}`;
  await seedDocViaAdminRest('leads', brokerBLeadId, {
    id: brokerBLeadId,
    name: 'Broker B Private Lead',
    phone: '+919830999888',
    assignedTo: brokerBUid,
    partnerId: brokerBUid,
    consent: true,
    createdAt: now,
  });

  // 5. Sign back in as Broker A
  await signInWithEmailAndPassword(auth, brokerAEmail, 'Password123!');

  // 1B.1 Broker A attempts to read Broker B's private listing -> MUST BE DENIED
  try {
    await getDoc(doc(db, 'properties', brokerBPropId));
    recordResult('1B Read Denial', "Broker A cannot read Broker B's unlisted listing", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "Broker A cannot read Broker B's unlisted listing", false, err);
  }

  // 1B.2 Broker A attempts to read Broker B's assigned lead -> MUST BE DENIED
  try {
    await getDoc(doc(db, 'leads', brokerBLeadId));
    recordResult('1B Read Denial', "Broker A cannot read Broker B's assigned lead", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "Broker A cannot read Broker B's assigned lead", false, err);
  }

  // Provision Buyer 1 and Buyer 2
  const buyer1Email = `buyer1-${Date.now()}@test.com`;
  const buyer1Cred = await createUserWithEmailAndPassword(auth, buyer1Email, 'Password123!');
  const buyer1Uid = buyer1Cred.user.uid;
  await setDoc(doc(db, 'users', buyer1Uid), {
    uid: buyer1Uid,
    email: buyer1Email,
    role: 'buyer',
    status: 'active',
    createdAt: now,
  });

  const buyer2Email = `buyer2-${Date.now()}@test.com`;
  const buyer2Cred = await createUserWithEmailAndPassword(auth, buyer2Email, 'Password123!');
  const buyer2Uid = buyer2Cred.user.uid;
  await setDoc(doc(db, 'users', buyer2Uid), {
    uid: buyer2Uid,
    email: buyer2Email,
    role: 'buyer',
    status: 'active',
    createdAt: now,
  });

  // Buyer 2 creates their requirement
  const buyer2ReqId = `req-buyer2-${Date.now()}`;
  await setDoc(doc(db, 'buyerRequirements', buyer2ReqId), {
    id: buyer2ReqId,
    buyerName: 'Buyer 2 Secret',
    phone: '+919830777888',
    userId: buyer2Uid,
    consent: true,
    createdAt: now,
  });

  // Buyer 1 signs in
  await signInWithEmailAndPassword(auth, buyer1Email, 'Password123!');

  // 1B.3 Buyer 1 attempts to read Buyer 2's requirement -> MUST BE DENIED
  try {
    await getDoc(doc(db, 'buyerRequirements', buyer2ReqId));
    recordResult('1B Read Denial', "Buyer 1 cannot read Buyer 2's requirement", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "Buyer 1 cannot read Buyer 2's requirement", false, err);
  }

  // 1B.4 Buyer 1 attempts to read confidential Seller record -> MUST BE DENIED
  try {
    await getDoc(doc(db, 'sellers', sellerId));
    recordResult('1B Read Denial', "Buyer cannot read confidential Seller record", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "Buyer cannot read confidential Seller record", false, err);
  }

  // 1B.5 Anonymous/Public attempts to read unlisted property -> MUST BE DENIED
  await signOut(auth);
  try {
    await getDoc(doc(db, 'properties', propertyId));
    recordResult('1B Read Denial', "Public cannot read unlisted/pending property", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "Public cannot read unlisted/pending property", false, err);
  }

  // Sign back in as normal user (Buyer 1)
  await signInWithEmailAndPassword(auth, buyer1Email, 'Password123!');

  // 1B.6 Non-staff cannot read brokerEnquiries -> MUST BE DENIED
  try {
    const enqId = `broker-enq-${Date.now()}`;
    await getDoc(doc(db, 'brokerEnquiries', enqId));
    recordResult('1B Read Denial', "Non-staff cannot read brokerEnquiries", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "Non-staff cannot read brokerEnquiries", false, err);
  }

  // 1B.7 Non-staff cannot read waitlistEnquiries -> MUST BE DENIED
  try {
    const wlId = `waitlist-real-${Date.now()}`;
    await getDoc(doc(db, 'waitlistEnquiries', wlId));
    recordResult('1B Read Denial', "Non-staff cannot read waitlistEnquiries", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "Non-staff cannot read waitlistEnquiries", false, err);
  }

  // 1B.8 Non-staff cannot read another user's document -> MUST BE DENIED
  try {
    await getDoc(doc(db, 'users', buyer2Uid));
    recordResult('1B Read Denial', "User cannot read another user's profile", false, null);
  } catch (err) {
    recordResult('1B Read Denial', "User cannot read another user's profile", false, err);
  }

  // =========================================================================
  // 1C. BROKER UPDATE RESTRICTIONS ON OWN LISTINGS
  // =========================================================================
  console.log('\n--- 1C. Testing Broker Update Restrictions on Own Listings ---');

  // Sign in as Broker A
  await signInWithEmailAndPassword(auth, brokerAEmail, 'Password123!');

  // Provision Broker A's own listing
  const brokerAPropId = `prop-brokerA-${Date.now()}`;
  await setDoc(doc(db, 'properties', brokerAPropId), {
    id: brokerAPropId,
    title: "Broker A Resale Apartment",
    brokerId: brokerAUid,
    userId: brokerAUid,
    expectedPrice: 9000000,
    areaSqFt: 1400,
    bhk: '3 BHK',
    isPubliclyListed: false,
    verificationStatus: 'pending-review',
    consent: true,
    createdAt: now,
    updatedAt: now,
  });

  // 1C.1 Broker attempts to self-assign badge: sellerConfirmed -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      sellerConfirmed: true,
      verificationStatus: 'pending-review',
      isPubliclyListed: false,
    });
    recordResult('1C Broker Update', 'Reject broker self-assigning sellerConfirmed badge', false, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Reject broker self-assigning sellerConfirmed badge', false, err);
  }

  // 1C.2 Broker attempts to self-assign badge: documentsSeen -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      documentsSeen: true,
      verificationStatus: 'pending-review',
      isPubliclyListed: false,
    });
    recordResult('1C Broker Update', 'Reject broker self-assigning documentsSeen badge', false, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Reject broker self-assigning documentsSeen badge', false, err);
  }

  // 1C.3 Broker attempts to self-assign badge: visitedByLeadoosia -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      visitedByLeadoosia: true,
      verificationStatus: 'pending-review',
      isPubliclyListed: false,
    });
    recordResult('1C Broker Update', 'Reject broker self-assigning visitedByLeadoosia badge', false, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Reject broker self-assigning visitedByLeadoosia badge', false, err);
  }

  // 1C.4 Broker attempts to self-publish: isPubliclyListed=true -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      isPubliclyListed: true,
      verificationStatus: 'pending-review',
    });
    recordResult('1C Broker Update', 'Reject broker self-publishing listing (isPubliclyListed=true)', false, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Reject broker self-publishing listing (isPubliclyListed=true)', false, err);
  }

  // 1C.5 Broker attempts to set verificationStatus to 'live' -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      verificationStatus: 'live',
      isPubliclyListed: false,
    });
    recordResult('1C Broker Update', "Reject broker setting verificationStatus to 'live'", false, null);
  } catch (err) {
    recordResult('1C Broker Update', "Reject broker setting verificationStatus to 'live'", false, err);
  }

  // 1C.6 Broker attempts to alter brokerId -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      brokerId: brokerBUid,
      verificationStatus: 'pending-review',
      isPubliclyListed: false,
    });
    recordResult('1C Broker Update', 'Reject broker altering brokerId relation', false, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Reject broker altering brokerId relation', false, err);
  }

  // 1C.7 Broker attempts to alter sellerId -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      sellerId: 'attacker-seller-id',
      verificationStatus: 'pending-review',
      isPubliclyListed: false,
    });
    recordResult('1C Broker Update', 'Reject broker altering sellerId relation', false, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Reject broker altering sellerId relation', false, err);
  }

  // 1C.8 Broker clicks 'Confirm Still Available' (updates ONLY lastConfirmedAt with serverTimestamp) -> MUST BE ALLOWED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      lastConfirmedAt: serverTimestamp(),
    });
    recordResult('1C Broker Update', 'Allow broker availability re-confirmation with serverTimestamp', true, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Allow broker availability re-confirmation with serverTimestamp', true, err);
  }

  // 1C.9 Broker edits price on listing while setting status='pending-review' and isPubliclyListed=false -> MUST BE ALLOWED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      expectedPrice: 9200000,
      verificationStatus: 'pending-review',
      isPubliclyListed: false,
    });
    recordResult('1C Broker Update', 'Allow broker price edit that returns listing to pending-review', true, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Allow broker price edit that returns listing to pending-review', true, err);
  }

  // 1C.10 Broker edits price while trying to retain live/published status -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'properties', brokerAPropId), {
      expectedPrice: 9500000,
      verificationStatus: 'live',
      isPubliclyListed: true,
    });
    recordResult('1C Broker Update', 'Reject broker editing price while attempting to keep live status', false, null);
  } catch (err) {
    recordResult('1C Broker Update', 'Reject broker editing price while attempting to keep live status', false, err);
  }

  // =========================================================================
  // 1D. LEGAL DOCUMENTS & LEGAL ACCEPTANCES RULES
  // =========================================================================
  console.log('\n--- 1D. Testing Legal Documents & Acceptances Rules ---');

  // Seed approved TOS document via Admin REST
  const approvedTosId = 'terms-of-service-v1.0';
  await seedDocViaAdminRest('legalDocuments', approvedTosId, {
    id: approvedTosId,
    documentType: 'terms-of-service',
    title: 'Terms of Service',
    version: '1.0',
    status: 'approved',
    content: '# Terms of Service\n\nApproved terms content.',
    createdAt: now,
    updatedAt: now,
  });

  // Seed approved Broker Agreement document via Admin REST
  const approvedBrokerAgreementId = 'broker-agreement-v1.0';
  await seedDocViaAdminRest('legalDocuments', approvedBrokerAgreementId, {
    id: approvedBrokerAgreementId,
    documentType: 'broker-agreement',
    title: 'Broker Co-Broking Agreement',
    version: '1.0',
    status: 'approved',
    content: '# Broker Agreement\n\nApproved broker agreement content.',
    createdAt: now,
    updatedAt: now,
  });

  // Seed draft legal document via Admin REST
  const draftDocId = 'broker-agreement-v2.0-draft';
  await seedDocViaAdminRest('legalDocuments', draftDocId, {
    id: draftDocId,
    documentType: 'broker-agreement',
    title: 'Broker Agreement (Draft)',
    version: '2.0-draft',
    status: 'draft',
    content: '# Draft Agreement\n\nUnder review.',
    createdAt: now,
    updatedAt: now,
  });

  // Sign out to test public read of legal documents
  await signOut(auth);

  // 1D.1 Public can read approved legal document -> MUST BE ALLOWED
  try {
    const snap = await getDoc(doc(db, 'legalDocuments', approvedTosId));
    const pass = snap.exists() && snap.data().status === 'approved';
    recordResult('1D Legal Docs', 'Public can read approved legal document', true, pass ? null : new Error('Doc not found'));
  } catch (err) {
    recordResult('1D Legal Docs', 'Public can read approved legal document', true, err);
  }

  // 1D.2 Public CANNOT read draft legal document -> MUST BE DENIED
  try {
    await getDoc(doc(db, 'legalDocuments', draftDocId));
    recordResult('1D Legal Docs', 'Public cannot read draft legal document', false, null);
  } catch (err) {
    recordResult('1D Legal Docs', 'Public cannot read draft legal document', false, err);
  }

  // Sign in as Buyer 1 (non-admin)
  await signInWithEmailAndPassword(auth, buyer1Email, 'Password123!');

  // 1D.3 Non-admin user CANNOT create legal document -> MUST BE DENIED
  try {
    await setDoc(doc(db, 'legalDocuments', `doc-illegal-${Date.now()}`), {
      documentType: 'terms-of-service',
      title: 'Hacked Terms',
      status: 'approved',
      content: 'malicious',
      createdAt: now,
    });
    recordResult('1D Legal Docs', 'Non-admin cannot create legal document', false, null);
  } catch (err) {
    recordResult('1D Legal Docs', 'Non-admin cannot create legal document', false, err);
  }

  // 1D.4 User can create their own legal acceptance with serverTimestamp -> MUST BE ALLOWED
  const acceptanceId = `accept-${buyer1Uid}-${Date.now()}`;
  try {
    await setDoc(doc(db, 'legalAcceptances', acceptanceId), {
      id: acceptanceId,
      userId: buyer1Uid,
      documentType: 'broker-agreement',
      documentId: approvedBrokerAgreementId,
      version: '1.0',
      acceptedAt: serverTimestamp(),
    });
    recordResult('1D Legal Acceptances', 'User can record valid agreement acceptance with serverTimestamp', true, null);
  } catch (err) {
    recordResult('1D Legal Acceptances', 'User can record valid agreement acceptance with serverTimestamp', true, err);
  }

  // 1D.5 Reject acceptance with client-forged timestamp string -> MUST BE DENIED
  try {
    await setDoc(doc(db, 'legalAcceptances', `accept-forged-time-${Date.now()}`), {
      id: `accept-forged-time-${Date.now()}`,
      userId: buyer1Uid,
      documentType: 'broker-agreement',
      documentId: approvedBrokerAgreementId,
      version: '1.0',
      acceptedAt: '2026-01-01T00:00:00.000Z',
    });
    recordResult('1D Legal Acceptances', 'Reject acceptance with client-forged timestamp string', false, null);
  } catch (err) {
    recordResult('1D Legal Acceptances', 'Reject acceptance with client-forged timestamp string', false, err);
  }

  // 1D.6 Reject acceptance with forged non-existent version -> MUST BE DENIED
  try {
    await setDoc(doc(db, 'legalAcceptances', `accept-forged-ver-${Date.now()}`), {
      id: `accept-forged-ver-${Date.now()}`,
      userId: buyer1Uid,
      documentType: 'broker-agreement',
      documentId: 'broker-agreement-v99.9-fake',
      version: '99.9-fake',
      acceptedAt: serverTimestamp(),
    });
    recordResult('1D Legal Acceptances', 'Reject acceptance for non-existent/forged version', false, null);
  } catch (err) {
    recordResult('1D Legal Acceptances', 'Reject acceptance for non-existent/forged version', false, err);
  }

  // 1D.7 Reject acceptance of unapproved draft document -> MUST BE DENIED
  try {
    await setDoc(doc(db, 'legalAcceptances', `accept-draft-${Date.now()}`), {
      id: `accept-draft-${Date.now()}`,
      userId: buyer1Uid,
      documentType: 'broker-agreement',
      documentId: draftDocId,
      version: '2.0-draft',
      acceptedAt: serverTimestamp(),
    });
    recordResult('1D Legal Acceptances', 'Reject acceptance of unapproved draft document', false, null);
  } catch (err) {
    recordResult('1D Legal Acceptances', 'Reject acceptance of unapproved draft document', false, err);
  }

  // 1D.8 Reject user attempting to submit acceptance for another user -> MUST BE DENIED
  try {
    await setDoc(doc(db, 'legalAcceptances', `accept-other-user-${Date.now()}`), {
      id: `accept-other-user-${Date.now()}`,
      userId: buyer2Uid,
      documentType: 'broker-agreement',
      documentId: approvedBrokerAgreementId,
      version: '1.0',
      acceptedAt: serverTimestamp(),
    });
    recordResult('1D Legal Acceptances', 'Reject user submitting acceptance for another user', false, null);
  } catch (err) {
    recordResult('1D Legal Acceptances', 'Reject user submitting acceptance for another user', false, err);
  }

  // 1D.9 User CANNOT read another user's legal acceptance -> MUST BE DENIED
  await signInWithEmailAndPassword(auth, buyer2Email, 'Password123!');
  try {
    await getDoc(doc(db, 'legalAcceptances', acceptanceId));
    recordResult('1D Legal Acceptances', "User cannot read another user's legal acceptance", false, null);
  } catch (err) {
    recordResult('1D Legal Acceptances', "User cannot read another user's legal acceptance", false, err);
  }

  // 1D.10 Broker tries to self-activate (status: 'pending' -> 'active') -> MUST BE DENIED
  await signInWithEmailAndPassword(auth, brokerAEmail, 'Password123!');
  try {
    await updateDoc(doc(db, 'users', brokerAUid), {
      status: 'active',
    });
    recordResult('1D Admin Broker Mgmt', 'Broker cannot self-activate account status to active', false, null);
  } catch (err) {
    recordResult('1D Admin Broker Mgmt', 'Broker cannot self-activate account status to active', false, err);
  }

  // 1D.11 Broker tries to set admin-only agreementSignedCopyUrl -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'users', brokerAUid), {
      agreementSignedCopyUrl: 'https://evil.com/fake-agreement.pdf',
    });
    recordResult('1D Admin Broker Mgmt', 'Broker cannot set admin-only agreementSignedCopyUrl', false, null);
  } catch (err) {
    recordResult('1D Admin Broker Mgmt', 'Broker cannot set admin-only agreementSignedCopyUrl', false, err);
  }

  // 1D.12 Non-admin user CANNOT update another user's profile -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'users', brokerBUid), {
      status: 'suspended',
    });
    recordResult('1D Admin Broker Mgmt', "Non-admin cannot update another user's profile", false, null);
  } catch (err) {
    recordResult('1D Admin Broker Mgmt', "Non-admin cannot update another user's profile", false, err);
  }

  // 1D.13 Admin updates broker user profile (activates broker) -> MUST BE ALLOWED
  // Provision admin user
  const adminEmail = `admin-${Date.now()}@test.com`;
  const adminCred = await createUserWithEmailAndPassword(auth, adminEmail, 'Password123!');
  const adminUid = adminCred.user.uid;
  await seedDocViaAdminRest('users', adminUid, {
    uid: adminUid,
    email: adminEmail,
    role: 'admin',
    status: 'active',
    createdAt: now,
  });

  await signInWithEmailAndPassword(auth, adminEmail, 'Password123!');
  try {
    await updateDoc(doc(db, 'users', brokerAUid), {
      status: 'active',
      agreementSignedCopyUrl: 'https://example.com/agreements/brokerA-signed.pdf',
    });
    recordResult('1D Admin Broker Mgmt', 'Admin can update broker status to active and set signed copy url', true, null);
  } catch (err) {
    recordResult('1D Admin Broker Mgmt', 'Admin can update broker status to active and set signed copy url', true, err);
  }

  // =========================================================================
  // --- 1E. Testing New Security Review Gaps (Items 1 - 8) ---
  // =========================================================================
  console.log('\n--- 1E. Testing New Security Review Gaps (Items 1 - 8) ---');

  // 1E.1 User creates a profile with role 'client' -> MUST BE DENIED
  const clientEscEmail = `client-esc-${Date.now()}@test.com`;
  const clientEscCred = await createUserWithEmailAndPassword(auth, clientEscEmail, 'Password123!');
  const clientEscUid = clientEscCred.user.uid;
  try {
    await setDoc(doc(db, 'users', clientEscUid), {
      uid: clientEscUid,
      email: clientEscEmail,
      role: 'client',
      status: 'active',
      createdAt: now,
    });
    recordResult('1E User Role Hardening', "User cannot create profile with role 'client'", false, null);
  } catch (err) {
    recordResult('1E User Role Hardening', "User cannot create profile with role 'client'", false, err);
  }

  // 1E.2 User creates a profile with client-set partnerId -> MUST BE DENIED
  const partnerEscEmail = `partner-esc-${Date.now()}@test.com`;
  const partnerEscCred = await createUserWithEmailAndPassword(auth, partnerEscEmail, 'Password123!');
  const partnerEscUid = partnerEscCred.user.uid;
  try {
    await setDoc(doc(db, 'users', partnerEscUid), {
      uid: partnerEscUid,
      email: partnerEscEmail,
      role: 'user',
      partnerId: 'partner-unauthorized-123',
      status: 'active',
      createdAt: now,
    });
    recordResult('1E User Role Hardening', 'User cannot create profile with client-set partnerId', false, null);
  } catch (err) {
    recordResult('1E User Role Hardening', 'User cannot create profile with client-set partnerId', false, err);
  }

  // 1E.3 User creates a valid buyer profile -> MUST BE ALLOWED
  const validBuyerEmail = `buyer-valid-${Date.now()}@test.com`;
  const validBuyerCred = await createUserWithEmailAndPassword(auth, validBuyerEmail, 'Password123!');
  const validBuyerUid = validBuyerCred.user.uid;
  try {
    await setDoc(doc(db, 'users', validBuyerUid), {
      uid: validBuyerUid,
      email: validBuyerEmail,
      displayName: 'Legitimate Buyer',
      role: 'user',
      primaryAccountType: 'buyer',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
    recordResult('1E User Role Hardening', 'Buyer signup profile creation succeeds', true, null);
  } catch (err) {
    recordResult('1E User Role Hardening', 'Buyer signup profile creation succeeds', true, err);
  }

  // 1E.4 User adds partnerId/clientId to own profile on update -> MUST BE DENIED
  try {
    await updateDoc(doc(db, 'users', validBuyerUid), {
      partnerId: 'partner-tampered',
    });
    recordResult('1E User Role Hardening', 'User cannot add partnerId to own profile on update', false, null);
  } catch (err) {
    recordResult('1E User Role Hardening', 'User cannot add partnerId to own profile on update', false, err);
  }

  try {
    await updateDoc(doc(db, 'users', validBuyerUid), {
      clientId: 'client-tampered',
    });
    recordResult('1E User Role Hardening', 'User cannot add clientId to own profile on update', false, null);
  } catch (err) {
    recordResult('1E User Role Hardening', 'User cannot add clientId to own profile on update', false, err);
  }

  // 1E.5 Broker onboarding: buyer updates role to broker with status 'pending' -> MUST BE ALLOWED
  try {
    await updateDoc(doc(db, 'users', validBuyerUid), {
      role: 'broker',
      primaryAccountType: 'broker',
      status: 'pending',
      brokerPreferences: {
        brokerType: 'independent',
        localities: ['Ballygunge'],
        agreementAccepted: true,
        agreementAcceptedAt: now,
        updatedAt: now,
      },
      updatedAt: now,
    });
    recordResult('1E User Role Hardening', "Broker onboarding transition (buyer -> broker pending) succeeds", true, null);
  } catch (err) {
    recordResult('1E User Role Hardening', "Broker onboarding transition (buyer -> broker pending) succeeds", true, err);
  }

  // 1E.6 Analyst-role staff user creates legalDocuments -> MUST BE DENIED (isAdmin only)
  const analystEmail = `analyst-${Date.now()}@test.com`;
  const analystCred = await createUserWithEmailAndPassword(auth, analystEmail, 'Password123!');
  const analystUid = analystCred.user.uid;
  await seedDocViaAdminRest('users', analystUid, {
    uid: analystUid,
    email: analystEmail,
    role: 'analyst',
    status: 'active',
    createdAt: now,
  });

  await signInWithEmailAndPassword(auth, analystEmail, 'Password123!');
  try {
    await setDoc(doc(db, 'legalDocuments', `doc-analyst-${Date.now()}`), {
      id: `doc-analyst-${Date.now()}`,
      documentType: 'terms-of-service',
      version: '3.0',
      content: '# Analyst Terms',
      status: 'draft',
      createdAt: now,
    });
    recordResult('1E Legal Documents Hardening', 'Analyst staff role cannot create legalDocuments (isAdmin only)', false, null);
  } catch (err) {
    recordResult('1E Legal Documents Hardening', 'Analyst staff role cannot create legalDocuments (isAdmin only)', false, err);
  }

  // 1E.7 Admin edits content of an approved legal document -> MUST BE DENIED
  await signInWithEmailAndPassword(auth, adminEmail, 'Password123!');
  const approvedDocId = 'broker-agreement-v1.0';
  try {
    await updateDoc(doc(db, 'legalDocuments', approvedDocId), {
      content: '# Tampered Content That Bypasses Lawyer Review',
    });
    recordResult('1E Legal Documents Hardening', 'Admin cannot modify content of approved legal document', false, null);
  } catch (err) {
    recordResult('1E Legal Documents Hardening', 'Admin cannot modify content of approved legal document', false, err);
  }

  // 1E.8 Admin archives approved document without changing content -> MUST BE ALLOWED
  try {
    await updateDoc(doc(db, 'legalDocuments', approvedDocId), {
      status: 'archived',
    });
    recordResult('1E Legal Documents Hardening', 'Admin can archive approved legal document', true, null);
    // Restore back to approved for subsequent tests
    await seedDocViaAdminRest('legalDocuments', approvedDocId, {
      id: approvedDocId,
      documentType: 'broker-agreement',
      version: '1.0',
      title: 'Co-Broking Partnership Agreement',
      content: '# Standard Co-Broking Agreement v1.0',
      status: 'approved',
      createdAt: now,
    });
  } catch (err) {
    recordResult('1E Legal Documents Hardening', 'Admin can archive approved legal document', true, err);
  }

  // 1E.9 Public creates feedback with isApproved: true -> MUST BE DENIED
  await signOut(auth);
  try {
    await setDoc(doc(db, 'feedback', `fb-${Date.now()}`), {
      id: `fb-${Date.now()}`,
      name: 'Sneaky User',
      comment: 'Five stars!',
      isApproved: true,
      status: 'approved',
      consent: true,
      createdAt: now,
    });
    recordResult('1E Feedback Hardening', 'Public cannot create feedback with isApproved: true', false, null);
  } catch (err) {
    recordResult('1E Feedback Hardening', 'Public cannot create feedback with isApproved: true', false, err);
  }

  // 1E.10 Public creates valid feedback without isApproved -> MUST BE ALLOWED
  try {
    await setDoc(doc(db, 'feedback', `fb-valid-${Date.now()}`), {
      id: `fb-valid-${Date.now()}`,
      name: 'Honest User',
      comment: 'Great property browsing experience in Kolkata.',
      consent: true,
      createdAt: now,
    });
    recordResult('1E Feedback Hardening', 'Public can create valid feedback pending moderation', true, null);
  } catch (err) {
    recordResult('1E Feedback Hardening', 'Public can create valid feedback pending moderation', true, err);
  }

  // 1E.11 Anonymous creates in hidden/locked collections -> MUST BE DENIED
  try {
    await setDoc(doc(db, 'ivfRequirements', `ivf-${Date.now()}`), {
      patientName: 'Test Patient',
      createdAt: now,
    });
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in ivfRequirements (locked)', false, null);
  } catch (err) {
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in ivfRequirements (locked)', false, err);
  }

  try {
    await setDoc(doc(db, 'appointments', `appt-${Date.now()}`), {
      name: 'Test Appointment',
      createdAt: now,
    });
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in appointments (locked)', false, null);
  } catch (err) {
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in appointments (locked)', false, err);
  }

  try {
    await setDoc(doc(db, 'growthAudits', `audit-${Date.now()}`), {
      businessName: 'Test Audit',
      createdAt: now,
    });
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in growthAudits (locked)', false, null);
  } catch (err) {
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in growthAudits (locked)', false, err);
  }

  try {
    await setDoc(doc(db, 'subscribers', `sub-${Date.now()}`), {
      email: 'sub@example.com',
      createdAt: now,
    });
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in subscribers (locked)', false, null);
  } catch (err) {
    recordResult('1E Hidden Features Lock', 'Anonymous cannot create in subscribers (locked)', false, err);
  }

  // 1E.12 Seller owner updates own verificationStatus -> MUST BE DENIED
  const sellerUserEmail = `seller-usr-${Date.now()}@test.com`;
  const sellerUserCred = await createUserWithEmailAndPassword(auth, sellerUserEmail, 'Password123!');
  const sellerUserUid = sellerUserCred.user.uid;
  const sellerDocId = `seller-${Date.now()}`;
  await seedDocViaAdminRest('sellers', sellerDocId, {
    id: sellerDocId,
    userId: sellerUserUid,
    name: 'Seller Owner',
    phone: '+919830099999',
    email: sellerUserEmail,
    relationshipToProperty: 'Owner',
    verificationStatus: 'unverified',
    status: 'active',
    consent: true,
    createdAt: now,
    updatedAt: now,
  });

  await signInWithEmailAndPassword(auth, sellerUserEmail, 'Password123!');
  try {
    await updateDoc(doc(db, 'sellers', sellerDocId), {
      verificationStatus: 'verified',
    });
    recordResult('1E Seller Update Hardening', 'Seller owner cannot update own verificationStatus', false, null);
  } catch (err) {
    recordResult('1E Seller Update Hardening', 'Seller owner cannot update own verificationStatus', false, err);
  }

  // 1E.13 Seller owner updates contact/notes -> MUST BE ALLOWED
  try {
    await updateDoc(doc(db, 'sellers', sellerDocId), {
      notes: 'Available for calls after 6 PM',
      updatedAt: now,
    });
    recordResult('1E Seller Update Hardening', 'Seller owner can update own contact notes', true, null);
  } catch (err) {
    recordResult('1E Seller Update Hardening', 'Seller owner can update own contact notes', true, err);
  }

  // 1E.14 Partner changes a lead's assignedTo -> MUST BE DENIED
  const assignedLeadId = `lead-assigned-${Date.now()}`;
  await seedDocViaAdminRest('leads', assignedLeadId, {
    id: assignedLeadId,
    name: 'Target Buyer',
    phone: '+919830011111',
    leadType: 'buyer',
    vertical: 'real-estate',
    assignedTo: brokerAUid,
    status: 'new',
    consent: true,
    createdAt: now,
  });

  await signInWithEmailAndPassword(auth, brokerAEmail, 'Password123!');
  try {
    await updateDoc(doc(db, 'leads', assignedLeadId), {
      assignedTo: brokerBUid,
    });
    recordResult('1E Lead Update Hardening', "Partner cannot reassign lead's assignedTo field", false, null);
  } catch (err) {
    recordResult('1E Lead Update Hardening', "Partner cannot reassign lead's assignedTo field", false, err);
  }

  // 1E.15 Partner updates lead status and notes -> MUST BE ALLOWED
  try {
    await updateDoc(doc(db, 'leads', assignedLeadId), {
      status: 'contacted',
      notes: 'Spoke with buyer; scheduled call for tomorrow.',
      updatedAt: now,
    });
    recordResult('1E Lead Update Hardening', 'Partner can update lead status and notes', true, null);
  } catch (err) {
    recordResult('1E Lead Update Hardening', 'Partner can update lead status and notes', true, err);
  }

  // 1E.16 Client A reads Client B's campaign -> MUST BE DENIED
  const clientAEmail = `clientA-${Date.now()}@test.com`;
  const clientACred = await createUserWithEmailAndPassword(auth, clientAEmail, 'Password123!');
  const clientAUid = clientACred.user.uid;
  await seedDocViaAdminRest('users', clientAUid, {
    uid: clientAUid,
    email: clientAEmail,
    role: 'client',
    clientId: 'client-A',
    status: 'active',
    createdAt: now,
  });

  const clientBEmail = `clientB-${Date.now()}@test.com`;
  const clientBCred = await createUserWithEmailAndPassword(auth, clientBEmail, 'Password123!');
  const clientBUid = clientBCred.user.uid;
  await seedDocViaAdminRest('users', clientBUid, {
    uid: clientBUid,
    email: clientBEmail,
    role: 'client',
    clientId: 'client-B',
    status: 'active',
    createdAt: now,
  });

  const campBId = `camp-B-${Date.now()}`;
  await seedDocViaAdminRest('campaigns', campBId, {
    id: campBId,
    clientId: 'client-B',
    campaignName: 'South Kolkata Q4 Real Estate Campaign',
    status: 'active',
    createdAt: now,
  });

  await signInWithEmailAndPassword(auth, clientAEmail, 'Password123!');
  try {
    await getDoc(doc(db, 'campaigns', campBId));
    recordResult('1E Campaigns Isolation', "Client A cannot read Client B's campaign", false, null);
  } catch (err) {
    recordResult('1E Campaigns Isolation', "Client A cannot read Client B's campaign", false, err);
  }

  // 1E.17 Client B reads own campaign -> MUST BE ALLOWED
  await signInWithEmailAndPassword(auth, clientBEmail, 'Password123!');
  try {
    const snap = await getDoc(doc(db, 'campaigns', campBId));
    if (snap.exists()) {
      recordResult('1E Campaigns Isolation', "Client B can read own campaign", true, null);
    } else {
      recordResult('1E Campaigns Isolation', "Client B can read own campaign", true, new Error('Document not found'));
    }
  } catch (err) {
    recordResult('1E Campaigns Isolation', "Client B can read own campaign", true, err);
  }

  // 1E.18 Project Inventory public read only when parent project is live
  const liveProjId = `proj-live-${Date.now()}`;
  await seedDocViaAdminRest('projects', liveProjId, {
    id: liveProjId,
    title: 'Heritage Enclave',
    verificationStatus: 'verified',
    marketingStatus: 'live',
  });

  const draftProjId = `proj-draft-${Date.now()}`;
  await seedDocViaAdminRest('projects', draftProjId, {
    id: draftProjId,
    title: 'Secret Upcoming Tower',
    verificationStatus: 'unverified',
    marketingStatus: 'draft',
  });

  const liveInvId = `inv-live-${Date.now()}`;
  await seedDocViaAdminRest('projectInventory', liveInvId, {
    id: liveInvId,
    projectId: liveProjId,
    unitNumber: 'Tower 1 - 402',
    availabilityStatus: 'available',
  });

  const draftInvId = `inv-draft-${Date.now()}`;
  await seedDocViaAdminRest('projectInventory', draftInvId, {
    id: draftInvId,
    projectId: draftProjId,
    unitNumber: 'Tower 2 - 1001',
    availabilityStatus: 'available',
  });

  await signOut(auth); // Public unauthenticated
  try {
    const snap = await getDoc(doc(db, 'projectInventory', liveInvId));
    if (snap.exists()) {
      recordResult('1E Project Inventory Live Gate', 'Public can read unit of live verified project', true, null);
    } else {
      recordResult('1E Project Inventory Live Gate', 'Public can read unit of live verified project', true, new Error('Not found'));
    }
  } catch (err) {
    recordResult('1E Project Inventory Live Gate', 'Public can read unit of live verified project', true, err);
  }

  try {
    await getDoc(doc(db, 'projectInventory', draftInvId));
    recordResult('1E Project Inventory Live Gate', 'Public cannot read unit of unverified/draft project', false, null);
  } catch (err) {
    recordResult('1E Project Inventory Live Gate', 'Public cannot read unit of unverified/draft project', false, err);
  }

  // 1E.19 Property create requires consent == true
  await signInWithEmailAndPassword(auth, brokerAEmail, 'Password123!');
  try {
    await setDoc(doc(db, 'properties', `prop-no-consent-${Date.now()}`), {
      id: `prop-no-consent-${Date.now()}`,
      title: 'Flat without Consent',
      category: 'resale',
      propertyType: 'Apartment',
      expectedPrice: 5000000,
      areaSqFt: 1100,
      brokerId: brokerAUid,
      consent: false, // NO CONSENT
      createdAt: now,
    });
    recordResult('1E Property Validation', 'Property create without consent=true must be rejected', false, null);
  } catch (err) {
    recordResult('1E Property Validation', 'Property create without consent=true must be rejected', false, err);
  }

  // 1E.20 Property create photos capped at 20
  const excessPhotos = Array(25).fill('https://example.com/photo.jpg');
  try {
    await setDoc(doc(db, 'properties', `prop-too-many-photos-${Date.now()}`), {
      id: `prop-too-many-photos-${Date.now()}`,
      title: 'Flat with 25 Photos',
      category: 'resale',
      propertyType: 'Apartment',
      expectedPrice: 5000000,
      areaSqFt: 1100,
      brokerId: brokerAUid,
      photos: excessPhotos,
      consent: true,
      createdAt: now,
    });
    recordResult('1E Property Validation', 'Property create with > 20 photos must be rejected', false, null);
  } catch (err) {
    recordResult('1E Property Validation', 'Property create with > 20 photos must be rejected', false, err);
  }

  // 1E.21 BuyerRequirement create rejecting client-set score/otpVerified
  try {
    await setDoc(doc(db, 'buyerRequirements', `req-score-tamper-${Date.now()}`), {
      id: `req-score-tamper-${Date.now()}`,
      buyerName: 'Score Tamperer',
      phone: '+919830022222',
      score: 99, // FORBIDDEN
      intent: 'high', // FORBIDDEN
      consent: true,
      createdAt: now,
    });
    recordResult('1E Buyer Requirement Safeguards', 'BuyerRequirement with client-set score/intent must be rejected', false, null);
  } catch (err) {
    recordResult('1E Buyer Requirement Safeguards', 'BuyerRequirement with client-set score/intent must be rejected', false, err);
  }

  // --- 1F. Specific Post-Security Review Edge-Case Verifications ---
  // 1F.1 Pending broker cannot set own status to active
  const pendingBrokerEmail = `pending-broker-${Date.now()}@test.com`;
  const pendingBrokerCred = await createUserWithEmailAndPassword(auth, pendingBrokerEmail, 'Password123!');
  const pendingBrokerUid = pendingBrokerCred.user.uid;
  await setDoc(doc(db, 'users', pendingBrokerUid), {
    uid: pendingBrokerUid,
    email: pendingBrokerEmail,
    role: 'broker',
    status: 'pending',
    createdAt: now,
  });

  try {
    await updateDoc(doc(db, 'users', pendingBrokerUid), {
      status: 'active',
      updatedAt: new Date().toISOString(),
    });
    recordResult('1F User Safeguards', 'Pending broker cannot set own status to active', false, null);
  } catch (err) {
    recordResult('1F User Safeguards', 'Pending broker cannot set own status to active', false, err);
  }

  // 1F.2 User cannot set isVerified on own profile
  try {
    await updateDoc(doc(db, 'users', pendingBrokerUid), {
      isVerified: true,
      updatedAt: new Date().toISOString(),
    });
    recordResult('1F User Safeguards', 'User cannot self-assign isVerified', false, null);
  } catch (err) {
    recordResult('1F User Safeguards', 'User cannot self-assign isVerified', false, err);
  }

  // 1F.3 User cannot set verificationStatus on own profile
  try {
    await updateDoc(doc(db, 'users', pendingBrokerUid), {
      verificationStatus: 'verified',
      updatedAt: new Date().toISOString(),
    });
    recordResult('1F User Safeguards', 'User cannot self-assign verificationStatus', false, null);
  } catch (err) {
    recordResult('1F User Safeguards', 'User cannot self-assign verificationStatus', false, err);
  }

  // 1F.4 User cannot set agreementSignedCopyUrl on own profile
  try {
    await updateDoc(doc(db, 'users', pendingBrokerUid), {
      agreementSignedCopyUrl: 'https://attacker.com/fake-agreement.pdf',
      updatedAt: new Date().toISOString(),
    });
    recordResult('1F User Safeguards', 'User cannot set agreementSignedCopyUrl', false, null);
  } catch (err) {
    recordResult('1F User Safeguards', 'User cannot set agreementSignedCopyUrl', false, err);
  }

  // 1F.5 Users create: reject client-set verificationStatus 'verified' or 'approved'
  const maliciousUserEmail = `malicious-user-${Date.now()}@example.com`;
  const malCred = await createUserWithEmailAndPassword(auth, maliciousUserEmail, 'Password123!');
  const malUid = malCred.user.uid;
  try {
    await setDoc(doc(db, 'users', malUid), {
      uid: malUid,
      email: maliciousUserEmail,
      displayName: 'Malicious User',
      role: 'user',
      primaryAccountType: 'buyer',
      verificationStatus: 'verified', // FORBIDDEN
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
    recordResult('1F User Safeguards', 'User create with verificationStatus="verified" must be rejected', false, null);
  } catch (err) {
    recordResult('1F User Safeguards', 'User create with verificationStatus="verified" must be rejected', false, err);
  }

  try {
    await setDoc(doc(db, 'users', malUid), {
      uid: malUid,
      email: maliciousUserEmail,
      displayName: 'Malicious User',
      role: 'user',
      primaryAccountType: 'buyer',
      verificationStatus: 'approved', // FORBIDDEN
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
    recordResult('1F User Safeguards', 'User create with verificationStatus="approved" must be rejected', false, null);
  } catch (err) {
    recordResult('1F User Safeguards', 'User create with verificationStatus="approved" must be rejected', false, err);
  }

  // Allow user create with unverified or omitted
  try {
    await setDoc(doc(db, 'users', malUid), {
      uid: malUid,
      email: maliciousUserEmail,
      displayName: 'Legitimate User',
      role: 'user',
      primaryAccountType: 'buyer',
      verificationStatus: 'unverified',
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
    recordResult('1F User Safeguards', 'User create with verificationStatus="unverified" is allowed', true, null);
  } catch (err) {
    recordResult('1F User Safeguards', 'User create with verificationStatus="unverified" is allowed', true, err);
  }

  // 1F.6 Property approved via admin flow (isPubliclyListed: true, verificationStatus: 'live') IS readable by unauthenticated visitor
  const adminLivePropId = `prop-admin-live-${Date.now()}`;
  await seedDocViaAdminRest('properties', adminLivePropId, {
    id: adminLivePropId,
    title: 'Admin Approved Penthouse on Park Street',
    isPubliclyListed: true,
    verificationStatus: 'live',
    price: 15000000,
    brokerId: brokerAUid,
    sellerConfirmed: true,
    documentsSeen: true,
    visitedByLeadoosia: true,
    createdAt: now,
  });

  const pendingPropId = `prop-pending-${Date.now()}`;
  await seedDocViaAdminRest('properties', pendingPropId, {
    id: pendingPropId,
    title: 'Pending Unapproved Villa',
    isPubliclyListed: false,
    verificationStatus: 'pending-review',
    price: 8500000,
    brokerId: brokerAUid,
    createdAt: now,
  });

  await signOut(auth); // Sign out -> unauthenticated visitor
  try {
    const liveSnap = await getDoc(doc(db, 'properties', adminLivePropId));
    if (liveSnap.exists()) {
      recordResult('1F Property Public Read', 'Property approved via admin flow (live) IS readable by unauthenticated visitor', true, null);
    } else {
      recordResult('1F Property Public Read', 'Property approved via admin flow (live) IS readable by unauthenticated visitor', true, new Error('Document not found'));
    }
  } catch (err) {
    recordResult('1F Property Public Read', 'Property approved via admin flow (live) IS readable by unauthenticated visitor', true, err);
  }

  // Pending property is NOT readable by unauthenticated visitor
  try {
    await getDoc(doc(db, 'properties', pendingPropId));
    recordResult('1F Property Public Read', 'Pending unapproved property is NOT readable by unauthenticated visitor', false, null);
  } catch (err) {
    recordResult('1F Property Public Read', 'Pending unapproved property is NOT readable by unauthenticated visitor', false, err);
  }

  // =========================================================================
  // 1G. REAL APP FORMS & COMPOSITE INTAKE FLOWS (VERIFY PAYLOAD BUILDERS)
  // =========================================================================
  console.log('\n--- 1G. Testing Real App Form Builders & End-to-End Intakes ---');

  // Helper clean function matching DataService.cleanFirestoreData
  function cleanPayload(data) {
    if (data === null || data === undefined) return null;
    if (Array.isArray(data)) return data.map(cleanPayload).filter(v => v !== undefined);
    if (typeof data === 'object' && !(data instanceof Date)) {
      const res = {};
      for (const [k, v] of Object.entries(data)) {
        if (v !== undefined) {
          res[k] = cleanPayload(v);
        }
      }
      return res;
    }
    return data;
  }

  // 1G.1 Form 1: Logged-out Contact Form (/contact)
  await signOut(auth); // Unauthenticated visitor
  const contactLeadId = `lead-contact-1g-${Date.now()}`;
  const rawContactInput = {
    name: 'Debashis Sen',
    phone: '+919830555666',
    email: 'debashis.sen@example.com',
    leadType: 'general',
    source: 'Contact Page (Enquiry Form)',
    landingPage: '/contact',
    notes: '[Role: Buyer] Interested in Newtown properties',
    industry: 'real-estate',
    consent: true,
    industryData: {
      userRole: 'Buyer',
      submittedAt: now,
    },
  };
  // Real payload built by DataService.createLead for public client:
  const contactPublicPayload = cleanPayload({
    id: contactLeadId,
    name: rawContactInput.name,
    phone: rawContactInput.phone,
    email: rawContactInput.email,
    leadType: rawContactInput.leadType,
    source: rawContactInput.source,
    landingPage: rawContactInput.landingPage,
    industry: rawContactInput.industry,
    vertical: rawContactInput.industry,
    consent: rawContactInput.consent,
    createdAt: now,
    notes: rawContactInput.notes,
    industryData: rawContactInput.industryData,
  });

  try {
    await setDoc(doc(db, 'leads', contactLeadId), contactPublicPayload);
    recordResult('1G Real Form Payloads', 'Logged-out contact form payload writes successfully to /leads', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Logged-out contact form payload writes successfully to /leads', true, err);
  }

  // Contact form denial: invalid phone (< 10 digits)
  try {
    const invalidPhoneLeadId = `lead-invalid-phone-${Date.now()}`;
    await setDoc(doc(db, 'leads', invalidPhoneLeadId), {
      ...contactPublicPayload,
      id: invalidPhoneLeadId,
      phone: '98301',
    });
    recordResult('1G Real Form Payloads', 'Reject contact form write with phone < 10 digits', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject contact form write with phone < 10 digits', false, err);
  }

  // Contact form denial: client attempting to inject server-controlled status/score
  try {
    const injectedLeadId = `lead-injected-${Date.now()}`;
    await setDoc(doc(db, 'leads', injectedLeadId), {
      ...contactPublicPayload,
      id: injectedLeadId,
      status: 'converted',
      score: 99,
    });
    recordResult('1G Real Form Payloads', 'Reject contact form with client-set status or score', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject contact form with client-set status or score', false, err);
  }

  // 1G.2 Form 2: Logged-out Buyer Requirement Form (/real-estate/buy)
  await signOut(auth); // Unauthenticated buyer
  const buyerReqDocId = `req-1g-${Date.now()}`;
  const rawBuyerReqData = {
    vertical: 'real-estate',
    category: 'resale',
    buyerName: 'Priyanka Ghosh',
    phone: '+919830777888',
    email: 'priyanka.ghosh@example.com',
    preferredContactMethod: 'Phone',
    preferredLocation: 'Salt Lake Sector 1',
    targetCities: ['Kolkata'],
    budgetMin: 8000000,
    budgetMax: 12000000,
    budgetRangeDisplay: '₹80,00,000 - ₹1,20,00,000',
    bhkPreferences: ['3 BHK', '4 BHK'],
    propertyTypes: ['Apartment / Flat'],
    parkingRequired: true,
    purchaseTimeline: '3-6 Months',
    consent: true,
    status: 'submitted',
    createdAt: now,
    updatedAt: now,
  };
  // Real payload built by DataService.createBuyerRequirement (strips score, intent, matchedCount, otpVerified):
  const buyerReqCleanPayload = cleanPayload(rawBuyerReqData);
  buyerReqCleanPayload.id = buyerReqDocId;

  try {
    await setDoc(doc(db, 'buyerRequirements', buyerReqDocId), buyerReqCleanPayload);
    recordResult('1G Real Form Payloads', 'Logged-out buyer requirement payload writes successfully to /buyerRequirements', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Logged-out buyer requirement payload writes successfully to /buyerRequirements', true, err);
  }

  // Buyer requirement secondary lead payload
  const buyerSecondaryLeadId = `lead-buyer-sec-${Date.now()}`;
  const buyerSecondaryLeadPayload = cleanPayload({
    id: buyerSecondaryLeadId,
    name: rawBuyerReqData.buyerName,
    phone: rawBuyerReqData.phone,
    email: rawBuyerReqData.email,
    leadType: 'general',
    source: 'Buyer Requirement Portal',
    landingPage: '/real-estate/buy',
    industry: 'real-estate',
    vertical: 'real-estate',
    consent: true,
    createdAt: now,
    industryData: {
      demandType: 'buyer-requirement',
      buyerRequirementId: buyerReqDocId,
      bhk: '3 BHK, 4 BHK',
      propertyType: 'Apartment / Flat',
      preferredLocation: rawBuyerReqData.preferredLocation,
      timeline: rawBuyerReqData.purchaseTimeline,
      qualificationScore: 75,
    },
    notes: 'Buyer Requirement: 3 BHK in Salt Lake Sector 1',
  });

  try {
    await setDoc(doc(db, 'leads', buyerSecondaryLeadId), buyerSecondaryLeadPayload);
    recordResult('1G Real Form Payloads', 'Buyer requirement secondary lead writes successfully to /leads', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Buyer requirement secondary lead writes successfully to /leads', true, err);
  }

  // Buyer requirement denial: client-set score or intent
  try {
    const maliciousBuyerReqId = `req-mal-${Date.now()}`;
    await setDoc(doc(db, 'buyerRequirements', maliciousBuyerReqId), {
      ...buyerReqCleanPayload,
      id: maliciousBuyerReqId,
      score: 95,
      intent: 'high',
    });
    recordResult('1G Real Form Payloads', 'Reject buyer requirement with client-set score or intent', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject buyer requirement with client-set score or intent', false, err);
  }

  // 1G.3 Form 3: Logged-in Pending Broker Listing (/real-estate/sell, step 5)
  const brokerUserEmail = `pending-broker-1g-${Date.now()}@test.com`;
  const brokerUserCred = await createUserWithEmailAndPassword(auth, brokerUserEmail, 'BrokerPass123!');
  const brokerUserUid = brokerUserCred.user.uid;

  await seedDocViaAdminRest('users', brokerUserUid, {
    uid: brokerUserUid,
    email: brokerUserEmail,
    role: 'broker',
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  });

  await signInWithEmailAndPassword(auth, brokerUserEmail, 'BrokerPass123!');

  // Step 1: createSeller with userId: brokerUserUid
  const brokerSellerDocId = `seller-1g-${Date.now()}`;
  const brokerPropDocId = `prop-broker-1g-${Date.now()}`;
  const brokerSellerPayload = cleanPayload({
    id: brokerSellerDocId,
    name: 'Suman Roy (Broker Client)',
    phone: '+919830888999',
    email: 'suman.roy@example.com',
    relationshipToProperty: 'Broker',
    verificationStatus: 'unverified',
    workingWithOtherBroker: false,
    status: 'active',
    propertyIds: [brokerPropDocId],
    consent: true,
    userId: brokerUserUid,
    createdAt: now,
    updatedAt: now,
  });

  try {
    await setDoc(doc(db, 'sellers', brokerSellerDocId), brokerSellerPayload);
    recordResult('1G Real Form Payloads', 'Pending broker creates /sellers record with userId linkage', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Pending broker creates /sellers record with userId linkage', true, err);
  }

  // Step 2: createProperty with sellerId (seller doc id), brokerId: brokerUserUid, userId: brokerUserUid
  const brokerPropPayload = cleanPayload({
    id: brokerPropDocId,
    category: 'resale',
    sellerId: brokerSellerDocId,
    brokerId: brokerUserUid,
    userId: brokerUserUid,
    title: 'Modern 3 BHK in Mani Casadona Rajarhat',
    propertyType: 'Apartment / Flat',
    address: {
      locality: 'Action Area II',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700135',
      fullAddress: 'Tower 4, Flat 8C, Mani Casadona, Newtown Rajarhat',
    },
    bhk: '3 BHK',
    areaSqFt: 1550,
    floor: '8',
    totalFloors: '18',
    propertyAgeYears: 2,
    furnishing: 'Semi-Furnished',
    parkingStatus: '1 Covered',
    expectedPrice: 9200000,
    pricePerSqFt: 5935,
    expectedSellingTime: '3-6 Months',
    possession: 'Ready to Move',
    ownership: 'Freehold',
    loanStatus: 'No Existing Loan (Clear)',
    documents: [],
    missingDocuments: [],
    exclusivity: { isExclusive: false, agreementStatus: 'not_requested' },
    photos: [],
    consent: true,
    requestFreeValuation: true,
    verificationStatus: 'submitted',
    legalReviewStatus: 'pending',
    isPubliclyListed: false,
    matchedBuyersCount: 0,
    siteVisitsCount: 0,
    createdAt: now,
    updatedAt: now,
  });

  try {
    await setDoc(doc(db, 'properties', brokerPropDocId), brokerPropPayload);
    recordResult('1G Real Form Payloads', 'Pending broker creates /properties record with seller doc id relation', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Pending broker creates /properties record with seller doc id relation', true, err);
  }

  // Step 3: secondary lead creation
  const brokerLeadDocId = `lead-broker-sec-${Date.now()}`;
  const brokerSecondaryLeadPayload = cleanPayload({
    id: brokerLeadDocId,
    name: 'Suman Roy (Broker Client)',
    phone: '+919830888999',
    email: 'suman.roy@example.com',
    leadType: 'specific',
    source: 'Sell My Property Intake Portal',
    landingPage: '/real-estate/sell',
    industry: 'real-estate',
    vertical: 'real-estate',
    consent: true,
    userId: brokerUserUid,
    createdAt: now,
    industryData: {
      demandType: 'property-seller',
      propertyId: brokerPropDocId,
      sellerId: brokerSellerDocId,
      propertyTitle: brokerPropPayload.title,
      expectedPrice: brokerPropPayload.expectedPrice,
    },
    notes: 'Resale Property Intake by broker',
  });

  try {
    await setDoc(doc(db, 'leads', brokerLeadDocId), brokerSecondaryLeadPayload);
    recordResult('1G Real Form Payloads', 'Pending broker intake creates secondary lead in /leads', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Pending broker intake creates secondary lead in /leads', true, err);
  }

  // Denial: Pending broker attempting to self-publish property
  try {
    const selfPublishPropId = `prop-self-pub-${Date.now()}`;
    await setDoc(doc(db, 'properties', selfPublishPropId), {
      ...brokerPropPayload,
      id: selfPublishPropId,
      isPubliclyListed: true,
    });
    recordResult('1G Real Form Payloads', 'Reject broker creating property with isPubliclyListed=true', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject broker creating property with isPubliclyListed=true', false, err);
  }

  // Denial: Pending broker attempting to set verificationStatus='live'
  try {
    const livePropId = `prop-live-hack-${Date.now()}`;
    await setDoc(doc(db, 'properties', livePropId), {
      ...brokerPropPayload,
      id: livePropId,
      verificationStatus: 'live',
    });
    recordResult('1G Real Form Payloads', 'Reject broker creating property with verificationStatus=live', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject broker creating property with verificationStatus=live', false, err);
  }

  // Denial: Pending broker attempting to set trust badge
  try {
    const badgePropId = `prop-badge-hack-${Date.now()}`;
    await setDoc(doc(db, 'properties', badgePropId), {
      ...brokerPropPayload,
      id: badgePropId,
      sellerConfirmed: true,
    });
    recordResult('1G Real Form Payloads', 'Reject broker creating property with sellerConfirmed badge', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject broker creating property with sellerConfirmed badge', false, err);
  }

  // Denial: Broker attempting to link property to another user's seller document
  const victimSellerId = `seller-victim-${Date.now()}`;
  await seedDocViaAdminRest('sellers', victimSellerId, {
    id: victimSellerId,
    name: 'Victim Owner',
    phone: '+919830001111',
    userId: 'other-victim-user-uid',
    status: 'active',
  });
  try {
    const hijackPropId = `prop-hijack-${Date.now()}`;
    await setDoc(doc(db, 'properties', hijackPropId), {
      ...brokerPropPayload,
      id: hijackPropId,
      sellerId: victimSellerId,
    });
    recordResult('1G Real Form Payloads', 'Reject broker linking property to another user seller document', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject broker linking property to another user seller document', false, err);
  }

  // 1G.4 Form 4: Logged-in Seller / Owner Listing (/real-estate/sell, step 5)
  const ownerUserEmail = `owner-seller-1g-${Date.now()}@test.com`;
  const ownerUserCred = await createUserWithEmailAndPassword(auth, ownerUserEmail, 'OwnerPass123!');
  const ownerUserUid = ownerUserCred.user.uid;

  await seedDocViaAdminRest('users', ownerUserUid, {
    uid: ownerUserUid,
    email: ownerUserEmail,
    role: 'seller',
    status: 'active',
    createdAt: now,
    updatedAt: now,
  });

  await signInWithEmailAndPassword(auth, ownerUserEmail, 'OwnerPass123!');

  // Owner creates seller doc
  const ownerSellerDocId = `seller-owner-1g-${Date.now()}`;
  const ownerPropDocId = `prop-owner-1g-${Date.now()}`;
  const ownerSellerPayload = cleanPayload({
    id: ownerSellerDocId,
    name: 'Pranab Mukherjee',
    phone: '+919830999000',
    email: 'pranab.mukherjee@example.com',
    relationshipToProperty: 'Owner',
    verificationStatus: 'unverified',
    workingWithOtherBroker: false,
    status: 'active',
    propertyIds: [ownerPropDocId],
    consent: true,
    userId: ownerUserUid,
    createdAt: now,
    updatedAt: now,
  });

  try {
    await setDoc(doc(db, 'sellers', ownerSellerDocId), ownerSellerPayload);
    recordResult('1G Real Form Payloads', 'Logged-in seller creates /sellers record with userId linkage', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Logged-in seller creates /sellers record with userId linkage', true, err);
  }

  // Owner creates property doc (no brokerId, userId: ownerUserUid, sellerId: ownerSellerDocId)
  const ownerPropPayload = cleanPayload({
    id: ownerPropDocId,
    category: 'resale',
    sellerId: ownerSellerDocId,
    userId: ownerUserUid,
    title: 'Spacious 2 BHK in Hiland Park EM Bypass',
    propertyType: 'Apartment / Flat',
    address: {
      locality: 'Santoshpur / EM Bypass',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700075',
      fullAddress: 'Tower 2, Flat 11A, Hiland Park, 1925 Chak Garia',
    },
    bhk: '2 BHK',
    areaSqFt: 1100,
    floor: '11',
    totalFloors: '28',
    propertyAgeYears: 8,
    furnishing: 'Unfurnished',
    parkingStatus: '1 Open',
    expectedPrice: 6500000,
    pricePerSqFt: 5909,
    expectedSellingTime: '1-3 Months',
    possession: 'Ready to Move',
    ownership: 'Freehold',
    loanStatus: 'No Existing Loan (Clear)',
    documents: [],
    missingDocuments: [],
    exclusivity: { isExclusive: false, agreementStatus: 'not_requested' },
    photos: [],
    consent: true,
    requestFreeValuation: true,
    verificationStatus: 'submitted',
    legalReviewStatus: 'pending',
    isPubliclyListed: false,
    matchedBuyersCount: 0,
    siteVisitsCount: 0,
    createdAt: now,
    updatedAt: now,
  });

  try {
    await setDoc(doc(db, 'properties', ownerPropDocId), ownerPropPayload);
    recordResult('1G Real Form Payloads', 'Logged-in seller creates /properties record with seller doc id relation', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Logged-in seller creates /properties record with seller doc id relation', true, err);
  }

  // Owner creates secondary lead
  const ownerLeadDocId = `lead-owner-sec-${Date.now()}`;
  const ownerSecondaryLeadPayload = cleanPayload({
    id: ownerLeadDocId,
    name: 'Pranab Mukherjee',
    phone: '+919830999000',
    email: 'pranab.mukherjee@example.com',
    leadType: 'specific',
    source: 'Sell My Property Intake Portal',
    landingPage: '/real-estate/sell',
    industry: 'real-estate',
    vertical: 'real-estate',
    consent: true,
    userId: ownerUserUid,
    createdAt: now,
    industryData: {
      demandType: 'property-seller',
      propertyId: ownerPropDocId,
      sellerId: ownerSellerDocId,
      propertyTitle: ownerPropPayload.title,
      expectedPrice: ownerPropPayload.expectedPrice,
    },
    notes: 'Resale Property Intake by owner',
  });

  try {
    await setDoc(doc(db, 'leads', ownerLeadDocId), ownerSecondaryLeadPayload);
    recordResult('1G Real Form Payloads', 'Logged-in seller intake creates secondary lead in /leads', true, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Logged-in seller intake creates secondary lead in /leads', true, err);
  }

  // Denial: Logged-out visitor cannot create property
  await signOut(auth);
  try {
    const anonPropId = `prop-anon-${Date.now()}`;
    await setDoc(doc(db, 'properties', anonPropId), {
      ...ownerPropPayload,
      id: anonPropId,
    });
    recordResult('1G Real Form Payloads', 'Reject unauthenticated visitor creating property', false, null);
  } catch (err) {
    recordResult('1G Real Form Payloads', 'Reject unauthenticated visitor creating property', false, err);
  }

  // =========================================================================
  // SUMMARY
  // =========================================================================
  console.log('\n================================================================');
  console.log('SUMMARY OF EXTENDED RULES EMULATOR TEST RESULTS');
  console.log('================================================================');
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
