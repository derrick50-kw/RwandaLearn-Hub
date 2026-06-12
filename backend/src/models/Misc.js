const mongoose = require('mongoose');

// Payment Model
const paymentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  paidBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'RWF' },
  type: { type: String, enum: ['school_fees', 'exam_fees', 'activity_fees', 'other'], required: true },
  description: { type: String },
  method: { type: String, enum: ['mtn_momo', 'airtel_money', 'bank', 'cash'], required: true },
  phone: { type: String },
  transactionId: { type: String, unique: true, sparse: true },
  externalRef: { type: String },
  status: { type: String, enum: ['pending', 'processing', 'completed', 'failed', 'refunded'], default: 'pending' },
  term: { type: String },
  academicYear: { type: String },
  receiptUrl: { type: String },
  failureReason: { type: String },
  paidAt: { type: Date },
}, { timestamps: true });

// Activity Log Model
const activityLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  role: { type: String },
  action: { type: String, required: true },
  resource: { type: String },
  resourceId: { type: String },
  ip: { type: String },
  userAgent: { type: String },
  method: { type: String },
  path: { type: String },
  details: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: true });

activityLogSchema.index({ user: 1, createdAt: -1 });

// Audit Log Model
const auditLogSchema = new mongoose.Schema({
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true },
  targetUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  targetResource: { type: String },
  targetResourceId: { type: String },
  changes: { type: mongoose.Schema.Types.Mixed },
  reason: { type: String },
  ip: { type: String },
}, { timestamps: true });

// AI Conversation Model
const aiConversationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  messages: [{
    role: { type: String, enum: ['user', 'assistant'] },
    content: { type: String },
    timestamp: { type: Date, default: Date.now },
  }],
  subject: { type: String },
  topic: { type: String },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Report Model
const reportSchema = new mongoose.Schema({
  type: { type: String, enum: ['performance', 'attendance', 'discipline', 'financial', 'general'], required: true },
  title: { type: String, required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  class: { type: String },
  generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  data: { type: mongoose.Schema.Types.Mixed },
  term: { type: String },
  academicYear: { type: String },
  fileUrl: { type: String },
}, { timestamps: true });

// Discipline Report Model
const disciplineSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['late_coming', 'absent', 'misconduct', 'dress_code', 'bullying', 'other'], required: true },
  description: { type: String, required: true },
  severity: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
  action: { type: String },
  status: { type: String, enum: ['open', 'resolved', 'escalated'], default: 'open' },
  resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  resolvedAt: { type: Date },
}, { timestamps: true });

module.exports = {
  Payment: mongoose.model('Payment', paymentSchema),
  ActivityLog: mongoose.model('ActivityLog', activityLogSchema),
  AuditLog: mongoose.model('AuditLog', auditLogSchema),
  AIConversation: mongoose.model('AIConversation', aiConversationSchema),
  Report: mongoose.model('Report', reportSchema),
  Discipline: mongoose.model('Discipline', disciplineSchema),
};
