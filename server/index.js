import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import authRoutes from './routes/auth.js'
import postRoutes from './routes/posts.js'
import commentRoutes from './routes/comments.js'
import announcementRoutes from './routes/announcements.js'
import adminRoutes from './routes/admin.js'
import uploadRoutes from './routes/uploads.js'


const app = express()

// Middleware
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim().replace(/\/$/, ''))

app.use(cors({ origin: allowedOrigins }))
app.use(express.json())


// Health check
app.get('/api/health', (req, res) => res.json({ ok: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/comments', commentRoutes)
app.use('/api/announcements', announcementRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/uploads', uploadRoutes)

await connectDB()

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`)
})