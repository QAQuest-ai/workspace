// Types
export interface Trainer {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  bio: string;
  yearsOfExperience: number;
  specializations: string[];
  profilePhoto: string;
  verificationStatus: 'pending' | 'verified' | 'expert_verified' | 'suspended' | 'banned';
  averageRating: number;
  totalReviews: number;
  totalSessionsCompleted: number;
  services: TrainerService[];
  badges: Badge[];
  gymAffiliations: GymAffiliation[];
}

export interface TrainerService {
  type: 'online_basic' | 'dedicated_support' | 'in_person';
  price: number;
  description: string;
  sessionDuration: number;
  minCommitment: string;
}

export interface Customer {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  profilePhoto: string;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
  injuries: Injury[];
  activeTrainers: ActiveTrainer[];
  safetyScore: number;
  badges: Badge[];
}

export interface Booking {
  id: string;
  trainerId: string;
  customerId: string;
  serviceType: 'online_basic' | 'dedicated_support' | 'in_person';
  status: 'scheduled' | 'in_progress' | 'completed' | 'no_show' | 'cancelled';
  sessionStartTime: string;
  sessionEndTime: string;
  sessionDuration: number;
  price: number;
  totalAmount: number;
  paymentStatus: 'pending' | 'completed' | 'refunded';
  attendanceVerified: boolean;
  workoutLogged: boolean;
  createdAt: string;
}

export interface Badge {
  name: string;
  awardedDate: string;
  category: 'credential' | 'reputation' | 'time_based' | 'achievement';
}

export interface GymAffiliation {
  gymId: string;
  gymName: string;
  location: string;
  isPrimary: boolean;
}

export interface Injury {
  description: string;
  severity: 'mild' | 'moderate' | 'severe';
  affectedArea: string;
}

export interface ActiveTrainer {
  trainerId: string;
  serviceType: string;
  startDate: string;
  isActive: boolean;
}

export interface Rating {
  id: string;
  raterId: string;
  rateeId: string;
  bookingId: string;
  ratingType: 'customer_to_trainer' | 'trainer_to_customer';
  customerRating?: {
    rating: number;
    review: string;
    endorsementTags: string[];
  };
  trainerRating?: {
    punctuality: number;
    coachability: number;
    communication: number;
  };
  createdAt: string;
}

export interface Payment {
  id: string;
  orderId: string;
  customerId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}
