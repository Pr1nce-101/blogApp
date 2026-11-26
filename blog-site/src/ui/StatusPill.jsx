const tones = {
  teal: 'bg-teal/15 text-teal',
  clay: 'bg-clay/50 text-moss',
  forest: 'bg-forest text-cream',
  red: 'bg-red-700/10 text-red-700',
}

export default function StatusPill({ tone = 'clay', children }) {
  return (
    <span className={`inline-block rounded-full px-3.5 py-1.5 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  )
}