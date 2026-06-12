// Subject routes are handled under /api/courses/subjects
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/courseController');

router.get('/', protect, ctrl.getSubjects);
router.post('/', protect, authorize('teacher', 'admin'), ctrl.createSubject);
router.put('/:id', protect, authorize('teacher', 'admin'), ctrl.updateSubject);
router.delete('/:id', protect, authorize('teacher', 'admin'), ctrl.deleteSubject);

module.exports = router;
