export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-forest">{title}</h1>
        <p className="mt-1.5 text-[15px] text-moss">{subtitle}</p>
      </div>
      {children && <div className="flex gap-3">{children}</div>}
    </div>
  )
}