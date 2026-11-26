import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

const variants = {
  primary: 'bg-forest text-cream hover:bg-moss',
  secondary: 'text-forest ring-1 ring-forest/35 hover:bg-clay/30',
  ghost: 'text-forest hover:bg-clay/30',
  light: 'bg-cream text-forest hover:bg-white',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}

export default function Button({ variant = 'primary', to, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}