const { Server } = require('socket.io');
const { verifyAccessToken } = require('../utils/jwt');
const User = require('../models/User');
const { Message, Chat } = require('../models/Communication');
const logger = require('../utils/logger');

const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingTimeout: 60000,
  });

  // Auth middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(' ')[1];
      if (!token) return next(new Error('Authentication required'));
      const decoded = verifyAccessToken(token);
      const user = await User.findById(decoded.id).select('fullName role avatar');
      if (!user) return next(new Error('User not found'));
      socket.user = user;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  const onlineUsers = new Map();

  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.user.fullName} [${socket.user.role}]`);
    onlineUsers.set(socket.user._id.toString(), socket.id);
    io.emit('users:online', Array.from(onlineUsers.keys()));
    socket.join(socket.user._id.toString());

    // Messaging
    socket.on('chat:join', (chatId) => socket.join(`chat:${chatId}`));
    socket.on('chat:leave', (chatId) => socket.leave(`chat:${chatId}`));

    socket.on('chat:message', async (data) => {
      try {
        const { chatId, content, type = 'text' } = data;
        const chat = await Chat.findOne({ _id: chatId, participants: socket.user._id });
        if (!chat) return;
        const message = await Message.create({ chat: chatId, sender: socket.user._id, content, type });
        await message.populate('sender', 'fullName avatar');
        chat.lastMessage = message._id;
        await chat.save();
        io.to(`chat:${chatId}`).emit('chat:message', message);
      } catch (err) { logger.error('Socket message error:', err); }
    });

    socket.on('chat:typing', (data) => {
      socket.to(`chat:${data.chatId}`).emit('chat:typing', { userId: socket.user._id, isTyping: data.isTyping });
    });

    // Live class
    socket.on('live:join', (data) => {
      socket.join(`live:${data.classId}`);
      socket.to(`live:${data.classId}`).emit('live:user_joined', {
        user: { _id: socket.user._id, fullName: socket.user.fullName, avatar: socket.user.avatar },
      });
    });

    socket.on('live:leave', (data) => {
      socket.leave(`live:${data.classId}`);
      socket.to(`live:${data.classId}`).emit('live:user_left', { userId: socket.user._id });
    });

    socket.on('live:raise_hand', (data) => {
      socket.to(`live:${data.classId}`).emit('live:hand_raised', { userId: socket.user._id, name: socket.user.fullName });
    });

    socket.on('live:message', (data) => {
      io.to(`live:${data.classId}`).emit('live:message', {
        sender: { _id: socket.user._id, fullName: socket.user.fullName, avatar: socket.user.avatar },
        content: data.content,
        timestamp: new Date(),
      });
    });

    socket.on('disconnect', () => {
      onlineUsers.delete(socket.user._id.toString());
      io.emit('users:online', Array.from(onlineUsers.keys()));
      logger.info(`Socket disconnected: ${socket.user.fullName}`);
    });
  });

  return io;
};

module.exports = initSocket;
