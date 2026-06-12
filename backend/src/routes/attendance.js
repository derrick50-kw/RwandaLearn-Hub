const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/attendanceController');

router.post('/', protect, authorize('teacher', 'classTeacher', 'admin'), ctrl.markAttendance);
router.get('/class', protect, authorize('teacher', 'classTeacher', 'admin'), ctrl.getClassAttendance);
router.get('/student/:studentId', protect, ctrl.getStudentAttendance);
router.get('/me', protect, authorize('student'), ctrl.getStudentAttendance);
router.get('/report', protect, authorize('teacher', 'classTeacher', 'admin'), ctrl.getAttendanceReport);

module.exports = router;
