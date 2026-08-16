import { useEffect, useState } from 'react'
import Container from './ui/Container'
import Button from './ui/Button'
import { MenuIcon, XIcon } from './ui/Icons'
import { BOOKING_URL } from '../lib/links'
import logo from '../assets/logo.png'

const links = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'FAQ', href: '#faq' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/85 shadow-card backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <Container className="flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={logo} alt="UV Client Solution System" className="h-10 w-10" />
          <span
            className={`font-display text-[15px] font-bold leading-tight transition-colors duration-300 ${
              scrolled ? 'text-ink-900' : 'text-white'
            }`}
          >
            UV Client Solution
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              System
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group relative rounded text-sm font-medium transition-colors focus-visible:outline-none ${
                scrolled
                  ? 'text-slate-600 hover:text-ink-900 focus-visible:text-ink-900'
                  : 'text-slate-300 hover:text-white focus-visible:text-white'
              }`}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-500 transition-all duration-300 group-hover:w-full group-focus-visible:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={BOOKING_URL} size="md">
            Build My Client System
          </Button>
        </div>

        <button
          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 lg:hidden ${
            scrolled ? 'text-ink-900' : 'text-white'
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <MenuIcon
            className={`absolute h-6 w-6 transition-all duration-300 ${open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}
          />
          <XIcon
            className={`absolute h-6 w-6 transition-all duration-300 ${open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}
          />
        </button>
      </Container>

      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-5 px-6 py-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-slate-700"
            >
              {l.label}
            </a>
          ))}
          <Button href={BOOKING_URL} size="md" onClick={() => setOpen(false)}>
            Build My Client System
          </Button>
        </div>
      </div>
    </header>
  )
}
