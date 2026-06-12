import mongoose, { Schema, Document, Types } from 'mongoose'

export interface UploadDocument extends Document {
  user: Types.ObjectId
  fileName: string
  publicId: string
  url: string
  resourceType: string
  mimeType: string
  size: number
  createdAt: Date
  updatedAt: Date
}

const uploadSchema = new Schema<UploadDocument>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    fileName: { type: String, required: true },
    publicId: { type: String, required: true },
    url: { type: String, required: true },
    resourceType: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
  },
  { timestamps: true }
)

export const Upload = mongoose.model<UploadDocument>('Upload', uploadSchema)
