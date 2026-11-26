import 'dotenv/config'
import mongoose from 'mongoose'
import User from './models/User.js'
import Post from './models/Post.js'
import Comment from './models/Comment.js'

await mongoose.connect(process.env.MONGO_URI)

// remove earlier demo posts so this script can be run again
const old = await Post.find({ slug: /^demo-/ }).select('_id')
await Comment.deleteMany({ post: { $in: old.map((p) => p._id) } })
await Post.deleteMany({ slug: /^demo-/ })

const extra = [
  ['Ngozi Eze', 'ngozi@company.com'],
  ['Emeka Obi', 'emeka@company.com'],
  ['Chioma Nwosu', 'chioma@company.com'],
  ['Bayo Adeyemi', 'bayo@company.com'],
]
for (const [name, email] of extra) {
  if (!(await User.findOne({ email }))) await User.create({ name, email, password: 'password123' })
}
const users = await User.find()

const rand = (n) => Math.floor(Math.random() * n)
const pick = (a) => a[rand(a.length)]
const cats = ['Update', 'Problem', 'Thought', 'Joke']
const titles = {
  Update: ['Shipped the new dashboard', 'Sprint review notes', 'We hit our quarterly target'],
  Problem: ['The build is failing again', 'VPN keeps disconnecting', 'Printer on floor three is down'],
  Thought: ['Should we try async stand-ups?', 'Ideas for the next offsite', 'What makes a good code review?'],
  Joke: ['Why do devs prefer dark mode?', 'A SQL query walks into a bar', 'My code works and I do not know why'],
}
const comments = ['Great point.', 'I ran into the same thing.', 'Thanks for sharing this.', 'Can we talk about this on Monday?']

const now = new Date()
let n = 0
for (let m = 11; m >= 0; m--) {
  const count = 2 + Math.round((12 - m) * 0.7) + rand(3)
  for (let k = 0; k < count; k++) {
    // make Jokes boom this month
    const category = m === 0 && k % 2 === 0 ? 'Joke' : pick(cats)
    const created = new Date(now.getFullYear(), now.getMonth() - m, 1 + rand(27), 9 + rand(8))
    if (created > now) created.setTime(now.getTime() - rand(3) * 86400000)

    const likes = users.filter(() => Math.random() < 0.4).map((u) => u._id)
    const dislikes = users.filter((u) => !likes.includes(u._id) && Math.random() < 0.1).map((u) => u._id)
    const post = await Post.create({
      title: pick(titles[category]),
      slug: `demo-${n++}`,
      category,
      body: ['This is sample content created for testing the admin dashboard.'],
      author: pick(users)._id,
      likes, dislikes,
      createdAt: created,
    })
    for (let c = 0; c < rand(4); c++) {
      await Comment.create({ post: post._id, author: pick(users)._id, text: pick(comments), createdAt: created })
    }
  }
}

console.log(`Created ${n} demo posts`)
await mongoose.disconnect()