import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ message: 'Not logged in' })

  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(id).select('-password')
    if (!user || !user.active) return res.status(401).json({ message: 'Account unavailable' })
    req.user = user
    next()
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' })
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Admins only' })
  next()
}