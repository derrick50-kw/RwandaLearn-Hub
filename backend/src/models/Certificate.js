const mongoose = require('mongoose');

// Certificate Model
const certificateSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  type: { type: String, enum: ['completion', 'excellence', 'participation', 'award', 'exam_pass'], required: true },
  title: { type: String, required: true },
  description: { type: String },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  grade: { type: String },
  score: { type: Number },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'approved', 'issued', 'rejected'], default: 'pending' },
  certificateId: { type: String, unique: true },
  qrCode: { type: String },
  fileUrl: { type: String },
  issuedAt: { type: Date },
  verificationUrl: { type: String },
}, { timestamps: true });

certificateSchema.pre('save', function (next) {
  if (!this.certificateId) {
    this.certificateId = `CERT-RLH-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
  }
  next();
});

// Attendance Model
const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  class: { type: String, required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, required: true },
  status: { type: String, enum: ['present', 'absent', 'late', 'excused'], required: true },
  note: { type: String },
  markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

attendanceSchema.index({ student: 1, date: 1, class: 1 });

// Result Model
const resultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
  attempt: { type: mongoose.Schema.Types.ObjectId, ref: 'ExamAttempt' },
  type: { type: String, enum: ['exam', 'quiz', 'assignment', 'final'] },
  score: { type: Number, required: true },
  totalMarks: { type: Number, required: true },
  percentage: { type: Number },
  grade: { type: String },
  isPassed: { type: Boolean },
  term: { type: String },
  academicYear: { type: String },
  publishedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isPublished: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = {
  Certificate: mongoose.model('Certificate', certificateSchema),
  Attendance: mongoose.model('Attendance', attendanceSchema),
  Result: mongoose.model('Result', resultSchema),
};
