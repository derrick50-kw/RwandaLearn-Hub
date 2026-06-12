import { Schema, model, Document } from 'mongoose'

interface IExamResult extends Document {
  student: Schema.Types.ObjectId
  exam: Schema.Types.ObjectId
  answers: {
    questionId: Schema.Types.ObjectId
    answer: string | string[]
    isCorrect: boolean
    points: number
  }[]
  score: number
  percentage: number
  passed: boolean
  timeSpent: number
  attemptNumber: number
  completedAt: Date
  createdAt: Date
  updatedAt: Date
}

const examResultSchema = new Schema<IExamResult>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    exam: { type: Schema.Types.ObjectId, ref: 'Exam', required: true },
    answers: [{
      questionId: { type: Schema.Types.ObjectId, ref: 'Question' },
      answer: Schema.Types.Mixed,
      isCorrect: Boolean,
      points: Number
    }],
    score: { type: Number, required: true },
    percentage: { type: Number, required: true },
    passed: { type: Boolean, required: true },
    timeSpent: Number,
    attemptNumber: { type: Number, default: 1 },
    completedAt: Date,
  },
  { timestamps: true }
)

export const ExamResult = model<IExamResult>('ExamResult', examResultSchema)
