/**
 * scripts/migrate-legacy-documents.cjs
 * 
 * SAFE BACKWARD COMPATIBILITY MIGRATION SCRIPT
 * 
 * Purpose:
 * Audits and prepares existing Firestore documents created before the redesign
 * to ensure they are not blocked or hidden under hardened Firestore security rules.
 * 
 * Default mode: DRY RUN (no writes performed)
 * 
 * Flags:
 *   --execute               Perform actual database writes (default is dry-run)
 *   --only-ids=id1,id2,...  Only publish and migrate the specified property IDs
 * 
 * Collections handled:
 * 1. properties:
 *    - Prints FULL dry-run list of all candidate properties (id, title, verificationStatus).
 *    - If --only-ids is passed, only those specific properties will be published (isPubliclyListed: true).
 *    - Maps legacy verificationStatus 'approved' -> 'live'.
 *    - Backfills badge fields: sellerConfirmed (false), documentsSeen (false), visitedByLeadoosia (false), lastConfirmedAt (null).
 * 2. users:
 *    - Backfills missing `status` ('active' for consumers/admins, 'pending' for incomplete brokers).
 * 3. buyerRequirements:
 *    - Does NOT set `consent: true`. Leaves consent untouched (writes consentLegacy: true if missing).
 *    - Reports how many documents lack consent.
 * 4. sellers:
 *    - Does NOT set `consent: true`. Leaves consent untouched (writes consentLegacy: true if missing).
 *    - Reports how many documents lack consent.
 * 
 * IMPORTANT: DO NOT RUN ON LIVE PRODUCTION WITHOUT BACKUP AND EXPLICIT APPROVAL.
 */

const admin = require('firebase-admin');

const isDryRun = !process.argv.includes('--execute');

// Parse --only-ids flag
let onlyIds = null;
const onlyIdsArg = process.argv.find((a) => a.startsWith('--only-ids='));
if (onlyIdsArg) {
  onlyIds = new Set(onlyIdsArg.split('=')[1].split(',').map((s) => s.trim()).filter(Boolean));
} else {
  const idx = process.argv.indexOf('--only-ids');
  if (idx !== -1 && process.argv[idx + 1]) {
    onlyIds = new Set(process.argv[idx + 1].split(',').map((s) => s.trim()).filter(Boolean));
  }
}

console.log('================================================================');
console.log('LEADOOSIA BACKWARD COMPATIBILITY MIGRATION SCRIPT');
console.log(`MODE: ${isDryRun ? 'DRY RUN (Simulated, no writes)' : 'LIVE EXECUTION (WRITES ENABLED)'}`);
if (onlyIds && onlyIds.size > 0) {
  console.log(`FILTER: Publishing only selected IDs: [${Array.from(onlyIds).join(', ')}]`);
}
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
    console.log('  GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json node scripts/migrate-legacy-documents.cjs');
    console.log('  GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json node scripts/migrate-legacy-documents.cjs --execute --only-ids=prop-1,prop-2\n');
    process.exit(1);
  }
}

const db = admin.firestore();

