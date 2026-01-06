
export enum UserRole {
  FARMER = 'FARMER',
  CORPORATE_BUYER = 'CORPORATE_BUYER',
  ADMIN = 'ADMIN',
  FIELD_AGENT = 'FIELD_AGENT'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone?: string;
  organization?: string;
  ninNumber?: string;
  rcNumber?: string;
  ninVerified: boolean;
  rcVerified: boolean;
  isMfaEnabled: boolean;
  biometricActive: boolean;
  joinedAt: Date;
}

export interface CropListing {
  id: string;
  farmerId: string;
  cropType: string;
  quantity: number;
  unit: 'tons' | 'kg';
  locationName: string;
  gpsCoords?: { lat: number; lng: number };
  price: number;
  grade: 'A' | 'B' | 'C' | 'D' | null;
  moistureContent?: number;
  soilHistory?: string;
  fertilizerUsed?: string;
  status: 'available' | 'reserved' | 'sold';
  imageUrl?: string;
  createdAt: Date;
  isSynced: boolean;
  digitalTwinVerified: boolean;
  trustScore: number;
}

export interface Transaction {
  id: string;
  listingId: string;
  buyerId: string;
  amount: number;
  status: 'FUNDS_LOCKED' | 'IN_TRANSIT' | 'QC_PENDING' | 'RELEASED' | 'DISPUTED';
  timestamp: Date;
  isMfaVerified: boolean;
  requiresHighValueAuth: boolean; // For transactions > ₦5M
}
