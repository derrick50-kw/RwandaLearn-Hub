const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/liveClassController');

router.get('/', protect, ctrl.getLiveClasses);
router.post('/', protect, authorize('teacher'), ctrl.scheduleLiveClass);
router.put('/:id/approve', protect, authorize('admin'), ctrl.approveLiveClass);
router.put('/:id/start', protect, authorize('teacher'), ctrl.startLiveClass);
router.put('/:id/end', protect, authorize('teacher'), ctrl.endLiveClass);
router.post('/:id/join', protect, authorize('student'), ctrl.joinLiveClass);

module.exports = router;
