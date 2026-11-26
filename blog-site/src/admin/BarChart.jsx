export default function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.count), 1)

  return (
    <div className="flex h-60 items-end gap-2 sm:gap-3">
      {data.map((d, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <span className="text-[11px] font-medium text-moss">{d.count}</span>
          <div
            className={`w-full max-w-9 rounded-t-md ${i === data.length - 1 ? 'bg-teal' : 'bg-moss/45'}`}
            style={{ height: `${(d.count / max) * 70}%`, minHeight: 4 }}
          />
          <span className="text-[11px] text-moss">{d.label}</span>
        </div>
      ))}
    </div>
  )
}