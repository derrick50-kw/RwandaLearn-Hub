const { Certificate } = require('../models/Certificate');
const { AppError } = require('../middleware/errorHandler');
const { sendSuccess } = require('../utils/response');
const QRCode = require('qrcode');

exports.requestCertificate = async (req, res, next) => {
  try {
    const cert = await Certificate.create({
      ...req.body,
      student: req.user._id,
      requestedBy: req.user._id,
      status: 'pending',
    });
    sendSuccess(res, { data: cert }, 'Certificate requested', 201);
  } catch (err) { next(err); }
};

exports.getCertificates = async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === 'student') filter.student = req.user._id;
    if (req.user.role === 'parent' && req.query.student) filter.student = req.query.student;
    if (req.query.status) filter.status = req.query.status;

    const certs = await Certificate.find(filter)
      .populate('student', 'fullName avatar')
      .populate('subject', 'name')
      .populate('issuedBy', 'fullName')
      .sort('-createdAt');
    sendSuccess(res, { data: certs, count: certs.length });
  } catch (err) { next(err); }
};

exports.approveCertificate = async (req, res, next) => {
  try {
    const cert = await Certificate.findById(req.params.id).populate('student', 'fullName email');
    if (!cert) return next(new AppError('Certificate not found', 404));

    const verifyUrl = `${process.env.CLIENT_URL}/verify-certificate/${cert.certificateId}`;
    const qrCode = await QRCode.toDataURL(verifyUrl);

    cert.status = 'issued';
    cert.issuedBy = req.user._id;
    cert.issuedAt = new Date();
    cert.qrCode = qrCode;
    cert.verificationUrl = verifyUrl;
    await cert.save();

    sendSuccess(res, { data: cert }, 'Certificate approved and issued');
  } catch (err) { next(err); }
};

exports.rejectCertificate = async (req, res, next) => {
  try {
    const cert = await Certificate.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
    if (!cert) return next(new AppError('Certificate not found', 404));
    sendSuccess(res, { data: cert }, 'Certificate rejected');
  } catch (err) { next(err); }
};

exports.verifyCertificate = async (req, res, next) => {
  try {
    const cert = await Certificate.findOne({ certificateId: req.params.certificateId })
      .populate('student', 'fullName')
      .populate('issuedBy', 'fullName')
      .populate('school', 'name');
    if (!cert) return next(new AppError('Certificate not found or invalid', 404));
    sendSuccess(res, { data: cert, valid: cert.status === 'issued' });
  } catch (err) { next(err); }
};
