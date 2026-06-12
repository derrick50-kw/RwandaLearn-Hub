const mongoose = require('mongoose');

// Notification Model
const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, enum: ['result', 'exam', 'quiz', 'assignment', 'announcement', 'attendance', 'payment', 'live_class', 'certificate', 'message', 'system'], required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  data: { type: mongoose.Schema.Types.Mixed },
  isRead: { type: Boolean, default: false },
  readAt: { type: Date },
}, { timestamps: true });

notificationSchema.index({ recipient: 1, isRead: 1, createdAt: -1 });

// Message Model
const messageSchema = new mongoose.Schema({
  chat: { type: mongoose.Schema.Types.ObjectId, ref: 'Chat', required: true },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String },
  type: { type: String, enum: ['text', 'image', 'file', 'audio'], default: 'text' },
  fileUrl: { type: String },
  fileName: { type: String },
  isRead: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isDeleted: { type: Boolean, default: false },
  replyTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
}, { timestamps: true });

// Chat Model
const chatSchema = new mongoose.Schema({
  type: { type: String, enum: ['direct', 'group', 'class'], required: true },
  name: { type: String },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  class: { type: String },
  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Announcement Model
const announcementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  audience: { type: String, enum: ['all', 'students', 'teachers', 'parents', 'classTeachers'], default: 'all' },
  priority: { type: String, enum: ['normal', 'urgent', 'info'], default: 'normal' },
  attachments: [{ name: String, url: String }],
  expiresAt: { type: Date },
  isPublished: { type: Boolean, default: true },
  views: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

// Live Class Model
const liveClassSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  classes: [{ type: String }],
  scheduledAt: { type: Date, required: true },
  duration: { type: Number, default: 60 },
  meetingId: { type: String, unique: true },
  meetingUrl: { type: String },
  status: { type: String, enum: ['scheduled', 'live', 'ended', 'cancelled'], default: 'scheduled' },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isApproved: { type: Boolean, default: false },
  participants: [{
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    joinedAt: Date,
    leftAt: Date,
  }],
  recordingUrl: { type: String },
  topic: { type: String },
  notes: { type: String },
}, { timestamps: true });

liveClassSchema.pre('save', function (next) {
  if (!this.meetingId) {
    this.meetingId = `LIVE-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
  }
  next();
});

module.exports = {
  Notification: mongoose.model('Notification', notificationSchema),
  Message: mongoose.model('Message', messageSchema),
  Chat: mongoose.model('Chat', chatSchema),
  Announcement: mongoose.model('Announcement', announcementSchema),
  LiveClass: mongoose.model('LiveClass', liveClassSchema),
};
