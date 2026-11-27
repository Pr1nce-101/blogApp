import 'dotenv/config'
import mongoose from 'mongoose'
import Post from './models/Post.js'
import Comment from './models/Comment.js'

await mongoose.connect(process.env.MONGO_URI)

const mode = process.argv[2]   // 'demo' or 'all'

if (mode === 'all') {
  const c = await Comment.deleteMany({})
  const p = await Post.deleteMany({})
  console.log(`Deleted ${p.deletedCount} posts and ${c.deletedCount} comments`)
} else {
  // only the sample posts made by seed-demo.js (their slugs start with demo-)
  const demo = await Post.find({ slug: /^demo-/ }).select('_id')
  const ids = demo.map((p) => p._id)
  const c = await Comment.deleteMany({ post: { $in: ids } })
  const p = await Post.deleteMany({ _id: { $in: ids } })
  console.log(`Deleted ${p.deletedCount} demo posts and ${c.deletedCount} comments`)
}

await mongoose.disconnect()