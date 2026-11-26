export default function Panel({ className = '', children }) {
  return (
    <section className={`rounded-2xl bg-white/75 p-6 ring-1 ring-clay/60 ${className}`}>
      {children}
    </section>
  )
}