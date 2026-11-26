import mongoose from 'mongoose'

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, enum: ['Update', 'Problem', 'Thought', 'Joke'], required: true },
    body: { type: [String], default: [] },
    image: { type: String, default: null },
    status: { type: String, enum: ['published', 'draft', 'hidden'], default: 'published' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    dislikes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true },
)

export default mongoose.model('Post', postSchema)