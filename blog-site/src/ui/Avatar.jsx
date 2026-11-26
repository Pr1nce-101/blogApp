const sizes = {
  sm: 'size-6 text-xs',
  md: 'size-8 text-sm',
  lg: 'size-10 text-base',
}

export default function Avatar({ name = '', src, size = 'md' }) {
  const base = `${sizes[size]} shrink-0 rounded-full`

  if (src) {
    return <img src={src} alt={name} className={`${base} object-cover`} />
  }

  return (
    <span
      aria-label={name}
      className={`${base} inline-flex items-center justify-center bg-clay font-semibold text-forest`}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}