const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/aiController');

router.post('/chat', protect, ctrl.chat);
router.get('/history', protect, ctrl.getHistory);
router.get('/conversation/:id', protect, ctrl.getConversation);

module.exports = router;
