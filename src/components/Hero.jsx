import Container from './ui/Container'
import Button from './ui/Button'
import FlowDiagram from './ui/FlowDiagram'
import { ArrowRightIcon, CheckIcon, ChevronDownIcon } from './ui/Icons'
import { BOOKING_URL } from '../lib/links'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-900 pb-24 pt-32 sm:pb-28 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-sky-accent/10 blur-[100px]" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Client Systems for Real Businesses
            </div>

            <h1 className="text-balance font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
              Stop Losing Leads.
              <br />
              Build a System That{' '}
              <span className="bg-gradient-to-r from-brand-300 via-brand-200 to-sky-accent bg-clip-text text-transparent">
                Follows Up for You.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-balance text-lg leading-relaxed text-slate-300">
              UV builds the CRM, automation, appointment, and pipeline system — powered by AI
              where it helps — so more leads turn into paying customers, automatically.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative">
                <span className="absolute inset-0 -z-10 animate-pulse-soft rounded-xl bg-brand-500/50 blur-xl" />
                <Button href={BOOKING_URL} size="lg">
                  Build My Client System
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
              <Button href="#how-it-works" variant="ghost" size="lg">
                See How It Works
              </Button>
            </div>

            <p className="mt-4 text-sm text-slate-400">
              Start with a free System Audit — no cost, no obligation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-7">
              {['No long-term contracts', 'Built around your process', 'Works with tools you already use'].map(
                (t) => (
                  <div key={t} className="flex items-center gap-2 text-sm text-slate-400">
                    <CheckIcon className="h-4 w-4 text-emerald-400" />
                    {t}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="relative">
            <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <span className="h-px w-6 bg-brand-400/60" />
              The UV System
            </p>
            <div className="animate-float">
              <FlowDiagram />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-card-lg backdrop-blur sm:block">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Avg. response time
              </p>
              <p className="font-display text-xl font-bold text-white">
                Under 2 minutes
              </p>
            </div>
          </div>
        </div>

        <a
          href="#how-it-works"
          aria-label="Scroll to how it works"
          className="mx-auto mt-20 hidden w-fit animate-bounce items-center justify-center text-slate-500 transition-colors hover:text-slate-300 sm:flex"
        >
          <ChevronDownIcon className="h-6 w-6" />
        </a>
      </Container>
    </section>
  )
}
