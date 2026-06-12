const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/examController');

// Questions
router.get('/questions', protect, authorize('teacher', 'admin'), ctrl.getQuestions);
router.post('/questions', protect, authorize('teacher', 'admin'), ctrl.createQuestion);

// Quizzes
router.get('/quizzes', protect, ctrl.getQuizzes);
router.post('/quizzes', protect, authorize('teacher', 'admin'), ctrl.createQuiz);
router.get('/quizzes/:id', protect, ctrl.getQuiz);
router.put('/quizzes/:id', protect, authorize('teacher', 'admin'), ctrl.updateQuiz);
router.delete('/quizzes/:id', protect, authorize('teacher', 'admin'), ctrl.deleteQuiz);
router.post('/quizzes/:id/start', protect, authorize('student'), ctrl.startQuiz);
router.post('/quizzes/submit', protect, authorize('student'), ctrl.submitQuiz);

// Exams
router.get('/', protect, ctrl.getExams);
router.post('/', protect, authorize('teacher', 'admin'), ctrl.createExam);
router.get('/:id', protect, ctrl.getExam);
router.put('/:id', protect, authorize('teacher', 'admin'), ctrl.updateExam);
router.post('/:id/start', protect, authorize('student'), ctrl.startExam);
router.post('/submit', protect, authorize('student'), ctrl.submitExam);
router.post('/grade', protect, authorize('teacher', 'admin'), ctrl.gradeExam);

// Results
router.get('/results/me', protect, ctrl.getResults);

module.exports = router;
