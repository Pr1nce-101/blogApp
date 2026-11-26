import 'dotenv/config'
import mongoose from 'mongoose'
import User from './models/User.js'
import Post from './models/Post.js'
import Comment from './models/Comment.js'
import Announcement from './models/Announcements.js'


await mongoose.connect(process.env.MONGO_URI)

if ((await Post.countDocuments()) === 0) {
  const ada = await User.findOne({ email: 'ada@company.com' })
  const tunde = await User.findOne({ email: 'tunde@company.com' })

  const first = await Post.create({
    title: 'Shipped the new onboarding flow', slug: 'onboarding', category: 'Update',
    author: ada._id, body: ['New hires now get a guided tour of the whole product in their first week.'],
  })
  await Post.create({
    title: 'Staging server keeps timing out', slug: 'staging', category: 'Problem',
    author: tunde._id, body: ['Has anyone else seen requests hang for more than thirty seconds this week?'],
  })
  await Post.create({
    title: 'Why do devs prefer dark mode?', slug: 'dark-mode', category: 'Joke',
    author: tunde._id, body: ['Because light attracts bugs.'],
  })
  await Comment.create({ post: first._id, author: tunde._id, text: 'This is great. Can it be skipped?' })
}

const people = [
  { name: 'Ada Okafor', email: 'ada@company.com', password: 'password123', role: 'admin' },
  { name: 'Tunde Bello', email: 'tunde@company.com', password: 'password123' },
]

for (const p of people) {
  const exists = await User.findOne({ email: p.email })
  if (!exists) await User.create(p)
}

if ((await Announcement.countDocuments()) === 0) {
  const ada = await User.findOne({ email: 'ada@company.com' })
  await Announcement.insertMany([
    { title: 'Office closed on Friday', text: 'The office will be closed on Friday for the public holiday. Normal hours resume on Monday.', dateLabel: 'OCT 29', color: 'teal', author: ada._id },
    { title: 'New Wi-Fi password', text: 'The office Wi-Fi password changes on Monday morning. Check your email for the new one.', dateLabel: 'NOV 02', color: 'moss', author: ada._id },
    { title: 'Team lunch this Thursday', text: 'Join us at 1pm in the main hall. Let the admin team know about any dietary needs.', dateLabel: 'NOV 06', color: 'clay', author: ada._id },
    { title: 'Quarterly all-hands', text: 'The recording is now in the shared drive for anyone who missed it.', dateLabel: 'NOV 12', color: 'slate', author: ada._id },
  ])
}

console.log('Seeded users')
await mongoose.disconnect()