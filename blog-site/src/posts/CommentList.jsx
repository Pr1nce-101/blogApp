import Comment from './Comment'

export default function CommentList({ comments, onDelete }) {
  if (comments.length === 0) {
    return (
      <p className="border-t border-clay/80 py-10 text-center text-moss">
        No comments yet. Start the conversation.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-clay/80 border-y border-clay/80">
      {comments.map((c) => (
        <li key={c.id}>
          <Comment
            name={c.author}
            time={c.time}
            text={c.text}
            canDelete={c.mine}
            onDelete={() => onDelete(c.id)}
          />
        </li>
      ))}
    </ul>
  )
}