import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  sendEmailVerification,
  sendPasswordResetEmail,
  confirmPasswordReset,
  verifyPasswordResetCode,
  updatePassword,
  updateEmail,
  verifyBeforeUpdateEmail,
  EmailAuthProvider,
  reauthenticateWithCredential,
  linkWithPopup,
  deleteUser,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp, collection, getDocs, DocumentData } from 'firebase/firestore';
import { auth, db, isRealFirebaseConfigured } from './config';
import { UserProfile, AccountType } from '@/types/auth';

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
    case 'auth/email-already-in-use':
      return 'An account already exists with this email address. Please sign in instead.';
    case 'auth/weak-password':
      return 'Password should be at least 8 characters long.';
    case 'auth/user-disabled':
      return 'This account has been suspended or disabled. Please contact support.';
    case 'auth/too-many-requests':
      return 'Too many requests. Please wait a few moments before requesting another email or trying again.';
    case 'auth/unauthorized-continue-uri':
    case 'auth/invalid-continue-uri':
      return 'The continuation URL domain is not authorized in Firebase settings.';
    case 'auth/network-request-failed':
      return 'Network connection error. Please check your internet connection.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled for this project.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing. Please try again.';
    case 'auth/popup-blocked':
      return 'Google sign-in popup was blocked by your browser. Please allow popups for this site.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method. Please sign in with your original method.';
    case 'auth/credential-already-in-use':
      return 'This credential is already associated with another account.';
    case 'auth/requires-recent-login':
      return 'This sensitive action requires you to re-enter your current password for security.';
    case 'auth/expired-action-code':
      return 'This verification or password reset link has expired. Please request a new one.';
    case 'auth/invalid-action-code':
      return 'This verification or password reset link is invalid or has already been used.';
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
 * Register a new user using Email and Password.
 * Automatically provisions their profile document in /users/{uid} and triggers verification email.
 */
export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string,
  primaryAccountType: AccountType
): Promise<{ user: User; profile: UserProfile }> {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized in the current environment.');
  }
  if (!db) {
    throw new Error('Firestore is not initialized.');
  }

  const trimmedEmail = email.trim().toLowerCase();
  const trimmedName = displayName.trim();

  // 1. Create Firebase Auth user
  const userCredential = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
  const user = userCredential.user;

  // 2. Set Firebase Auth displayName
  if (trimmedName) {
    try {
      await updateProfile(user, { displayName: trimmedName });
    } catch (profileErr) {
      console.warn('[Auth Warning] Could not set displayName on Firebase user:', profileErr);
    }
  }

  // 3. Provision /users/{uid} in Firestore
  const now = new Date().toISOString();
  const newProfile: UserProfile = {
    uid: user.uid,
    email: trimmedEmail,
    displayName: trimmedName,
    name: trimmedName,
    role: primaryAccountType === 'broker' ? 'broker' : 'user',
    primaryAccountType,
    onboarding: {
      buyerCompleted: false,
      sellerCompleted: false,
      brokerCompleted: false,
      step: 1,
    },
    emailVerified: false,
    authProvider: 'password',
    status: primaryAccountType === 'broker' ? 'pending' : 'active',
    createdAt: now,
    updatedAt: now,
  };

  const userDocRef = doc(db, 'users', user.uid);
  await setDoc(userDocRef, newProfile);

  // 4. Send Firebase verification email
  try {
    const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://leadosia.com';
    try {
      await sendEmailVerification(user, {
        url: `${appUrl}/auth/callback?mode=verifyEmail`,
      });
    } catch (actionCodeErr) {
      console.warn('[Auth Warning] ActionCodeSettings email send failed, falling back to default template:', actionCodeErr);
      await sendEmailVerification(user);
    }
  } catch (verifyErr) {
    console.warn('[Auth Warning] Automatic verification email send deferred:', verifyErr);
  }

  return { user, profile: newProfile };
}

/**
 * Sign in or Sign up using Google OAuth.
 * If user profile already exists, retains their existing profile, UIDs, and staff roles without overwriting.
 * If new user, creates user profile and prompts/assigns primaryAccountType.
 */
