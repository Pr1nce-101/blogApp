import { useState } from 'react'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import Textarea from '../../ui/Textarea'
import Modal from '../../ui/Modal'
import Toggle from '../../ui/Toggle'
import Avatar from '../../ui/Avatar'
import Spinner from '../../ui/Spinner'
import EmptyState from '../../ui/EmptyState'
import Table, { Td } from '../../ui/Table'
import StatusPill from '../../ui/StatusPill'
import PageHeader from '../../admin/PageHeader'
import Panel from '../../admin/Panel'
import useFetch from '../../hooks/useFetch'
import { banner, bannerKeys } from '../../utils/colors'
import {
  getAllAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement,
} from '../../api/announcements'

const todayLabel = () =>
  new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase()

function Editor({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial ?? { title: '', text: '', dateLabel: todayLabel(), color: 'teal', active: true },
  )
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const editing = Boolean(initial)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      await onSubmit(form)
    } catch (err) {
      setError(err.response?.data?.message ?? 'Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <Panel className="xl:col-span-2">
        <h2 className="text-xl font-bold text-forest">{editing ? 'Edit announcement' : 'New announcement'}</h2>

        <form onSubmit={submit} className="mt-6 space-y-5">
          <Input label="Title" id="a-title" placeholder="e.g. Office closed on Friday" value={form.title} onChange={set('title')} />
          <Textarea label="Message" id="a-text" rows={4} placeholder="What do people need to know?" value={form.text} onChange={set('text')} />

          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="Banner date" id="a-date" placeholder="NOV 12" value={form.dateLabel} onChange={set('dateLabel')} />

            <div>
              <p className="mb-1.5 text-sm font-medium text-forest">Banner colour</p>
              <div className="flex gap-3 py-1.5">
                {bannerKeys.map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-label={key}
                    aria-pressed={form.color === key}
                    onClick={() => setForm({ ...form, color: key })}
                    className={`size-8 rounded-full ${banner[key]} transition ${
                      form.color === key ? 'ring-2 ring-forest ring-offset-2 ring-offset-cream' : 'hover:scale-110'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Toggle checked={form.active} onChange={(active) => setForm({ ...form, active })} label="Show on the home page" />
            <span className="text-sm text-forest">Show on the home page</span>
          </div>

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

          <div className="flex justify-end gap-3">
            {editing && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : editing ? 'Save changes' : 'Publish announcement'}
            </Button>
          </div>
        </form>
      </Panel>

      <Panel>
        <h2 className="text-xl font-bold text-forest">Preview</h2>
        <article className="mt-5 overflow-hidden rounded-3xl bg-cream ring-1 ring-clay/60">
          <div className={`${banner[form.color]} flex h-28 items-end p-6 text-3xl font-bold tracking-tight ${form.color === 'clay' ? 'text-forest' : 'text-cream'}`}>
            {form.dateLabel || 'DATE'}
          </div>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-forest">{form.title || 'Your title'}</h3>
            <p className="mt-2 text-sm leading-relaxed text-moss">{form.text || 'Your message will appear here.'}</p>
            <div className="mt-5 flex items-center gap-2.5">
              <Avatar name="Admin" size="md" />
              <span className="text-xs font-medium text-moss">Posted by Admin</span>
            </div>
          </div>
        </article>
        <p className="mt-4 text-xs text-moss">This is how it will look in the home page carousel.</p>
      </Panel>
    </div>
  )
}

export default function AdminAnnouncements() {
  const { data, setData: setItems, loading, error } = useFetch(getAllAnnouncements)
  const items = data ?? []

  const [editing, setEditing] = useState(null)
  const [nonce, setNonce] = useState(0)
  const [deleting, setDeleting] = useState(null)
  const [notice, setNotice] = useState('')

  const save = async (values) => {
    if (editing) {
      const saved = await updateAnnouncement(editing.id, values)
      setItems((prev) => prev.map((x) => (x.id === saved.id ? saved : x)))
      setEditing(null)
    } else {
      const created = await createAnnouncement(values)
      setItems((prev) => [created, ...(prev ?? [])])
      setNonce((n) => n + 1)   // gives the form a fresh start
    }
  }

  const toggleActive = async (a) => {
    setNotice('')
    try {
      const saved = await updateAnnouncement(a.id, { active: !a.active })
      setItems((prev) => prev.map((x) => (x.id === saved.id ? saved : x)))
    } catch (err) { setNotice(err.response?.data?.message ?? 'Something went wrong.') }
  }

  const confirmDelete = async () => {
    try {
      await deleteAnnouncement(deleting.id)
      setItems((prev) => prev.filter((x) => x.id !== deleting.id))
      if (editing?.id === deleting.id) setEditing(null)
    } catch (err) { setNotice(err.response?.data?.message ?? 'Something went wrong.') }
    setDeleting(null)
  }

  const startEdit = (a) => {
    setEditing(a)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PageHeader title="Announcements" subtitle="Write the news that appears in the home page carousel." />

      <Editor
        key={editing?.id ?? `new-${nonce}`}
        initial={editing}
        onSubmit={save}
        onCancel={() => setEditing(null)}
      />

      <div>
        <h2 className="mb-4 text-lg font-semibold text-forest">All announcements ({items.length})</h2>

        {notice && <p role="alert" className="mb-4 rounded-xl bg-red-700/10 px-4 py-3 text-sm text-red-700">{notice}</p>}

        {loading ? (
          <div className="flex justify-center py-16"><Spinner /></div>
        ) : error ? (
          <p role="alert" className="py-16 text-center text-red-700">{error}</p>
        ) : items.length === 0 ? (
          <EmptyState title="No announcements yet" text="Write the first one above. It will show on the home page." />
        ) : (
          <Table columns={['Announcement', 'Date', 'Status', 'Posted by', 'Actions']}>
            {items.map((a) => (
              <tr key={a.id}>
                <Td className="min-w-64">
                  <p className="font-semibold text-forest">{a.title}</p>
                  <p className="line-clamp-1 text-xs text-moss">{a.text}</p>
                </Td>
                <Td className="whitespace-nowrap">{a.dateLabel}</Td>
                <Td>
                  <StatusPill tone={a.active ? 'teal' : 'clay'}>{a.active ? 'Live' : 'Hidden'}</StatusPill>
                </Td>
                <Td className="text-moss">{a.author}</Td>
                <Td>
                  <div className="flex gap-4 whitespace-nowrap text-[13px] font-medium">
                    <button type="button" onClick={() => startEdit(a)} className="text-teal transition hover:text-forest">Edit</button>
                    <button type="button" onClick={() => toggleActive(a)} className="text-moss transition hover:text-forest">
                      {a.active ? 'Hide' : 'Show'}
                    </button>
                    <button type="button" onClick={() => setDeleting(a)} className="text-red-700 transition hover:text-red-900">Delete</button>
                  </div>
                </Td>
              </tr>
            ))}
          </Table>
        )}
      </div>

      <Modal open={Boolean(deleting)} onClose={() => setDeleting(null)} title="Delete this announcement?">
        <p className="leading-relaxed text-moss">
          &ldquo;{deleting?.title}&rdquo; will disappear from the home page carousel. You can use Hide instead to keep it for later.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeleting(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
        </div>
      </Modal>
    </>
  )
}