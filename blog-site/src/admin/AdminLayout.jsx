import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, FileText, Users, Megaphone, ArrowLeft, LogOut, Menu } from 'lucide-react'
import Logo from '../components/Logo'
import Avatar from '../ui/Avatar'
import { useAuth } from '../context/AuthContext'

const nav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/posts', label: 'Posts', icon: FileText },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/announcements', label: 'Announcements', icon: Megaphone },
]

const titles = {
  '/admin': 'Dashboard',
  '/admin/posts': 'Posts',
  '/admin/users': 'Users',
  '/admin/announcements': 'Announcements',
}

const itemClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] transition ${
    isActive
      ? 'bg-cream/15 font-semibold text-cream'
      : 'font-medium text-clay hover:bg-cream/10 hover:text-cream'
  }`

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const signOut = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen lg:flex">
      {open && (
        <div className="fixed inset-0 z-40 bg-forest/60 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-8 overflow-y-auto bg-forest px-5 py-7 transition-transform lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-2"><Logo dark /></div>

        <div>
          <p className="mb-2 px-3.5 text-xs font-medium text-clay">MENU</p>
          <nav className="space-y-1">
            {nav.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={itemClass}>
                <Icon className="size-5" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div>
          <p className="mb-2 px-3.5 text-xs font-medium text-clay">OTHERS</p>
          <div className="space-y-1">
            <Link to="/" className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-medium text-clay transition hover:bg-cream/10 hover:text-cream">
              <ArrowLeft className="size-5" /> Back to site
            </Link>
            <button type="button" onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-[15px] font-medium text-clay transition hover:bg-cream/10 hover:text-cream">
              <LogOut className="size-5" /> Sign out
            </button>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-clay/60 px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2 text-forest transition hover:bg-clay/30 lg:hidden"
            >
              <Menu className="size-6" />
            </button>
            <p className="text-sm text-moss">Home / {titles[pathname] ?? 'Admin'}</p>
          </div>

          <div className="flex items-center gap-3">
            <Avatar name={user.name} size="lg" />
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-semibold text-forest">{user.name}</p>
              <p className="text-xs text-moss">Admin</p>
            </div>
          </div>
        </header>

        <main className="space-y-8 p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}