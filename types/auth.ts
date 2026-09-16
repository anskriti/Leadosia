export type UserRole =
  | 'superAdmin'
  | 'admin'
  | 'marketing'
  | 'sales'
  | 'seo'
  | 'editor'
  | 'analyst'
  | 'client';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: UserRole;
  clientId?: string; // Associated client document ID if role === 'client'
  companyName?: string;
  status?: 'active' | 'inactive' | 'suspended';
  createdAt?: string;
  updatedAt?: string;
}

export function isInternalStaffRole(role?: UserRole | string | null): boolean {
  if (!role) return false;
  return ['superAdmin', 'admin', 'marketing', 'sales', 'seo', 'editor', 'analyst'].includes(role);
}

export function isAdminRole(role?: UserRole | string | null): boolean {
  if (!role) return false;
  return ['superAdmin', 'admin'].includes(role);
}

export function isClientRole(role?: UserRole | string | null): boolean {
  return role === 'client';
}
