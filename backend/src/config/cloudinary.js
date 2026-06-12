const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Storage for profile pictures
const profileStorage = new CloudinaryStorage({
  cloudinary,
  params: { folder: 'rwandalearn/profiles', allowed_formats: ['jpg', 'jpeg', 'png', 'webp'], transformation: [{ width: 400, height: 400, crop: 'fill' }] },
});

// Storage for course materials (PDFs, docs)
const materialStorage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => ({
    folder: 'rwandalearn/materials',
    resource_type: file.mimetype === 'application/pdf' ? 'raw' : 'auto',
    allowed_formats: ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'jpg', 'png'],
  }),
});

// Storage for videos
const videoStorage = new CloudinaryStorage({
  cloudinary,
  params: { folder: 'rwandalearn/videos', resource_type: 'video', allowed_formats: ['mp4', 'mov', 'avi', 'webm'] },
});

// Storage for assignment submissions
const submissionStorage = new CloudinaryStorage({
  cloudinary,
  params: { folder: 'rwandalearn/submissions', resource_type: 'auto' },
});

const uploadProfile = multer({ storage: profileStorage, limits: { fileSize: 5 * 1024 * 1024 } });
const uploadMaterial = multer({ storage: materialStorage, limits: { fileSize: 50 * 1024 * 1024 } });
const uploadVideo = multer({ storage: videoStorage, limits: { fileSize: 500 * 1024 * 1024 } });
const uploadSubmission = multer({ storage: submissionStorage, limits: { fileSize: 20 * 1024 * 1024 } });

module.exports = { cloudinary, uploadProfile, uploadMaterial, uploadVideo, uploadSubmission };
