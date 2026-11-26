import { Link } from 'react-router-dom'

export default function Logo({ dark = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-3 text-2xl font-bold">
      <span
        className={`flex size-9 items-center justify-center rounded-full ${
          dark ? 'bg-cream' : 'bg-forest'
        }`}
      >
        <span className={`h-2 w-4 rounded-full ${dark ? 'bg-forest' : 'bg-cream'}`} />
      </span>
      <span className={dark ? 'text-cream' : 'text-forest'}>
        Company<span className="text-teal">Blog</span>
      </span>
    </Link>
  )
}