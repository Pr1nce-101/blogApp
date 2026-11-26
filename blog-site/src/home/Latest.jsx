import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import PostCard from '../posts/PostCard'
import Spinner from '../ui/Spinner'
import useFetch from '../hooks/useFetch'
import { getLatestPosts } from '../api/posts'
import { formatDate } from '../utils/time'



export default function Latest() {
  const { data, loading } = useFetch(getLatestPosts)
  
  const posts = data ?? []

  return (
    <section className="bg-clay/20 py-24">
      <Container>
        <SectionHeading
          label="Latest"
          title="Fresh from the team"
          subtitle="The newest posts from across the company"
        />

        {loading ? (
          <div className="mt-14 flex justify-center"><Spinner /></div>
        ) : posts.length > 0 ? (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <PostCard
                key={p.id}
                slug={p.slug}
                category={p.category}
                title={p.title}
                body={p.body}
                author={p.author?.name ?? 'Former user'}
                date={formatDate(p.createdAt)}
              />
            ))}
          </div>
        ) : (
          <p className="mt-14 text-center text-moss">No posts yet. Check back soon.</p>
        )}

        <div className="mt-12 text-center">
          <Link to="/community" className="font-semibold text-teal transition hover:text-forest">
            View all posts →
          </Link>
        </div>
      </Container>
    </section>
  )
}