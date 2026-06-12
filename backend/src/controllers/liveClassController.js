const { LiveClass } = require('../models/Communication');
const { AppError } = require('../middleware/errorHandler');
const { sendSuccess } = require('../utils/response');

exports.scheduleLiveClass = async (req, res, next) => {
  try {
    const liveClass = await LiveClass.create({ ...req.body, teacher: req.user._id, school: req.user.school });
    sendSuccess(res, { data: liveClass }, 'Live class scheduled', 201);
  } catch (err) { next(err); }
};

exports.getLiveClasses = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === 'teacher') filter.teacher = req.user._id;
    if (req.user.role === 'student') { filter.isApproved = true; if (req.query.class) filter.classes = req.query.class; }
    if (req.query.status) filter.status = req.query.status;

    const classes = await LiveClass.find(filter)
      .populate('teacher', 'fullName avatar')
      .populate('subject', 'name')
      .sort('-scheduledAt');
    sendSuccess(res, { data: classes, count: classes.length });
  } catch (err) { next(err); }
};

exports.approveLiveClass = async (req, res, next) => {
  try {
    const liveClass = await LiveClass.findByIdAndUpdate(req.params.id, { isApproved: true, approvedBy: req.user._id }, { new: true });
    if (!liveClass) return next(new AppError('Live class not found', 404));
    sendSuccess(res, { data: liveClass }, 'Live class approved');
  } catch (err) { next(err); }
};

exports.startLiveClass = async (req, res, next) => {
  try {
    const liveClass = await LiveClass.findOne({ _id: req.params.id, teacher: req.user._id });
    if (!liveClass) return next(new AppError('Not found or unauthorized', 404));
    liveClass.status = 'live';
    await liveClass.save();
    sendSuccess(res, { data: liveClass }, 'Live class started');
  } catch (err) { next(err); }
};

exports.endLiveClass = async (req, res, next) => {
  try {
    const liveClass = await LiveClass.findOne({ _id: req.params.id, teacher: req.user._id });
    if (!liveClass) return next(new AppError('Not found or unauthorized', 404));
    liveClass.status = 'ended';
    if (req.body.recordingUrl) liveClass.recordingUrl = req.body.recordingUrl;
    await liveClass.save();
    sendSuccess(res, { data: liveClass }, 'Live class ended');
  } catch (err) { next(err); }
};

exports.joinLiveClass = async (req, res, next) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass || liveClass.status !== 'live') return next(new AppError('Live class not active', 400));

    const alreadyJoined = liveClass.participants.find(p => p.student.toString() === req.user._id.toString());
    if (!alreadyJoined) {
      liveClass.participants.push({ student: req.user._id, joinedAt: new Date() });
      await liveClass.save();
    }

    sendSuccess(res, { data: { meetingUrl: liveClass.meetingUrl, meetingId: liveClass.meetingId, title: liveClass.title } }, 'Joined live class');
  } catch (err) { next(err); }
};
