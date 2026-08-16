import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import { CheckIcon, XIcon } from './ui/Icons'

const before = [
  'Manual follow-ups',
  'Scattered conversations across tools',
  'Forgotten leads',
  'Messy spreadsheets',
  'No pipeline visibility',
  'Missed appointments',
  'Repeated admin work',
]

const after = [
  'Centralized CRM',
  'Automatic follow-ups',
  'Organized sales pipeline',
  'Appointment reminders',
  'Ongoing lead nurturing',
  'A clear customer journey',
  'Less manual work, more visibility',
]

export default function BeforeAfter() {
  return (
    <section className="relative bg-ink-900 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:44px_44px] opacity-40 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_50%,black,transparent)]" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionTag tone="dark">The Shift</SectionTag>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            What Changes When You Have a System
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-6 lg:grid-cols-2 lg:gap-0">
          <Reveal className="relative rounded-t-2xl border border-white/10 bg-white/[0.03] p-8 lg:rounded-l-2xl lg:rounded-tr-none lg:border-r-0 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Before UV
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-300">Running on memory</p>
            <ul className="mt-7 space-y-4">
              {before.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] text-slate-400">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-500 ring-1 ring-inset ring-white/10">
                    <XIcon className="h-3 w-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={150}
            className="relative rounded-b-2xl border border-brand-400/30 bg-gradient-to-b from-brand-600/20 to-brand-900/10 p-8 shadow-glow lg:rounded-r-2xl lg:rounded-bl-none lg:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-300">
              With UV
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-white">Running on a system</p>
            <ul className="mt-7 space-y-4">
              {after.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] font-medium text-slate-100">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400 ring-1 ring-inset ring-emerald-400/30">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="pointer-events-none absolute inset-y-8 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
        </div>
      </Container>
    </section>
  )
}
