const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/adminController');

// User management
router.get('/users', protect, authorize('admin'), ctrl.getUsers);
router.get('/users/:id', protect, authorize('admin'), ctrl.getUser);
router.put('/users/:id', protect, authorize('admin'), ctrl.updateUser);
router.delete('/users/:id', protect, authorize('admin'), ctrl.deleteUser);
router.put('/users/:id/suspend', protect, authorize('admin'), ctrl.suspendUser);
router.put('/users/:id/unsuspend', protect, authorize('admin'), ctrl.unsuspendUser);

// Teacher approval
router.put('/teachers/:userId/approve', protect, authorize('admin'), ctrl.approveTeacher);

// Audit logs
router.get('/audit-logs', protect, authorize('admin'), ctrl.getAuditLogs);

module.exports = router;
