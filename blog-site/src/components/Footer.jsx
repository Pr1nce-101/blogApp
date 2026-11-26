import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/community', label: 'Community' },
  { to: '/your-posts', label: 'Your Posts' },
  { to: '/login', label: 'Log in' },
]

export default function Footer() {
  return (
    <footer className="bg-forest py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo dark />
            <p className="mt-3 text-sm text-clay">
              Updates, problems, thoughts and jokes from the team.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-7 gap-y-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm font-medium text-cream transition hover:text-clay"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-10 text-xs text-clay">© {new Date().getFullYear()} CompanyBlog</p>
      </Container>
    </footer>
  )
}