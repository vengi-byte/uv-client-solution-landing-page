import Container from './ui/Container'
import { BOOKING_URL } from '../lib/links'
import logo from '../assets/logo.png'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Services', href: '#services' },
      { label: 'Industries', href: '#industries' },
    ],
  },
  {
    title: 'Get Started',
    links: [
      { label: 'Free System Audit', href: BOOKING_URL, external: true },
      { label: 'Book a Strategy Call', href: BOOKING_URL, external: true },
      { label: 'FAQ', href: '#faq' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink-950 py-14">
      <Container>
        <div className="flex flex-col gap-12 border-b border-white/10 pb-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="UV Client Solution System" className="h-10 w-10" />
              <span className="font-display text-[15px] font-bold leading-tight text-white">
                UV Client Solution
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  System
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              We help business owners organize, automate, and improve how they handle leads,
              customers, appointments, and follow-ups — so fewer opportunities slip away.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-slate-400 transition-colors hover:text-white"
                        {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} UV Client Solution System. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">Business systems, not just software.</p>
        </div>
      </Container>
    </footer>
  )
}
