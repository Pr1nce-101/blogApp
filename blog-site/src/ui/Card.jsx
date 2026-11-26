export default function Card({ className = '', children }) {
  return (
    <div className={`rounded-2xl bg-white/60 p-7 ring-1 ring-clay/60 ${className}`}>
      {children}
    </div>
  )
}