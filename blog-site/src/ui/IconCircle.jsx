const tones = {
  clay: 'bg-clay text-forest',
  teal: 'bg-teal text-cream',
  dark: 'bg-forest text-cream',
  glass: 'bg-cream/15 text-cream',
}

const sizes = {
  sm: 'size-8 text-sm',
  md: 'size-11 text-base',
  lg: 'size-12 text-lg',
}

export default function IconCircle({ tone = 'clay', size = 'md', className = '', children }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  )
}