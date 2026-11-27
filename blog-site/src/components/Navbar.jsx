import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Avatar from '../ui/Avatar'
import { useAuth } from '../context/AuthContext'


const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/community', label: 'Community' },
  { to: '/your-posts', label: 'Your Posts' },
]

const linkClass = ({ isActive }) =>
  `text-[15px] transition hover:text-teal ${
    isActive ? 'font-semibold text-teal' : 'font-medium text-forest'
  }`

export default function Navbar() {
  const { user, logout } = useAuth()   
  const isAdmin = user?.role === 'admin'
  const [open, setOpen] = useState(false)

  return (
    <header className="py-5">
      <Container>
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link to="/" className="text-xl font-bold text-forest">CompanyBlog</Link>
            <ul className="hidden items-center gap-8 md:flex">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* desktop, right side */}
          <div className="hidden items-center gap-6 md:flex">
            {isAdmin && (
              <Link to="/admin" className="text-sm font-medium text-moss transition hover:text-forest">
                Admin
              </Link>
            )}
            {user ? (
              <div className="flex items-center gap-3">
                <Avatar name={user.name} />
                <button
                  type="button"
                  onClick={logout}
                  className="text-sm font-medium text-moss transition hover:text-forest"
                >
                  Log out
                </button>
              </div>
            ) : (
              <Button to="/login">Log in</Button>
            )}
          </div>

          {/* mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-full p-2 text-forest transition hover:bg-clay/30 md:hidden"
          >
            <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              {open
                ? <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>

        {/* mobile dropdown */}
        {open && (
          <div className="mt-4 space-y-1 rounded-2xl bg-white/60 p-4 ring-1 ring-clay/60 md:hidden">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium ${
                    isActive ? 'bg-clay/30 text-teal' : 'text-forest hover:bg-clay/20'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-moss hover:bg-clay/20"
              >
                Admin
              </Link>
            )}

            {user ? (
              <button
                type="button"
                onClick={() => { logout(); setOpen(false) }}
                className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-moss hover:bg-clay/20"
              >
                Log out
              </button>
            ) : (
              <Button to="/login" className="mt-2 w-full" onClick={() => setOpen(false)}>
                Log in
              </Button>
            )}
          </div>
        )}
      </Container>
    </header>
  )
}