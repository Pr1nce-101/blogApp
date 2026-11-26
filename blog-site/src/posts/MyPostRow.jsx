import { Link } from 'react-router-dom'
import { makeExcerpt } from '../utils/excerpt'

export default function MyPostRow({ post, onEdit, onDelete }) {
  const published = post.status === 'published'
  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <article className="flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-6">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-semibold text-forest">
            {published ? (
              <Link to={`/community/${post.slug}`} className="transition hover:text-teal">{post.title}</Link>
            ) : (
              post.title
            )}
          </h3>
          <span className="rounded-full bg-clay/45 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-forest">
            {post.category}
          </span>
        </div>

        <p className="mt-2 text-[15px] text-moss">{makeExcerpt(post.body)} · {date}</p>

        <p className="mt-2 text-[13px] font-medium text-teal">
          {published
            ? `${post.likes} likes · ${post.dislikes} dislikes · ${post.comments} comments`
            : 'Not published yet'}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
            published ? 'bg-teal/15 text-teal' : 'bg-clay/50 text-moss'
          }`}
        >
          {published ? 'Published' : 'Draft'}
        </span>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-full px-5 py-2 text-sm font-medium text-forest ring-1 ring-forest/30 transition hover:bg-clay/30"
        >
          Edit
        </button>
        <button type="button" onClick={onDelete} className="text-sm font-medium text-red-700 transition hover:text-red-900">
          Delete
        </button>
      </div>
    </article>
  )
}