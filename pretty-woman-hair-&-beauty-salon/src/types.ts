export type ServiceCategory = 
  | 'haircut'
  | 'colouring'
  | 'styling'
  | 'treatments'
  | 'bridal'
  | 'facials'
  | 'waxing'
  | 'nails'
  | 'laser';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  durationMinutes: number;
  description: string;
  popular?: boolean;
  tags: string[];
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  bio: string;
  avatar: string;
  availableDays: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1 to 5
  date: string;
  comment: string;
  serviceCategory?: string;
  verifiedCustomer: boolean;
  ownerResponse?: string;
}

export interface Appointment {
  id: string;
  confirmationCode: string;
  serviceIds: string[];
  serviceNames: string[];
  totalPrice: number;
  totalDuration: number;
  stylistId: string;
  stylistName: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "11:30 AM"
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  specialNotes?: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface AIConsultationRequest {
  hairType?: string;
  hairLength?: string;
  skinTone?: string;
  desiredGoal?: string;
  eventType?: string;
  concerns?: string[];
  userQuery?: string;
}

export interface AIConsultationResponse {
  recommendation: string;
  suggestedServices: string[];
  careTips: string[];
  suggestedColorPalette?: string[];
}
