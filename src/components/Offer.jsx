import Container from './ui/Container'
import Reveal from './ui/Reveal'
import Button from './ui/Button'
import { CheckIcon } from './ui/Icons'
import { BOOKING_URL } from '../lib/links'

const included = [
  'A review of how leads currently reach you',
  'Where follow-up is breaking down today',
  'A clear recommendation for your ideal system',
  'No pressure, no generic sales pitch',
]

export default function Offer() {
  return (
    <section id="contact" className="relative bg-slate-50 py-24 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-14 shadow-card-lg sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:40px_40px] opacity-30 [mask-image:radial-gradient(ellipse_60%_80%_at_20%_20%,black,transparent)]" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/30 blur-[110px]" />

            <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <h2 className="text-balance font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                  Let's Find Out Where Your Business Is Losing Opportunities.
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
                  We'll review your current lead and customer process, identify the gaps, and
                  recommend a better system for your business — free of charge.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <Button href={BOOKING_URL} size="lg">
                    Request a Free System Audit
                  </Button>
                  <Button href={BOOKING_URL} variant="ghost" size="lg">
                    Book a Strategy Call
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-300">
                  What's included
                </p>
                <ul className="mt-5 space-y-4">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-slate-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400 ring-1 ring-inset ring-emerald-400/30">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
