const { Attendance } = require('../models/Certificate');
const { AppError } = require('../middleware/errorHandler');
const { sendSuccess } = require('../utils/response');

exports.markAttendance = async (req, res, next) => {
  try {
    const { records, date, class: cls, subject } = req.body;
    // records: [{ student, status, note }]
    const operations = records.map(r => ({
      updateOne: {
        filter: { student: r.student, date: new Date(date), class: cls },
        update: { $set: { student: r.student, date: new Date(date), class: cls, subject, status: r.status, note: r.note, markedBy: req.user._id, school: req.user.school } },
        upsert: true,
      },
    }));
    await Attendance.bulkWrite(operations);
    sendSuccess(res, {}, 'Attendance marked');
  } catch (err) { next(err); }
};

exports.getClassAttendance = async (req, res, next) => {
  try {
    const { class: cls, date, startDate, endDate } = req.query;
    const filter = {};
    if (cls) filter.class = cls;
    if (date) filter.date = new Date(date);
    if (startDate && endDate) filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };

    const records = await Attendance.find(filter)
      .populate('student', 'fullName avatar')
      .populate('subject', 'name')
      .sort('date');
    sendSuccess(res, { data: records, count: records.length });
  } catch (err) { next(err); }
};

exports.getStudentAttendance = async (req, res, next) => {
  try {
    const studentId = req.params.studentId || req.user._id;
    const filter = { student: studentId };
    if (req.query.startDate && req.query.endDate) {
      filter.date = { $gte: new Date(req.query.startDate), $lte: new Date(req.query.endDate) };
    }

    const records = await Attendance.find(filter).populate('subject', 'name').sort('-date');
    const total = records.length;
    const present = records.filter(r => r.status === 'present').length;
    const absent = records.filter(r => r.status === 'absent').length;
    const late = records.filter(r => r.status === 'late').length;
    const rate = total > 0 ? Math.round((present / total) * 100) : 0;

    sendSuccess(res, { data: { records, summary: { total, present, absent, late, rate } } });
  } catch (err) { next(err); }
};

exports.getAttendanceReport = async (req, res, next) => {
  try {
    const { class: cls, month, year } = req.query;
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0);

    const pipeline = [
      { $match: { class: cls, date: { $gte: start, $lte: end } } },
      { $group: { _id: '$student', present: { $sum: { $cond: [{ $eq: ['$status', 'present'] }, 1, 0] } }, absent: { $sum: { $cond: [{ $eq: ['$status', 'absent'] }, 1, 0] } }, late: { $sum: { $cond: [{ $eq: ['$status', 'late'] }, 1, 0] } }, total: { $sum: 1 } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'student' } },
      { $unwind: '$student' },
      { $project: { student: { fullName: 1, avatar: 1 }, present: 1, absent: 1, late: 1, total: 1, rate: { $multiply: [{ $divide: ['$present', '$total'] }, 100] } } },
    ];

    const report = await Attendance.aggregate(pipeline);
    sendSuccess(res, { data: report });
  } catch (err) { next(err); }
};
