import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import {
  DatabaseIcon,
  FormIcon,
  MessageIcon,
  PipelineIcon,
  CalendarIcon,
  RepeatIcon,
  BotIcon,
  WorkflowIcon,
  PlugIcon,
} from './ui/Icons'

const services = [
  {
    Icon: DatabaseIcon,
    title: 'CRM Setup & Optimization',
    desc: 'We build or organize your CRM so every lead, customer, conversation, and opportunity can be tracked clearly in one place.',
    span: 'lg:col-span-4',
    feature: true,
  },
  {
    Icon: FormIcon,
    title: 'Lead Capture System',
    desc: 'Website forms, landing pages, ads, and social channels connected directly into your CRM — no manual copying.',
    span: 'lg:col-span-2',
  },
  {
    Icon: MessageIcon,
    title: 'Automated Lead Follow-Up',
    desc: 'SMS, email, and WhatsApp sequences that reach out automatically so leads never sit untouched.',
    span: 'lg:col-span-2',
  },
  {
    Icon: PipelineIcon,
    title: 'Sales Pipeline',
    desc: 'Visual pipelines that show exactly where every opportunity stands in your sales process.',
    span: 'lg:col-span-2',
  },
  {
    Icon: CalendarIcon,
    title: 'Appointment Booking',
    desc: 'Calendar systems that let leads book directly, with confirmations, reminders, rescheduling, and no-show follow-up.',
    span: 'lg:col-span-2',
  },
  {
    Icon: RepeatIcon,
    title: 'Lead Nurturing',
    desc: 'Long-term nurturing campaigns for prospects who are interested but not ready to buy yet.',
    span: 'lg:col-span-3',
  },
  {
    Icon: BotIcon,
    title: 'AI Agents',
    desc: 'AI integrated where it helps — lead qualification, customer conversations, FAQs, booking, and internal support.',
    span: 'lg:col-span-3',
  },
  {
    Icon: WorkflowIcon,
    title: 'Workflow Automation',
    desc: 'Repetitive actions handled automatically: updating stages, assigning contacts, sending reminders, and more.',
    span: 'lg:col-span-3',
  },
  {
    Icon: PlugIcon,
    title: 'Integrations',
    desc: 'Your business tools connected together so information flows between them instead of requiring manual entry.',
    span: 'lg:col-span-3',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-white py-24 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionTag>Core Services</SectionTag>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
            Everything Needed to Run a Complete Client System
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Each piece works on its own — together, they form one connected system built around
            your business.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.map(({ Icon, title, desc, span, feature }, i) => (
            <Reveal key={title} delay={(i % 3) * 90} className={span}>
              {feature ? (
                <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-ink-900 to-ink-700 p-8 shadow-card-lg">
                  <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:32px_32px] opacity-20 [mask-image:radial-gradient(ellipse_80%_80%_at_0%_0%,black,transparent)]" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-brand-300 ring-1 ring-inset ring-white/15">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-6 font-display text-xl font-bold text-white">{title}</h3>
                      <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-slate-300">
                        {desc}
                      </p>
                    </div>
                    <span className="mt-8 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-200 ring-1 ring-inset ring-white/10">
                      The foundation of every system
                    </span>
                  </div>
                </div>
              ) : (
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-card-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{desc}</p>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
