export default function Textarea({ label, id, error, rows = 4, className = '', ...props }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest">
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`block w-full resize-y rounded-2xl bg-white/70 px-4 py-3 text-sm leading-relaxed text-forest ring-1 placeholder:text-moss/60 focus:outline-2 focus:outline-teal ${
          error ? 'ring-red-600' : 'ring-clay'
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}