import { useState } from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { votePost } from '../api/posts'

function VoteButton({ icon: Icon, label, count, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
        active ? 'bg-forest text-cream' : 'text-forest ring-1 ring-forest/30 hover:bg-clay/30'
      }`}
    >
      <Icon className="size-4" />
      {label}
      <span>{count}</span>
    </button>
  )
}

export default function LikeDislike({ postId, likes = 0, dislikes = 0, myVote = null }) {
  const [state, setState] = useState({ likes, dislikes, vote: myVote })
  const [busy, setBusy] = useState(false)

  const toggle = async (type) => {
    if (busy) return
    const previous = state
    const next = state.vote === type ? null : type

    // update the screen immediately, then confirm with the server
    setState({
      vote: next,
      likes: state.likes - (state.vote === 'like' ? 1 : 0) + (next === 'like' ? 1 : 0),
      dislikes: state.dislikes - (state.vote === 'dislike' ? 1 : 0) + (next === 'dislike' ? 1 : 0),
    })
    setBusy(true)
    try {
      const res = await votePost(postId, next)
      setState({ likes: res.likes, dislikes: res.dislikes, vote: res.myVote })
    } catch {
      setState(previous) // put it back if the server said no
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex gap-3">
      <VoteButton icon={ThumbsUp} label="Like" count={state.likes} active={state.vote === 'like'} onClick={() => toggle('like')} />
      <VoteButton icon={ThumbsDown} label="Dislike" count={state.dislikes} active={state.vote === 'dislike'} onClick={() => toggle('dislike')} />
    </div>
  )
}