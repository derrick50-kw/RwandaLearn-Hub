const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/courseController');
const { sendSuccess } = require('../utils/response');
const { uploadProfile, uploadMaterial, uploadVideo, uploadSubmission } = require('../config/cloudinary');

router.post('/profile-picture', protect, uploadProfile.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  sendSuccess(res, { data: { url: req.file.path, publicId: req.file.filename } }, 'Profile picture uploaded');
});

router.post('/material', protect, uploadMaterial.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  sendSuccess(res, { data: { url: req.file.path, publicId: req.file.filename, name: req.file.originalname, type: req.file.mimetype } }, 'Material uploaded');
});

router.post('/video', protect, uploadVideo.single('video'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  sendSuccess(res, { data: { url: req.file.path, publicId: req.file.filename } }, 'Video uploaded');
});

router.post('/submission', protect, uploadSubmission.array('files', 5), (req, res) => {
  if (!req.files?.length) return res.status(400).json({ success: false, message: 'No files uploaded' });
  const files = req.files.map(f => ({ url: f.path, publicId: f.filename, name: f.originalname, type: f.mimetype }));
  sendSuccess(res, { data: files }, 'Files uploaded');
});

module.exports = router;
