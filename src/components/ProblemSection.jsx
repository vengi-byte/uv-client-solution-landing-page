import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import { InboxIcon, ForgottenIcon, ClockAlertIcon, BellIcon, HandoffIcon } from './ui/Icons'

const problems = [
  {
    Icon: InboxIcon,
    text: 'Someone submitted your form...',
    outcome: 'but nobody followed up.',
    tilt: 'lg:rotate-[-1.5deg] lg:translate-y-0',
  },
  {
    Icon: HandoffIcon,
    text: 'A prospect messaged your page...',
    outcome: 'but the message was forgotten.',
    tilt: 'lg:rotate-1 lg:translate-y-8',
  },
  {
    Icon: ForgottenIcon,
    text: 'A lead said "maybe next month"...',
    outcome: 'and nobody contacted them again.',
    tilt: 'lg:rotate-[-1deg] lg:-translate-y-3',
  },
  {
    Icon: ClockAlertIcon,
    text: 'An appointment was booked...',
    outcome: 'but no reminder was sent.',
    tilt: 'lg:rotate-1 lg:translate-y-6',
  },
  {
    Icon: BellIcon,
    text: 'A team member followed up...',
    outcome: 'but nobody else knew.',
    tilt: 'lg:rotate-[-1.5deg] lg:translate-y-1',
  },
]

export default function ProblemSection() {
  return (
    <section className="relative bg-slate-50 py-24 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTag>The Real Problem</SectionTag>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
            Your Business May Not Have a Lead Problem.
            <br className="hidden sm:block" /> It May Have a System Problem.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Many businesses spend money generating leads — then lose them because there's no
            follow-up system behind the scenes.
          </p>
        </Reveal>

        <div className="relative mt-20">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 border-t-2 border-dashed border-rose-200/70 lg:block" />

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-4">
            {problems.map(({ Icon, text, outcome, tilt }, i) => (
              <Reveal key={text} delay={i * 90} className="lg:flex-1">
                <div
                  className={`group relative flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:border-rose-200 hover:shadow-card-lg lg:aspect-[4/5] ${tilt}`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500 ring-1 ring-inset ring-rose-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-6">
                    <p className="text-[15px] font-medium leading-snug text-slate-700">{text}</p>
                    <p className="mt-1.5 text-[15px] font-semibold leading-snug text-rose-700">
                      {outcome}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120} className="mx-auto mt-16 max-w-xl text-center">
          <p className="text-balance font-display text-2xl font-bold leading-snug text-ink-900">
            It's not a caring problem.
            <span className="text-brand-600"> It's a system problem — that's what UV builds.</span>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
