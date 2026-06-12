const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/certificateController');

router.post('/', protect, ctrl.requestCertificate);
router.get('/', protect, ctrl.getCertificates);
router.put('/:id/approve', protect, authorize('admin', 'classTeacher'), ctrl.approveCertificate);
router.put('/:id/reject', protect, authorize('admin', 'classTeacher'), ctrl.rejectCertificate);
router.get('/verify/:certificateId', ctrl.verifyCertificate);

module.exports = router;
