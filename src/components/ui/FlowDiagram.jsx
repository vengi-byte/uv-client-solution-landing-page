import { FormIcon, MessageIcon, CalendarIcon, PipelineIcon, UsersIcon } from './Icons'

const steps = [
  { label: 'Lead', sub: 'Comes in', Icon: FormIcon },
  { label: 'Follow-Up', sub: 'Automatic', Icon: MessageIcon, highlight: true },
  { label: 'Appointment', sub: 'Booked', Icon: CalendarIcon },
  { label: 'Pipeline', sub: 'Tracked', Icon: PipelineIcon },
  { label: 'Customer', sub: 'Won', Icon: UsersIcon },
]

function Node({ label, sub, Icon, highlight, i }) {
  return (
    <div className="relative z-10 flex flex-col items-center gap-3 text-center">
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-glow ring-1 ring-inset ring-white/10 sm:h-16 sm:w-16 ${
          highlight
            ? 'animate-scale-glow bg-gradient-to-br from-sky-accent to-brand-500'
            : 'bg-gradient-to-br from-brand-500 to-brand-700'
        }`}
        style={{ animationDelay: `${i * 300}ms` }}
      >
        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
      <div>
        <p className="text-[13px] font-bold leading-tight text-white sm:text-sm">{label}</p>
        <p className="text-[11px] font-medium text-slate-400">{sub}</p>
      </div>
    </div>
  )
}

export default function FlowDiagram() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60 p-6 shadow-card-lg backdrop-blur sm:p-7">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="text-xs font-medium text-slate-400">One Connected System</span>
      </div>

      {/* Desktop: horizontal connected flow */}
      <div className="relative hidden sm:block">
        <div className="pointer-events-none absolute left-[10%] right-[10%] top-8 h-px overflow-hidden bg-white/10">
          <span className="absolute inset-y-0 w-1/5 animate-travel-x bg-gradient-to-r from-transparent via-sky-accent to-transparent" />
        </div>
        <div className="grid grid-cols-5">
          {steps.map((s, i) => (
            <Node key={s.label} {...s} i={i} />
          ))}
        </div>
      </div>

      {/* Mobile: vertical connected flow */}
      <div className="relative flex flex-col gap-7 sm:hidden">
        <div className="pointer-events-none absolute bottom-[10%] left-7 top-[10%] w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 h-1/5 animate-travel-y bg-gradient-to-b from-transparent via-sky-accent to-transparent" />
        </div>
        {steps.map((s, i) => (
          <div key={s.label} className="relative z-10 flex items-center gap-4">
            <span
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-glow ring-1 ring-inset ring-white/10 ${
                s.highlight
                  ? 'animate-scale-glow bg-gradient-to-br from-sky-accent to-brand-500'
                  : 'bg-gradient-to-br from-brand-500 to-brand-700'
              }`}
              style={{ animationDelay: `${i * 300}ms` }}
            >
              <s.Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-white">{s.label}</p>
              <p className="text-[11px] font-medium text-slate-400">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between rounded-xl bg-emerald-400/10 px-4 py-3 ring-1 ring-inset ring-emerald-400/20">
        <span className="text-xs font-semibold text-emerald-300">Every lead followed up automatically</span>
        <span className="flex h-2 w-2 animate-pulse-soft rounded-full bg-emerald-400" />
      </div>
    </div>
  )
}
