export default function FilterPills({ options, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={o.value === active}
          className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
            o.value === active
              ? 'bg-forest text-cream'
              : 'text-forest ring-1 ring-forest/30 hover:bg-clay/30'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}