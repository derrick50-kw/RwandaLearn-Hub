const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/messageController');
const { uploadSubmission } = require('../config/cloudinary');

router.get('/', protect, ctrl.getMyChats);
router.post('/direct', protect, ctrl.getOrCreateDirectChat);
router.post('/group', protect, ctrl.createGroupChat);
router.get('/:chatId/messages', protect, ctrl.getChatMessages);
router.post('/:chatId/messages', protect, uploadSubmission.single('file'), ctrl.sendMessage);
router.delete('/messages/:id', protect, ctrl.deleteMessage);

module.exports = router;