async function migrateProperties() {
  console.log('--- Checking [properties] collection ---');
  const snap = await db.collection('properties').get();
  console.log(`Total properties found: ${snap.size}\n`);

  const publishCandidates = [];
  const otherUpdates = [];

  for (const doc of snap.docs) {
    const data = doc.data();
    const isLiveEligible = ['approved', 'verified', 'approved-for-marketing', 'live', 'matched'].includes(data.verificationStatus);

    if (data.isPubliclyListed === undefined && isLiveEligible) {
      publishCandidates.push({
        id: doc.id,
        title: data.title || '(Untitled Property)',
        verificationStatus: data.verificationStatus || 'unknown',
        locality: data.address?.locality || 'Unknown',
        price: data.expectedPrice || 0,
      });
    }
  }

  console.log(`=== CANDIDATE PROPERTIES TO PUBLISH (Total: ${publishCandidates.length}) ===`);
  if (publishCandidates.length === 0) {
    console.log('  No unlisted candidate properties requiring publication.');
  } else {
    publishCandidates.forEach((c, idx) => {
      console.log(`  [${idx + 1}] ID: ${c.id} | Title: "${c.title}" | Status: ${c.verificationStatus} | Locality: ${c.locality} | Price: ₹${c.price.toLocaleString('en-IN')}`);
    });
  }
  console.log('================================================================\n');

  let willUpdateCount = 0;
  for (const doc of snap.docs) {
    const data = doc.data();
    const updates = {};

    const isTargeted = !onlyIds || onlyIds.has(doc.id);

    // 1. Check isPubliclyListed
    if (data.isPubliclyListed === undefined) {
      const isLiveEligible = ['approved', 'verified', 'approved-for-marketing', 'live', 'matched'].includes(data.verificationStatus);
      if (isLiveEligible && isTargeted) {
        updates.isPubliclyListed = true;
      } else if (data.isPubliclyListed === undefined) {
        updates.isPubliclyListed = false;
      }
    }

    // 2. Map legacy verificationStatus 'approved' -> 'live'
    if (data.verificationStatus === 'approved') {
      if (isTargeted) {
        updates.verificationStatus = 'live';
      }
    }

    // 3. Backfill badges if missing
    if (data.sellerConfirmed === undefined) updates.sellerConfirmed = false;
    if (data.documentsSeen === undefined) updates.documentsSeen = false;
    if (data.visitedByLeadoosia === undefined) updates.visitedByLeadoosia = false;
    if (data.lastConfirmedAt === undefined) updates.lastConfirmedAt = null;

    if (Object.keys(updates).length > 0) {
      willUpdateCount++;
      const action = isDryRun ? '[DRY RUN] Would update' : '[EXECUTING] Updating';
      console.log(`  ${action} [Property ${doc.id}]:`, JSON.stringify(updates));
      if (!isDryRun) {
        await doc.ref.update(updates);
      }
    }
  }
  console.log(`\nProperties migration summary: ${willUpdateCount} / ${snap.size} properties updated.\n`);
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
      const action = isDryRun ? '[DRY RUN] Would update' : '[EXECUTING] Updating';
      console.log(`  ${action} [User ${doc.id}]:`, JSON.stringify(updates));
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

  let lackingConsentCount = 0;
  let toUpdate = 0;

  for (const doc of snap.docs) {
    const data = doc.data();
    const updates = {};

    // NOTE: NEVER set consent: true on legacy records.
    // Instead mark consentLegacy: true and report count of documents lacking consent.
    if (data.consent !== true) {
      lackingConsentCount++;
      if (data.consentLegacy === undefined) {
        updates.consentLegacy = true;
      }
    }

    if (!data.status) updates.status = 'active';

    if (Object.keys(updates).length > 0) {
      toUpdate++;
      const action = isDryRun ? '[DRY RUN] Would update' : '[EXECUTING] Updating';
      console.log(`  ${action} [BuyerRequirement ${doc.id}]:`, JSON.stringify(updates));
      if (!isDryRun) {
        await doc.ref.update(updates);
      }
    }
  }
  console.log(`Buyer requirements check complete:`);
  console.log(`  - Total documents: ${snap.size}`);
  console.log(`  - Documents lacking consent: ${lackingConsentCount}`);
  console.log(`  - Documents updated: ${toUpdate}\n`);
}

async function migrateSellers() {
  console.log('--- Checking [sellers] collection ---');
  const snap = await db.collection('sellers').get();
  console.log(`Found ${snap.size} seller documents.`);

  let lackingConsentCount = 0;
  let toUpdate = 0;

  for (const doc of snap.docs) {
    const data = doc.data();
    const updates = {};

    // NOTE: NEVER set consent: true on legacy records.
    // Instead mark consentLegacy: true and report count of documents lacking consent.
    if (data.consent !== true) {
      lackingConsentCount++;
      if (data.consentLegacy === undefined) {
        updates.consentLegacy = true;
      }
    }

    if (!data.status) updates.status = 'active';

    if (Object.keys(updates).length > 0) {
      toUpdate++;
      const action = isDryRun ? '[DRY RUN] Would update' : '[EXECUTING] Updating';
      console.log(`  ${action} [Seller ${doc.id}]:`, JSON.stringify(updates));
      if (!isDryRun) {
        await doc.ref.update(updates);
      }
    }
  }
  console.log(`Sellers check complete:`);
  console.log(`  - Total documents: ${snap.size}`);
  console.log(`  - Documents lacking consent: ${lackingConsentCount}`);
  console.log(`  - Documents updated: ${toUpdate}\n`);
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
