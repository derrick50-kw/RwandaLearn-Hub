const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Student = require('../models/Student');
const { sendSuccess } = require('../utils/response');
const { AppError } = require('../middleware/errorHandler');

router.get('/profile', protect, authorize('student'), async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user._id })
      .populate('user', '-password')
      .populate('school', 'name code')
      .populate('subjects', 'name code');
    if (!student) return next(new AppError('Student profile not found', 404));
    sendSuccess(res, { data: student });
  } catch (err) { next(err); }
});

router.put('/profile', protect, authorize('student'), async (req, res, next) => {
  try {
    const allowed = ['class', 'combination', 'district', 'province'];
    const updates = {};
    allowed.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });
    const student = await Student.findOneAndUpdate({ user: req.user._id }, updates, { new: true });
    sendSuccess(res, { data: student }, 'Profile updated');
  } catch (err) { next(err); }
});

router.get('/', protect, authorize('admin', 'classTeacher', 'teacher'), async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.class) filter.class = req.query.class;
    if (req.query.level) filter.level = req.query.level;
    if (req.user.school) filter.school = req.user.school;

    const students = await Student.find(filter)
      .populate('user', 'fullName email avatar phone gender')
      .sort('-createdAt');
    sendSuccess(res, { data: students, count: students.length });
  } catch (err) { next(err); }
});

module.exports = router;
