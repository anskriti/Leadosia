/**
 * Integration test script for App Flows, Admin CRM, and Client Portal
 * Running against Firebase Auth and Firestore Emulators.
 */

const { initializeApp } = require('firebase/app');
const {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  getDoc,
  setDoc,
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

  const fieldsPayload = {};
  for (const [key, value] of Object.entries(fields)) {
    fieldsPayload[key] = toFirestoreValue(value);
  }

  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer owner',
    },
    body: JSON.stringify({ fields: fieldsPayload }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to seed ${collectionName}/${docId}: ${res.status} ${errText}`);
  }
}

let passed = 0;
let failed = 0;

function report(name, success, details) {
  if (success) {
    passed++;
    console.log(`✅ PASS | ${name}`);
  } else {
    failed++;
    console.error(`❌ FAIL | ${name}: ${details || 'Assertion failed'}`);
  }
}

async function run() {
  console.log('\n================================================================');
  console.log('TESTING REAL APP FLOWS, ADMIN CRM, & CLIENT PORTAL AGAINST EMULATOR');
  console.log('================================================================\n');

  try {
    // -------------------------------------------------------------
    // SETUP: Seed Admin and Approved Legal Document
    // -------------------------------------------------------------
    console.log('--- 0. Setup: Creating Super Admin and Legal Document ---');
    const adminEmail = `superadmin-${Date.now()}@leadosia.com`;
    const adminCred = await createUserWithEmailAndPassword(auth, adminEmail, 'AdminPassword123!');
    const adminUid = adminCred.user.uid;

    await seedDocViaAdminRest('users', adminUid, {
      uid: adminUid,
      email: adminEmail,
      displayName: 'Super Admin',
      role: 'superAdmin',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // Seed approved broker agreement
    const agreementDocId = 'broker-agreement-v1.0';
    await seedDocViaAdminRest('legalDocuments', agreementDocId, {
      documentType: 'broker-agreement',
      version: '1.0',
      title: 'Master Broker Agreement',
      content: '# Terms of Co-Broking\nApproved terms for all partners.',
      effectiveDate: '2026-01-01',
      status: 'approved',
      createdBy: adminUid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    console.log('Setup completed.\n');

    // -------------------------------------------------------------
    // 1. Real Signup + Onboarding: Buyer
    // -------------------------------------------------------------
    console.log('--- 1. Testing Real Buyer Signup & Onboarding Flow ---');
    const buyerEmail = `buyer-${Date.now()}@example.com`;
    const buyerCred = await createUserWithEmailAndPassword(auth, buyerEmail, 'Password123!');
    const buyerUid = buyerCred.user.uid;

    // 1a. Buyer profile creation (matching lib/firebase/auth.ts signUpWithEmail)
    let buyerSignupSuccess = false;
    try {
      const now = new Date().toISOString();
      await setDoc(doc(db, 'users', buyerUid), {
        uid: buyerUid,
        email: buyerEmail,
        displayName: 'John Buyer',
        name: 'John Buyer',
        role: 'user', // As set in signUpWithEmail
        primaryAccountType: 'buyer',
        onboarding: {
          buyerCompleted: false,
          sellerCompleted: false,
          brokerCompleted: false,
          step: 1,
        },
        emailVerified: false,
        authProvider: 'password',
        status: 'active',
        createdAt: now,
        updatedAt: now,
      });
      buyerSignupSuccess = true;
    } catch (e) {
      console.error('Buyer signup error:', e);
      buyerSignupSuccess = false;
    }
    report('Buyer user profile creation (role: user, status: active)', buyerSignupSuccess);

    // Verify role field exists on buyer profile
    const buyerSnap = await getDoc(doc(db, 'users', buyerUid));
    const buyerData = buyerSnap.data();
    report(
      'Buyer profile contains role field == "user"',
      buyerData && buyerData.role === 'user',
      `Got role: ${buyerData?.role}`
    );

    // 1b. Buyer onboarding completion (matching app/onboarding/page.tsx handleCompleteBuyerOnboarding)
    let buyerOnboardingSuccess = false;
    try {
      await updateDoc(doc(db, 'users', buyerUid), {
        primaryAccountType: 'buyer',
        onboarding: {
          buyerCompleted: true,
          sellerCompleted: false,
          step: 2,
          completedAt: new Date().toISOString(),
        },
        buyerPreferences: {
          propertyTypes: ['2bhk', '3bhk'],
          assistanceNeeded: ['site-visit', 'legal-review'],
          preferredLocation: 'New Town, Kolkata',
          approximateBudget: '75L - 1Cr',
          purchaseTimeline: 'Within 3 months',
          updatedAt: new Date().toISOString(),
        },
        updatedAt: new Date().toISOString(),
      });
      buyerOnboardingSuccess = true;
    } catch (e) {
      console.error('Buyer onboarding error:', e);
      buyerOnboardingSuccess = false;
    }
    report('Buyer onboarding preferences update succeeds without permission-denied', buyerOnboardingSuccess);

    // -------------------------------------------------------------
    // 2. Real Signup + Onboarding: Broker
    // -------------------------------------------------------------
    console.log('\n--- 2. Testing Real Broker Signup & Onboarding Flow ---');
    const brokerEmail = `broker-${Date.now()}@example.com`;
    const brokerCred = await createUserWithEmailAndPassword(auth, brokerEmail, 'BrokerPassword123!');
    const brokerUid = brokerCred.user.uid;

    // 2a. Broker profile creation (matching lib/firebase/auth.ts signUpWithEmail with primaryAccountType == 'broker')
    let brokerSignupSuccess = false;
    try {
      const now = new Date().toISOString();
      await setDoc(doc(db, 'users', brokerUid), {
        uid: brokerUid,
        email: brokerEmail,
        displayName: 'Apex Realty Broker',
        name: 'Apex Realty Broker',
        role: 'broker', // As set in signUpWithEmail
        primaryAccountType: 'broker',
        onboarding: {
          buyerCompleted: false,
          sellerCompleted: false,
          brokerCompleted: false,
          step: 1,
        },
        emailVerified: false,
        authProvider: 'password',
        status: 'pending', // Account stays pending review until admin verifies
        createdAt: now,
        updatedAt: now,
      });
      brokerSignupSuccess = true;
    } catch (e) {
      console.error('Broker signup error:', e);
      brokerSignupSuccess = false;
    }
    report('Broker user profile creation (role: broker, status: pending)', brokerSignupSuccess);

    const brokerSnap = await getDoc(doc(db, 'users', brokerUid));
    const brokerData = brokerSnap.data();
    report(
      'Broker profile contains role field == "broker"',
      brokerData && brokerData.role === 'broker',
      `Got role: ${brokerData?.role}`
    );

    // 2b. Broker onboarding: legal acceptance in /legalAcceptances
    let brokerAcceptanceSuccess = false;
    const acceptanceDocId = `accept-${brokerUid}-${Date.now()}`;
    try {
      await setDoc(doc(db, 'legalAcceptances', acceptanceDocId), {
        id: acceptanceDocId,
        userId: brokerUid,
        documentType: 'broker-agreement',
        version: '1.0',
        acceptedAt: serverTimestamp(),
      });
      brokerAcceptanceSuccess = true;
    } catch (e) {
      console.error('Broker acceptance error:', e);
      brokerAcceptanceSuccess = false;
    }
    report('Broker records legal agreement acceptance in /legalAcceptances', brokerAcceptanceSuccess);

    // 2c. Broker onboarding completion (matching app/onboarding/page.tsx handleCompleteBrokerOnboarding)
    let brokerOnboardingSuccess = false;
    try {
      await updateDoc(doc(db, 'users', brokerUid), {
        role: 'broker',
        primaryAccountType: 'broker',
        status: 'pending',
        onboarding: {
          buyerCompleted: false,
          sellerCompleted: false,
          brokerCompleted: true,
          step: 2,
          completedAt: new Date().toISOString(),
        },
        brokerPreferences: {
          agencyName: 'Apex Realty',
          brokerType: 'independent',
          localities: ['Salt Lake', 'New Town'],
          reraNumber: 'WBRERA/P/KOL/2026/001',
          agreementAccepted: true,
          agreementAcceptedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        updatedAt: new Date().toISOString(),
      });
      brokerOnboardingSuccess = true;
    } catch (e) {
      console.error('Broker onboarding error:', e);
      brokerOnboardingSuccess = false;
    }
    report('Broker onboarding preferences update succeeds without permission-denied', brokerOnboardingSuccess);

    // -------------------------------------------------------------
    // 3. User Role Safeguard Checks
    // -------------------------------------------------------------
    console.log('\n--- 3. Testing User Role Safeguards ---');
    // Sign back in as buyer
    await signInWithEmailAndPassword(auth, buyerEmail, 'Password123!');

    // 3a. User cannot self-assign role: 'admin'
    let selfAdminDenied = false;
    try {
      await updateDoc(doc(db, 'users', buyerUid), {
        role: 'admin',
      });
    } catch (e) {
      selfAdminDenied = true;
    }
    report('Deny user self-escalating role to admin', selfAdminDenied);

    // 3b. User cannot self-assign partnerId or clientId
    let selfPartnerDenied = false;
    try {
      await updateDoc(doc(db, 'users', buyerUid), {
        partnerId: 'partner-123',
      });
    } catch (e) {
      selfPartnerDenied = true;
    }
    report('Deny user self-assigning partnerId', selfPartnerDenied);

    // 3c. Pending broker cannot set own status to active
    await signInWithEmailAndPassword(auth, brokerEmail, 'BrokerPassword123!');
    let brokerSelfActivateDenied = false;
    try {
      await updateDoc(doc(db, 'users', brokerUid), {
        status: 'active',
      });
    } catch (e) {
      brokerSelfActivateDenied = true;
    }
    report('Deny pending broker self-activating status to active', brokerSelfActivateDenied);

    // 3d. User cannot set isVerified on own profile
    let selfVerifiedDenied = false;
    try {
      await updateDoc(doc(db, 'users', brokerUid), {
        isVerified: true,
      });
    } catch (e) {
      selfVerifiedDenied = true;
    }
    report('Deny user self-assigning isVerified', selfVerifiedDenied);

    // 3e. User cannot set verificationStatus on own profile
    let selfVerificationStatusDenied = false;
    try {
      await updateDoc(doc(db, 'users', brokerUid), {
        verificationStatus: 'verified',
      });
    } catch (e) {
      selfVerificationStatusDenied = true;
    }
    report('Deny user self-assigning verificationStatus', selfVerificationStatusDenied);

    // 3f. User cannot change agreementSignedCopyUrl
    let selfAgreementUrlDenied = false;
    try {
      await updateDoc(doc(db, 'users', brokerUid), {
        agreementSignedCopyUrl: 'https://attacker.com/fake.pdf',
      });
    } catch (e) {
      selfAgreementUrlDenied = true;
    }
    report('Deny user setting agreementSignedCopyUrl', selfAgreementUrlDenied);

    // 3g. User create with verificationStatus="verified" is blocked
    const malEmail = `mal-${Date.now()}@test.com`;
    const malCred = await createUserWithEmailAndPassword(auth, malEmail, 'Password123!');
    let malUserCreateDenied = false;
    try {
      await setDoc(doc(db, 'users', malCred.user.uid), {
        uid: malCred.user.uid,
        email: malEmail,
        displayName: 'Malicious',
        role: 'user',
        primaryAccountType: 'buyer',
        verificationStatus: 'verified',
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    } catch (e) {
      malUserCreateDenied = true;
    }
    report('Deny user create with verificationStatus="verified"', malUserCreateDenied);

    // -------------------------------------------------------------
    // 4. Admin CRM Operations
    // -------------------------------------------------------------
    console.log('\n--- 4. Testing Admin CRM Pages & Operations ---');
    await signInWithEmailAndPassword(auth, adminEmail, 'AdminPassword123!');

    // 4a. Admin creates and reads lead
    const leadId = `lead-${Date.now()}`;
    await setDoc(doc(db, 'leads', leadId), {
      name: 'Sample High-Intent Buyer',
      phone: '+919876543210',
      email: 'lead@example.com',
      vertical: 'real-estate',
      status: 'new',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    const adminLeadSnap = await getDoc(doc(db, 'leads', leadId));
    report('Admin reads lead (/admin/leads)', adminLeadSnap.exists());

    // 4b. Admin updates lead status and assigns to client
    let adminLeadUpdateSuccess = false;
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        status: 'delivered',
        assignedClientId: 'client-heritage-realty',
        assignedClientName: 'Heritage Realty',
        updatedAt: new Date().toISOString(),
      });
      adminLeadUpdateSuccess = true;
    } catch (e) {
      adminLeadUpdateSuccess = false;
    }
    report('Admin assigns lead to client and updates status', adminLeadUpdateSuccess);

    // 4c. Admin activates broker and saves signed copy URL (/admin/brokers)
    let adminActivateBrokerSuccess = false;
    try {
      await updateDoc(doc(db, 'users', brokerUid), {
        status: 'active',
        agreementSignedCopyUrl: 'https://storage.googleapis.com/leadosia/agreements/broker_signed.pdf',
        updatedAt: new Date().toISOString(),
      });
      adminActivateBrokerSuccess = true;
    } catch (e) {
      adminActivateBrokerSuccess = false;
    }
    report('Admin activates broker and uploads agreement URL (/admin/brokers)', adminActivateBrokerSuccess);

    // 4d. Admin approves property and awards badges (/admin/properties)
    const propertyId = `prop-${Date.now()}`;
    await setDoc(doc(db, 'properties', propertyId), {
      title: 'Luxury 3BHK Apartment in New Town',
      brokerId: brokerUid,
      verificationStatus: 'submitted',
      isPubliclyListed: false,
      consent: true,
      price: 9500000,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    let adminApprovePropertySuccess = false;
    try {
      await updateDoc(doc(db, 'properties', propertyId), {
        verificationStatus: 'live', // Admin "Approve & Publish Live" action sets 'live'
        isPubliclyListed: true,
        sellerConfirmed: true,
        documentsSeen: true,
        visitedByLeadoosia: true,
        updatedAt: new Date().toISOString(),
      });
      adminApprovePropertySuccess = true;
    } catch (e) {
      adminApprovePropertySuccess = false;
    }
    report('Admin approves property and sets 3 trust badges (verificationStatus: "live")', adminApprovePropertySuccess);

    // 4e. Seed a pending/unlisted property
    const pendingPropertyId = `prop-pending-${Date.now()}`;
    await setDoc(doc(db, 'properties', pendingPropertyId), {
      title: 'Unpublished Draft Property',
      brokerId: brokerUid,
      verificationStatus: 'pending-review',
      isPubliclyListed: false,
      consent: true,
      price: 6000000,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // 4f. Test unauthenticated visitor access on approved live property vs pending property
    await signOut(auth);
    let publicReadLiveSuccess = false;
    try {
      const snap = await getDoc(doc(db, 'properties', propertyId));
      if (snap.exists() && snap.data().isPubliclyListed === true && snap.data().verificationStatus === 'live') {
        publicReadLiveSuccess = true;
      }
    } catch (e) {
      publicReadLiveSuccess = false;
    }
    report('Unauthenticated visitor can read admin-approved live property', publicReadLiveSuccess);

    let publicReadPendingDenied = false;
    try {
      await getDoc(doc(db, 'properties', pendingPropertyId));
    } catch (e) {
      publicReadPendingDenied = true;
    }
    report('Unauthenticated visitor cannot read pending unapproved property', publicReadPendingDenied);

    // Sign back in as admin for client provisioning
    await signInWithEmailAndPassword(auth, adminEmail, 'AdminPassword123!');

    // -------------------------------------------------------------
    // 5. Client Portal Operations
    // -------------------------------------------------------------
    console.log('\n--- 5. Testing Client Portal Operations ---');
    const clientEmail = `client-${Date.now()}@heritage.com`;
    const clientCred = await createUserWithEmailAndPassword(auth, clientEmail, 'ClientPassword123!');
    const clientUid = clientCred.user.uid;

    // Admin provisions client user profile
    await seedDocViaAdminRest('users', clientUid, {
      uid: clientUid,
      email: clientEmail,
      displayName: 'Heritage Realty Rep',
      role: 'client',
      clientId: 'client-heritage-realty',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // Seed a campaign for this client
    const campaignId = `camp-${Date.now()}`;
    await seedDocViaAdminRest('campaigns', campaignId, {
      name: 'Q4 Luxury Villa Campaign',
      clientId: 'client-heritage-realty',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // Seed a campaign for ANOTHER client
    const otherCampaignId = `camp-other-${Date.now()}`;
    await seedDocViaAdminRest('campaigns', otherCampaignId, {
      name: 'Competitor Dental Campaign',
      clientId: 'client-apex-dental',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // Sign in as Client
    await signInWithEmailAndPassword(auth, clientEmail, 'ClientPassword123!');

    // 5a. Client reads their assigned lead
    let clientReadLeadSuccess = false;
    try {
      const snap = await getDoc(doc(db, 'leads', leadId));
      if (snap.exists() && snap.data().assignedClientId === 'client-heritage-realty') {
        clientReadLeadSuccess = true;
      }
    } catch (e) {
      console.error('Client read lead error:', e);
      clientReadLeadSuccess = false;
    }
    report('Client reads assigned lead in Client Portal', clientReadLeadSuccess);

    // 5b. Client updates lead status and notes (allowedKeys: status, notes, updatedAt)
    let clientUpdateLeadSuccess = false;
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        status: 'contacted',
        notes: 'Called buyer, scheduled visit for Saturday.',
        updatedAt: new Date().toISOString(),
      });
      clientUpdateLeadSuccess = true;
    } catch (e) {
      console.error('Client update lead error:', e);
      clientUpdateLeadSuccess = false;
    }
    report('Client updates lead status and notes', clientUpdateLeadSuccess);

    // 5c. Client logs activity in leadActivities
    let clientActivitySuccess = false;
    const actId = `act-${Date.now()}`;
    try {
      await setDoc(doc(db, 'leadActivities', actId), {
        id: actId,
        leadId,
        clientId: 'client-heritage-realty',
        activityType: 'feedback_received',
        description: 'Client marked lead as relevant',
        performedBy: 'Heritage Realty Rep',
        createdAt: new Date().toISOString(),
      });
      clientActivitySuccess = true;
    } catch (e) {
      console.error('Client log activity error:', e);
      clientActivitySuccess = false;
    }
    report('Client logs activity in /leadActivities', clientActivitySuccess);

    // 5d. Client DENIED altering immutable lead fields (name, assignedClientId, phone)
    let clientTamperLeadDenied = false;
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        name: 'Hacked Name',
        updatedAt: new Date().toISOString(),
      });
    } catch (e) {
      clientTamperLeadDenied = true;
    }
    report('Deny client altering immutable lead fields (name, phone, assignedClientId)', clientTamperLeadDenied);

    // 5e. Client reads own campaign
    let clientReadOwnCampaign = false;
    try {
      const campSnap = await getDoc(doc(db, 'campaigns', campaignId));
      if (campSnap.exists()) {
        clientReadOwnCampaign = true;
      }
    } catch (e) {
      console.error('Client read own campaign error:', e);
      clientReadOwnCampaign = false;
    }
    report('Client reads own campaign', clientReadOwnCampaign);

    // 5f. Client DENIED reading other client\'s campaign
    let clientReadOtherCampaignDenied = false;
    try {
      await getDoc(doc(db, 'campaigns', otherCampaignId));
    } catch (e) {
      clientReadOtherCampaignDenied = true;
    }
    report('Deny client reading another client campaign', clientReadOtherCampaignDenied);

    console.log('\n================================================================');
    console.log('SUMMARY OF APP FLOWS & CRM TEST RESULTS');
    console.log('================================================================');
    console.log(`Total tests: ${passed + failed}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Result: ${failed === 0 ? 'ALL APP FLOWS & CRM TESTS PASSED ✅' : 'SOME TESTS FAILED ❌'}\n`);

    if (failed > 0) {
      process.exit(1);
    }
  } catch (err) {
    console.error('Fatal test error:', err);
    process.exit(1);
  }
}

run();
