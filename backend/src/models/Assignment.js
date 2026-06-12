const mongoose = require('mongoose');

// Assignment Model
const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  classes: [{ type: String }],
  dueDate: { type: Date, required: true },
  totalMarks: { type: Number, default: 100 },
  attachments: [{ name: String, url: String, publicId: String }],
  instructions: { type: String },
  isPublished: { type: Boolean, default: true },
  allowLateSubmission: { type: Boolean, default: false },
}, { timestamps: true });

// Assignment Submission Model
const submissionSchema = new mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  files: [{ name: String, url: String, publicId: String, type: String }],
  textContent: { type: String },
  submittedAt: { type: Date, default: Date.now },
  isLate: { type: Boolean, default: false },
  status: { type: String, enum: ['submitted', 'graded', 'returned', 'resubmit'], default: 'submitted' },
  marksObtained: { type: Number, default: null },
  percentage: { type: Number, default: null },
  grade: { type: String },
  feedback: { type: String },
  gradedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  gradedAt: { type: Date },
}, { timestamps: true });

submissionSchema.index({ assignment: 1, student: 1 }, { unique: true });

module.exports = {
  Assignment: mongoose.model('Assignment', assignmentSchema),
  AssignmentSubmission: mongoose.model('AssignmentSubmission', submissionSchema),
};
