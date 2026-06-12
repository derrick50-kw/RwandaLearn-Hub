const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  teacherId: { type: String, unique: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }],
  classes: [{ type: String }],
  qualifications: [{ degree: String, institution: String, year: Number }],
  specialization: { type: String },
  employmentType: { type: String, enum: ['fullTime', 'partTime', 'contract'], default: 'fullTime' },
  isApproved: { type: Boolean, default: false },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: { type: Date },
  joinDate: { type: Date, default: Date.now },
  nationalId: { type: String },
}, { timestamps: true });

teacherSchema.pre('save', async function (next) {
  if (!this.teacherId) {
    const count = await mongoose.model('Teacher').countDocuments();
    this.teacherId = `RLH-TCH-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Teacher', teacherSchema);
