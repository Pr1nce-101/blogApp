import { Router } from 'express'
import mongoose from 'mongoose'
import Comment from '../models/Comment.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

router.delete('/:id', requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Comment not found' })
  const comment = await Comment.findById(req.params.id)
  if (!comment) return res.status(404).json({ message: 'Comment not found' })
  if (String(comment.author) !== String(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not allowed' })
  }
  await comment.deleteOne()
  res.json({ ok: true })
})

export default router