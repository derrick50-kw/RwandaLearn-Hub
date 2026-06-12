const { Notification } = require('../models/Communication');
const { sendSuccess } = require('../utils/response');

// Create notification (internal service)
const createNotification = async ({ recipient, sender, type, title, message, data }) => {
  return Notification.create({ recipient, sender, type, title, message, data });
};

// Bulk notifications
const createBulkNotifications = async (recipients, notifData) => {
  const docs = recipients.map(r => ({ ...notifData, recipient: r }));
  return Notification.insertMany(docs);
};

exports.getNotifications = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const filter = { recipient: req.user._id };
    if (req.query.unread === 'true') filter.isRead = false;

    const [notifications, total, unreadCount] = await Promise.all([
      Notification.find(filter).sort('-createdAt').skip((page - 1) * limit).limit(limit).populate('sender', 'fullName avatar'),
      Notification.countDocuments(filter),
      Notification.countDocuments({ recipient: req.user._id, isRead: false }),
    ]);

    res.status(200).json({ success: true, data: notifications, unreadCount, pagination: { total, page, limit } });
  } catch (err) { next(err); }
};

exports.markAsRead = async (req, res, next) => {
  try {
    await Notification.findOneAndUpdate({ _id: req.params.id, recipient: req.user._id }, { isRead: true, readAt: new Date() });
    sendSuccess(res, {}, 'Marked as read');
  } catch (err) { next(err); }
};

exports.markAllAsRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ recipient: req.user._id, isRead: false }, { isRead: true, readAt: new Date() });
    sendSuccess(res, {}, 'All notifications marked as read');
  } catch (err) { next(err); }
};

exports.deleteNotification = async (req, res, next) => {
  try {
    await Notification.findOneAndDelete({ _id: req.params.id, recipient: req.user._id });
    sendSuccess(res, {}, 'Notification deleted');
  } catch (err) { next(err); }
};

exports.createNotification = createNotification;
exports.createBulkNotifications = createBulkNotifications;
