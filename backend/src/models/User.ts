import { Schema, model, Document } from 'mongoose'
import bcrypt from 'bcryptjs'

interface IUser extends Document {
  fullName: string
  email: string
  username: string
  password: string
  phone: string
  role: 'student' | 'teacher' | 'parent' | 'classTeacher' | 'headTeacher' | 'admin'
  profilePicture: string
  isVerified: boolean
  isActive: boolean
  lastLogin: Date
  createdAt: Date
  updatedAt: Date
  comparePassword(password: string): Promise<boolean>
}

const userSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: 6 },
    phone: { type: String, required: true },
    role: {
      type: String,
      enum: ['student', 'teacher', 'parent', 'classTeacher', 'headTeacher', 'admin'],
      default: 'student'
    },
    profilePicture: { type: String, default: null },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date, default: null },
  },
  { timestamps: true }
)

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  
  try {
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (error: any) {
    next(error)
  }
})

// Compare password method
userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  return await bcrypt.compare(password, this.password)
}

export const User = model<IUser>('User', userSchema)
