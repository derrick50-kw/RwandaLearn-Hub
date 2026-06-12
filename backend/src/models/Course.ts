import { Schema, model, Document } from 'mongoose'

interface ICourse extends Document {
  title: string
  description: string
  teacher: Schema.Types.ObjectId
  subject: string
  level: string[]
  modules: Schema.Types.ObjectId[]
  students: Schema.Types.ObjectId[]
  totalLessons: number
  rating: number
  image: string
  status: 'active' | 'inactive' | 'draft'
  createdAt: Date
  updatedAt: Date
}

const courseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    teacher: { type: Schema.Types.ObjectId, ref: 'Teacher', required: true },
    subject: { type: String, required: true },
    level: [String],
    modules: [{ type: Schema.Types.ObjectId, ref: 'Module' }],
    students: [{ type: Schema.Types.ObjectId, ref: 'Student' }],
    totalLessons: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    image: String,
    status: { type: String, enum: ['active', 'inactive', 'draft'], default: 'active' },
  },
  { timestamps: true }
)

export const Course = model<ICourse>('Course', courseSchema)
