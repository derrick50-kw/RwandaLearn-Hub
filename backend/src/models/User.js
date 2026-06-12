const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  username: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ['student', 'teacher', 'classTeacher', 'admin', 'parent'], required: true },
  avatar: { type: String, default: null },
  avatarPublicId: { type: String, default: null },
  gender: { type: String, enum: ['male', 'female', 'other'], default: null },
  dateOfBirth: { type: Date, default: null },
  isEmailVerified: { type: Boolean, default: false },
  isPhoneVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  isSuspended: { type: Boolean, default: false },
  suspensionReason: { type: String, default: null },
  emailVerificationCode: { type: String, select: false },
  emailVerificationExpiry: { type: Date, select: false },
  passwordResetCode: { type: String, select: false },
  passwordResetExpiry: { type: Date, select: false },
  refreshToken: { type: String, select: false },
  lastLogin: { type: Date, default: null },
  loginCount: { type: Number, default: 0 },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', default: null },
  language: { type: String, enum: ['en', 'rw', 'fr'], default: 'en' },
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Auto-generate username from email if not provided
userSchema.pre('save', function (next) {
  if (!this.username && this.email) {
    this.username = this.email.split('@')[0] + Math.floor(Math.random() * 1000);
  }
  next();
});

userSchema.index({ email: 1, role: 1 });

module.exports = mongoose.model('User', userSchema);
