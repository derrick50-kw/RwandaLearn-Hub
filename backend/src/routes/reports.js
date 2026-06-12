const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { Report, Discipline } = require('../models/Misc');
const { sendSuccess } = require('../utils/response');

router.get('/', protect, authorize('admin', 'classTeacher'), async (req, res, next) => {
  try {
    const reports = await Report.find().populate('generatedBy', 'fullName').sort('-createdAt').limit(50);
    sendSuccess(res, { data: reports, count: reports.length });
  } catch (err) { next(err); }
});

router.post('/discipline', protect, authorize('classTeacher', 'teacher', 'admin'), async (req, res, next) => {
  try {
    const report = await Discipline.create({ ...req.body, reportedBy: req.user._id, school: req.user.school });
    sendSuccess(res, { data: report }, 'Discipline report created', 201);
  } catch (err) { next(err); }
});

router.get('/discipline', protect, authorize('classTeacher', 'admin', 'parent'), async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.student) filter.student = req.query.student;
    if (req.query.status) filter.status = req.query.status;
    const reports = await Discipline.find(filter).populate('student', 'fullName').populate('reportedBy', 'fullName').sort('-createdAt');
    sendSuccess(res, { data: reports, count: reports.length });
  } catch (err) { next(err); }
});

router.put('/discipline/:id/resolve', protect, authorize('classTeacher', 'admin'), async (req, res, next) => {
  try {
    const report = await Discipline.findByIdAndUpdate(req.params.id, { status: 'resolved', action: req.body.action, resolvedBy: req.user._id, resolvedAt: new Date() }, { new: true });
    sendSuccess(res, { data: report }, 'Report resolved');
  } catch (err) { next(err); }
});

module.exports = router;
