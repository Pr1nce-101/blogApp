import { useState } from 'react'
import Textarea from '../ui/Textarea'
import Button from '../ui/Button'

export default function CommentForm({ onSubmit }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <Textarea
        id="comment"
        aria-label="Write a comment"
        placeholder="Write a comment..."
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mt-3 flex justify-end">
        <Button type="submit" disabled={!text.trim()}>Post comment</Button>
      </div>
    </form>
  )
}