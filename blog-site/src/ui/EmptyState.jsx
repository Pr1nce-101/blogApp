import { Inbox } from 'lucide-react'

export default function EmptyState({ title, text, children }) {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-clay/40 text-forest">
        <Inbox className="size-6" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-forest">{title}</h3>
      {text && <p className="mt-2 leading-relaxed text-moss">{text}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  )
}