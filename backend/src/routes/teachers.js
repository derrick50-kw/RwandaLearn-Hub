const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Teacher = require('../models/Teacher');
const { sendSuccess } = require('../utils/response');
const { AppError } = require('../middleware/errorHandler');

router.get('/profile', protect, authorize('teacher'), async (req, res, next) => {
  try {
    const teacher = await Teacher.findOne({ user: req.user._id })
      .populate('user', '-password')
      .populate('school', 'name code')
      .populate('subjects', 'name code');
    if (!teacher) return next(new AppError('Teacher profile not found', 404));
    sendSuccess(res, { data: teacher });
  } catch (err) { next(err); }
});

router.get('/', protect, authorize('admin', 'classTeacher'), async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.school) filter.school = req.user.school;
    if (req.query.approved) filter.isApproved = req.query.approved === 'true';

    const teachers = await Teacher.find(filter)
      .populate('user', 'fullName email avatar phone')
      .populate('subjects', 'name');
    sendSuccess(res, { data: teachers, count: teachers.length });
  } catch (err) { next(err); }
});

module.exports = router;
