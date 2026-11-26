import Panel from './Panel'

export default function StatCard({ label, value, change, icon: Icon }) {
  return (
    <Panel>
      <span className="flex size-11 items-center justify-center rounded-full bg-forest text-cream">
        <Icon className="size-5" />
      </span>
      <p className="mt-4 text-sm text-moss">{label}</p>
      <div className="mt-1 flex items-center justify-between gap-3">
        <p className="text-3xl font-bold text-forest">{value.toLocaleString()}</p>
        {change != null && (
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              change >= 0 ? 'bg-teal/15 text-teal' : 'bg-red-700/10 text-red-700'
            }`}
          >
            {change > 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
    </Panel>
  )
}