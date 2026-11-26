import { Router } from 'express'
import { requireAuth } from '../middleware/auth.js'
import { handleUpload } from '../middleware/upload.js'
import { uploadToCloudinary } from '../config/cloudinary.js'

const router = Router()

router.post('/', requireAuth, handleUpload, async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Choose an image first' })
  try {
    const url = await uploadToCloudinary(req.file.buffer)
    res.status(201).json({ url })
  } catch {
    res.status(500).json({ message: 'Image upload failed. Please try again.' })
  }
})

export default router