import { Router } from 'express'
import mongoose from 'mongoose'
import crypto from 'crypto'
import User from '../models/User.js'
import Post from '../models/Post.js'
import Comment from '../models/Comment.js'
import { requireAuth, requireAdmin } from '../middleware/auth.js'

const router = Router()
router.use(requireAuth, requireAdmin)   // everything in this file is admin-only

const validId = (id) => mongoose.isValidObjectId(id)

// ================= USERS =================
const shapeUser = (u, postsCount = 0) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  active: u.active,
  postsCount,
  lastLoginAt: u.lastLoginAt ?? null,
  createdAt: u.createdAt,
})

router.get('/users', async (req, res) => {
  const [users, counts] = await Promise.all([
    User.find().sort({ createdAt: -1 }).select('-password'),
    Post.aggregate([
      { $match: { status: { $ne: 'draft' } } },
      { $group: { _id: '$author', n: { $sum: 1 } } },
    ]),
  ])
  const byUser = new Map(counts.map((c) => [String(c._id), c.n]))
  res.json(users.map((u) => shapeUser(u, byUser.get(String(u._id)) || 0)))
})

router.post('/users', async (req, res) => {
  const { name, email, password, role } = req.body
  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' })
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Enter a valid email address' })
  }
  if (password.length < 8) {
    return res.status(400).json({ message: 'The password must be at least 8 characters' })
  }
  const exists = await User.findOne({ email: email.toLowerCase().trim() })
  if (exists) return res.status(409).json({ message: 'An account with that email already exists' })

  const user = await User.create({
    name,
    email,
    password,
    role: role === 'admin' ? 'admin' : 'employee',
  })
  res.status(201).json(shapeUser(user))
})

router.patch('/users/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ message: 'User not found' })
  const user = await User.findById(req.params.id)
  if (!user) return res.status(404).json({ message: 'User not found' })

  const { name, role, active } = req.body
  const isSelf = String(user._id) === String(req.user._id)
  if (isSelf && (active === false || (role && role !== 'admin'))) {
    return res.status(400).json({ message: 'You cannot deactivate or demote your own account' })
  }

  if (name?.trim()) user.name = name.trim()
  if (['employee', 'admin'].includes(role)) user.role = role
  if (typeof active === 'boolean') user.active = active
  await user.save()

  const postsCount = await Post.countDocuments({ author: user._id, status: { $ne: 'draft' } })
  res.json(shapeUser(user, postsCount))
})

router.post('/users/:id/reset-password', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ message: 'User not found' })
  const user = await User.findById(req.params.id)
  if (!user) return res.status(404).json({ message: 'User not found' })

  const password = req.body.password || crypto.randomBytes(5).toString('hex') // 10 characters
  if (password.length < 8) {
    return res.status(400).json({ message: 'The password must be at least 8 characters' })
  }
  user.password = password
  await user.save()
  res.json({ password })   // shown once, so the admin can pass it on
})

// ================= POSTS (moderation) =================
const shapePost = (p, commentsCount) => ({
  id: p._id,
  slug: p.slug,
  title: p.title,
  category: p.category,
  status: p.status,
  createdAt: p.createdAt,
  author: p.author ? { id: p.author._id, name: p.author.name } : null,
  likes: p.likes.length,
  dislikes: p.dislikes.length,
  comments: commentsCount,
})

router.get('/posts', async (req, res) => {
  const [posts, counts] = await Promise.all([
    Post.find({ status: { $ne: 'draft' } }).sort({ createdAt: -1 }).populate('author', 'name'),
    Comment.aggregate([{ $group: { _id: '$post', n: { $sum: 1 } } }]),
  ])
  const byPost = new Map(counts.map((c) => [String(c._id), c.n]))
  res.json(posts.map((p) => shapePost(p, byPost.get(String(p._id)) || 0)))
})

router.patch('/posts/:id', async (req, res) => {
  const { status } = req.body
  if (!['published', 'hidden'].includes(status)) {
    return res.status(400).json({ message: 'Status must be published or hidden' })
  }
  if (!validId(req.params.id)) return res.status(404).json({ message: 'Post not found' })
  const post = await Post.findById(req.params.id)
  if (!post) return res.status(404).json({ message: 'Post not found' })
  if (post.status === 'draft') {
    return res.status(400).json({ message: 'Drafts are private and cannot be moderated' })
  }

  post.status = status
  await post.save()
  await post.populate('author', 'name')
  res.json(shapePost(post, await Comment.countDocuments({ post: post._id })))
})

