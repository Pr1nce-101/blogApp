import { Link, useParams } from 'react-router-dom'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Avatar from '../ui/Avatar'
import EmptyState from '../ui/EmptyState'
import Spinner from '../ui/Spinner'
import LikeDislike from '../posts/LikeDislike'
import CommentForm from '../posts/CommentForm'
import CommentList from '../posts/CommentList'
import useFetch from '../hooks/useFetch'
import { useAuth } from '../context/AuthContext'
import { getPost, getComments, addComment, deleteComment } from '../api/posts'
import { formatDate, timeAgo } from '../utils/time'

export default function CommunityPost() {
  const { slug } = useParams()
  const { user } = useAuth()

  const { data: post, loading, error } = useFetch(() => getPost(slug), [slug])
  const { data: comments, setData: setComments } = useFetch(
    () => (post ? getComments(post.id) : Promise.resolve([])),
    [post?.id],
  )

  if (loading) {
    return <Container className="flex justify-center py-32"><Spinner /></Container>
  }

  if (error || !post) {
    return (
      <Container className="py-16">
        <EmptyState title="Post not found" text="This post may have been removed or the link is wrong.">
          <Button to="/community">Back to community</Button>
        </EmptyState>
      </Container>
    )
  }

  const handleAdd = async (text) => {
    const c = await addComment(post.id, text)
    setComments((prev) => [c, ...(prev ?? [])])
  }

  const handleDelete = async (id) => {
    await deleteComment(id)
    setComments((prev) => prev.filter((c) => c.id !== id))
  }

  const body = post.body ?? []
  const minutes = Math.max(1, Math.ceil(body.join(' ').split(/\s+/).length / 200))
  const list = (comments ?? []).map((c) => ({
    id: c.id,
    author: c.author.name,
    time: timeAgo(c.createdAt),
    text: c.text,
    mine: c.author.id === user.id || user.role === 'admin', // "can delete"
  }))

  return (
    <Container className="py-12">
      <div className="mx-auto max-w-3xl">
        <Link to="/community" className="text-[15px] font-medium text-teal transition hover:text-forest">
          ← Back to community
        </Link>

        <header className="mt-10">
          <span className="inline-block rounded-full bg-teal px-5 py-2.5 text-xs font-medium uppercase tracking-wide text-cream">
            {post.category}
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-forest md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 flex items-center gap-3.5">
            <Avatar name={post.author?.name ?? '?'} size="lg" />
            <div>
              <p className="font-semibold text-forest">{post.author?.name ?? 'Former user'}</p>
              <p className="text-sm text-moss">{formatDate(post.createdAt)} · {minutes} min read</p>
            </div>
          </div>
        </header>

        {post.image && (
          <img src={post.image} alt="" className="mt-10 aspect-video w-full rounded-3xl object-cover" />
        )}

        <div className="mt-10 space-y-6 text-lg leading-relaxed text-forest">
          {body.map((para, i) => <p key={i}>{para}</p>)}
        </div>

        <div className="mt-10 border-y border-clay/80 py-5">
          <LikeDislike key={post.id} postId={post.id} likes={post.likes} dislikes={post.dislikes} myVote={post.myVote} />
        </div>

        <section className="mt-14" aria-labelledby="comments-heading">
          <h2 id="comments-heading" className="text-2xl font-bold text-forest">Comments ({list.length})</h2>
          <div className="mt-6"><CommentForm onSubmit={handleAdd} /></div>
          <div className="mt-8"><CommentList comments={list} onDelete={handleDelete} /></div>
        </section>
      </div>
    </Container>
  )
}