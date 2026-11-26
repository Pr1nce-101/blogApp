import Avatar from '../ui/Avatar'

export default function Comment({ name, time, text, canDelete, onDelete }) {
  return (
    <div className="flex gap-4 py-6">
      <Avatar name={name} size="lg" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[15px] font-semibold text-forest">{name}</span>
            <span className="text-[13px] text-moss">{time}</span>
          </div>

          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="text-[13px] font-medium text-teal transition hover:text-forest"
            >
              Delete
            </button>
          )}
        </div>

        <p className="mt-1.5 leading-relaxed text-moss">{text}</p>
      </div>
    </div>
  )
}