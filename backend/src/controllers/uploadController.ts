import { Request, Response } from 'express'
import multer from 'multer'
import cloudinary from '../config/cloudinary.ts'
import { Upload } from '../models/Upload.ts'
import { ApiError } from '../middleware/errorHandler.ts'

const storage = multer.memoryStorage()
export const uploadMiddleware = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
})

const uploadBuffer = (buffer: Buffer, folder: string) => {
  return new Promise<any>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto',
        use_filename: true,
        unique_filename: true,
      },
      (error, result) => {
        if (error) return reject(error)
        resolve(result)
      }
    )
    stream.end(buffer)
  })
}

export const uploadFile = async (req: Request, res: Response) => {
  if (!req.file) throw new ApiError(400, 'No file provided for upload')
  const userId = req.user?.id

  const uploadResult = await uploadBuffer(req.file.buffer, 'rwandalearn/uploads')

  const savedUpload = await Upload.create({
    user: userId,
    fileName: req.file.originalname,
    publicId: uploadResult.public_id,
    url: uploadResult.secure_url,
    resourceType: uploadResult.resource_type,
    mimeType: req.file.mimetype,
    size: req.file.size,
  })

  res.status(201).json({ message: 'Upload successful', upload: savedUpload })
}

export const listUploads = async (req: Request, res: Response) => {
  const userId = req.user?.id
  const uploads = await Upload.find({ user: userId }).sort({ createdAt: -1 })
  res.json({ uploads })
}
