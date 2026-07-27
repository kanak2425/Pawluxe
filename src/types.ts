export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price: number;
  durationMinutes: number;
  iconName: string;
  category: 'grooming' | 'bath' | 'spa' | 'care';
  popular?: boolean;
  features: string[];
}

export interface Groomer {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  bio: string;
  image: string;
  specialties: string[];
  certifications: string[];
  favoriteBreed: string;
  rating: number;
  reviewsCount: number;
}

export interface BeforeAfterItem {
  id: string;
  petName: string;
  breed: string;
  service: string;
  beforeImage: string;
  afterImage: string;
  notes: string;
}

export interface Review {
  id: string;
  ownerName: string;
  petName: string;
  petBreed: string;
  petPhoto: string;
  rating: number;
  date: string;
  comment: string;
  serviceUsed: string;
  verified: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPriceMonthly: number;
  description: string;
  popular?: boolean;
  features: string[];
  badge?: string;
}

export interface BookingFormData {
  petType: 'dog' | 'cat' | 'other';
  petBreed: string;
  petName: string;
  petWeight: string;
  petAge: string;
  selectedServiceId: string;
  selectedAddons: string[];
  selectedGroomerId: string;
  date: string;
  timeSlot: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  notes: string;
  paymentMethod: 'card' | 'applepay' | 'salon';
  promoCode: string;
  discountAmount: number;
}
