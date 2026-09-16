export interface PublicFeedback {
  id: string;
  name: string;
  email?: string;
  company?: string;
  rating?: number; // 1 - 5
  message: string;
  category: 'general' | 'service' | 'testimonial' | 'suggestion';
  isApproved: boolean;
  status: 'pending' | 'approved' | 'archived';
  createdAt: string;
  updatedAt: string;
}
