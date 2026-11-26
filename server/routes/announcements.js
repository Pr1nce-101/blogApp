import { Router } from 'express'
import mongoose from 'mongoose'
import Announcement from '../models/Announcements.js'
import { requireAuth, requireAdmin } from '../middleware/auth.js'

const router = Router()

const shape = (a) => ({
  id: a._id,
  title: a.title,
  text: a.text,
  dateLabel: a.dateLabel,
  color: a.color,
  active: a.active,
  author: a.author ? a.author.name : 'Admin',
  createdAt: a.createdAt,
})

// public: what the home page carousel shows
router.get('/', async (req, res) => {
  const list = await Announcement.find({ active: true })
    .sort({ createdAt: -1 }).limit(8).populate('author', 'name')
  res.json(list.map(shape))
})

// admin only from here on
router.use(requireAuth, requireAdmin)

router.get('/all', async (req, res) => {
  const list = await Announcement.find().sort({ createdAt: -1 }).populate('author', 'name')
  res.json(list.map(shape))
})

router.post('/', async (req, res) => {
  const { title, text, dateLabel, color, active } = req.body
  if (!title?.trim() || !text?.trim() || !dateLabel?.trim()) {
    return res.status(400).json({ message: 'Title, message and date label are required' })
  }
  const a = await Announcement.create({ title, text, dateLabel, color, active, author: req.user._id })
  await a.populate('author', 'name')
  res.status(201).json(shape(a))
})

router.put('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Not found' })
  const a = await Announcement.findById(req.params.id)
  if (!a) return res.status(404).json({ message: 'Not found' })
  for (const k of ['title', 'text', 'dateLabel', 'color', 'active']) {
    if (req.body[k] !== undefined) a[k] = req.body[k]
  }
  await a.save()
  await a.populate('author', 'name')
  res.json(shape(a))
})

router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Not found' })
  const a = await Announcement.findByIdAndDelete(req.params.id)
  if (!a) return res.status(404).json({ message: 'Not found' })
  res.json({ ok: true })
})

export default router