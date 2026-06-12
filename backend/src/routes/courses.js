const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/courseController');
const { uploadMaterial, uploadVideo } = require('../config/cloudinary');

// Subjects
router.get('/subjects', protect, ctrl.getSubjects);
router.post('/subjects', protect, authorize('teacher', 'admin'), ctrl.createSubject);
router.put('/subjects/:id', protect, authorize('teacher', 'admin'), ctrl.updateSubject);
router.delete('/subjects/:id', protect, authorize('teacher', 'admin'), ctrl.deleteSubject);

// Courses
router.get('/', protect, ctrl.getCourses);
router.post('/', protect, authorize('teacher', 'admin'), ctrl.createCourse);
router.get('/:id', protect, ctrl.getCourse);
router.put('/:id', protect, authorize('teacher', 'admin'), ctrl.updateCourse);
router.delete('/:id', protect, authorize('teacher', 'admin'), ctrl.deleteCourse);
router.post('/:id/enroll', protect, authorize('student'), ctrl.enrollCourse);

// Lessons
router.get('/:courseId/lessons', protect, ctrl.getLessons);
router.post('/lessons', protect, authorize('teacher', 'admin'), uploadMaterial.single('file'), ctrl.createLesson);
router.get('/lessons/:id/download', protect, ctrl.downloadLesson);

module.exports = router;
