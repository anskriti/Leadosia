/**
 * scripts/backup-collections.cjs
 * 
 * FIRESTORE SPARK PLAN LOCAL JSON BACKUP UTILITY
 * 
 * Purpose:
 * Cloud Storage automated exports require Firebase Blaze (Pay-as-you-go).
 * On the Spark Free Plan, this script connects via the Firebase Admin SDK
 * and exports all essential collections into timestamped local JSON files
 * before any migration or deployment is conducted.
 * 
 * Usage:
 *   GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json node scripts/backup-collections.cjs
 * Or with emulator:
 *   FIRESTORE_EMULATOR_HOST=localhost:8080 node scripts/backup-collections.cjs
 */

const fs = require('fs');
const path = require('path');
const admin = require('firebase-admin');

console.log('================================================================');
console.log('LEADOOSIA SPARK PLAN FIRESTORE BACKUP UTILITY');
console.log('================================================================\n');

if (process.env.FIRESTORE_EMULATOR_HOST) {
  admin.initializeApp({ projectId: 'leadosia-test' });
} else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  admin.initializeApp();
} else {
  try {
    admin.initializeApp();
  } catch (err) {
    console.error('Failed to initialize Firebase Admin.');
    console.error('Please provide service account credentials:');
    console.error('  GOOGLE_APPLICATION_CREDENTIALS=serviceAccountKey.json node scripts/backup-collections.cjs\n');
    process.exit(1);
  }
}

const db = admin.firestore();

const COLLECTIONS = [
  'properties',
  'users',
  'buyerRequirements',
  'sellers',
  'leads',
  'legalDocuments',
  'legalAcceptances',
  'brokerEnquiries',
  'waitlistEnquiries',
  'partners',
  'auditLogs',
  'feedback',
];

async function runBackup() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = path.join(process.cwd(), 'backups', `backup-${timestamp}`);

  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  console.log(`Backing up Firestore collections to: ${backupDir}\n`);

  const summary = {};

  for (const colName of COLLECTIONS) {
    try {
      const snap = await db.collection(colName).get();
      const records = snap.docs.map((doc) => ({
        _id: doc.id,
        ...doc.data(),
      }));

      const filePath = path.join(backupDir, `${colName}.json`);
      fs.writeFileSync(filePath, JSON.stringify(records, null, 2), 'utf8');

      summary[colName] = records.length;
      console.log(`  ✓ [${colName}]: Exported ${records.length} documents -> ${colName}.json`);
    } catch (err) {
      console.error(`  ✗ [${colName}]: Failed to export:`, err.message);
      summary[colName] = `FAILED (${err.message})`;
    }
  }

  fs.writeFileSync(
    path.join(backupDir, '_manifest.json'),
    JSON.stringify(
      {
        backupDate: new Date().toISOString(),
        collections: summary,
      },
      null,
      2
    ),
    'utf8'
  );

  console.log('\n================================================================');
  console.log(`BACKUP COMPLETED SUCCESSFULLY in ${backupDir}`);
  console.log('NOTE: Ensure backup files are stored securely and never committed to git.');
  console.log('================================================================\n');
}

runBackup().catch((err) => {
  console.error('Backup encountered fatal error:', err);
  process.exit(1);
});
