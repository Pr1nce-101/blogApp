import { Router } from 'express'
import mongoose from 'mongoose'
import Post from '../models/Post.js'
import Comment from '../models/Comment.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
const CATEGORIES = ['Update', 'Problem', 'Thought', 'Joke']
const okImage = (u) => !u || /^https:\/\/res\.cloudinary\.com\//.test(u)

const makeSlug = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') +
  '-' + Math.random().toString(36).slice(2, 7)

// turn a database post into the shape the frontend uses
function shape(post, userId, commentCount = 0) {
  const me = String(userId)
  const has = (list) => list.some((id) => String(id) === me)
  return {
    id: post._id,
    slug: post.slug,
    title: post.title,
    category: post.category,
    body: post.body,
    image: post.image,
    status: post.status,
    author: post.author ? { id: post.author._id, name: post.author.name } : null,
    createdAt: post.createdAt,
    likes: post.likes.length,
    dislikes: post.dislikes.length,
    comments: commentCount,
    myVote: has(post.likes) ? 'like' : has(post.dislikes) ? 'dislike' : null,
  }
}

// comment counts for a list of posts, in one query
async function countComments(posts) {
  const rows = await Comment.aggregate([
    { $match: { post: { $in: posts.map((p) => p._id) } } },
    { $group: { _id: '$post', n: { $sum: 1 } } },
  ])
  return new Map(rows.map((r) => [String(r._id), r.n]))
}

const listFor = async (posts, userId) => {
  const counts = await countComments(posts)
  return posts.map((p) => shape(p, userId, counts.get(String(p._id)) || 0))
}

// ---------- public ----------
router.get('/latest', async (req, res) => {
  const posts = await Post.find({ status: 'published' })
    .sort({ createdAt: -1 }).limit(3).populate('author', 'name')
  res.json(await listFor(posts, null))
})

// ---------- everything below needs a login ----------
router.use(requireAuth)

router.get('/', async (req, res) => {
  const posts = await Post.find({ status: 'published' })
    .sort({ createdAt: -1 }).populate('author', 'name')
  res.json(await listFor(posts, req.user._id))
})

router.get('/mine', async (req, res) => {
  const posts = await Post.find({ author: req.user._id })
    .sort({ createdAt: -1 }).populate('author', 'name')
  res.json(await listFor(posts, req.user._id))
})

router.get('/:slug', async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug }).populate('author', 'name')
  if (!post) return res.status(404).json({ message: 'Post not found' })

  const isOwner = String(post.author._id) === String(req.user._id)
  if (post.status !== 'published' && !isOwner && req.user.role !== 'admin') {
    return res.status(404).json({ message: 'Post not found' })
  }
  const count = await Comment.countDocuments({ post: post._id })
  res.json(shape(post, req.user._id, count))
})

router.post('/', async (req, res) => {
  const { title, category, body, image, status } = req.body
  if (!title?.trim()) return res.status(400).json({ message: 'A title is required' })
  if (!CATEGORIES.includes(category)) return res.status(400).json({ message: 'Choose a category' })
  const finalStatus = status === 'draft' ? 'draft' : 'published'
  if (finalStatus === 'published' && !body?.length) {
    return res.status(400).json({ message: 'Write something before publishing' })
  }

  const post = await Post.create({
    title, category, image: image || null, status: finalStatus,
    body: Array.isArray(body) ? body : [],
    slug: makeSlug(title),
    author: req.user._id,
  })
  await post.populate('author', 'name')
  res.status(201).json(shape(post, req.user._id))
})

router.put('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Post not found' })
  const post = await Post.findById(req.params.id)
  if (!post) return res.status(404).json({ message: 'Post not found' })
  if (String(post.author) !== String(req.user._id)) {
    return res.status(403).json({ message: 'You can only edit your own posts' })
  }

  const { title, category, body, image, status } = req.body
  if (title !== undefined) post.title = title
  if (CATEGORIES.includes(category)) post.category = category
  if (Array.isArray(body)) post.body = body
  if (image !== undefined) post.image = image || null
  if (post.status !== 'hidden' && ['published', 'draft'].includes(status)) post.status = status

  await post.save()
  await post.populate('author', 'name')
  res.json(shape(post, req.user._id))
})

router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Post not found' })
  const post = await Post.findById(req.params.id)
  if (!post) return res.status(404).json({ message: 'Post not found' })
  if (String(post.author) !== String(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not allowed' })
  }
  await Comment.deleteMany({ post: post._id })
  await post.deleteOne()
  res.json({ ok: true })
})

// ---------- votes ----------
router.post('/:id/vote', async (req, res) => {
  const { type } = req.body // 'like' | 'dislike' | null
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Post not found' })
  if (![null, 'like', 'dislike'].includes(type)) return res.status(400).json({ message: 'Invalid vote' })

  const uid = req.user._id
  const filter = { _id: req.params.id, status: 'published' }

  // remove any earlier vote, then add the new one
  const found = await Post.updateOne(filter, { $pull: { likes: uid, dislikes: uid } })
  if (found.matchedCount === 0) return res.status(404).json({ message: 'Post not found' })
  if (type === 'like') await Post.updateOne(filter, { $addToSet: { likes: uid } })
  if (type === 'dislike') await Post.updateOne(filter, { $addToSet: { dislikes: uid } })

  const post = await Post.findById(req.params.id)
  res.json({ likes: post.likes.length, dislikes: post.dislikes.length, myVote: type })
})

// ---------- comments on a post ----------
router.get('/:id/comments', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.json([])
  const comments = await Comment.find({ post: req.params.id })
    .sort({ createdAt: -1 }).populate('author', 'name')
  res.json(comments.map((c) => ({
    id: c._id,
    text: c.text,
    createdAt: c.createdAt,
    author: c.author ? { id: c.author._id, name: c.author.name } : { id: null, name: 'Former user' },
  })))
})

router.post('/:id/comments', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Post not found' })
  const post = await Post.findOne({ _id: req.params.id, status: 'published' })
  if (!post) return res.status(404).json({ message: 'Post not found' })
  if (!req.body.text?.trim()) return res.status(400).json({ message: 'Write a comment first' })

  const c = await Comment.create({ post: post._id, author: req.user._id, text: req.body.text })
  res.status(201).json({
    id: c._id, text: c.text, createdAt: c.createdAt,
    author: { id: req.user._id, name: req.user.name },
  })
})

export default router