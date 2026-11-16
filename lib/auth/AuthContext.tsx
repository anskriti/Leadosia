'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import {
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
  sendUserEmailVerification,
  signOutUser,
  onAuthStateChange,
  fetchUserProfile,
  updateUserProfile,
  formatAuthError,
} from '@/lib/firebase/auth';
import { UserProfile, UserRole, AccountType } from '@/types/auth';

export interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  role: UserRole | null;
  primaryAccountType: AccountType | null;
  loading: boolean;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  signIn: (email: string, password: string) => Promise<{
    success: boolean;
    user?: User;
    profile?: UserProfile | null;
    error?: string;
  }>;
  signUp: (
    email: string,
    password: string,
    displayName: string,
    accountType: AccountType
  ) => Promise<{
    success: boolean;
    user?: User;
    profile?: UserProfile;
    error?: string;
  }>;
  signInWithGoogleAuth: (accountType?: AccountType) => Promise<{
    success: boolean;
    user?: User;
    profile?: UserProfile | null;
    isNewUser?: boolean;
    error?: string;
  }>;
  sendVerification: () => Promise<{ success: boolean; error?: string }>;
  reloadUser: () => Promise<User | null>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<UserProfile | null>;
  updateProfileData: (updates: Partial<UserProfile>) => Promise<{ success: boolean; error?: string }>;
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
      const signedInUser = await signInWithEmail(email, password);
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

  const signUp = async (
    email: string,
    password: string,
    displayName: string,
    accountType: AccountType
  ): Promise<{
    success: boolean;
    user?: User;
    profile?: UserProfile;
    error?: string;
  }> => {
    setLoading(true);
    try {
      const res = await signUpWithEmail(email, password, displayName, accountType);
      setUser(res.user);
      setProfile(res.profile);
      setLoading(false);
      return { success: true, user: res.user, profile: res.profile };
    } catch (err: any) {
      setLoading(false);
      const formatted = formatAuthError(err);
      return { success: false, error: formatted };
    }
  };

  const signInWithGoogleAuth = async (
    accountType?: AccountType
  ): Promise<{
    success: boolean;
    user?: User;
    profile?: UserProfile | null;
    isNewUser?: boolean;
    error?: string;
  }> => {
    setLoading(true);
    try {
      const res = await signInWithGoogle(accountType);
      setUser(res.user);
      setProfile(res.profile);
      setLoading(false);
      return {
        success: true,
        user: res.user,
        profile: res.profile,
        isNewUser: res.isNewUser,
      };
    } catch (err: any) {
      setLoading(false);
      const formatted = formatAuthError(err);
      return { success: false, error: formatted };
    }
  };

  const sendVerification = async (): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: 'No user is currently signed in.' };
    }
    try {
      await sendUserEmailVerification(user);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: formatAuthError(err) };
    }
  };

  const reloadUser = async (): Promise<User | null> => {
    if (!user) return null;
    try {
      await user.reload();
      setUser({ ...user });
      if (user.uid) {
        await loadUserProfile(user);
      }
      return user;
    } catch {
      return user;
    }
  };

  const updateProfileData = async (
    updates: Partial<UserProfile>
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: 'No user signed in.' };
    }
    try {
      await updateUserProfile(user.uid, updates);
      await loadUserProfile(user);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: formatAuthError(err) };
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
    primaryAccountType: profile?.primaryAccountType || null,
    loading,
    isAuthenticated: !!user,
    isEmailVerified: !!(user?.emailVerified || profile?.emailVerified),
    signIn,
    signUp,
    signInWithGoogleAuth,
    sendVerification,
    reloadUser,
    signOut,
    refreshProfile,
    updateProfileData,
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
