export interface Modality {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  iconName: string; // Lucide icon identifier
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isHighlighted?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  role: string;
  rating: number;
}

export interface Instructor {
  name: string;
  role: string;
  bio: string;
  experienceYears: number;
  specialties: string[];
  certificates: string[];
  avatar: string;
}

export interface ClassSession {
  id: string;
  time: string;
  day: string; // "Segunda", "Terça", etc.
  modality: string;
  instructor: string;
  availableSlots: number;
}
