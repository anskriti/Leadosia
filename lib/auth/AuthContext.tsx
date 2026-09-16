'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import {
  signInWithEmail,
  signOutUser,
  onAuthStateChange,
  fetchUserProfile,
  formatAuthError,
} from '@/lib/firebase/auth';
import { UserProfile, UserRole } from '@/types/auth';

export interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  role: UserRole | null;
  loading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<{
    success: boolean;
    user?: User;
    profile?: UserProfile | null;
    error?: string;
  }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<UserProfile | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const loadUserProfile = useCallback(async (firebaseUser: User | null): Promise<UserProfile | null> => {
    if (!firebaseUser) {
      setProfile(null);
      return null;
    }

    console.log('[Auth Debug] loadUserProfile for authenticated user:', {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      documentPath: `/users/${firebaseUser.uid}`,
    });

    try {
      const userProfile = await fetchUserProfile(firebaseUser.uid, firebaseUser.email || undefined);
      setProfile(userProfile);
      return userProfile;
    } catch (err: any) {
      console.error('[Auth Debug] loadUserProfile caught error for user.uid:', firebaseUser.uid, {
        code: err?.code,
        message: err?.message,
      });
      setProfile(null);
      throw err;
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          await loadUserProfile(firebaseUser);
        } catch {
          // Ignored on initial session hydration
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [loadUserProfile]);

  const signIn = async (
    email: string,
    password: string
  ): Promise<{
    success: boolean;
    user?: User;
    profile?: UserProfile | null;
    error?: string;
  }> => {
    setLoading(true);
    try {
      console.log(`[Auth Debug] Initiating signInWithEmailAndPassword for email: ${email}`);
      const signedInUser = await signInWithEmail(email, password);
      console.log('[Auth Debug] Firebase Auth signIn succeeded:', {
        uid: signedInUser.uid,
        email: signedInUser.email,
      });
      setUser(signedInUser);

      try {
        const userProfile = await loadUserProfile(signedInUser);
        setLoading(false);
        return { success: true, user: signedInUser, profile: userProfile };
      } catch (profileErr: any) {
        setLoading(false);
        const errDetails = profileErr?.code
          ? `[${profileErr.code}] ${profileErr.message}`
          : profileErr?.message || 'Unknown Firestore error';
        console.error('[Auth Debug] Failed to read profile from Firestore:', errDetails);
        return {
          success: false,
          user: signedInUser,
          profile: null,
          error: `Firestore error reading /users/${signedInUser.uid}: ${errDetails}`,
        };
      }
    } catch (err: any) {
      setLoading(false);
      const formattedError = formatAuthError(err);
      console.error('[Auth Debug] Firebase Auth signIn failed:', formattedError, err);
      return { success: false, error: formattedError };
    }
  };

  const signOut = async (): Promise<void> => {
    setLoading(true);
    try {
      await signOutUser();
      setUser(null);
      setProfile(null);
    } catch (err) {
      console.error('[AuthProvider] Sign-out error:', err);
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async (): Promise<UserProfile | null> => {
    if (!user) return null;
    return loadUserProfile(user);
  };

  const value: AuthContextType = {
    user,
    profile,
    role: profile?.role || null,
    loading,
    isAuthenticated: !!user,
    signIn,
    signOut,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
