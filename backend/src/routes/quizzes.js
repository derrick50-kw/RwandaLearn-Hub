// Quiz routes re-exported from exam controller
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/examController');

router.get('/', protect, ctrl.getQuizzes);
router.post('/', protect, authorize('teacher', 'admin'), ctrl.createQuiz);
router.get('/:id', protect, ctrl.getQuiz);
router.put('/:id', protect, authorize('teacher', 'admin'), ctrl.updateQuiz);
router.delete('/:id', protect, authorize('teacher', 'admin'), ctrl.deleteQuiz);
router.post('/:id/start', protect, authorize('student'), ctrl.startQuiz);
router.post('/submit', protect, authorize('student'), ctrl.submitQuiz);

module.exports = router;
