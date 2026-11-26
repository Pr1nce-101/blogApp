import mongoose from 'mongoose'

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    text: { type: String, required: true, trim: true },
    dateLabel: { type: String, required: true, trim: true }, // e.g. "NOV 12"
    color: { type: String, enum: ['teal', 'moss', 'clay', 'slate'], default: 'teal' },
    active: { type: Boolean, default: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
)

export default mongoose.model('Announcement', announcementSchema)