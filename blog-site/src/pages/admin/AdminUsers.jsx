import { useState } from 'react'
import Button from '../../ui/Button'
import Avatar from '../../ui/Avatar'
import Modal from '../../ui/Modal'
import Select from '../../ui/Select'
import Spinner from '../../ui/Spinner'
import Pagination from '../../ui/Pagination'
import EmptyState from '../../ui/EmptyState'
import Table, { Td } from '../../ui/Table'
import StatusPill from '../../ui/StatusPill'
import FilterPills from '../../posts/FilterPills'
import PageHeader from '../../admin/PageHeader'
import CreateUserModal from '../../admin/CreateUserModal'
import useFetch from '../../hooks/useFetch'
import { useAuth } from '../../context/AuthContext'
import { getAdminUsers, updateUser, resetPassword } from '../../api/admin'
import { timeAgo } from '../../utils/time'

const PAGE_SIZE = 8

const roleFilters = [
  { value: 'all', label: 'All' },
  { value: 'employee', label: 'Employees' },
  { value: 'admin', label: 'Admins' },
]

const statusOptions = [
  { value: 'all', label: 'Status: All' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Deactivated' },
]

export default function AdminUsers() {
  const { user: me } = useAuth()
  const { data, setData: setUsers, loading, error } = useFetch(getAdminUsers)
  const users = data ?? []

  const [role, setRole] = useState('all')
  const [status, setStatus] = useState('all')
  const [page, setPage] = useState(1)
  const [creating, setCreating] = useState(false)
  const [confirming, setConfirming] = useState(null)
  const [credentials, setCredentials] = useState(null)
  const [notice, setNotice] = useState('')

  const filtered = users.filter(
    (u) =>
      (role === 'all' || u.role === role) &&
      (status === 'all' || (status === 'active') === u.active),
  )
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const fail = (err) => setNotice(err.response?.data?.message ?? 'Something went wrong.')

  const changeActive = async (u, active) => {
    setNotice('')
    try {
      const saved = await updateUser(u.id, { active })
      setUsers((prev) => prev.map((x) => (x.id === saved.id ? saved : x)))
    } catch (err) { fail(err) }
    setConfirming(null)
  }

  const reset = async (u) => {
    setNotice('')
    try {
      const { password } = await resetPassword(u.id)
      setCredentials({ title: 'Password reset', name: u.name, email: u.email, password })
    } catch (err) { fail(err) }
  }

  const handleCreated = (user, password) => {
    setUsers((prev) => [user, ...(prev ?? [])])
    setCreating(false)
    setCredentials({ title: 'Account created', name: user.name, email: user.email, password })
  }

  const copy = () =>
    navigator.clipboard.writeText(`Email: ${credentials.email}\nPassword: ${credentials.password}`)

  return (
    <>
      <PageHeader title="Users" subtitle="Create accounts and manage who can sign in.">
        <Button onClick={() => setCreating(true)}>+ Create account</Button>
      </PageHeader>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <FilterPills options={roleFilters} active={role} onChange={(v) => { setRole(v); setPage(1) }} />
        <Select
          id="status"
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1) }}
          options={statusOptions}
          className="md:w-48"
        />
      </div>

      {notice && <p role="alert" className="rounded-xl bg-red-700/10 px-4 py-3 text-sm text-red-700">{notice}</p>}

      {loading ? (
        <div className="flex justify-center py-20"><Spinner /></div>
      ) : error ? (
        <p role="alert" className="py-20 text-center text-red-700">{error}</p>
      ) : visible.length === 0 ? (
        <EmptyState title="No users match" text="Try a different filter." />
      ) : (
        <>
          <Table columns={['User', 'Role', 'Status', 'Posts', 'Last login', 'Actions']}>
            {visible.map((u) => {
              const isMe = u.id === me.id
              return (
                <tr key={u.id}>
                  <Td>
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} size="lg" />
                      <div>
                        <p className="font-semibold text-forest">{u.name}{isMe && ' (you)'}</p>
                        <p className="text-xs text-moss">{u.email}</p>
                      </div>
                    </div>
                  </Td>
                  <Td><StatusPill tone={u.role === 'admin' ? 'forest' : 'clay'}>{u.role === 'admin' ? 'Admin' : 'Employee'}</StatusPill></Td>
                  <Td><StatusPill tone={u.active ? 'teal' : 'clay'}>{u.active ? 'Active' : 'Deactivated'}</StatusPill></Td>
                  <Td>{u.postsCount}</Td>
                  <Td className="whitespace-nowrap text-moss">{u.lastLoginAt ? timeAgo(u.lastLoginAt) : 'Never'}</Td>
                  <Td>
                    {isMe ? (
                      <span className="text-moss">—</span>
                    ) : (
                      <div className="flex gap-4 whitespace-nowrap text-[13px] font-medium">
                        <button type="button" onClick={() => reset(u)} className="text-teal transition hover:text-forest">
                          Reset password
                        </button>
                        {u.active ? (
                          <button type="button" onClick={() => setConfirming(u)} className="text-red-700 transition hover:text-red-900">
                            Deactivate
                          </button>
                        ) : (
                          <button type="button" onClick={() => changeActive(u, true)} className="text-teal transition hover:text-forest">
                            Activate
                          </button>
                        )}
                      </div>
                    )}
                  </Td>
                </tr>
              )
            })}
          </Table>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-[13px] text-moss">
              Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </>
      )}

      {creating && <CreateUserModal onClose={() => setCreating(false)} onCreated={handleCreated} />}

      <Modal open={Boolean(confirming)} onClose={() => setConfirming(null)} title="Deactivate this account?">
        <p className="leading-relaxed text-moss">
          {confirming?.name} will no longer be able to log in. Their posts and comments stay, and you can activate the account again at any time.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setConfirming(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => changeActive(confirming, false)}>Deactivate</Button>
        </div>
      </Modal>

      <Modal open={Boolean(credentials)} onClose={() => setCredentials(null)} title={credentials?.title ?? ''}>
        <p className="leading-relaxed text-moss">
          Give these details to {credentials?.name}. The password is only shown once.
        </p>
        <dl className="mt-4 space-y-3 rounded-2xl bg-white/70 p-4 text-sm ring-1 ring-clay/60">
          <div>
            <dt className="text-xs text-moss">Email</dt>
            <dd className="font-medium text-forest">{credentials?.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-moss">Temporary password</dt>
            <dd className="font-mono font-semibold text-forest">{credentials?.password}</dd>
          </div>
        </dl>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={copy}>Copy</Button>
          <Button onClick={() => setCredentials(null)}>Done</Button>
        </div>
      </Modal>
    </>
  )
}