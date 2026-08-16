import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import {
  MegaphoneIcon,
  LayersIcon,
  FormIcon,
  DatabaseIcon,
  MessageIcon,
  BotIcon,
  CalendarIcon,
  BellIcon,
  PipelineIcon,
  RepeatIcon,
  UsersIcon,
} from './ui/Icons'

const journey = [
  { Icon: MegaphoneIcon, title: 'Facebook Ad', desc: 'A prospect sees an ad for your business.' },
  { Icon: LayersIcon, title: 'Landing Page', desc: 'They click through to learn more.' },
  { Icon: FormIcon, title: 'Lead Form', desc: 'They fill out a short form to get in touch.' },
  { Icon: DatabaseIcon, title: 'CRM Contact Created', desc: 'The lead is captured instantly — no manual entry.' },
  { Icon: MessageIcon, title: 'Instant SMS + Email', desc: 'They get a reply in minutes, not days.' },
  { Icon: BotIcon, title: 'AI / Qualification', desc: 'Basic questions are answered and the lead is qualified.' },
  { Icon: CalendarIcon, title: 'Appointment Booking', desc: 'A qualified lead books directly onto your calendar.' },
  { Icon: BellIcon, title: 'Reminder Sequence', desc: 'Automatic reminders reduce no-shows.' },
  { Icon: PipelineIcon, title: 'Sales Pipeline', desc: 'The opportunity moves through clear, visible stages.' },
  { Icon: RepeatIcon, title: 'Follow-Up', desc: 'Consistent follow-up keeps the conversation alive.' },
  { Icon: UsersIcon, title: 'Customer', desc: 'The lead becomes a paying, tracked customer.' },
]

export default function ExampleJourney() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionTag>See It In Action</SectionTag>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
            One Lead's Complete Journey
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            This is a real example of how a single inquiry moves from first click to paying
            customer — automatically, with nothing falling through the cracks.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-20 max-w-3xl">
          <div
            className="absolute left-9 top-2 bottom-2 w-px bg-gradient-to-b from-brand-300 via-brand-400 to-sky-accent sm:left-10"
            aria-hidden="true"
          />

          <div className="space-y-3">
            {journey.map(({ Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="group relative flex items-start gap-5 rounded-2xl px-3 py-3 transition-colors hover:bg-white sm:gap-6">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-brand-600 shadow-card ring-1 ring-slate-100 transition-all group-hover:scale-105 group-hover:shadow-glow group-hover:ring-brand-200 sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex flex-1 flex-col gap-0.5 pt-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-base font-bold text-ink-900 sm:text-lg">
                        {title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-500 sm:max-w-sm sm:text-right">
                      {desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={journey.length * 70}>
              <div className="relative mt-2 flex items-center gap-5 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 px-5 py-5 shadow-glow sm:gap-6 sm:px-7">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-inset ring-white/25 sm:h-14 sm:w-14">
                  <RepeatIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    Review / Retention
                  </h3>
                  <p className="text-sm text-brand-100">
                    Automated review requests and check-ins keep customers coming back.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={200} className="mx-auto mt-14 max-w-xl text-center">
          <p className="text-[15px] leading-relaxed text-slate-500">
            Every business is different. UV customizes this exact flow based on how your leads
            actually come in and how your sales process actually works.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
