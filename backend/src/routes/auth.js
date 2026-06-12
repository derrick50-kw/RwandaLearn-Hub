const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { uploadProfile } = require('../config/cloudinary');
const ctrl = require('../controllers/authController');

const registerRules = [
  body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['student', 'teacher', 'classTeacher', 'admin', 'parent']),
];

const loginRules = [
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

router.post('/register', registerRules, validate, ctrl.register);
router.post('/login', loginRules, validate, ctrl.login);
router.post('/logout', ctrl.logout);
router.post('/refresh-token', ctrl.refreshToken);
router.post('/forgot-password', body('email').isEmail(), validate, ctrl.forgotPassword);
router.post('/reset-password', [
  body('email').isEmail(), body('code').notEmpty(), body('password').isLength({ min: 6 })
], validate, ctrl.resetPassword);
router.post('/verify-email', [body('email').isEmail(), body('code').notEmpty()], validate, ctrl.verifyEmail);
router.get('/me', protect, ctrl.getMe);
router.put('/update-profile', protect, uploadProfile.single('avatar'), ctrl.updateProfile);
router.put('/change-password', protect, [
  body('currentPassword').notEmpty(), body('newPassword').isLength({ min: 6 })
], validate, ctrl.changePassword);

module.exports = router;
