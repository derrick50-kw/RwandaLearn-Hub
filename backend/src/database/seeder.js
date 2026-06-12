require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { School } = require('../models/Course');
const logger = require('../utils/logger');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  logger.info('MongoDB connected for seeding');
};

const seed = async () => {
  await connectDB();

  // Create school
  let school = await School.findOne({ code: 'RLH-HQ' });
  if (!school) {
    school = await School.create({
      name: 'RwandaLearn Hub HQ',
      code: 'RLH-HQ',
      type: 'both',
      province: 'Kigali City',
      district: 'Kicukiro',
      email: 'info@rwandalearn.rw',
      phone: '+250 788 000 000',
    });
    logger.info('✅ School created');
  }

  // Create admin
  const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!adminExists) {
    await User.create({
      fullName: process.env.ADMIN_NAME || 'System Administrator',
      email: process.env.ADMIN_EMAIL || 'admin@rwandalearn.rw',
      password: process.env.ADMIN_PASSWORD || 'Admin@2024!',
      role: 'admin',
      isEmailVerified: true,
      isActive: true,
      school: school._id,
    });
    logger.info('✅ Admin user created');
  }

  // Demo student
  const studentExists = await User.findOne({ email: 'student@demo.rw' });
  if (!studentExists) {
    const student = await User.create({
      fullName: 'Amara Uwimana',
      email: 'student@demo.rw',
      password: 'demo123',
      role: 'student',
      gender: 'female',
      isEmailVerified: true,
      isActive: true,
      school: school._id,
    });
    const Student = require('../models/Student');
    await Student.create({ user: student._id, school: school._id, level: "A'Level", class: 'S5A', combination: 'PCM' });
    logger.info('✅ Demo student created');
  }

  // Demo teacher
  const teacherExists = await User.findOne({ email: 'teacher@demo.rw' });
  if (!teacherExists) {
    const teacher = await User.create({
      fullName: 'Mr. Jean Nkurunziza',
      email: 'teacher@demo.rw',
      password: 'demo123',
      role: 'teacher',
      gender: 'male',
      isEmailVerified: true,
      isActive: true,
      school: school._id,
    });
    const Teacher = require('../models/Teacher');
    await Teacher.create({ user: teacher._id, school: school._id, isApproved: true, specialization: 'Mathematics' });
    logger.info('✅ Demo teacher created');
  }

  // Demo parent
  const parentExists = await User.findOne({ email: 'parent@demo.rw' });
  if (!parentExists) {
    await User.create({
      fullName: 'Marie Uwimana',
      email: 'parent@demo.rw',
      password: 'demo123',
      role: 'parent',
      isEmailVerified: true,
      isActive: true,
      school: school._id,
    });
    logger.info('✅ Demo parent created');
  }

  logger.info('🎉 Database seeded successfully');
  logger.info('─────────────────────────────────────────');
  logger.info('Demo Credentials:');
  logger.info('Admin:   admin@rwandalearn.rw / Admin@2024!');
  logger.info('Student: student@demo.rw / demo123');
  logger.info('Teacher: teacher@demo.rw / demo123');
  logger.info('Parent:  parent@demo.rw / demo123');
  logger.info('─────────────────────────────────────────');

  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  logger.error('Seed error:', err);
  process.exit(1);
});
