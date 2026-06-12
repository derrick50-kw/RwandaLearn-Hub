const crypto = require('crypto');

// Generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// Generate secure random token
const generateToken = (bytes = 32) => crypto.randomBytes(bytes).toString('hex');

// Hash OTP for storage
const hashOTP = (otp) => crypto.createHash('sha256').update(otp).digest('hex');

// Build pagination options
const getPagination = (query) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

// Build sort options
const getSort = (query, defaultSort = '-createdAt') => {
  if (!query.sort) return defaultSort;
  return query.sort.replace(',', ' ');
};

// Slugify string
const slugify = (str) => str.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');

// Calculate grade from score
const calculateGrade = (score) => {
  if (score >= 90) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 80) return 'A-';
  if (score >= 75) return 'B+';
  if (score >= 70) return 'B';
  if (score >= 65) return 'B-';
  if (score >= 60) return 'C+';
  if (score >= 55) return 'C';
  if (score >= 50) return 'C-';
  if (score >= 45) return 'D';
  return 'F';
};

// Pick only allowed fields from object
const pick = (obj, keys) => {
  return keys.reduce((acc, key) => {
    if (obj[key] !== undefined) acc[key] = obj[key];
    return acc;
  }, {});
};

module.exports = { generateOTP, generateToken, hashOTP, getPagination, getSort, slugify, calculateGrade, pick };
