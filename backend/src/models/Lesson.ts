import { Schema, model, Document } from 'mongoose'

interface ILesson extends Document {
  title: string
  description: string
  course: Schema.Types.ObjectId
  module: Schema.Types.ObjectId
  videoUrl: string
  duration: number
  resources: { name: string; url: string }[]
  order: number
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

const lessonSchema = new Schema<ILesson>(
  {
    title: { type: String, required: true },
    description: String,
    course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    module: { type: Schema.Types.ObjectId, ref: 'Module', required: true },
    videoUrl: String,
    duration: Number,
    resources: [{ name: String, url: String }],
    order: { type: Number, required: true },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export const Lesson = model<ILesson>('Lesson', lessonSchema)