export async function signInWithGoogle(
  accountType?: AccountType
): Promise<{ user: User; profile: UserProfile | null; isNewUser: boolean }> {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized in the current environment.');
  }
  if (!db) {
    throw new Error('Firestore is not initialized.');
  }

  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  provider.setCustomParameters({ prompt: 'select_account' });

  let user: User;
  try {
    const userCredential = await signInWithPopup(auth, provider);
    user = userCredential.user;
  } catch (popupErr: any) {
    if (popupErr.code === 'auth/popup-blocked') {
      await signInWithRedirect(auth, provider);
      return new Promise(() => {}); // Execution continues after redirect
    }
    throw popupErr;
  }

  // Check if profile exists in /users/{uid}
  const userDocRef = doc(db, 'users', user.uid);
  const snap = await getDoc(userDocRef);

  if (snap.exists()) {
    // Existing user: NEVER overwrite roles or data
    const existing = snap.data() as UserProfile;
    // Update emailVerified / authProvider if needed without touching roles
    const updates: Partial<UserProfile> = {
      updatedAt: new Date().toISOString(),
    };
    if (existing.emailVerified !== user.emailVerified) {
      updates.emailVerified = user.emailVerified;
    }
    await updateDoc(userDocRef, updates).catch(() => {});
    return {
      user,
      profile: { ...existing, ...updates },
      isNewUser: false,
    };
  }

  // New Google user: Create initial profile
  const now = new Date().toISOString();
  const newProfile: UserProfile = {
    uid: user.uid,
    email: (user.email || '').toLowerCase(),
    displayName: user.displayName || '',
    name: user.displayName || '',
    role: accountType === 'broker' ? 'broker' : 'user',
    primaryAccountType: accountType,
    onboarding: {
      buyerCompleted: false,
      sellerCompleted: false,
      brokerCompleted: false,
      step: 1,
    },
    emailVerified: user.emailVerified,
    authProvider: 'google.com',
    status: accountType === 'broker' ? 'pending' : 'active',
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(userDocRef, newProfile);

  return {
    user,
    profile: newProfile,
    isNewUser: true,
  };
}

/**
 * Handle Google redirect result if redirect flow was used.
 */
export async function handleGoogleRedirectResult(): Promise<User | null> {
  if (!auth) return null;
  const result = await getRedirectResult(auth);
  return result?.user || null;
}

/**
 * Send email verification link to the user.
 */
export async function sendUserEmailVerification(userToVerify?: User | null): Promise<void> {
  const targetUser = userToVerify || auth?.currentUser;
  if (!targetUser) {
    throw new Error('No authenticated user found to send verification email.');
  }

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://leadosia.com';

  try {
    await sendEmailVerification(targetUser, {
      url: `${appUrl}/auth/callback?mode=verifyEmail`,
    });
  } catch (err: any) {
    console.warn('[Auth Warning] ActionCodeSettings email send failed, falling back to default template:', err);
    await sendEmailVerification(targetUser);
  }
}

/**
 * Send password reset email using Firebase Auth.
 * Uses neutral behavior to prevent email enumeration.
 */
export async function sendUserPasswordReset(email: string): Promise<void> {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized.');
  }

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://leadosia.com';
  const trimmedEmail = email.trim().toLowerCase();

  try {
    await sendPasswordResetEmail(auth, trimmedEmail, {
      url: `${appUrl}/reset-password`,
    });
  } catch (err: any) {
    console.warn('[Auth Warning] ActionCodeSettings reset send failed, falling back to default template:', err);
    await sendPasswordResetEmail(auth, trimmedEmail);
  }
}

/**
 * Verify password reset action code from email.
 */
export async function verifyResetCode(code: string): Promise<string> {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized.');
  }
  return verifyPasswordResetCode(auth, code);
}

/**
 * Confirm and save new password using action code.
 */
export async function confirmNewPassword(code: string, newPassword: string): Promise<void> {
  if (!auth) {
    throw new Error('Firebase Auth is not initialized.');
  }
  return confirmPasswordReset(auth, code, newPassword);
}

/**
 * Change authenticated user's password with current password verification.
 */
