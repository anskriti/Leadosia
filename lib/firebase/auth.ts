import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './config';
import { UserProfile } from '@/types/auth';

/**
 * Format Firebase Auth and Firestore errors into secure, user-friendly messages.
 */
export function formatAuthError(error: any): string {
  if (!error) return 'An unknown error occurred.';

  const code = error.code || '';

  switch (code) {
    case 'auth/user-not-found':
      return 'No account was found matching this email address.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please verify your credentials.';
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This account has been suspended or disabled. Please contact support.';
    case 'auth/too-many-requests':
      return 'Access to this account has been temporarily disabled due to too many failed attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network connection error. Please check your internet connection.';
    case 'auth/operation-not-allowed':
      return 'Email/password sign-in is not enabled for this project.';
    default:
      if (typeof error.message === 'string' && error.message.includes('auth/')) {
        return 'Authentication failed. Please check your credentials and try again.';
      }
      return error.message || 'Authentication failed. Please try again.';
  }
}

/**
 * Sign in using Firebase Email and Password with persistent browser session.
 */
export async function signInWithEmail(email: string, password: string): Promise<User> {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized in the current environment.');
  }

  const trimmedEmail = email.trim();
  const userCredential = await signInWithEmailAndPassword(auth, trimmedEmail, password);
  return userCredential.user;
}

/**
 * Sign out the currently authenticated Firebase user.
 */
export async function signOutUser(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}

/**
 * Returns the currently signed-in Firebase User, or null if none.
 */
export function getCurrentAuthUser(): User | null {
  return auth?.currentUser || null;
}

/**
 * Listen to Firebase Auth state changes.
 */
export function onAuthStateChange(callback: (user: User | null) => void): () => void {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

/**
 * Read the user profile document from Firestore at /users/{uid}.
 * Compatible with existing firestore.rules.
 */
export async function fetchUserProfile(uid: string, email?: string): Promise<UserProfile | null> {
  if (!db) {
    throw new Error('Firestore is not initialized.');
  }

  const userDocRef = doc(db, 'users', uid);

  try {
    const snap = await getDoc(userDocRef);

    if (snap.exists()) {
      const data = snap.data();
      return {
        uid,
        email: data.email || email || '',
        displayName: data.displayName || data.name || '',
        role: data.role,
        clientId: data.clientId,
        companyName: data.companyName,
        status: data.status || 'active',
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
      } as UserProfile;
    }

    return null;
  } catch (err: any) {
    console.error('[Auth Error] Failed to fetch user profile:', {
      code: err?.code,
      message: err?.message,
    });
    throw err;
  }
}
