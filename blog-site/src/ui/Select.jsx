import { ChevronDown } from 'lucide-react'

export default function Select({ label, id, options, className = '', ...props }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          className="block w-full appearance-none rounded-full bg-white/70 py-2.5 pl-5 pr-11 text-sm font-medium text-forest ring-1 ring-clay focus:outline-2 focus:outline-teal"
          {...props}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-moss" />
      </div>
    </div>
  )
}