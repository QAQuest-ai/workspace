import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  // Basic Info
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  },
  phone: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 12,
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  profilePhoto: {
    type: String, // S3 URL
    default: null,
  },

  // User Type
  userType: {
    type: String,
    enum: ['trainer', 'customer', 'admin'],
    required: true,
  },

  // Status
  isVerified: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  isBanned: {
    type: Boolean,
    default: false,
  },
  isSuspended: {
    type: Boolean,
    default: false,
  },
  suspensionReason: {
    type: String,
    default: null,
  },
  suspensionUntil: {
    type: Date,
    default: null,
  },

  // Contact
  countryCode: {
    type: String,
    default: '+91',
  },
  city: String,
  state: String,
  country: String,

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  lastLogin: Date,

  // KYC & Legal
  panNumber: String,
  aadhaarNumber: String, // Encrypted
  gstNumber: String,
  kycStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending',
  },

  // Preferences
  notificationPreferences: {
    pushNotifications: { type: Boolean, default: true },
    emailNotifications: { type: Boolean, default: true },
    smsNotifications: { type: Boolean, default: false },
    doNotDisturbStart: { type: String, default: '22:00' }, // HH:mm format
    doNotDisturbEnd: { type: String, default: '08:00' },
  },
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Method to get safe user data (without password)
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.aadhaarNumber; // Never send encrypted Aadhaar
  return user;
};

export default mongoose.model('User', userSchema);
