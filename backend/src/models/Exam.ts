import { Schema, model, Document } from 'mongoose'

interface IExam extends Document {
  title: string
  course: Schema.Types.ObjectId
  description: string
  questions: Schema.Types.ObjectId[]
  duration: number
  passingScore: number
  totalAttempts: number
  maxAttempts: number
  startDate: Date
  endDate: Date
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

const examSchema = new Schema<IExam>(
  {
    title: { type: String, required: true },
    course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    description: String,
    questions: [{ type: Schema.Types.ObjectId, ref: 'Question' }],
    duration: { type: Number, required: true },
    passingScore: { type: Number, default: 50 },
    totalAttempts: { type: Number, default: 0 },
    maxAttempts: { type: Number, default: 3 },
    startDate: Date,
    endDate: Date,
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const Exam = model<IExam>('Exam', examSchema)
