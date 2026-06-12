const ActivityLog = require('../models/ActivityLog');
const logger = require('../utils/logger');

const activityLogger = (action, resource) => async (req, res, next) => {
  const originalJson = res.json.bind(res);
  res.json = async (body) => {
    if (req.user && body.success !== false) {
      try {
        await ActivityLog.create({
          user: req.user._id,
          role: req.user.role,
          action,
          resource,
          resourceId: req.params.id || body.data?._id,
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          method: req.method,
          path: req.originalUrl,
        });
      } catch (err) {
        logger.error('Activity log error:', err);
      }
    }
    return originalJson(body);
  };
  next();
};

module.exports = activityLogger;
