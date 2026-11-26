import { useState } from 'react'
import Modal from '../ui/Modal'
import Input from '../ui/Input'
import Button from '../ui/Button'
import FilterPills from '../posts/FilterPills'
import { createUser } from '../api/admin'

const roleChoices = [
  { value: 'employee', label: 'Employee' },
  { value: 'admin', label: 'Admin' },
]

const makePassword = () => crypto.randomUUID().replace(/-/g, '').slice(0, 10)

export default function CreateUserModal({ onClose, onCreated }) {
  const [form, setForm] = useState({ name: '', email: '', role: 'employee', password: makePassword() })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      const user = await createUser(form)
      onCreated(user, form.password)
    } catch (err) {
      setError(err.response?.data?.message ?? 'Something went wrong. Please try again.')
      setSaving(false)
    }
  }

  return (
    <Modal open onClose={onClose} title="Create account">
      <form onSubmit={submit} className="space-y-5">
        <p className="text-sm leading-relaxed text-moss">
          Create a login for a teammate. They will sign in with the email and temporary password below.
        </p>

        <Input label="Full name" id="new-name" placeholder="e.g. Ngozi Eze" value={form.name} onChange={set('name')} required />
        <Input label="Email address" id="new-email" type="email" placeholder="name@company.com" value={form.email} onChange={set('email')} required />

        <div>
          <p className="mb-2 text-sm font-medium text-forest">Role</p>
          <FilterPills options={roleChoices} active={form.role} onChange={(role) => setForm({ ...form, role })} />
        </div>

        <div className="flex items-end gap-3">
          <Input className="flex-1" label="Temporary password" id="new-password" value={form.password} onChange={set('password')} required />
          <Button type="button" variant="secondary" onClick={() => setForm({ ...form, password: makePassword() })}>
            Generate
          </Button>
        </div>

        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Creating...' : 'Create account'}</Button>
        </div>
      </form>
    </Modal>
  )
}