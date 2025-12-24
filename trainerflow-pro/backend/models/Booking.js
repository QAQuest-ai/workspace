import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  // References
  trainerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trainer',
    required: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true,
  },

  // Session Details
  serviceType: {
    type: String,
    enum: ['online_basic', 'dedicated_support', 'in_person'],
    required: true,
  },
  status: {
    type: String,
    enum: ['scheduled', 'in_progress', 'completed', 'no_show', 'cancelled'],
    default: 'scheduled',
  },
  sessionStartTime: {
    type: Date,
    required: true,
  },
  sessionEndTime: {
    type: Date,
    required: true,
  },
  sessionDuration: {
    type: Number, // in minutes
    required: true,
  },

  // Attendance Verification
  attendanceVerified: {
    type: Boolean,
    default: false,
  },
  verificationMethod: {
    type: String,
    enum: ['qr_scan', 'app_approval', 'auto_no_show'],
    default: null,
  },
  verificationTime: Date,

  // No-Show Auto-Trigger
  autoNoShowMarkedDate: Date, // When 7 days passed
  autoNoShowResolved: {
    type: Boolean,
    default: false,
  },

  // Payment
  price: {
    type: Number,
    required: true, // In rupees
  },
  gstAmount: {
    type: Number,
    required: true,
  },
  totalAmount: {
    type: Number,
    required: true,
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'refunded', 'disputed'],
    default: 'pending',
  },
  paymentMethod: String, // 'credit_card', 'debit_card', 'upi', 'wallet'
  transactionId: String,
  paymentDate: Date,

  // Escrow
  fundHeldDate: Date,
  fundReleasedDate: Date,
  escrowStatus: {
    type: String,
    enum: ['held', 'released', 'disputed', 'refunded'],
    default: 'held',
  },

  // Workout Logging (After Session)
  workoutLogged: {
    type: Boolean,
    default: false,
  },
  workoutDetails: {
    exercises: [
      {
        name: String,
        sets: Number,
        reps: Number,
        weight: Number,
        weightUnit: String, // 'kg', 'lbs'
        duration: Number, // seconds
        videoUrl: String, // S3 URL of form check
        notes: String,
      },
    ],
    totalDuration: Number, // minutes
    clientPerformance: {
      type: String,
      enum: ['excellent', 'good', 'fair', 'needs_adjustment'],
    },
    clientEnergyLevel: {
      type: Number,
      min: 1,
      max: 5,
    },
    formCorrections: [String],
    nextSessionFocus: String,
  },

  // Trainer Notes
  trainerNotes: {
    type: String,
    maxlength: 5000,
  },
  injuryAlert: {
    type: Boolean,
    default: false,
  },
  injuryDetails: String,

  // Customer Notes
  customerNotes: {
    type: String,
    maxlength: 5000,
  },

  // PR (Personal Record) Tracking
  newPRDetected: {
    type: Boolean,
    default: false,
  },
  prDetails: {
    exercise: String,
    previousRecord: {
      weight: Number,
      date: Date,
    },
    newRecord: {
      weight: Number,
      date: Date,
    },
    improvement: Number, // percentage
    celebrationSent: {
      type: Boolean,
      default: false,
    },
  },

  // Cancellation
  cancelledBy: String, // 'trainer', 'customer', 'system'
  cancellationTime: Date,
  cancellationReason: String,
  refundIssued: {
    type: Boolean,
    default: false,
  },
  refundAmount: Number,

  // Dispute
  dispute: {
    isDisputed: {
      type: Boolean,
      default: false,
    },
    raisedBy: String, // 'trainer', 'customer'
    raisedDate: Date,
    reason: String,
    details: String,
    evidence: [String], // URLs
    autoResolved: Boolean,
    autoResolutionType: String, // 'refund', 'no_penalty', 'partial'
    manualReviewDate: Date,
    adminNotes: String,
    resolvedDate: Date,
  },

  // Customer Feedback (After Session)
  customerReview: {
    submitted: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
    },
    reviewText: String,
    endorsementTags: [String], // ['Motivating', 'Knowledgeable', 'Punctual']
    isFreeTier: Boolean, // Only endorsements, no 5-star
    submitDate: Date,
  },

  // Trainer Rating Customer
  trainerRating: {
    submitted: {
      type: Boolean,
      default: false,
    },
    punctuality: { type: Number, min: 0, max: 1 }, // Binary
    coachability: { type: Number, min: 1, max: 5 },
    communication: { type: Number, min: 1, max: 5 },
    paymentReliability: { type: Number, min: 1, max: 5 },
    effortIntensity: { type: Number, min: 1, max: 5 },
    respectForBoundaries: { type: Number, min: 1, max: 5 },
    equipmentHygiene: { type: Number, min: 1, max: 5 },
    consistency: { type: Number, min: 1, max: 5 },
    honesty: { type: Number, min: 1, max: 5 },
    submitDate: Date,
  },

  // Notifications
  reminderSent: {
    type: Boolean,
    default: false,
  },
  reminderSentDate: Date,

  // Recurring Booking
  isRecurring: {
    type: Boolean,
    default: false,
  },
  recurringPattern: String, // 'weekly', 'bi_weekly', 'monthly'
  recurringEndDate: Date,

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

// Indexes for faster queries
bookingSchema.index({ trainerId: 1, customerId: 1 });
bookingSchema.index({ status: 1, sessionStartTime: 1 });
bookingSchema.index({ sessionStartTime: 1 });
bookingSchema.index({ autoNoShowMarkedDate: 1 });

export default mongoose.model('Booking', bookingSchema);
