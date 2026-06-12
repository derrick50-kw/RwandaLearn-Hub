import { Router } from 'express'
import { uploadFile, listUploads, uploadMiddleware } from '../controllers/uploadController.ts'
import { authenticate } from '../middleware/auth.ts'

const router = Router()

router.post('/', authenticate, uploadMiddleware.single('file'), uploadFile)
router.get('/', authenticate, listUploads)

export default router
