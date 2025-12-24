import mongoose from 'mongoose';

const chatSchema = new mongoose.Schema({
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
  
  messages: [
    {
      senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
      senderType: {
        type: String,
        enum: ['trainer', 'customer'],
        required: true,
      },
      messageType: {
        type: String,
        enum: ['text', 'voice', 'image', 'video', 'document', 'audio'],
        default: 'text',
      },
      content: String, // Text content
      mediaUrl: String, // S3 URL for images, videos, docs
      transcription: String, // Auto-transcribed voice message
      fileSize: Number, // In bytes
      fileName: String,
      isPinned: {
        type: Boolean,
        default: false,
      },
      reactions: [
        {
          emoji: String,
          addedBy: mongoose.Schema.Types.ObjectId,
          addedDate: Date,
        },
      ],
      readBy: [
        {
          userId: mongoose.Schema.Types.ObjectId,
          readDate: Date,
        },
      ],
      createdAt: {
        type: Date,
        default: Date.now,
      },
      updatedAt: Date,
      isDeleted: {
        type: Boolean,
        default: false,
      },
      deletedAt: Date,
    },
  ],

  // Chat Status
  isActive: {
    type: Boolean,
    default: true,
  },
  lastMessage: {
    content: String,
    senderId: mongoose.Schema.Types.ObjectId,
    sentAt: Date,
  },
  lastMessageTime: Date,
  unreadCount: {
    trainerUnread: { type: Number, default: 0 },
    customerUnread: { type: Number, default: 0 },
  },

  // Chat Settings
  autoDeleteAfterDays: {
    type: Number,
    default: 90,
  },
  isArchived: {
    type: Boolean,
    default: false,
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

// Compound index for unique chat rooms
chatSchema.index({ trainerId: 1, customerId: 1 }, { unique: true });
chatSchema.index({ lastMessageTime: -1 });

export default mongoose.model('Chat', chatSchema);
