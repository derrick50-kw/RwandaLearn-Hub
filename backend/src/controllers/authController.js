const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const { sendTokenResponse, verifyRefreshToken, generateAccessToken } = require('../utils/jwt');
const { sendEmail, emailTemplates } = require('../utils/email');
const { generateOTP, hashOTP } = require('../utils/helpers');
const { AppError } = require('../middleware/errorHandler');

// @POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { fullName, email, password, phone, role, school, level, class: cls, gender, dateOfBirth } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return next(new AppError('Email already registered', 400));

    const otp = generateOTP();
    const user = await User.create({
      fullName, email, password, phone, role: role || 'student',
      gender, dateOfBirth, school,
      emailVerificationCode: hashOTP(otp),
      emailVerificationExpiry: new Date(Date.now() + 10 * 60 * 1000),
    });

    // Create role-specific profile
    if (user.role === 'student') {
      await Student.create({ user: user._id, school, level, class: cls || 'S1' });
    } else if (user.role === 'teacher') {
      await Teacher.create({ user: user._id, school });
    }

    // Send verification email
    try {
      const { subject, html } = emailTemplates.verifyEmail(fullName, otp);
      await sendEmail({ to: email, subject, html });
    } catch (_) {}

    sendTokenResponse(user, 201, res);
  } catch (err) { next(err); }
};

// @POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) return next(new AppError('Email and password are required', 400));

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid credentials', 401));
    }
    if (user.isSuspended) return next(new AppError('Account suspended. Contact admin.', 403));
    if (role && user.role !== role) return next(new AppError(`No ${role} account found with this email`, 403));

    user.lastLogin = new Date();
    user.loginCount += 1;
    await user.save({ validateBeforeSave: false });

    sendTokenResponse(user, 200, res);
  } catch (err) { next(err); }
};

// @POST /api/auth/logout
exports.logout = async (req, res) => {
  res.cookie('refreshToken', '', { expires: new Date(0), httpOnly: true });
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

// @POST /api/auth/refresh-token
exports.refreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken || req.body.refreshToken;
    if (!token) return next(new AppError('No refresh token provided', 401));

    const decoded = verifyRefreshToken(token);
    const user = await User.findById(decoded.id);
    if (!user || user.isSuspended) return next(new AppError('Invalid token', 401));

    const accessToken = generateAccessToken({ id: user._id, role: user.role });
    res.status(200).json({ success: true, accessToken });
  } catch (err) { next(new AppError('Invalid or expired refresh token', 401)); }
};

// @POST /api/auth/forgot-password
exports.forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return next(new AppError('No account with that email', 404));

    const otp = generateOTP();
    user.passwordResetCode = hashOTP(otp);
    user.passwordResetExpiry = new Date(Date.now() + 15 * 60 * 1000);
    await user.save({ validateBeforeSave: false });

    try {
      const { subject, html } = emailTemplates.resetPassword(user.fullName, otp);
      await sendEmail({ to: user.email, subject, html });
    } catch (_) {}

    res.status(200).json({ success: true, message: 'Reset code sent to email' });
  } catch (err) { next(err); }
};

// @POST /api/auth/reset-password
exports.resetPassword = async (req, res, next) => {
  try {
    const { email, code, password } = req.body;
    const user = await User.findOne({ email }).select('+passwordResetCode +passwordResetExpiry');
    if (!user) return next(new AppError('Invalid request', 400));
    if (user.passwordResetExpiry < Date.now()) return next(new AppError('Reset code expired', 400));
    if (user.passwordResetCode !== hashOTP(code)) return next(new AppError('Invalid reset code', 400));

    user.password = password;
    user.passwordResetCode = undefined;
    user.passwordResetExpiry = undefined;
    await user.save();

    sendTokenResponse(user, 200, res);
  } catch (err) { next(err); }
};

// @POST /api/auth/verify-email
exports.verifyEmail = async (req, res, next) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ email }).select('+emailVerificationCode +emailVerificationExpiry');
    if (!user) return next(new AppError('User not found', 404));
    if (user.isEmailVerified) return res.status(200).json({ success: true, message: 'Email already verified' });
    if (user.emailVerificationExpiry < Date.now()) return next(new AppError('Verification code expired', 400));
    if (user.emailVerificationCode !== hashOTP(code)) return next(new AppError('Invalid code', 400));

    user.isEmailVerified = true;
    user.emailVerificationCode = undefined;
    user.emailVerificationExpiry = undefined;
    await user.save({ validateBeforeSave: false });

    try {
      const { subject, html } = emailTemplates.welcomeEmail(user.fullName, user.role);
      await sendEmail({ to: user.email, subject, html });
    } catch (_) {}

    res.status(200).json({ success: true, message: 'Email verified successfully' });
  } catch (err) { next(err); }
};

// @GET /api/auth/me
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('school', 'name code');
    res.status(200).json({ success: true, data: user });
  } catch (err) { next(err); }
};

// @PUT /api/auth/update-profile
exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['fullName', 'phone', 'gender', 'dateOfBirth', 'language'];
    const updates = {};
    allowed.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

    if (req.file) {
      updates.avatar = req.file.path;
      updates.avatarPublicId = req.file.filename;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.status(200).json({ success: true, message: 'Profile updated', data: user });
  } catch (err) { next(err); }
};

// @PUT /api/auth/change-password
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(currentPassword))) return next(new AppError('Current password incorrect', 400));

    user.password = newPassword;
    await user.save();
    sendTokenResponse(user, 200, res);
  } catch (err) { next(err); }
};
