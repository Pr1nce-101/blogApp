import { Link } from 'react-router-dom'
import Badge from '../ui/Badge'
import Card from '../ui/Card'
import Avatar from '../ui/Avatar'

export default function PostCard({ slug, category, title, excerpt, author, date }) {
  return (
    <Card className="flex flex-col text-left">
      <Badge className="self-start">{category}</Badge>

      <h3 className="mt-4 text-xl font-semibold leading-snug text-forest">
        <Link to={`/community/${slug}`} className="transition hover:text-teal">
          {title}
        </Link>
      </h3>

      <p className="mt-3 text-[15px] leading-relaxed text-moss">{excerpt}</p>

      <div className="mt-auto flex items-center gap-3 pt-6">
        <Avatar name={author} />
        <span className="text-sm font-medium text-forest">{author}</span>
        <time className="ml-auto text-xs text-moss">{date}</time>
      </div>
    </Card>
  )
}