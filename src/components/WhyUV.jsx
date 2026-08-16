import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import { LayersIcon, SparkIcon, CompassTargetIcon, UsersIcon, GrowIcon } from './ui/Icons'

const points = [
  {
    Icon: LayersIcon,
    title: 'Built Around Your Business',
    desc: "We don't force businesses into a generic template. Your system reflects how you actually sell.",
  },
  {
    Icon: SparkIcon,
    title: 'Automation With Purpose',
    desc: 'We automate a process only when it genuinely improves the customer experience or saves real time.',
  },
  {
    Icon: CompassTargetIcon,
    title: 'Customer Journey Focused',
    desc: 'Every workflow is designed around moving a lead toward the next meaningful action — not just activity.',
  },
  {
    Icon: UsersIcon,
    title: 'Simple for Your Team',
    desc: 'Complex systems should feel simple to use. Your team should never need a manual to follow up on a lead.',
  },
  {
    Icon: GrowIcon,
    title: 'Built to Grow',
    desc: 'The system expands as you gain more leads, team members, services, or locations — without a rebuild.',
  },
]

export default function WhyUV() {
  return (
    <section className="relative bg-white py-24 sm:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-32">
              <SectionTag>Why UV</SectionTag>
              <h2 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl lg:text-[3.1rem]">
                Technology Is the Tool.
                <br />
                The System Is the Product.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
                Anyone can install software. UV is built around understanding how your business
                actually turns leads into customers — then building the system to match.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-100 border-t border-slate-100">
              {points.map(({ Icon, title, desc }, i) => (
                <Reveal key={title} delay={i * 90}>
                  <div className="group flex items-start gap-6 py-7 transition-colors">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink-900">{title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
