const { Chat, Message } = require('../models/Communication');
const { AppError } = require('../middleware/errorHandler');
const { sendSuccess } = require('../utils/response');

exports.getOrCreateDirectChat = async (req, res, next) => {
  try {
    const { userId } = req.body;
    let chat = await Chat.findOne({
      type: 'direct',
      participants: { $all: [req.user._id, userId] },
    });

    if (!chat) {
      chat = await Chat.create({
        type: 'direct',
        participants: [req.user._id, userId],
      });
    }

    await chat.populate('participants', 'fullName avatar role');
    sendSuccess(res, { data: chat }, 'Chat ready');
  } catch (err) { next(err); }
};

exports.getMyChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ participants: req.user._id, isActive: true })
      .populate('participants', 'fullName avatar role')
      .populate({ path: 'lastMessage', select: 'content type createdAt sender' })
      .sort('-updatedAt');
    sendSuccess(res, { data: chats, count: chats.length });
  } catch (err) { next(err); }
};

exports.getChatMessages = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.chatId, participants: req.user._id });
    if (!chat) return next(new AppError('Chat not found', 404));

    const page = parseInt(req.query.page) || 1;
    const limit = 50;
    const messages = await Message.find({ chat: req.params.chatId, isDeleted: false })
      .populate('sender', 'fullName avatar')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit);

    // Mark messages as read
    await Message.updateMany({ chat: req.params.chatId, isRead: { $ne: req.user._id } }, { $addToSet: { isRead: req.user._id } });

    sendSuccess(res, { data: messages.reverse(), page });
  } catch (err) { next(err); }
};

exports.sendMessage = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.chatId, participants: req.user._id });
    if (!chat) return next(new AppError('Chat not found', 404));

    const msgData = { chat: req.params.chatId, sender: req.user._id, content: req.body.content, type: req.body.type || 'text' };
    if (req.file) { msgData.fileUrl = req.file.path; msgData.fileName = req.file.originalname; msgData.type = 'file'; }

    const message = await Message.create(msgData);
    await message.populate('sender', 'fullName avatar');

    chat.lastMessage = message._id;
    chat.updatedAt = new Date();
    await chat.save();

    sendSuccess(res, { data: message }, 'Message sent', 201);
  } catch (err) { next(err); }
};

exports.deleteMessage = async (req, res, next) => {
  try {
    await Message.findOneAndUpdate({ _id: req.params.id, sender: req.user._id }, { isDeleted: true, content: 'This message was deleted' });
    sendSuccess(res, {}, 'Message deleted');
  } catch (err) { next(err); }
};

exports.createGroupChat = async (req, res, next) => {
  try {
    const { name, participants, class: cls } = req.body;
    const chat = await Chat.create({
      type: cls ? 'class' : 'group',
      name, participants: [...participants, req.user._id],
      admin: req.user._id, class: cls, school: req.user.school,
    });
    await chat.populate('participants', 'fullName avatar role');
    sendSuccess(res, { data: chat }, 'Group chat created', 201);
  } catch (err) { next(err); }
};
