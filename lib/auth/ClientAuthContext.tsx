'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { isClientRole } from '@/types/auth';

export interface ClientProfile {
  id: string;
  companyName: string;
  industry: string;
  representativeName: string;
  representativeEmail: string;
  location: string;
  activeCampaigns: number;
}

export const PRECONFIGURED_CLIENTS: Record<string, ClientProfile> = {
  'client-heritage-realty': {
    id: 'client-heritage-realty',
    companyName: 'Heritage Realty Developers',
    industry: 'Luxury Real Estate',
    representativeName: 'Vikram Malhotra',
    representativeEmail: 'client@heritage.com',
    location: 'Kolkata (New Town & EM Bypass)',
    activeCampaigns: 2,
  },
  'client-apex-dental': {
    id: 'client-apex-dental',
    companyName: 'Apex Dental & Maxillofacial Care',
    industry: 'Healthcare & Aesthetics',
    representativeName: 'Dr. Arindam Bose',
    representativeEmail: 'dr.bose@apexdental.in',
    location: 'Salt Lake Sector V, Kolkata',
    activeCampaigns: 1,
  },
  'client-cloudsync': {
    id: 'client-cloudsync',
    companyName: 'CloudSync Technologies',
    industry: 'B2B Enterprise SaaS',
    representativeName: 'Neha Sharma',
    representativeEmail: 'accounts@cloudsync.io',
    location: 'Bangalore / Pan-India',
    activeCampaigns: 3,
  },
};

interface ClientAuthContextType {
  clientUser: ClientProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  switchClient: (clientId: string) => void;
}

const ClientAuthContext = createContext<ClientAuthContextType | undefined>(undefined);

export function ClientAuthProvider({ children }: { children: React.ReactNode }) {
  const { user, profile, loading: authLoading, signIn, signOut } = useAuth();
  const [clientUser, setClientUser] = useState<ClientProfile | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (user && profile) {
      if (isClientRole(profile.role) && profile.clientId) {
        const preconfigured = PRECONFIGURED_CLIENTS[profile.clientId];
        setClientUser({
          id: profile.clientId,
          companyName: profile.companyName || preconfigured?.companyName || 'Partner Client',
          industry: preconfigured?.industry || 'Performance Client',
          representativeName: profile.displayName || user.displayName || 'Authorized Representative',
          representativeEmail: user.email || profile.email,
          location: preconfigured?.location || 'India',
          activeCampaigns: preconfigured?.activeCampaigns || 1,
        });
      } else {
        setClientUser(null);
      }
    } else {
      setClientUser(null);
    }
  }, [user, profile]);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    setIsProcessing(true);
    try {
      const res = await signIn(email, password);
      if (!res.success) {
        return { success: false, error: res.error };
      }

      if (!res.profile) {
        await signOut();
        return {
          success: false,
          error: 'User profile not found in /users/{uid}. Please ensure an administrator has provisioned your partner account.',
        };
      }

      if (!isClientRole(res.profile.role)) {
        await signOut();
        return {
          success: false,
          error: 'Unauthorized access: This account does not have client portal clearance.',
        };
      }

      if (!res.profile.clientId) {
        await signOut();
        return {
          success: false,
          error: 'Account configuration error: No client enterprise ID is associated with this profile.',
        };
      }

      return { success: true };
    } finally {
      setIsProcessing(false);
    }
  };

  const logout = async () => {
    await signOut();
    setClientUser(null);
  };

  const switchClient = (clientId: string) => {
    const matched = PRECONFIGURED_CLIENTS[clientId];
    if (matched) {
      setClientUser(matched);
    }
  };

  return (
    <ClientAuthContext.Provider
      value={{
        clientUser,
        isAuthenticated: !!clientUser && !!user,
        isLoading: authLoading || isProcessing,
        login,
        logout,
        switchClient,
      }}
    >
      {children}
    </ClientAuthContext.Provider>
  );
}

export function useClientAuth() {
  const context = useContext(ClientAuthContext);
  if (!context) {
    throw new Error('useClientAuth must be used within a ClientAuthProvider');
  }
  return context;
}
