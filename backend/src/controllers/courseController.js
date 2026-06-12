const { Course, Subject, Module, Lesson, School } = require('../models/Course');
const { AppError } = require('../middleware/errorHandler');
const { getPagination, sendPaginated } = require('../utils/helpers');
const { sendSuccess } = require('../utils/response');

// Subjects
exports.createSubject = async (req, res, next) => {
  try {
    const subject = await Subject.create({ ...req.body, teacher: req.user._id });
    sendSuccess(res, { data: subject }, 'Subject created', 201);
  } catch (err) { next(err); }
};

exports.getSubjects = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.level) filter.level = req.query.level;
    if (req.query.school) filter.school = req.query.school;
    const subjects = await Subject.find(filter).populate('teacher', 'fullName avatar');
    sendSuccess(res, { data: subjects, count: subjects.length });
  } catch (err) { next(err); }
};

exports.updateSubject = async (req, res, next) => {
  try {
    const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!subject) return next(new AppError('Subject not found', 404));
    sendSuccess(res, { data: subject }, 'Subject updated');
  } catch (err) { next(err); }
};

exports.deleteSubject = async (req, res, next) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    sendSuccess(res, {}, 'Subject deleted');
  } catch (err) { next(err); }
};

// Courses
exports.createCourse = async (req, res, next) => {
  try {
    const course = await Course.create({ ...req.body, teacher: req.user._id });
    sendSuccess(res, { data: course }, 'Course created', 201);
  } catch (err) { next(err); }
};

exports.getCourses = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const filter = { isPublished: true };
    if (req.query.level) filter.level = req.query.level;
    if (req.query.subject) filter.subject = req.query.subject;
    if (req.query.teacher) filter.teacher = req.query.teacher;

    const [courses, total] = await Promise.all([
      Course.find(filter).skip(skip).limit(limit)
        .populate('teacher', 'fullName avatar')
        .populate('subject', 'name code')
        .sort('-createdAt'),
      Course.countDocuments(filter),
    ]);
    res.status(200).json({ success: true, data: courses, pagination: { total, page, limit, pages: Math.ceil(total / limit) } });
  } catch (err) { next(err); }
};

exports.getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('teacher', 'fullName avatar email')
      .populate('subject', 'name code')
      .populate({ path: 'modules', populate: { path: 'lessons' } });
    if (!course) return next(new AppError('Course not found', 404));
    sendSuccess(res, { data: course });
  } catch (err) { next(err); }
};

exports.updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findOneAndUpdate(
      { _id: req.params.id, teacher: req.user._id },
      req.body, { new: true, runValidators: true }
    );
    if (!course) return next(new AppError('Course not found or unauthorized', 404));
    sendSuccess(res, { data: course }, 'Course updated');
  } catch (err) { next(err); }
};

exports.deleteCourse = async (req, res, next) => {
  try {
    await Course.findOneAndDelete({ _id: req.params.id, teacher: req.user._id });
    sendSuccess(res, {}, 'Course deleted');
  } catch (err) { next(err); }
};

exports.enrollCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return next(new AppError('Course not found', 404));
    if (course.enrolledStudents.includes(req.user._id)) {
      return next(new AppError('Already enrolled', 400));
    }
    course.enrolledStudents.push(req.user._id);
    await course.save();
    sendSuccess(res, { data: course }, 'Enrolled successfully');
  } catch (err) { next(err); }
};

// Lessons
exports.createLesson = async (req, res, next) => {
  try {
    const lessonData = { ...req.body, teacher: req.user._id };
    if (req.file) { lessonData.fileUrl = req.file.path; lessonData.filePublicId = req.file.filename; }
    const lesson = await Lesson.create(lessonData);
    if (req.body.module) {
      await Module.findByIdAndUpdate(req.body.module, { $push: { lessons: lesson._id } });
    }
    sendSuccess(res, { data: lesson }, 'Lesson created', 201);
  } catch (err) { next(err); }
};

exports.getLessons = async (req, res, next) => {
  try {
    const lessons = await Lesson.find({ course: req.params.courseId }).sort('order');
    sendSuccess(res, { data: lessons, count: lessons.length });
  } catch (err) { next(err); }
};

exports.downloadLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return next(new AppError('Lesson not found', 404));
    lesson.downloadCount += 1;
    await lesson.save();
    sendSuccess(res, { data: { url: lesson.fileUrl, name: lesson.title } });
  } catch (err) { next(err); }
};
