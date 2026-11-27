import Badge from './Badge'

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  dark = false,
  titleClassName = 'text-3xl sm:text-4xl',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`max-w-5xl ${alignment}`}>
      {label && (
        <Badge dark={dark} className="mb-4">
          {label}
        </Badge>
      )}
      <h2
        className={`font-bold tracking-tight ${titleClassName} ${
          dark ? 'text-cream' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg ${dark ? 'text-clay' : 'text-moss'}`}>{subtitle}</p>
      )}
    </div>
  )
}