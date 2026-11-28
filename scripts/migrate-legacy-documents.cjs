/**
 * scripts/migrate-legacy-documents.cjs
 * 
 * SAFE BACKWARD COMPATIBILITY MIGRATION SCRIPT
 * 
 * Purpose:
 * Audits and prepares existing Firestore documents created before the redesign
 * to ensure they are not blocked or hidden under the hardened Firestore security rules.
 * 
 * Default mode: DRY RUN (no writes performed)
 * To execute writes: node scripts/migrate-legacy-documents.cjs --execute
 * 
 * Collections handled:
 * 1. properties:
 *    - Backfills missing `isPubliclyListed` (defaults to true if verificationStatus was approved/verified/live)
 *    - Maps legacy verificationStatus 'approved' -> 'live'
 *    - Backfills badge fields: sellerConfirmed (false), documentsSeen (false), visitedByLeadoosia (false), lastConfirmedAt (null)
 * 2. users:
 *    - Backfills missing `status` ('active' for consumers/admins, 'pending' for incomplete brokers)
 * 3. buyerRequirements:
 *    - Backfills missing `consent` (true) and `status` ('active')
 * 4. sellers:
 *    - Backfills missing `consent` (true) and `status` ('active')
 * 
 * IMPORTANT: DO NOT RUN ON LIVE PRODUCTION WITHOUT BACKUP AND EXPLICIT APPROVAL.
 */

const admin = require('firebase-admin');

const isDryRun = !process.argv.includes('--execute');

console.log('================================================================');
console.log('LEADOOSIA BACKWARD COMPATIBILITY MIGRATION SCRIPT');
console.log(`MODE: ${isDryRun ? 'DRY RUN (Simulated, no writes)' : 'LIVE EXECUTION (WRITES ENABLED)'}`);
console.log('================================================================\n');

// Initialize Firebase Admin if credentials / emulator available
if (process.env.FIRESTORE_EMULATOR_HOST) {
  admin.initializeApp({ projectId: 'leadosia-test' });
} else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  admin.initializeApp();
} else {
  try {
    admin.initializeApp();
  } catch (err) {
    console.error('Failed to initialize Firebase Admin. Set GOOGLE_APPLICATION_CREDENTIALS or FIRESTORE_EMULATOR_HOST.');
    console.log('\nUsage for emulator:');
    console.log('  FIRESTORE_EMULATOR_HOST=localhost:8080 node scripts/migrate-legacy-documents.cjs');
    console.log('Usage for production (manual execution only):');
    console.log('  GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json node scripts/migrate-legacy-documents.cjs --execute\n');
    process.exit(1);
  }
}

const db = admin.firestore();

async function migrateProperties() {
  console.log('--- Checking [properties] collection ---');
  const snap = await db.collection('properties').get();
  console.log(`Found ${snap.size} property documents.`);

  let toUpdate = 0;
  for (const doc of snap.docs) {
    const data = doc.data();
    const updates = {};

    // 1. Check isPubliclyListed
    if (data.isPubliclyListed === undefined) {
      const isLive = ['approved', 'verified', 'approved-for-marketing', 'live', 'matched'].includes(data.verificationStatus);
      updates.isPubliclyListed = isLive;
    }

    // 2. Map legacy verificationStatus 'approved' -> 'live'
    if (data.verificationStatus === 'approved') {
      updates.verificationStatus = 'live';
    }

    // 3. Backfill badges if missing
    if (data.sellerConfirmed === undefined) updates.sellerConfirmed = false;
    if (data.documentsSeen === undefined) updates.documentsSeen = false;
    if (data.visitedByLeadoosia === undefined) updates.visitedByLeadoosia = false;
    if (data.lastConfirmedAt === undefined) updates.lastConfirmedAt = null;

    if (Object.keys(updates).length > 0) {
      toUpdate++;
      console.log(`  [Property ${doc.id}] needs updates:`, JSON.stringify(updates));
      if (!isDryRun) {
        await doc.ref.update(updates);
      }
    }
  }
  console.log(`Properties check complete: ${toUpdate} / ${snap.size} require updates.\n`);
}

async function migrateUsers() {
  console.log('--- Checking [users] collection ---');
  const snap = await db.collection('users').get();
  console.log(`Found ${snap.size} user documents.`);

  let toUpdate = 0;
  for (const doc of snap.docs) {
    const data = doc.data();
    const updates = {};

    // Check status
    if (!data.status) {
      if (data.role === 'broker') {
        updates.status = data.onboardingStep === 'completed' || data.isVerified ? 'active' : 'pending';
      } else {
        updates.status = 'active';
      }
    }

    if (Object.keys(updates).length > 0) {
      toUpdate++;
      console.log(`  [User ${doc.id}] needs updates:`, JSON.stringify(updates));
      if (!isDryRun) {
        await doc.ref.update(updates);
      }
    }
  }
  console.log(`Users check complete: ${toUpdate} / ${snap.size} require updates.\n`);
}

async function migrateBuyerRequirements() {
  console.log('--- Checking [buyerRequirements] collection ---');
  const snap = await db.collection('buyerRequirements').get();
  console.log(`Found ${snap.size} buyer requirement documents.`);

  let toUpdate = 0;
  for (const doc of snap.docs) {
    const data = doc.data();
    const updates = {};

    if (data.consent === undefined) updates.consent = true;
    if (!data.status) updates.status = 'active';

    if (Object.keys(updates).length > 0) {
      toUpdate++;
      console.log(`  [BuyerRequirement ${doc.id}] needs updates:`, JSON.stringify(updates));
      if (!isDryRun) {
        await doc.ref.update(updates);
      }
    }
  }
  console.log(`Buyer requirements check complete: ${toUpdate} / ${snap.size} require updates.\n`);
}

async function migrateSellers() {
  console.log('--- Checking [sellers] collection ---');
  const snap = await db.collection('sellers').get();
  console.log(`Found ${snap.size} seller documents.`);

  let toUpdate = 0;
  for (const doc of snap.docs) {
    const data = doc.data();
    const updates = {};

    if (data.consent === undefined) updates.consent = true;
    if (!data.status) updates.status = 'active';

    if (Object.keys(updates).length > 0) {
      toUpdate++;
      console.log(`  [Seller ${doc.id}] needs updates:`, JSON.stringify(updates));
      if (!isDryRun) {
        await doc.ref.update(updates);
      }
    }
  }
  console.log(`Sellers check complete: ${toUpdate} / ${snap.size} require updates.\n`);
}

async function run() {
  try {
    await migrateProperties();
    await migrateUsers();
    await migrateBuyerRequirements();
    await migrateSellers();
    console.log('================================================================');
    console.log(`MIGRATION SCRIPT FINISHED (${isDryRun ? 'DRY RUN' : 'EXECUTED'}).`);
    console.log('================================================================');
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

run();
