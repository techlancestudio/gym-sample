export interface Program {
  id: string;
  name: string;
  description: string;
  image: string;
  trainer: string;
  duration: string;
  difficulty: string;
}

export interface Trainer {
  id: string;
  name: string;
  photo: string;
  specialty: string;
  experience: string;
  instagram: string;
  bio: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface Transformation {
  id: string;
  name: string;
  before: string;
  after: string;
  duration: string;
  program: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  rating: number;
  text: string;
  program: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipPlan?: string;
  membershipExpiry?: string;
  role: 'user' | 'admin';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  status: 'new' | 'read' | 'responded';
}

export interface Booking {
  id: string;
  userId: string;
  trainerId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}
