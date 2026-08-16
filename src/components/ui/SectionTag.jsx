export default function SectionTag({ children, tone = 'light' }) {
  const toneClasses =
    tone === 'dark'
      ? 'bg-white/5 text-brand-200 ring-1 ring-inset ring-white/10'
      : 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${toneClasses}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}
