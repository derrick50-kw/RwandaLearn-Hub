const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  studentId: { type: String, unique: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  level: { type: String, enum: ["O'Level", "A'Level", "TVET"], required: true },
  class: { type: String, required: true },
  combination: { type: String },
  enrollmentYear: { type: Number, default: () => new Date().getFullYear() },
  classTeacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  parents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }],
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  isActive: { type: Boolean, default: true },
  nationalId: { type: String, default: null },
  district: { type: String, default: null },
  province: { type: String, default: null },
}, { timestamps: true });

// Auto-generate student ID
studentSchema.pre('save', async function (next) {
  if (!this.studentId) {
    const count = await mongoose.model('Student').countDocuments();
    this.studentId = `RLH-STU-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

studentSchema.index({ school: 1, level: 1, class: 1 });

module.exports = mongoose.model('Student', studentSchema);
