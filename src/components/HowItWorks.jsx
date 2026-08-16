import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import { SearchIcon, CompassIcon, HammerIcon, TuneIcon } from './ui/Icons'

const stages = [
  {
    n: '01',
    Icon: SearchIcon,
    title: 'Audit',
    desc: 'We review your current customer journey, tools, lead sources, and follow-up process to see exactly where opportunities are being lost.',
  },
  {
    n: '02',
    Icon: CompassIcon,
    title: 'Design',
    desc: 'We map the ideal workflow for your business — from the moment a new lead arrives to the moment they become a customer.',
  },
  {
    n: '03',
    Icon: HammerIcon,
    title: 'Build',
    desc: 'We create the CRM, pipeline, automations, booking systems, communication flows, and integrations that bring the design to life.',
  },
  {
    n: '04',
    Icon: TuneIcon,
    title: 'Optimize',
    desc: 'We test the system, identify bottlenecks, and keep improving the workflow as your business and lead volume grow.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-white py-24 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionTag>How UV Works</SectionTag>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
            A Clear Path From Chaos to a Working System
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            No guesswork. Every engagement follows the same proven process, adapted to how your
            business actually operates.
          </p>
        </Reveal>

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent lg:block" />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {stages.map(({ n, Icon, title, desc }, i) => (
              <Reveal key={n} delay={i * 120}>
                <div className="relative flex flex-col items-start">
                  <div className="relative z-10 flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                    <Icon className="h-7 w-7" />
                    <span className="absolute -right-2.5 -top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[11px] font-bold text-brand-600 shadow-card ring-1 ring-slate-100">
                      {n}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-ink-900">{title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
