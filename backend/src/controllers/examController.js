const { Quiz, Exam, Question, ExamAttempt } = require('../models/Exam');
const { Result } = require('../models/Certificate');
const { Notification } = require('../models/Communication');
const { AppError } = require('../middleware/errorHandler');
const { calculateGrade } = require('../utils/helpers');
const { sendSuccess } = require('../utils/response');

// ─── QUESTIONS ────────────────────────────────────────────────
exports.createQuestion = async (req, res, next) => {
  try {
    const question = await Question.create({ ...req.body, createdBy: req.user._id });
    sendSuccess(res, { data: question }, 'Question created', 201);
  } catch (err) { next(err); }
};

exports.getQuestions = async (req, res, next) => {
  try {
    const filter = { createdBy: req.user._id };
    if (req.query.subject) filter.subject = req.query.subject;
    if (req.query.difficulty) filter.difficulty = req.query.difficulty;
    const questions = await Question.find(filter).sort('-createdAt');
    sendSuccess(res, { data: questions, count: questions.length });
  } catch (err) { next(err); }
};

// ─── QUIZZES ─────────────────────────────────────────────────
exports.createQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.create({ ...req.body, teacher: req.user._id });
    const totalMarks = await Question.find({ _id: { $in: quiz.questions } }).then(qs => qs.reduce((s, q) => s + q.marks, 0));
    quiz.totalMarks = totalMarks;
    await quiz.save();
    sendSuccess(res, { data: quiz }, 'Quiz created', 201);
  } catch (err) { next(err); }
};

exports.getQuizzes = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === 'teacher') filter.teacher = req.user._id;
    if (req.user.role === 'student') { filter.isPublished = true; filter.classes = { $in: [req.query.class] }; }
    const quizzes = await Quiz.find(filter).populate('subject', 'name').populate('teacher', 'fullName').sort('-createdAt');
    sendSuccess(res, { data: quizzes, count: quizzes.length });
  } catch (err) { next(err); }
};

exports.getQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions').populate('subject', 'name').populate('teacher', 'fullName');
    if (!quiz) return next(new AppError('Quiz not found', 404));
    sendSuccess(res, { data: quiz });
  } catch (err) { next(err); }
};

exports.updateQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findOneAndUpdate({ _id: req.params.id, teacher: req.user._id }, req.body, { new: true });
    if (!quiz) return next(new AppError('Quiz not found or unauthorized', 404));
    sendSuccess(res, { data: quiz }, 'Quiz updated');
  } catch (err) { next(err); }
};

exports.deleteQuiz = async (req, res, next) => {
  try {
    await Quiz.findOneAndDelete({ _id: req.params.id, teacher: req.user._id });
    sendSuccess(res, {}, 'Quiz deleted');
  } catch (err) { next(err); }
};

// ─── QUIZ ATTEMPT ────────────────────────────────────────────
exports.startQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions');
    if (!quiz || !quiz.isPublished) return next(new AppError('Quiz not available', 404));

    const attempts = await ExamAttempt.countDocuments({ quiz: quiz._id, student: req.user._id });
    if (attempts >= quiz.maxAttempts) return next(new AppError(`Maximum ${quiz.maxAttempts} attempts reached`, 400));

    const attempt = await ExamAttempt.create({ quiz: quiz._id, student: req.user._id, attemptNumber: attempts + 1 });

    const questions = quiz.shuffleQuestions
      ? quiz.questions.sort(() => Math.random() - 0.5)
      : quiz.questions;

    sendSuccess(res, { data: { attempt: attempt._id, questions, duration: quiz.duration, totalMarks: quiz.totalMarks } }, 'Quiz started');
  } catch (err) { next(err); }
};

exports.submitQuiz = async (req, res, next) => {
  try {
    const { attemptId, answers } = req.body;
    const attempt = await ExamAttempt.findById(attemptId);
    if (!attempt || attempt.student.toString() !== req.user._id.toString()) return next(new AppError('Attempt not found', 404));
    if (attempt.status !== 'in_progress') return next(new AppError('Quiz already submitted', 400));

    const quiz = await Quiz.findById(attempt.quiz).populate('questions');
    let score = 0;
    const gradedAnswers = answers.map(ans => {
      const question = quiz.questions.find(q => q._id.toString() === ans.questionId);
      if (!question) return ans;
      const correct = question.options.find(o => o.isCorrect);
      const isCorrect = correct && correct.text === ans.selectedOption;
      const marksObtained = isCorrect ? question.marks : 0;
      score += marksObtained;
      return { question: ans.questionId, selectedOption: ans.selectedOption, isCorrect, marksObtained };
    });

    const percentage = quiz.totalMarks > 0 ? Math.round((score / quiz.totalMarks) * 100) : 0;
    const grade = calculateGrade(percentage);
    const isPassed = percentage >= quiz.passingScore;

    attempt.answers = gradedAnswers;
    attempt.score = score;
    attempt.percentage = percentage;
    attempt.grade = grade;
    attempt.isPassed = isPassed;
    attempt.status = 'graded';
    attempt.submittedAt = new Date();
    attempt.timeTaken = Math.round((new Date() - attempt.startedAt) / 60000);
    await attempt.save();

    await Result.create({ student: req.user._id, quiz: quiz._id, attempt: attempt._id, type: 'quiz', score, totalMarks: quiz.totalMarks, percentage, grade, isPassed, isPublished: true });

    sendSuccess(res, { data: { score, percentage, grade, isPassed, answers: gradedAnswers } }, 'Quiz submitted');
  } catch (err) { next(err); }
};

