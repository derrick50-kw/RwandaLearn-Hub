const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/analyticsController');

router.get('/dashboard', protect, authorize('admin', 'classTeacher'), ctrl.getDashboardStats);
router.get('/student/:studentId?', protect, ctrl.getStudentAnalytics);
router.get('/school', protect, authorize('admin'), ctrl.getSchoolReport);

module.exports = router;
