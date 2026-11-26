import { useState } from 'react'
import Input from '../ui/Input'
import Textarea from '../ui/Textarea'
import Button from '../ui/Button'
import FilterPills from './FilterPills'
import ImageUpload from './ImageUpload'

const categories = [
  { value: 'Update', label: 'Update' },
  { value: 'Problem', label: 'Problem' },
  { value: 'Thought', label: 'Thought' },
  { value: 'Joke', label: 'Joke' },
]

export default function PostForm({ initial, onSubmit, onCancel }) {
  const editing = Boolean(initial)

  const [title, setTitle] = useState(initial?.title ?? '')
  const [category, setCategory] = useState(initial?.category ?? 'Update')
  const [body, setBody] = useState(initial?.body?.join('\n\n') ?? '')
  const [image, setImage] = useState(initial?.image ? { preview: initial.image } : null)
  const [errors, setErrors] = useState({})

  const [saving, setSaving] = useState(false)

  const submit = async (status) => {
    const found = {}
    if (!title.trim()) found.title = 'Give your post a title.'
    if (status === 'published' && !body.trim()) found.body = 'Write something before publishing.'
    setErrors(found)
    if (Object.keys(found).length) return

    setSaving(true)
    try {
      const ok = await onSubmit(
        {
          title: title.trim(),
          category,
          body: body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
          image: image?.preview ?? null,
          imageFile: image?.file ?? null,
        },
        status,
      )
      if (ok !== false && !editing) {
        setTitle(''); setCategory('Update'); setBody(''); setImage(null)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); submit('published') }}
      className="space-y-6 rounded-3xl bg-white/75 p-6 ring-1 ring-clay/60 sm:p-8"
    >
      <h2 className="text-2xl font-bold text-forest">{editing ? 'Edit post' : 'Write a post'}</h2>

      <Input
        label="Title"
        id="post-title"
        placeholder="Give your post a title"
        value={title}
        error={errors.title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div>
        <p className="mb-2 text-sm font-medium text-forest">Category</p>
        <FilterPills options={categories} active={category} onChange={setCategory} />
      </div>

      <Textarea
        label="Body"
        id="post-body"
        rows={8}
        placeholder="What do you want to share with the team?"
        value={body}
        error={errors.body}
        onChange={(e) => setBody(e.target.value)}
      />

      <ImageUpload value={image?.preview} onChange={setImage} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-moss">Visible to everyone in the company.</p>
        <div className="flex gap-3">
          {editing && <Button variant="ghost" onClick={onCancel}>Cancel</Button>}
          <Button variant="secondary" onClick={() => submit('draft')}>
            {editing ? 'Save as draft' : 'Save draft'}
          </Button>
          <Button type="submit">{editing ? 'Save changes' : 'Publish'}</Button>
        </div>
      </div>
    </form>
  )
}