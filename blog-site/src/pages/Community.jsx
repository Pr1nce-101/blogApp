import { useState } from 'react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Select from '../ui/Select'
import Pagination from '../ui/Pagination'
import EmptyState from '../ui/EmptyState'
import FilterPills from '../posts/FilterPills'
import PostRow from '../posts/PostRow'
import Spinner from '../ui/Spinner'
import useFetch from '../hooks/useFetch'
import { getPosts } from '../api/posts'
import { formatDate } from '../utils/time'

const PAGE_SIZE = 10

const categories = [
  { value: 'all', label: 'All' },
  { value: 'Update', label: 'Updates' },
  { value: 'Problem', label: 'Problems' },
  { value: 'Thought', label: 'Thoughts' },
  { value: 'Joke', label: 'Jokes' },
]

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'liked', label: 'Most liked' },
]


export default function Community() {
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)
  const { data, loading, error } = useFetch(getPosts)
  const posts = data ?? []

  const filtered = posts.filter((p) => category === 'all' || p.category === category)

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'liked') return b.likes - a.likes
    if (sort === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE)
  const visible = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleCategory = (value) => { setCategory(value); setPage(1) }
  const handleSort = (e) => { setSort(e.target.value); setPage(1) }
  const handlePage = (n) => { setPage(n); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <Container className="py-16">
      {/* header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-5xl font-bold tracking-tight text-forest md:text-6xl">Community</h1>
          <p className="mt-4 max-w-xl text-lg text-moss">
            Everything the team is posting. Join in with a like or a comment.
          </p>
        </div>
        <Button to="/your-posts" className="self-start md:self-auto">+ New post</Button>
      </div>

      {/* toolbar */}
      <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterPills options={categories} active={category} onChange={handleCategory} />
        <Select id="sort" value={sort} onChange={handleSort} options={sortOptions} className="md:w-44" />
      </div>

      {/* feed */}
      <div className="mt-8 border-t border-clay/80">
        {loading ? (
          <div className="flex justify-center py-20"><Spinner /></div>
        ) : error ? (
          <p role="alert" className="py-20 text-center text-red-700">{error}</p>
        ) : visible.length > 0 ? (
          visible.map((p) => (
            <PostRow
              key={p.id}
              {...p}
              author={p.author?.name ?? 'Former user'}
              date={formatDate(p.createdAt)}
            />
          ))
        ) : (
          <EmptyState title="No posts here yet" text="Nobody has posted in this category. Be the first.">
            <Button to="/your-posts">Write a post</Button>
          </EmptyState>
        )}
      </div>

      <div className="mt-14 w-full max-w-full">
        <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
      </div>
    </Container>
  )
}