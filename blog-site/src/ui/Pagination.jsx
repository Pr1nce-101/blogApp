const edge =
  'rounded-full px-5 py-2.5 text-sm font-medium text-forest ring-1 ring-forest/30 transition ' +
  'hover:bg-clay/30 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      <button type="button" className={edge} disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>

      {pages.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-current={n === page ? 'page' : undefined}
          className={`size-10 rounded-full text-sm font-semibold transition ${
            n === page ? 'bg-forest text-cream' : 'text-forest hover:bg-clay/30'
          }`}
        >
          {n}
        </button>
      ))}

      <button type="button" className={edge} disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  )
}