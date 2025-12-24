import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  // Razorpay IDs
  orderId: {
    type: String,
    required: true,
    unique: true,
  },
  paymentId: String,
  signature: String,

  // Payer & Recipient
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true,
  },
  trainerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trainer',
  },

  // Related Booking
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
  },

  // Payment Type
  paymentType: {
    type: String,
    enum: ['session_booking', 'trainer_subscription', 'wallet_topup', 'refund', 'penalty'],
    required: true,
  },

  // Amount Details
  amount: {
    type: Number,
    required: true, // In paise for Razorpay
  },
  amountInRupees: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'INR',
  },
  gstAmount: {
    type: Number,
    default: 0,
  },
  platformFee: {
    type: Number,
    default: 0,
  },

  // Status
  status: {
    type: String,
    enum: ['pending', 'authorized', 'captured', 'failed', 'refunded'],
    default: 'pending',
  },
  paymentMethod: String, // 'card', 'upi', 'netbanking', 'wallet'
  cardDetails: {
    last4: String,
    brand: String,
    expiryMonth: Number,
    expiryYear: Number,
  },

  // Customer Details
  customerEmail: String,
  customerPhone: String,

  // Escrow Info
  escrowStatus: {
    type: String,
    enum: ['held', 'released', 'refunded', 'disputed'],
    default: 'held',
  },
  fundReleasedDate: Date,

  // Refund Details
  refundAmount: Number,
  refundedAt: Date,
  refundReason: String,

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
  },
  processedAt: Date,
  updatedAt: {
    type: Date,
    default: Date.now,
  },

  // Metadata
  notes: String,
  failureReason: String,
}, { timestamps: true });

paymentSchema.index({ customerId: 1, createdAt: -1 });
paymentSchema.index({ trainerId: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ bookingId: 1 });

export default mongoose.model('Payment', paymentSchema);
