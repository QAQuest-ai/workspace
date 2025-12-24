import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  // Who is rating whom
  raterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  raterType: {
    type: String,
    enum: ['trainer', 'customer'],
    required: true,
  },

  rateeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  rateeType: {
    type: String,
    enum: ['trainer', 'customer'],
    required: true,
  },

  // Related Booking
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true,
  },

  // Rating Type
  ratingType: {
    type: String,
    enum: ['customer_to_trainer', 'trainer_to_customer'],
    required: true,
  },

  // Customer Rating Trainer
  customerRating: {
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    review: {
      type: String,
      maxlength: 500,
    },
    endorsementTags: [String], // ['Motivating', 'Knowledgeable', 'Punctual']
    instructorQuality: { type: Number, min: 1, max: 5 },
    progressMade: { type: Number, min: 1, max: 5 },
    communication: { type: Number, min: 1, max: 5 },
    valueForMoney: { type: Number, min: 1, max: 5 },
    isFreeTier: {
      type: Boolean,
      default: false,
    }, // If true, only endorsements visible, not 5-star rating
  },

  // Trainer Rating Customer (Safety Score)
  trainerRating: {
    punctuality: {
      type: Number,
      min: 0,
      max: 1, // Binary: 0 or 1 (No or Yes)
    },
    coachability: {
      type: Number,
      min: 1,
      max: 5,
    },
    communication: {
      type: Number,
      min: 1,
      max: 5,
    },
    paymentReliability: {
      type: Number,
      min: 1,
      max: 5,
    },
    effortIntensity: {
      type: Number,
      min: 1,
      max: 5,
    },
    respectForBoundaries: {
      type: Number,
      min: 1,
      max: 5,
    },
    equipmentHygiene: {
      type: Number,
      min: 1,
      max: 5,
    },
    consistency: {
      type: Number,
      min: 1,
      max: 5,
    },
    honesty: {
      type: Number,
      min: 1,
      max: 5,
    },
  },

  // Visibility Settings
  isPublic: {
    type: Boolean,
    default: true, // Customer ratings are public on trainer profile
  },
  isAnonymous: {
    type: Boolean,
    default: false,
  },

  // Dispute
  flaggedAsUnfair: {
    type: Boolean,
    default: false,
  },
  flagReason: String,
  adminReview: {
    reviewed: Boolean,
    decision: String, // 'approved', 'removed', 'edited'
    notes: String,
    reviewedAt: Date,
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
}, { timestamps: true });

ratingSchema.index({ raterId: 1, rateeId: 1 });
ratingSchema.index({ bookingId: 1 });
ratingSchema.index({ ratingType: 1 });

export default mongoose.model('Rating', ratingSchema);
