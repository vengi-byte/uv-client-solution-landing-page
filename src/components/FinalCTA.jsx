import Container from './ui/Container'
import Reveal from './ui/Reveal'
import Button from './ui/Button'
import { ArrowRightIcon } from './ui/Icons'
import { BOOKING_URL } from '../lib/links'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-28 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/25 blur-[130px]" />

      <Container className="relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Your Leads Shouldn't Depend on You Remembering to Follow Up.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-slate-300">
            Build a client system that captures opportunities, follows up consistently, and gives
            you a clear view of your business.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href={BOOKING_URL} size="lg">
              Build My Client System
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
