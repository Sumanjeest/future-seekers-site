
export enum SubscriptionTier {
  FREE = 'FREE',
  BASIC = 'BASIC',
  STANDARD = 'STANDARD',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  email: string;
  name: string;
  tier: SubscriptionTier;
  createdAt: string;
  processedCount: number;
  subscriptionExpiry?: string;
}

export interface ProcessedFile {
  id: string;
  name: string;
  type: 'video' | 'image';
  originalUrl: string;
  processedUrl: string;
  createdAt: string;
  expiresAt: string | null;
  quality: string;
  userId?: string;
}

export interface SiteStats {
  totalUsers: number;
  totalProcessed: number;
  activeSubscriptions: number;
  totalEarnings: number;
}

export interface Sponsor {
  id: string;
  name: string;
  imageUrl: string;
  link: string;
  startDate: string;
  endDate: string;
  isEnabled: boolean;
}

export interface Quote {
  text: string;
  author: string;
}
