const { Assignment, AssignmentSubmission } = require('../models/Assignment');
const { AppError } = require('../middleware/errorHandler');
const { calculateGrade } = require('../utils/helpers');
const { sendSuccess } = require('../utils/response');

exports.createAssignment = async (req, res, next) => {
  try {
    const data = { ...req.body, teacher: req.user._id };
    if (req.files?.length) data.attachments = req.files.map(f => ({ name: f.originalname, url: f.path, publicId: f.filename }));
    const assignment = await Assignment.create(data);
    sendSuccess(res, { data: assignment }, 'Assignment created', 201);
  } catch (err) { next(err); }
};

exports.getAssignments = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === 'teacher') filter.teacher = req.user._id;
    if (req.user.role === 'student') { filter.isPublished = true; if (req.query.class) filter.classes = req.query.class; }
    const assignments = await Assignment.find(filter).populate('subject', 'name').populate('teacher', 'fullName').sort('-createdAt');
    sendSuccess(res, { data: assignments, count: assignments.length });
  } catch (err) { next(err); }
};

exports.getAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id).populate('subject', 'name').populate('teacher', 'fullName');
    if (!assignment) return next(new AppError('Assignment not found', 404));
    sendSuccess(res, { data: assignment });
  } catch (err) { next(err); }
};

exports.updateAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findOneAndUpdate({ _id: req.params.id, teacher: req.user._id }, req.body, { new: true });
    if (!assignment) return next(new AppError('Not found or unauthorized', 404));
    sendSuccess(res, { data: assignment }, 'Assignment updated');
  } catch (err) { next(err); }
};

exports.deleteAssignment = async (req, res, next) => {
  try {
    await Assignment.findOneAndDelete({ _id: req.params.id, teacher: req.user._id });
    sendSuccess(res, {}, 'Assignment deleted');
  } catch (err) { next(err); }
};

exports.submitAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return next(new AppError('Assignment not found', 404));

    const existing = await AssignmentSubmission.findOne({ assignment: req.params.id, student: req.user._id });
    if (existing && existing.status !== 'resubmit') return next(new AppError('Already submitted', 400));

    const isLate = new Date() > assignment.dueDate;
    if (isLate && !assignment.allowLateSubmission) return next(new AppError('Deadline passed', 400));

    const data = {
      assignment: req.params.id, student: req.user._id,
      textContent: req.body.textContent, isLate,
    };
    if (req.files?.length) data.files = req.files.map(f => ({ name: f.originalname, url: f.path, publicId: f.filename, type: f.mimetype }));

    const submission = existing
      ? await AssignmentSubmission.findByIdAndUpdate(existing._id, { ...data, status: 'submitted' }, { new: true })
      : await AssignmentSubmission.create(data);

    sendSuccess(res, { data: submission }, 'Assignment submitted', 201);
  } catch (err) { next(err); }
};

exports.getSubmissions = async (req, res, next) => {
  try {
    const submissions = await AssignmentSubmission.find({ assignment: req.params.id })
      .populate('student', 'fullName avatar email')
      .sort('-submittedAt');
    sendSuccess(res, { data: submissions, count: submissions.length });
  } catch (err) { next(err); }
};

exports.gradeSubmission = async (req, res, next) => {
  try {
    const { marksObtained, feedback, totalMarks } = req.body;
    const submission = await AssignmentSubmission.findById(req.params.id);
    if (!submission) return next(new AppError('Submission not found', 404));

    const marks = parseInt(totalMarks) || 100;
    submission.marksObtained = marksObtained;
    submission.percentage = Math.round((marksObtained / marks) * 100);
    submission.grade = calculateGrade(submission.percentage);
    submission.feedback = feedback;
    submission.status = 'graded';
    submission.gradedBy = req.user._id;
    submission.gradedAt = new Date();
    await submission.save();

    sendSuccess(res, { data: submission }, 'Submission graded');
  } catch (err) { next(err); }
};

exports.getMySubmission = async (req, res, next) => {
  try {
    const submission = await AssignmentSubmission.findOne({ assignment: req.params.id, student: req.user._id });
    sendSuccess(res, { data: submission });
  } catch (err) { next(err); }
};