router.delete('/posts/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ message: 'Post not found' })
  const post = await Post.findById(req.params.id)
  if (!post) return res.status(404).json({ message: 'Post not found' })
  await Comment.deleteMany({ post: post._id })
  await post.deleteOne()
  res.json({ ok: true })
})

// ================= STATS =================
// percentage change; null when there is nothing to compare against
const pct = (cur, prev) => (prev === 0 ? null : Math.round(((cur - prev) / prev) * 1000) / 10)

router.get('/stats', async (req, res) => {
  const now = new Date()
  const DAY = 24 * 60 * 60 * 1000
  const d30 = new Date(now - 30 * DAY)
  const d60 = new Date(now - 60 * DAY)
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const yearAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1)
  const published = { status: 'published' }

  const [
    users, posts, comments, reactionRows,
    usersNew, usersPrev, postsNew, postsPrev, commentsNew, commentsPrev,
    monthRows, catRows, recent,
  ] = await Promise.all([
    User.countDocuments(),
    Post.countDocuments(published),
    Comment.countDocuments(),
    Post.aggregate([{ $group: { _id: null, n: { $sum: { $add: [{ $size: '$likes' }, { $size: '$dislikes' }] } } } }]),
    User.countDocuments({ createdAt: { $gte: d30 } }),
    User.countDocuments({ createdAt: { $gte: d60, $lt: d30 } }),
    Post.countDocuments({ ...published, createdAt: { $gte: d30 } }),
    Post.countDocuments({ ...published, createdAt: { $gte: d60, $lt: d30 } }),
    Comment.countDocuments({ createdAt: { $gte: d30 } }),
    Comment.countDocuments({ createdAt: { $gte: d60, $lt: d30 } }),
    Post.aggregate([
      { $match: { ...published, createdAt: { $gte: yearAgo } } },
      { $group: { _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } }, n: { $sum: 1 } } },
    ]),
    Post.aggregate([
      { $match: published },
      {
        $group: {
          _id: '$category',
          total: { $sum: 1 },
          thisMonth: { $sum: { $cond: [{ $gte: ['$createdAt', monthStart] }, 1, 0] } },
          lastMonth: {
            $sum: {
              $cond: [{ $and: [{ $gte: ['$createdAt', prevMonthStart] }, { $lt: ['$createdAt', monthStart] }] }, 1, 0],
            },
          },
        },
      },
    ]),
    Post.find({ status: { $ne: 'draft' } }).sort({ createdAt: -1 }).limit(5).populate('author', 'name'),
  ])

  // always return 12 months, filling the empty ones with 0
  const postsPerMonth = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1)
    const row = monthRows.find((r) => r._id.y === d.getFullYear() && r._id.m === d.getMonth() + 1)
    return { label: d.toLocaleString('en-US', { month: 'short' }), count: row?.n ?? 0 }
  })

  const categories = ['Update', 'Problem', 'Thought', 'Joke']
    .map((category) => {
      const r = catRows.find((x) => x._id === category) || {}
      const thisMonth = r.thisMonth || 0
      const lastMonth = r.lastMonth || 0
      return { category, total: r.total || 0, thisMonth, lastMonth, growth: pct(thisMonth, lastMonth) }
    })
    // fastest growing first; a category with posts this month but none last month counts as booming
    .sort((a, b) => {
      const key = (c) => c.growth ?? (c.thisMonth > 0 ? 1000 : -1000)
      return key(b) - key(a)
    })

  res.json({
    totals: { users, posts, comments, reactions: reactionRows[0]?.n ?? 0 },
    changes: {
      users: pct(usersNew, usersPrev),
      posts: pct(postsNew, postsPrev),
      comments: pct(commentsNew, commentsPrev),
    },
    postsPerMonth,
    categories,
    recentPosts: recent.map((p) => shapePost(p)),
  })
})

export default router