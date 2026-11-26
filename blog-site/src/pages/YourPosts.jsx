import { useState } from 'react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import EmptyState from '../ui/EmptyState'
import Spinner from '../ui/Spinner'
import FilterPills from '../posts/FilterPills'
import PostForm from '../posts/PostForm'
import MyPostRow from '../posts/MyPostRow'
import useFetch from '../hooks/useFetch'
import { getMyPosts, createPost, updatePost, deletePost, uploadImage } from '../api/posts'

const filters = [
  { value: 'all', label: 'All' },
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Drafts' },
]

export default function YourPosts() {
  const { data, setData: setMyPosts, loading, error } = useFetch(getMyPosts)
  const myPosts = data ?? []
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [notice, setNotice] = useState('')

  const fail = (err) => setNotice(err.response?.data?.message ?? 'Something went wrong.')

  // if a new file was picked, upload it; otherwise keep the existing address (or none)
  const resolveImage = async ({ image, imageFile }) =>
    imageFile ? (await uploadImage(imageFile)).url : image ?? null

  const handleCreate = async (values, status) => {
    setNotice('')
    const { image, imageFile, ...rest } = values
    try {
      const url = await resolveImage({ image, imageFile })
      const created = await createPost({ ...rest, image: url, status })
      setMyPosts((prev) => [created, ...(prev ?? [])])
      return true
    } catch (err) {
      fail(err)
      return false
    }
  }

  const handleUpdate = async (values, status) => {
    setNotice('')
    const { image, imageFile, ...rest } = values
    try {
      const url = await resolveImage({ image, imageFile })
      const saved = await updatePost(editing.id, { ...rest, image: url, status })
      setMyPosts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)))
      setEditing(null)
      return true
    } catch (err) {
      fail(err)
      return false
    }
  }

  const confirmDelete = async () => {
    setNotice('')
    try {
      await deletePost(deleting.id)
      setMyPosts((prev) => prev.filter((p) => p.id !== deleting.id))
    } catch (err) { fail(err) }
    setDeleting(null)
  }

  const startEdit = (post) => {
    setEditing(post)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const shown = myPosts.filter((p) => filter === 'all' || p.status === filter)

  

  

  return (
    <Container className="py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-5xl font-bold tracking-tight text-forest md:text-6xl">Your posts</h1>
        <p className="mt-4 text-lg text-moss">
          Write something new, or manage what you have already posted.
        </p>

        <div className="mt-12">
          <PostForm
            key={editing?.id ?? 'new'}
            initial={editing}
            onSubmit={editing ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        </div>

        {notice && (
          <p role="alert" className="mt-6 rounded-xl bg-red-700/10 px-4 py-3 text-sm text-red-700">{notice}</p>
        )}

        <section className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-bold text-forest">Your previous posts ({myPosts.length})</h2>
            <FilterPills options={filters} active={filter} onChange={setFilter} />
          </div>

          <div className="mt-6">
            {loading ? (
              <div className="flex justify-center py-16"><Spinner /></div>
            ) : error ? (
              <p role="alert" className="py-16 text-center text-red-700">{error}</p>
            ) : shown.length > 0 ? (
              <div className="divide-y divide-clay/80 border-y border-clay/80">
                {shown.map((p) => (
                  <MyPostRow key={p.id} post={p} onEdit={() => startEdit(p)} onDelete={() => setDeleting(p)} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="Nothing here yet"
                text={filter === 'draft' ? 'You have no drafts.' : 'Use the form above to write your first post.'}
              />
            )}
          </div>
        </section>
      </div>

      <Modal open={Boolean(deleting)} onClose={() => setDeleting(null)} title="Delete this post?">
        <p className="leading-relaxed text-moss">
          &ldquo;{deleting?.title}&rdquo; will be removed along with its likes and comments. This can&rsquo;t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleting(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </Container>
  )
}