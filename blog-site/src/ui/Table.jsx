export function Td({ className = '', children }) {
  return <td className={`px-5 py-4 ${className}`}>{children}</td>
}

export default function Table({ columns, children }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white/60 ring-1 ring-clay/60">
      <table className="w-full text-left text-sm text-forest">
        <thead className="bg-clay/20 text-xs uppercase tracking-wide text-moss">
          <tr>
            {columns.map((c) => (
              <th key={c} className="px-5 py-3 font-semibold">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-clay/50">{children}</tbody>
      </table>
    </div>
  )
}