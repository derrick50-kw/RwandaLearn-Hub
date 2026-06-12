import { Schema, model, Document } from 'mongoose'

interface IQuestion extends Document {
  exam: Schema.Types.ObjectId
  type: 'multiple_choice' | 'essay'
  text: string
  options?: string[]
  correctAnswer?: string | string[]
  explanation: string
  points: number
  order: number
  createdAt: Date
  updatedAt: Date
}

const questionSchema = new Schema<IQuestion>(
  {
    exam: { type: Schema.Types.ObjectId, ref: 'Exam', required: true },
    type: { type: String, enum: ['multiple_choice', 'essay'], required: true },
    text: { type: String, required: true },
    options: [String],
    correctAnswer: Schema.Types.Mixed,
    explanation: String,
    points: { type: Number, default: 1 },
    order: { type: Number, required: true },
  },
  { timestamps: true }
)

export const Question = model<IQuestion>('Question', questionSchema)
