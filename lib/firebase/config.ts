import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, initializeFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const rawApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();
const rawProjectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();
const rawAuthDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim();
const rawStorageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim();
const rawSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim();
const rawAppId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim();

export type FirebaseConnectionState = 'connected' | 'missing_api_key' | 'unconfigured' | 'error';

export interface FirebaseConnectionStatus {
  state: FirebaseConnectionState;
  projectId: string | null;
  authDomain: string | null;
  storageBucket: string | null;
  isLive: boolean;
  message: string;
}

// A real project is targeted if projectId is defined and not a generic placeholder
export const isRealProjectTargeted = Boolean(
  rawProjectId &&
  rawProjectId !== 'leadosia-platform' &&
  rawProjectId !== 'your_project_id' &&
  rawProjectId !== 'demo-project-id'
);

// Fully configured with a real API key (not empty, demo, or placeholder)
export const isRealFirebaseConfigured = Boolean(
  isRealProjectTargeted &&
  rawApiKey &&
  !rawApiKey.toLowerCase().includes('demo') &&
  !rawApiKey.includes('YOUR_') &&
  rawApiKey !== 'your_api_key_here'
);

// Normalize typo if present (Google Cloud Project ID is 'leadosia-ee9ad' with single 'o')
const effectiveProjectId = (rawProjectId === 'leadoosia-ee9ad' || !rawProjectId)
  ? 'leadosia-ee9ad'
  : rawProjectId;

const effectiveAuthDomain = rawAuthDomain?.replace('leadoosia-ee9ad', 'leadosia-ee9ad')
  || `${effectiveProjectId}.firebaseapp.com`;

const effectiveStorageBucket = rawStorageBucket?.replace('leadoosia-ee9ad', 'leadosia-ee9ad')
  || `${effectiveProjectId}.firebasestorage.app`;

export function getFirebaseConnectionStatus(): FirebaseConnectionStatus {
  if (isRealFirebaseConfigured) {
    return {
      state: 'connected',
      projectId: effectiveProjectId || null,
      authDomain: effectiveAuthDomain || null,
      storageBucket: effectiveStorageBucket || null,
      isLive: true,
      message: `Connected to live Cloud Firebase project: ${effectiveProjectId}`,
    };
  }

  if (isRealProjectTargeted && (!rawApiKey || rawApiKey.includes('YOUR_') || rawApiKey === 'your_api_key_here')) {
    return {
      state: 'missing_api_key',
      projectId: effectiveProjectId || null,
      authDomain: effectiveAuthDomain || null,
      storageBucket: effectiveStorageBucket || null,
      isLive: false,
      message: `Project '${effectiveProjectId}' is configured, but NEXT_PUBLIC_FIREBASE_API_KEY is missing or contains placeholder in .env.local.`,
    };
  }

  return {
    state: 'unconfigured',
    projectId: null,
    authDomain: null,
    storageBucket: null,
    isLive: false,
    message: 'Running in offline simulation mode with pre-seeded local benchmarks.',
  };
}

const firebaseConfig = {
  apiKey: rawApiKey || 'demo-api-key',
  authDomain: effectiveAuthDomain,
  projectId: effectiveProjectId,
  storageBucket: effectiveStorageBucket,
  messagingSenderId: rawSenderId || '476289373382',
  appId: rawAppId || '1:476289373382:web:730c4e7533944318efb3c7',
};

let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;
let storage: FirebaseStorage | undefined;

if (typeof window !== 'undefined' || isRealFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    try {
      db = initializeFirestore(app, {
        experimentalAutoDetectLongPolling: true,
      });
    } catch {
      db = getFirestore(app);
    }
    storage = getStorage(app);

    const status = getFirebaseConnectionStatus();
    if (typeof window !== 'undefined') {
      if (status.isLive) {
        console.info(`%c[Firebase Live]%c ${status.message}`, 'color: #10B981; font-weight: bold', 'color: inherit');
      } else if (process.env.NODE_ENV === 'production') {
        console.error('[CRITICAL PRODUCTION WARNING] Live Cloud Firebase credentials are not active in production build.');
      } else if (status.state === 'missing_api_key') {
        console.warn(`%c[Firebase Alert]%c ${status.message}`, 'color: #F59E0B; font-weight: bold', 'color: inherit');
      }
    }
  } catch (error) {
    console.error('[Firebase Init Error]', error);
  }
}

export { app, auth, db, storage };
