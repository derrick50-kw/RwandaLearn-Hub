const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const { AuditLog } = require('../models/Misc');
const { Announcement } = require('../models/Communication');
const { AppError } = require('../middleware/errorHandler');
const { sendSuccess, sendPaginated } = require('../utils/response');
const { getPagination } = require('../utils/helpers');

// ─── USER MANAGEMENT ─────────────────────────────────────────
exports.getUsers = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const filter = {};
    if (req.query.role) filter.role = req.query.role;
    if (req.query.search) filter.$or = [{ fullName: { $regex: req.query.search, $options: 'i' } }, { email: { $regex: req.query.search, $options: 'i' } }];
    if (req.query.school) filter.school = req.query.school;

    const [users, total] = await Promise.all([
      User.find(filter).skip(skip).limit(limit).select('-password').sort('-createdAt'),
      User.countDocuments(filter),
    ]);
    sendPaginated(res, users, total, page, limit);
  } catch (err) { next(err); }
};

exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password').populate('school', 'name');
    if (!user) return next(new AppError('User not found', 404));
    sendSuccess(res, { data: user });
  } catch (err) { next(err); }
};

exports.updateUser = async (req, res, next) => {
  try {
    const allowed = ['fullName', 'email', 'phone', 'isActive', 'school'];
    const updates = {};
    allowed.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true }).select('-password');
    if (!user) return next(new AppError('User not found', 404));

    await AuditLog.create({ performedBy: req.user._id, action: 'UPDATE_USER', targetUser: user._id, changes: updates, ip: req.ip });
    sendSuccess(res, { data: user }, 'User updated');
  } catch (err) { next(err); }
};

exports.suspendUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isSuspended: true, suspensionReason: req.body.reason }, { new: true }).select('-password');
    if (!user) return next(new AppError('User not found', 404));
    await AuditLog.create({ performedBy: req.user._id, action: 'SUSPEND_USER', targetUser: user._id, reason: req.body.reason, ip: req.ip });
    sendSuccess(res, { data: user }, 'User suspended');
  } catch (err) { next(err); }
};

exports.unsuspendUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isSuspended: false, suspensionReason: null }, { new: true }).select('-password');
    if (!user) return next(new AppError('User not found', 404));
    sendSuccess(res, { data: user }, 'User unsuspended');
  } catch (err) { next(err); }
};

exports.deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await AuditLog.create({ performedBy: req.user._id, action: 'DELETE_USER', targetResourceId: req.params.id, ip: req.ip });
    sendSuccess(res, {}, 'User deleted');
  } catch (err) { next(err); }
};

// ─── TEACHER APPROVAL ────────────────────────────────────────
exports.approveTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findOneAndUpdate(
      { user: req.params.userId },
      { isApproved: true, approvedBy: req.user._id, approvedAt: new Date() },
      { new: true }
    ).populate('user', 'fullName email');
    if (!teacher) return next(new AppError('Teacher not found', 404));
    sendSuccess(res, { data: teacher }, 'Teacher approved');
  } catch (err) { next(err); }
};

// ─── ANNOUNCEMENTS ───────────────────────────────────────────
exports.createAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.create({ ...req.body, author: req.user._id, school: req.user.school });
    sendSuccess(res, { data: announcement }, 'Announcement published', 201);
  } catch (err) { next(err); }
};

exports.getAnnouncements = async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    if (req.query.audience && req.user) filter.$or = [{ audience: 'all' }, { audience: req.user.role }];
    const announcements = await Announcement.find(filter).populate('author', 'fullName avatar').sort('-createdAt').limit(50);
    sendSuccess(res, { data: announcements, count: announcements.length });
  } catch (err) { next(err); }
};

exports.deleteAnnouncement = async (req, res, next) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    sendSuccess(res, {}, 'Announcement deleted');
  } catch (err) { next(err); }
};

// ─── AUDIT LOGS ──────────────────────────────────────────────
exports.getAuditLogs = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const logs = await AuditLog.find().skip(skip).limit(limit)
      .populate('performedBy', 'fullName role')
      .populate('targetUser', 'fullName')
      .sort('-createdAt');
    const total = await AuditLog.countDocuments();
    sendPaginated(res, logs, total, page, limit);
  } catch (err) { next(err); }
};
