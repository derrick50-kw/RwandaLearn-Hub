import { Schema, model, Document } from 'mongoose'

interface ICertificate extends Document {
  student: Schema.Types.ObjectId
  course: Schema.Types.ObjectId
  certificationNumber: string
  issueDate: Date
  expiryDate?: Date
  qrCode: string
  downloadUrl: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const certificateSchema = new Schema<ICertificate>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    certificationNumber: { type: String, unique: true, required: true },
    issueDate: { type: Date, default: Date.now },
    expiryDate: Date,
    qrCode: String,
    downloadUrl: String,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

export const Certificate = model<ICertificate>('Certificate', certificateSchema)
