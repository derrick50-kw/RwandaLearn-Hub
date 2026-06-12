import { Schema, model, Document } from 'mongoose'

interface IModule extends Document {
  title: string
  course: Schema.Types.ObjectId
  description: string
  lessons: Schema.Types.ObjectId[]
  order: number
  createdAt: Date
  updatedAt: Date
}

const moduleSchema = new Schema<IModule>(
  {
    title: { type: String, required: true },
    course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    description: String,
    lessons: [{ type: Schema.Types.ObjectId, ref: 'Lesson' }],
    order: { type: Number, required: true },
  },
  { timestamps: true }
)

export const Module = model<IModule>('Module', moduleSchema)
