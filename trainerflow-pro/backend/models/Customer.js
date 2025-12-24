import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  // Fitness Profile
  fitnessLevel: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner',
  },
  goals: [String], // ['weight_loss', 'muscle_gain', 'endurance', 'flexibility', etc.]
  injuries: [
    {
      description: String,
      severity: String, // 'mild', 'moderate', 'severe'
      affectedArea: String,
      startDate: Date,
      endDate: Date,
      recoveryNotes: String,
    },
  ],
  medicalConditions: [String], // Diabetes, hypertension, etc.

  // Available Time Slots (Preferences)
  availableTimeSlots: [
    {
      dayOfWeek: String,
      startTime: String, // HH:mm
      endTime: String,
      isPreferred: Boolean,
    },
  ],

  // Active Trainers (Multi-trainer Management)
  activeTrainers: [
    {
      trainerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trainer',
      },
      serviceType: String, // 'online_basic', 'dedicated_support', 'in_person'
      startDate: Date,
      isActive: Boolean,
      dataShareEnabled: { type: Boolean, default: false }, // Trainer sees all data?
    },
  ],

  // Global Data Sharing Toggle
  shareAllDataWithTrainers: {
    type: Boolean,
    default: false,
  },

  // Blocked Trainers
  blockedTrainers: [
    {
      trainerId: mongoose.Schema.Types.ObjectId,
      blockDate: Date,
      reason: String,
    },
  ],

  // Ratings & Safety Score
  averageTrainerRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  safetyScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  ratingBreakdown: {
    punctuality: { type: Number, default: 0 },
    coachability: { type: Number, default: 0 },
    communication: { type: Number, default: 0 },
    paymentReliability: { type: Number, default: 0 },
    effortIntensity: { type: Number, default: 0 },
    respectForBoundaries: { type: Number, default: 0 },
    equipmentHygiene: { type: Number, default: 0 },
    consistency: { type: Number, default: 0 },
    honesty: { type: Number, default: 0 },
  },

  // No-Shows & Cancellations
  noShowCount: {
    type: Number,
    default: 0,
  },
  cancellationCount: {
    type: Number,
    default: 0,
  },
  lastNoShowDate: Date,

  // Wallet & Payments
  walletBalance: {
    type: Number,
    default: 0,
  },
  prepaidCredits: {
    type: Number,
    default: 0,
  },
  monthlySubscriptionActive: {
    type: Boolean,
    default: false,
  },
  monthlySubscriptionAmount: {
    type: Number,
    default: 0,
  },

  // Preferences
  preferredCommunicationChannels: [String], // 'chat', 'phone', 'whatsapp'
  autoCancelIfLate: {
    type: Boolean,
    default: false,
  },
  autoCancelLatenessTreshold: {
    type: Number,
    default: 30, // minutes
  },

  // Gamification
  badges: [
    {
      name: String,
      awardedDate: Date,
      category: String, // 'consistency', 'progress', 'achievement'
    },
  ],
  totalSessionsCompleted: {
    type: Number,
    default: 0,
  },
  currentStreak: {
    type: Number,
    default: 0,
  },
  lastSessionDate: Date,

  // Health Data (If Shared from Wearables - P2)
  wearableIntegrations: [
    {
      provider: String, // 'apple_health', 'fitbit', 'strava'
      isConnected: Boolean,
      lastSyncDate: Date,
    },
  ],

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

customerSchema.index({ activeTrainers: 1 });
customerSchema.index({ safetyScore: 1 });

export default mongoose.model('Customer', customerSchema);
