export default function Spinner({ className = '' }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`size-8 animate-spin rounded-full border-4 border-clay border-t-forest ${className}`}
    />
  )
}