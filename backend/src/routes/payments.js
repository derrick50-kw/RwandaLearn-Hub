const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/paymentController');

router.post('/initiate', protect, ctrl.initiatePayment);
router.get('/verify/:transactionId', protect, ctrl.verifyPayment);
router.get('/', protect, ctrl.getPayments);
router.get('/stats', protect, authorize('admin'), ctrl.getPaymentStats);
router.get('/:id', protect, ctrl.getPayment);

module.exports = router;
