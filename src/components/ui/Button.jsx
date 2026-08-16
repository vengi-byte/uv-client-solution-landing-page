const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:opacity-50'

const variants = {
  primary:
    'bg-brand-600 text-white shadow-glow hover:bg-brand-700 hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-white text-ink-900 ring-1 ring-inset ring-slate-200 hover:ring-slate-300 hover:-translate-y-0.5 active:translate-y-0 shadow-card',
  ghost: 'text-white ring-1 ring-inset ring-white/20 hover:bg-white/10 hover:-translate-y-0.5',
  dark: 'bg-ink-900 text-white hover:bg-ink-800 hover:-translate-y-0.5 active:translate-y-0',
}

const sizes = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-base',
}

export default function Button({
  children,
  href = '#contact',
  variant = 'primary',
  size = 'lg',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const shine = variant === 'primary' && (
    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
  )
  const isExternal = /^https?:\/\//.test(href || '')

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {shine}
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {shine}
      {children}
    </button>
  )
}