// ─── EXAMS ───────────────────────────────────────────────────
exports.createExam = async (req, res, next) => {
  try {
    const exam = await Exam.create({ ...req.body, teacher: req.user._id });
    sendSuccess(res, { data: exam }, 'Exam created', 201);
  } catch (err) { next(err); }
};

exports.getExams = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === 'teacher') filter.teacher = req.user._id;
    if (req.user.role === 'student') { filter.isPublished = true; filter.isActive = true; }
    const exams = await Exam.find(filter).populate('subject', 'name').populate('teacher', 'fullName').sort('-scheduledDate');
    sendSuccess(res, { data: exams, count: exams.length });
  } catch (err) { next(err); }
};

exports.getExam = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id).populate('subject', 'name').populate('teacher', 'fullName');
    if (!exam) return next(new AppError('Exam not found', 404));
    if (req.user.role === 'student') {
      const { questions, ...safeExam } = exam.toObject();
      return sendSuccess(res, { data: safeExam });
    }
    const populated = await exam.populate('questions');
    sendSuccess(res, { data: populated });
  } catch (err) { next(err); }
};

exports.updateExam = async (req, res, next) => {
  try {
    const exam = await Exam.findOneAndUpdate({ _id: req.params.id, teacher: req.user._id }, req.body, { new: true });
    if (!exam) return next(new AppError('Exam not found or unauthorized', 404));
    sendSuccess(res, { data: exam }, 'Exam updated');
  } catch (err) { next(err); }
};

exports.startExam = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id).populate('questions');
    if (!exam || !exam.isActive) return next(new AppError('Exam not available', 404));

    const attempts = await ExamAttempt.countDocuments({ exam: exam._id, student: req.user._id });
    if (attempts >= exam.maxAttempts) return next(new AppError(`Maximum ${exam.maxAttempts} attempts reached`, 400));

    const attempt = await ExamAttempt.create({ exam: exam._id, student: req.user._id, attemptNumber: attempts + 1 });

    const questions = exam.randomizeQuestions
      ? exam.questions.sort(() => Math.random() - 0.5)
      : exam.questions;

    // Strip correct answers from student view
    const safeQuestions = questions.map(q => ({
      _id: q._id, text: q.text, type: q.type, marks: q.marks,
      options: q.options.map(o => ({ text: o.text })),
    }));

    sendSuccess(res, { data: { attemptId: attempt._id, questions: safeQuestions, duration: exam.duration, totalMarks: exam.totalMarks, instructions: exam.instructions } }, 'Exam started');
  } catch (err) { next(err); }
};

exports.submitExam = async (req, res, next) => {
  try {
    const { attemptId, answers } = req.body;
    const attempt = await ExamAttempt.findById(attemptId);
    if (!attempt || attempt.student.toString() !== req.user._id.toString()) return next(new AppError('Attempt not found', 404));
    if (attempt.status !== 'in_progress') return next(new AppError('Exam already submitted', 400));

    const exam = await Exam.findById(attempt.exam).populate('questions');
    let score = 0;
    const gradedAnswers = answers.map(ans => {
      const question = exam.questions.find(q => q._id.toString() === ans.questionId);
      if (!question) return ans;
      const correct = question.options?.find(o => o.isCorrect);
      const isCorrect = correct && correct.text === ans.selectedOption;
      const marksObtained = isCorrect ? question.marks : 0;
      score += marksObtained;
      return { question: ans.questionId, selectedOption: ans.selectedOption, isCorrect, marksObtained };
    });

    const percentage = exam.totalMarks > 0 ? Math.round((score / exam.totalMarks) * 100) : 0;
    const grade = calculateGrade(percentage);
    const isPassed = percentage >= exam.passingScore;

    attempt.answers = gradedAnswers;
    attempt.score = score;
    attempt.percentage = percentage;
    attempt.grade = grade;
    attempt.isPassed = isPassed;
    attempt.status = 'submitted';
    attempt.submittedAt = new Date();
    await attempt.save();

    await Result.create({ student: req.user._id, exam: exam._id, attempt: attempt._id, type: 'exam', score, totalMarks: exam.totalMarks, percentage, grade, isPassed });

    sendSuccess(res, { data: { attemptId: attempt._id, score, percentage, grade, isPassed, status: 'submitted' } }, 'Exam submitted successfully');
  } catch (err) { next(err); }
};

exports.gradeExam = async (req, res, next) => {
  try {
    const { attemptId, feedback, manualScore } = req.body;
    const attempt = await ExamAttempt.findById(attemptId);
    if (!attempt) return next(new AppError('Attempt not found', 404));

    if (manualScore !== undefined) {
      attempt.score = manualScore;
      const exam = await Exam.findById(attempt.exam);
      attempt.percentage = exam.totalMarks > 0 ? Math.round((manualScore / exam.totalMarks) * 100) : 0;
      attempt.grade = calculateGrade(attempt.percentage);
      attempt.isPassed = attempt.percentage >= exam.passingScore;
    }
    attempt.feedback = feedback;
    attempt.status = 'graded';
    attempt.gradedBy = req.user._id;
    attempt.gradedAt = new Date();
    await attempt.save();

    sendSuccess(res, { data: attempt }, 'Exam graded');
  } catch (err) { next(err); }
};

exports.getResults = async (req, res, next) => {
  try {
    const filter = { student: req.user._id, isPublished: true };
    const results = await Result.find(filter).populate('subject', 'name').populate('exam', 'title type').populate('quiz', 'title').sort('-createdAt');
    sendSuccess(res, { data: results, count: results.length });
  } catch (err) { next(err); }
};
