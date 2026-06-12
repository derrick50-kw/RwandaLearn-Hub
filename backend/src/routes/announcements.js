const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/adminController');

router.get('/announcements', protect, ctrl.getAnnouncements);
router.post('/announcements', protect, authorize('admin', 'classTeacher'), ctrl.createAnnouncement);
router.delete('/announcements/:id', protect, authorize('admin'), ctrl.deleteAnnouncement);

module.exports = router;
