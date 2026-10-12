'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { isInternalStaffRole, UserRole } from '@/types/auth';

export type AdminRole = 'superAdmin' | 'admin' | 'marketing' | 'sales' | 'seo' | 'editor' | 'analyst';

export interface AdminUser {
  email: string;
  name: string;
  role: AdminRole;
  roleTitle: string;
  avatar?: string;
  lastLogin: string;
}

interface AdminAuthContextType {
  adminUser: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role?: AdminRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  switchRole: (newRole: AdminRole) => void;
}

const roleTitles: Record<string, string> = {
  superAdmin: 'Super Administrator',
  admin: 'Administrator',
  marketing: 'Marketing Director',
  sales: 'Sales & Lead Qualifier',
  seo: 'SEO & Content Manager',
  editor: 'Content Editor',
  analyst: 'Data Analyst',
};

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const { user, profile, loading: authLoading, signIn, signOut } = useAuth();
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (user && profile) {
      if (isInternalStaffRole(profile.role)) {
        const staffRole = profile.role as AdminRole;
        setAdminUser({
          email: user.email || profile.email,
          name: profile.displayName || user.displayName || (user.email ? user.email.split('@')[0].toUpperCase() : 'Staff Member'),
          role: staffRole,
          roleTitle: roleTitles[staffRole] || 'Internal Staff',
          lastLogin: new Date().toISOString(),
        });
      } else {
        setAdminUser(null);
      }
    } else {
      setAdminUser(null);
    }
  }, [user, profile]);

  const login = async (
    email: string,
    password: string,
    _chosenRole?: AdminRole
  ): Promise<{ success: boolean; error?: string }> => {
    setIsProcessing(true);
    try {
      const res = await signIn(email, password);
      if (!res.success) {
        return { success: false, error: res.error };
      }

      if (!res.profile) {
        await signOut();
        const userUid = res.user?.uid || 'unknown';
        console.warn(`[Auth Debug] Admin login: Profile document /users/${userUid} does not exist in Firestore.`);
        return {
          success: false,
          error: `User profile document (/users/${userUid}) was not found in Firestore. Please verify that the Firestore document ID matches this exact UID.`,
        };
      }

      if (!isInternalStaffRole(res.profile.role)) {
        await signOut();
        return {
          success: false,
          error: 'Access Denied: Your account does not have internal administrative clearance.',
        };
      }

      return { success: true };
    } finally {
      setIsProcessing(false);
    }
  };

  const logout = async () => {
    await signOut();
    setAdminUser(null);
  };

  const switchRole = (newRole: AdminRole) => {
    if (!adminUser) return;
    // Security check: Only authenticated superAdmin or admin may simulate alternative views
    if (profile?.role !== 'superAdmin' && profile?.role !== 'admin') {
      console.warn('[Security] Unauthorized attempt to switch clearance role by non-admin staff.');
      return;
    }
    setAdminUser({
      ...adminUser,
      role: newRole,
      roleTitle: roleTitles[newRole] || newRole,
    });
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isAuthenticated: !!adminUser && !!user,
        isLoading: authLoading || isProcessing,
        login,
        logout,
        switchRole,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
