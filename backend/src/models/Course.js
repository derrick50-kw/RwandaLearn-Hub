const mongoose = require('mongoose');

// School Model
const schoolSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  code: { type: String, unique: true },
  type: { type: String, enum: ['secondary', 'tvet', 'both'], default: 'secondary' },
  province: { type: String, required: true },
  district: { type: String, required: true },
  sector: { type: String },
  address: { type: String },
  phone: { type: String },
  email: { type: String },
  website: { type: String },
  logo: { type: String },
  headTeacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Subject Model
const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  code: { type: String, unique: true },
  description: { type: String },
  level: { type: String, enum: ["O'Level", "A'Level", "TVET", "All"] },
  category: { type: String, enum: ['Science', 'Arts', 'Commerce', 'Technical', 'Languages', 'Other'] },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

// Course Model
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  level: { type: String, enum: ["O'Level", "A'Level", "TVET"] },
  classes: [{ type: String }],
  thumbnail: { type: String },
  isPublished: { type: Boolean, default: false },
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  modules: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Module' }],
  totalLessons: { type: Number, default: 0 },
  totalDuration: { type: Number, default: 0 },
  tags: [{ type: String }],
}, { timestamps: true });

// Module Model
const moduleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  order: { type: Number, default: 1 },
  lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  isPublished: { type: Boolean, default: false },
}, { timestamps: true });

// Lesson Model
const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['video', 'pdf', 'document', 'text', 'link'], required: true },
  content: { type: String },
  fileUrl: { type: String },
  filePublicId: { type: String },
  duration: { type: Number, default: 0 },
  order: { type: Number, default: 1 },
  isPublished: { type: Boolean, default: false },
  downloadable: { type: Boolean, default: true },
  viewCount: { type: Number, default: 0 },
  downloadCount: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = {
  School: mongoose.model('School', schoolSchema),
  Subject: mongoose.model('Subject', subjectSchema),
  Course: mongoose.model('Course', courseSchema),
  Module: mongoose.model('Module', moduleSchema),
  Lesson: mongoose.model('Lesson', lessonSchema),
};
