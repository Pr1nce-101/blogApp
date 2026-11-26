import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { makeExcerpt } from '../utils/excerpt'

export default function PostRow({
  slug, category, title, body, author, date,
  likes = 0, dislikes = 0, comments = 0,
}) {
  return (
    <article className="group relative flex flex-col gap-6 border-b border-clay/80 py-10 md:flex-row md:items-start md:gap-12">
      {/* text */}
      <div className="min-w-0 flex-1">
        <h2 className="text-2xl font-semibold leading-tight text-forest md:text-4xl">
          <Link to={`/community/${slug}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h2>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-moss">{makeExcerpt(body)}</p>
        <p className="mt-4 text-sm font-medium text-teal">
          {likes} likes · {dislikes} dislikes · {comments} comments
        </p>
      </div>

      {/* author */}
      <div className="flex items-center gap-3 md:w-24 md:flex-col md:gap-2">
        <Avatar name={author} size="xl" />
        <span className="text-sm font-medium text-moss">{author}</span>
      </div>

      {/* meta */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-teal px-5 py-2.5 text-xs font-medium uppercase tracking-wide text-cream">
          {category}
        </span>
        <time className="rounded-full bg-white px-5 py-2.5 text-sm text-forest">{date}</time>
        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-full bg-forest text-cream transition group-hover:bg-teal"
        >
          <ArrowRight className="size-5" />
        </span>
      </div>
    </article>
  )
}