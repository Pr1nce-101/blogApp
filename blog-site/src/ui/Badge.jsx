export default function Badge({ dark = false, className = '', children }) {
  const tone = dark ? 'bg-cream/20 text-cream' : 'bg-clay/45 text-forest'

  return (
    <span
      className={`inline-block rounded-full px-3.5 py-1.5 text-xs font-medium ${tone} ${className}`}
    >
      {children}
    </span>
  )
}