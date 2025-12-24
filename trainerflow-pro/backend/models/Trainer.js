import mongoose from 'mongoose';

const trainerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  // Professional Details
  bio: {
    type: String,
    maxlength: 500,
  },
  yearsOfExperience: {
    type: Number,
    min: 0,
    max: 50,
  },
  specializations: [String], // ['Strength Training', 'Nutrition', 'Cardio', etc.]
  certifications: [
    {
      name: String, // 'NASM', 'ACE', 'ISSA', etc.
      issuer: String,
      issuedDate: Date,
      expiryDate: Date,
      certificateUrl: String, // S3 URL
      isVerified: { type: Boolean, default: false },
      verificationDate: Date,
    },
  ],

  // Service Offerings
  services: [
    {
      type: {
        type: String,
        enum: ['online_basic', 'dedicated_support', 'in_person'],
        required: true,
      },
      price: {
        type: Number,
        required: true, // in rupees
      },
      currency: {
        type: String,
        default: 'INR',
      },
      description: String,
      minCommitment: String, // '1_session', '4_weeks', 'monthly', 'flexible'
      sessionDuration: Number, // in minutes
    },
  ],

  // Gym Affiliations
  gymAffiliations: [
    {
      gymId: mongoose.Schema.Types.ObjectId,
      gymName: String,
      location: String,
      isPrimary: Boolean,
    },
  ],

  // Availability
  workingHours: [
    {
      dayOfWeek: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
      startTime: String, // HH:mm
      endTime: String,
      isAvailable: Boolean,
    },
  ],
  timeOffDates: [Date],
  bufferTimeBetweenSessions: {
    type: Number,
    default: 15, // in minutes
  },

  // Monetization Model
  monetizationModel: {
    type: String,
    enum: ['commission_based', 'flat_fee'],
    required: true,
  },
  commissionRate: {
    type: Number,
    default: 10, // 10% for Model A
  },
  flatFeeAmount: {
    type: Number,
    default: 1000, // ₹1000 for Model B
  },
  flatFeeLastPaidDate: Date,
  flatFeeNextDueDate: Date,

  // Payment Details
  bankAccountNumber: String,
  bankIFSC: String,
  bankAccountHolder: String,
  bankName: String,

  // Verification & Status
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'expert_verified', 'suspended', 'banned'],
    default: 'pending',
  },
  verificationDate: Date,
  verificationApprovedBy: mongoose.Schema.Types.ObjectId, // Admin ID

  // Ratings & Reputation
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
  totalSessionsCompleted: {
    type: Number,
    default: 0,
  },
  noShowCount: {
    type: Number,
    default: 0,
  },
  lastNoShowDate: Date,

  // Gamification Badges
  badges: [
    {
      name: String, // 'Verified', 'Expert', 'Consistent', etc.
      awardedDate: Date,
      category: String, // 'credential', 'reputation', 'time_based', 'achievement'
    },
  ],

  // Wallet & Finance
  walletBalance: {
    type: Number,
    default: 0,
  },
  totalEarnings: {
    type: Number,
    default: 0,
  },
  totalPayoutsMade: {
    type: Number,
    default: 0,
  },

  // Disputes
  disputeCount: {
    type: Number,
    default: 0,
  },

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  lastProfileUpdateDate: Date,
}, { timestamps: true });

// Index for faster queries
trainerSchema.index({ verificationStatus: 1, isActive: 1 });
trainerSchema.index({ specializations: 1 });
trainerSchema.index({ averageRating: -1 });
trainerSchema.index({ city: 1, specializations: 1 });

export default mongoose.model('Trainer', trainerSchema);
