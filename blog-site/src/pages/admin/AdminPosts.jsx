import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../ui/Button'
import Modal from '../../ui/Modal'
import Select from '../../ui/Select'
import Spinner from '../../ui/Spinner'
import Pagination from '../../ui/Pagination'
import EmptyState from '../../ui/EmptyState'
import Table, { Td } from '../../ui/Table'
import StatusPill from '../../ui/StatusPill'
import FilterPills from '../../posts/FilterPills'
import PageHeader from '../../admin/PageHeader'
import useFetch from '../../hooks/useFetch'
import { getAdminPosts, setPostStatus, deleteAdminPost } from '../../api/admin'
import { formatDate } from '../../utils/time'

const PAGE_SIZE = 8

const categoryFilters = [
  { value: 'all', label: 'All' },
  { value: 'Update', label: 'Updates' },
  { value: 'Problem', label: 'Problems' },
  { value: 'Thought', label: 'Thoughts' },
  { value: 'Joke', label: 'Jokes' },
]

const statusOptions = [
  { value: 'all', label: 'Status: All' },
  { value: 'published', label: 'Published' },
  { value: 'hidden', label: 'Hidden' },
]

export default function AdminPosts() {
  const { data, setData: setPosts, loading, error } = useFetch(getAdminPosts)
  const posts = data ?? []

  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [page, setPage] = useState(1)
  const [deleting, setDeleting] = useState(null)
  const [notice, setNotice] = useState('')

  const filtered = posts.filter(
    (p) => (category === 'all' || p.category === category) && (status === 'all' || p.status === status),
  )
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const fail = (err) => setNotice(err.response?.data?.message ?? 'Something went wrong.')

  const toggleHidden = async (p) => {
    setNotice('')
    try {
      const saved = await setPostStatus(p.id, p.status === 'published' ? 'hidden' : 'published')
      setPosts((prev) => prev.map((x) => (x.id === saved.id ? saved : x)))
    } catch (err) { fail(err) }
  }

  const confirmDelete = async () => {
    try {
      await deleteAdminPost(deleting.id)
      setPosts((prev) => prev.filter((x) => x.id !== deleting.id))
    } catch (err) { fail(err) }
    setDeleting(null)
  }

  return (
    <>
      <PageHeader title="Posts" subtitle="Review and moderate everything the team has posted." />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterPills options={categoryFilters} active={category} onChange={(v) => { setCategory(v); setPage(1) }} />
        <Select
          id="status"
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1) }}
          options={statusOptions}
          className="lg:w-48"
        />
      </div>

      {notice && <p role="alert" className="rounded-xl bg-red-700/10 px-4 py-3 text-sm text-red-700">{notice}</p>}

      {loading ? (
        <div className="flex justify-center py-20"><Spinner /></div>
      ) : error ? (
        <p role="alert" className="py-20 text-center text-red-700">{error}</p>
      ) : visible.length === 0 ? (
        <EmptyState title="No posts match" text="Try a different filter." />
      ) : (
        <>
          <Table columns={['Post', 'Category', 'Likes / dislikes', 'Comments', 'Date', 'Status', 'Actions']}>
            {visible.map((p) => (
              <tr key={p.id}>
                <Td className="min-w-64">
                  <Link to={`/community/${p.slug}`} className="font-semibold text-forest transition hover:text-teal">
                    {p.title}
                  </Link>
                  <p className="text-xs text-moss">by {p.author?.name ?? 'Former user'}</p>
                </Td>
                <Td>{p.category}</Td>
                <Td className="whitespace-nowrap">{p.likes} / {p.dislikes}</Td>
                <Td>{p.comments}</Td>
                <Td className="whitespace-nowrap text-moss">{formatDate(p.createdAt)}</Td>
                <Td>
                  <StatusPill tone={p.status === 'published' ? 'teal' : 'clay'}>
                    {p.status === 'published' ? 'Published' : 'Hidden'}
                  </StatusPill>
                </Td>
                <Td>
                  <div className="flex gap-4 whitespace-nowrap text-[13px] font-medium">
                    <button type="button" onClick={() => toggleHidden(p)} className="text-moss transition hover:text-forest">
                      {p.status === 'published' ? 'Hide' : 'Unhide'}
                    </button>
                    <button type="button" onClick={() => setDeleting(p)} className="text-red-700 transition hover:text-red-900">
                      Delete
                    </button>
                  </div>
                </Td>
              </tr>
            ))}
          </Table>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-[13px] text-moss">
              Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </>
      )}

      <Modal open={Boolean(deleting)} onClose={() => setDeleting(null)} title="Delete this post?">
        <p className="leading-relaxed text-moss">
          &ldquo;{deleting?.title}&rdquo; and its {deleting?.comments ?? 0} comments will be removed for good. If you only want it out of the feed for now, use Hide instead.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleting(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </>
  )
}