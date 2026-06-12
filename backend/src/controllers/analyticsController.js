const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const { Course } = require('../models/Course');
const { Exam, ExamAttempt } = require('../models/Exam');
const { Result, Attendance, Certificate } = require('../models/Certificate');
const { Payment, ActivityLog } = require('../models/Misc');
const { Announcement, LiveClass } = require('../models/Communication');
const { AssignmentSubmission } = require('../models/Assignment');
const { sendSuccess } = require('../utils/response');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const schoolFilter = req.user.school ? { school: req.user.school } : {};

    const [
      totalStudents, totalTeachers, totalParents,
      totalCourses, totalExams, totalCertificates,
      totalPaymentsResult, recentActivity,
      genderStats, levelStats,
    ] = await Promise.all([
      Student.countDocuments(schoolFilter),
      Teacher.countDocuments(schoolFilter),
      User.countDocuments({ role: 'parent', ...schoolFilter }),
      Course.countDocuments({ isPublished: true }),
      Exam.countDocuments(),
      Certificate.countDocuments({ status: 'issued' }),
      Payment.aggregate([{ $match: { status: 'completed' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
      ActivityLog.find().sort('-createdAt').limit(10).populate('user', 'fullName role avatar'),
      User.aggregate([
        { $match: { role: 'student' } },
        { $group: { _id: '$gender', count: { $sum: 1 } } },
      ]),
      Student.aggregate([
        { $group: { _id: '$level', count: { $sum: 1 } } },
      ]),
    ]);

    const totalRevenue = totalPaymentsResult[0]?.total || 0;

    // Attendance rate this week
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [totalAttendance, presentAttendance] = await Promise.all([
      Attendance.countDocuments({ date: { $gte: weekAgo } }),
      Attendance.countDocuments({ date: { $gte: weekAgo }, status: 'present' }),
    ]);
    const attendanceRate = totalAttendance > 0 ? Math.round((presentAttendance / totalAttendance) * 100) : 0;

    // Pass rate
    const [totalAttempts, passedAttempts] = await Promise.all([
      ExamAttempt.countDocuments({ status: 'graded' }),
      ExamAttempt.countDocuments({ status: 'graded', isPassed: true }),
    ]);
    const passRate = totalAttempts > 0 ? Math.round((passedAttempts / totalAttempts) * 100) : 0;

    sendSuccess(res, {
      data: {
        totalStudents, totalTeachers, totalParents, totalCourses,
        totalExams, totalCertificates, totalRevenue,
        attendanceRate, passRate,
        genderStats, levelStats,
        recentActivity,
      },
    });
  } catch (err) { next(err); }
};

exports.getStudentAnalytics = async (req, res, next) => {
  try {
    const studentId = req.params.studentId || req.user._id;

    const [results, attendance, submissions] = await Promise.all([
      Result.find({ student: studentId, isPublished: true }).populate('subject', 'name').sort('-createdAt'),
      Attendance.find({ student: studentId }).sort('-date').limit(30),
      AssignmentSubmission.find({ student: studentId }),
    ]);

    const avgScore = results.length > 0 ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length) : 0;
    const passRate = results.length > 0 ? Math.round(results.filter(r => r.isPassed).length / results.length * 100) : 0;
    const attendanceRate = attendance.length > 0 ? Math.round(attendance.filter(a => a.status === 'present').length / attendance.length * 100) : 0;

    sendSuccess(res, { data: { results, avgScore, passRate, attendanceRate, totalExams: results.filter(r => r.type === 'exam').length, totalQuizzes: results.filter(r => r.type === 'quiz').length, assignmentsSubmitted: submissions.length } });
  } catch (err) { next(err); }
};

exports.getSchoolReport = async (req, res, next) => {
  try {
    const classPerformance = await Result.aggregate([
      { $match: { isPublished: true } },
      { $lookup: { from: 'students', localField: 'student', foreignField: 'user', as: 'studentInfo' } },
      { $unwind: '$studentInfo' },
      { $group: { _id: '$studentInfo.class', avgScore: { $avg: '$percentage' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    const monthlyEnrollment = await Student.aggregate([
      { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);

    sendSuccess(res, { data: { classPerformance, monthlyEnrollment } });
  } catch (err) { next(err); }
};
