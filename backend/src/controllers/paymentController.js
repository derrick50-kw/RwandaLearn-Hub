const { Payment } = require('../models/Misc');
const { AppError } = require('../middleware/errorHandler');
const { sendSuccess } = require('../utils/response');
const { v4: uuidv4 } = require('uuid');

// Initiate payment
exports.initiatePayment = async (req, res, next) => {
  try {
    const { amount, method, phone, type, description, student, term, academicYear } = req.body;

    const transactionId = `TXN-${Date.now()}-${uuidv4().slice(0, 8).toUpperCase()}`;

    const payment = await Payment.create({
      student: student || req.user._id,
      paidBy: req.user._id,
      amount, method, phone, type, description,
      term, academicYear, transactionId,
      status: 'pending',
      school: req.user.school,
    });

    // In production: call MTN MoMo or Airtel Money API here
    // For now simulate processing
    payment.status = 'processing';
    await payment.save();

    sendSuccess(res, { data: { paymentId: payment._id, transactionId, status: 'processing', message: `Payment of ${amount} RWF initiated via ${method}. Please confirm on your phone.` } }, 'Payment initiated', 201);
  } catch (err) { next(err); }
};

// Verify / confirm payment (webhook or manual)
exports.verifyPayment = async (req, res, next) => {
  try {
    const payment = await Payment.findOne({ transactionId: req.params.transactionId });
    if (!payment) return next(new AppError('Payment not found', 404));

    // Simulate success for demo
    payment.status = 'completed';
    payment.paidAt = new Date();
    await payment.save();

    sendSuccess(res, { data: payment }, 'Payment verified and completed');
  } catch (err) { next(err); }
};

exports.getPayments = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === 'student' || req.user.role === 'parent') filter.student = req.query.student || req.user._id;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.term) filter.term = req.query.term;

    const payments = await Payment.find(filter)
      .populate('student', 'fullName')
      .populate('paidBy', 'fullName')
      .sort('-createdAt');
    sendSuccess(res, { data: payments, count: payments.length });
  } catch (err) { next(err); }
};

exports.getPayment = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id).populate('student', 'fullName email');
    if (!payment) return next(new AppError('Payment not found', 404));
    sendSuccess(res, { data: payment });
  } catch (err) { next(err); }
};

exports.getPaymentStats = async (req, res, next) => {
  try {
    const stats = await Payment.aggregate([
      { $match: { status: 'completed', school: req.user.school } },
      { $group: { _id: '$type', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]);
    const totalRevenue = stats.reduce((s, i) => s + i.total, 0);
    sendSuccess(res, { data: { stats, totalRevenue } });
  } catch (err) { next(err); }
};
