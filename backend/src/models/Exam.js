const mongoose = require('mongoose');

// Question Model (shared by quizzes and exams)
const questionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  type: { type: String, enum: ['multiple_choice', 'true_false', 'short_answer'], default: 'multiple_choice' },
  options: [{ text: { type: String }, isCorrect: { type: Boolean, default: false } }],
  correctAnswer: { type: String },
  explanation: { type: String },
  marks: { type: Number, default: 1 },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  topic: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Quiz Model
const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  classes: [{ type: String }],
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  duration: { type: Number, required: true },
  totalMarks: { type: Number, default: 0 },
  passingScore: { type: Number, default: 50 },
  maxAttempts: { type: Number, default: 2 },
  availableFrom: { type: Date },
  availableTo: { type: Date },
  isPublished: { type: Boolean, default: false },
  shuffleQuestions: { type: Boolean, default: false },
  showResults: { type: Boolean, default: true },
}, { timestamps: true });

// Exam Model
const examSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  classes: [{ type: String }],
  type: { type: String, enum: ['quiz', 'mid_term', 'end_term', 'mock', 'practical'], default: 'mid_term' },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  duration: { type: Number, required: true },
  totalMarks: { type: Number, default: 0 },
  passingScore: { type: Number, default: 70 },
  maxAttempts: { type: Number, default: 3 },
  scheduledDate: { type: Date },
  startTime: { type: Date },
  endTime: { type: Date },
  isPublished: { type: Boolean, default: false },
  isActive: { type: Boolean, default: false },
  randomizeQuestions: { type: Boolean, default: true },
  instructions: { type: String },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Exam Attempt Model
const examAttemptSchema = new mongoose.Schema({
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  attemptNumber: { type: Number, default: 1 },
  answers: [{
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    selectedOption: { type: String },
    textAnswer: { type: String },
    isCorrect: { type: Boolean },
    marksObtained: { type: Number, default: 0 },
  }],
  score: { type: Number, default: 0 },
  percentage: { type: Number, default: 0 },
  grade: { type: String },
  status: { type: String, enum: ['in_progress', 'submitted', 'graded', 'auto_submitted'], default: 'in_progress' },
  startedAt: { type: Date, default: Date.now },
  submittedAt: { type: Date },
  timeTaken: { type: Number },
  isPassed: { type: Boolean, default: false },
  feedback: { type: String },
  gradedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  gradedAt: { type: Date },
}, { timestamps: true });

module.exports = {
  Question: mongoose.model('Question', questionSchema),
  Quiz: mongoose.model('Quiz', quizSchema),
  Exam: mongoose.model('Exam', examSchema),
  ExamAttempt: mongoose.model('ExamAttempt', examAttemptSchema),
};
