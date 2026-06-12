import { Schema, model, Document } from 'mongoose'

interface ITeacher extends Document {
  userId: Schema.Types.ObjectId
  degree: string
  qualification: string
  province: string
  district: string
  sector: string
  school: string
  subjects: string[]
  courses: Schema.Types.ObjectId[]
  isApproved: boolean
  ratings: number
  studentsCount: number
  createdAt: Date
  updatedAt: Date
}

const teacherSchema = new Schema<ITeacher>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    degree: { type: String, required: true },
    qualification: { type: String, required: true },
    province: String,
    district: String,
    sector: String,
    school: String,
    subjects: [String],
    courses: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    isApproved: { type: Boolean, default: false },
    ratings: { type: Number, default: 0 },
    studentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
)

export const Teacher = model<ITeacher>('Teacher', teacherSchema)
