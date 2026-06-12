import { Schema, model, Document } from 'mongoose'

interface IStudent extends Document {
  userId: Schema.Types.ObjectId
  studentId: string
  province: string
  district: string
  sector: string
  school: string
  level: 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6' | 'TVET1' | 'TVET2'
  enrolledCourses: Schema.Types.ObjectId[]
  attendance: number
  averageScore: number
  certificates: Schema.Types.ObjectId[]
  createdAt: Date
  updatedAt: Date
}

const studentSchema = new Schema<IStudent>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true, unique: true },
    province: String,
    district: String,
    sector: String,
    school: String,
    level: {
      type: String,
      enum: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'TVET1', 'TVET2'],
      required: true
    },
    enrolledCourses: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    attendance: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    certificates: [{ type: Schema.Types.ObjectId, ref: 'Certificate' }],
  },
  { timestamps: true }
)

export const Student = model<IStudent>('Student', studentSchema)