export async function changeUserPassword(currentPassword: string, newPassword: string): Promise<void> {
  const user = auth?.currentUser;
  if (!user || !user.email) {
    throw new Error('You must be signed in to change your password.');
  }

  // 1. Re-authenticate
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);

  // 2. Update password
  await updatePassword(user, newPassword);

  // 3. Update updatedAt in Firestore
  if (db) {
    const userDocRef = doc(db, 'users', user.uid);
    await updateDoc(userDocRef, {
      updatedAt: new Date().toISOString(),
    }).catch(() => {});
  }
}

/**
 * Update user's email address with verification and password confirmation.
 */
export async function updateUserEmailAddress(currentPassword: string, newEmail: string): Promise<void> {
  const user = auth?.currentUser;
  if (!user || !user.email) {
    throw new Error('You must be signed in to update your email.');
  }

  const trimmedNewEmail = newEmail.trim().toLowerCase();

  // 1. Re-authenticate
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);

  // 2. Trigger verification for new email
  if (typeof verifyBeforeUpdateEmail === 'function') {
    await verifyBeforeUpdateEmail(user, trimmedNewEmail);
  } else {
    await updateEmail(user, trimmedNewEmail);
  }
}

/**
 * Link Google Provider to an existing email/password account.
 */
export async function linkGoogleProvider(): Promise<User> {
  const user = auth?.currentUser;
  if (!user) {
    throw new Error('You must be signed in to link your Google account.');
  }

  const provider = new GoogleAuthProvider();
  const credential = await linkWithPopup(user, provider);
  return credential.user;
}

/**
 * Safely delete user account after reauthentication.
 */
export async function deleteUserAccount(currentPassword?: string): Promise<void> {
  const user = auth?.currentUser;
  if (!user) {
    throw new Error('No user is currently signed in.');
  }

  if (currentPassword && user.email) {
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, credential);
  }

  // Mark status inactive in Firestore before deleting auth record
  if (db) {
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        status: 'inactive',
        updatedAt: new Date().toISOString(),
      });
    } catch {}
  }

  await deleteUser(user);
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
        name: data.name || data.displayName || '',
        phone: data.phone,
        role: data.role || 'user',
        primaryAccountType: data.primaryAccountType,
        onboarding: data.onboarding,
        buyerPreferences: data.buyerPreferences,
        sellerPreferences: data.sellerPreferences,
        brokerPreferences: data.brokerPreferences,
        agreementSignedCopyUrl: data.agreementSignedCopyUrl,
        emailVerified: data.emailVerified,
        authProvider: data.authProvider,
        clientId: data.clientId,
        partnerId: data.partnerId,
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

/**
 * Retrieve all registered brokers for admin management.
 * Checks role == 'broker' or primaryAccountType == 'broker' or brokerPreferences.
 */
export async function fetchBrokers(): Promise<UserProfile[]> {
  if (isRealFirebaseConfigured && db) {
    try {
      const usersRef = collection(db, 'users');
      const snap = await getDocs(usersRef);
      if (!snap.empty) {
        const brokers: UserProfile[] = [];
        snap.forEach((docSnap: any) => {
          const data = docSnap.data();
          if (data.role === 'broker' || data.primaryAccountType === 'broker' || data.brokerPreferences) {
            brokers.push({
              uid: docSnap.id,
              email: data.email || '',
              displayName: data.displayName || data.name || '',
              name: data.name || data.displayName || '',
              phone: data.phone,
              role: data.role || 'broker',
              primaryAccountType: data.primaryAccountType || 'broker',
              brokerPreferences: data.brokerPreferences,
              agreementSignedCopyUrl: data.agreementSignedCopyUrl,
              companyName: data.companyName,
              status: data.status || 'pending',
              createdAt: data.createdAt,
              updatedAt: data.updatedAt,
            } as UserProfile);
          }
        });
        return brokers;
      }
    } catch (err) {
      console.warn('Failed to fetch brokers from Firestore, falling back to local storage:', err);
    }
  }

  // Fallback to localStorage
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('leadosia_local_brokers');
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
  }

  return [];
}

/**
 * Update an existing user profile document in Firestore at /users/{uid}.
 */
export async function updateUserProfile(uid: string, updates: Partial<UserProfile>): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not initialized.');
  }

  const userDocRef = doc(db, 'users', uid);
  const cleanUpdates = {
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  await setDoc(userDocRef, cleanUpdates, { merge: true });
}
