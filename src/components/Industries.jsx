import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import {
  HomeIcon,
  DumbbellIcon,
  KeyIcon,
  StoreIcon,
  BriefcaseIcon,
  CompassTargetIcon,
  SparkIcon,
  WrenchIcon,
  ShieldIcon,
} from './ui/Icons'

const industries = [
  { Icon: HomeIcon, name: 'Real Estate' },
  { Icon: DumbbellIcon, name: 'Gyms & Fitness' },
  { Icon: KeyIcon, name: 'Airbnb / Hospitality' },
  { Icon: StoreIcon, name: 'Local Services' },
  { Icon: BriefcaseIcon, name: 'Agencies' },
  { Icon: CompassTargetIcon, name: 'Consultants' },
  { Icon: SparkIcon, name: 'Coaches' },
  { Icon: WrenchIcon, name: 'Home Services' },
  { Icon: ShieldIcon, name: 'Professional Services' },
]

function Pill({ Icon, name }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 transition-colors hover:border-brand-400/30 hover:bg-white/[0.08]">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-brand-300">
        <Icon className="h-4 w-4" />
      </span>
      <span className="whitespace-nowrap text-sm font-semibold text-white">{name}</span>
    </div>
  )
}

export default function Industries() {
  return (
    <section id="industries" className="relative overflow-hidden bg-ink-900 py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:44px_44px] opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-xl text-center">
          <SectionTag tone="dark">Who We Work With</SectionTag>
          <h2 className="mt-5 text-balance font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Built for Any Business That Runs on Leads and Appointments
          </h2>
        </Reveal>
      </Container>

      <div className="relative mt-12 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...industries, ...industries].map((item, i) => (
            <Pill key={`${item.name}-${i}`} {...item} />
          ))}
        </div>
      </div>

      <Container className="relative">
        <Reveal delay={100} className="mx-auto mt-10 max-w-lg text-center">
          <p className="text-[15px] leading-relaxed text-slate-400">
            Not on the list? Every system is customized around your business, whatever the
            industry.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
