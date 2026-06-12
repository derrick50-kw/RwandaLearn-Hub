const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/assignmentController');
const { uploadSubmission } = require('../config/cloudinary');

router.get('/', protect, ctrl.getAssignments);
router.post('/', protect, authorize('teacher', 'admin'), ctrl.createAssignment);
router.get('/:id', protect, ctrl.getAssignment);
router.put('/:id', protect, authorize('teacher', 'admin'), ctrl.updateAssignment);
router.delete('/:id', protect, authorize('teacher', 'admin'), ctrl.deleteAssignment);
router.post('/:id/submit', protect, authorize('student'), uploadSubmission.array('files', 5), ctrl.submitAssignment);
router.get('/:id/submissions', protect, authorize('teacher', 'classTeacher', 'admin'), ctrl.getSubmissions);
router.get('/:id/my-submission', protect, authorize('student'), ctrl.getMySubmission);
router.put('/submissions/:id/grade', protect, authorize('teacher', 'admin'), ctrl.gradeSubmission);

module.exports = router;
