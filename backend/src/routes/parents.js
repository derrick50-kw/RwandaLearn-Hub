const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { Result } = require('../models/Certificate');
const { Attendance } = require('../models/Certificate');
const { sendSuccess } = require('../utils/response');

router.get('/child/:studentId/results', protect, authorize('parent'), async (req, res, next) => {
  try {
    const results = await Result.find({ student: req.params.studentId, isPublished: true })
      .populate('subject', 'name').populate('exam', 'title type').sort('-createdAt');
    sendSuccess(res, { data: results });
  } catch (err) { next(err); }
});

router.get('/child/:studentId/attendance', protect, authorize('parent'), async (req, res, next) => {
  try {
    const records = await Attendance.find({ student: req.params.studentId })
      .populate('subject', 'name').sort('-date').limit(60);
    const total = records.length;
    const present = records.filter(r => r.status === 'present').length;
    sendSuccess(res, { data: { records, rate: total > 0 ? Math.round(present / total * 100) : 0 } });
  } catch (err) { next(err); }
});

module.exports = router;
