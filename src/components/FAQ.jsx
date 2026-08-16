import { useState } from 'react'
import Container from './ui/Container'
import Reveal from './ui/Reveal'
import SectionTag from './ui/SectionTag'
import { ChevronDownIcon } from './ui/Icons'

const faqs = [
  {
    q: 'What type of businesses do you work with?',
    a: 'UV can work with most service-based businesses that generate leads, appointments, inquiries, or sales opportunities — from local services and real estate to gyms, agencies, and consultants.',
  },
  {
    q: 'Do I need a CRM already?',
    a: 'No. We can build a new system from scratch, or organize and optimize the CRM you already have so it actually gets used.',
  },
  {
    q: 'Do you only use GoHighLevel?',
    a: 'No. UV focuses on your business process first. We recommend or integrate whichever tools make sense for how your business actually operates.',
  },
  {
    q: 'Can you automate our follow-ups?',
    a: 'Yes. Follow-ups can be built using SMS, email, WhatsApp, tasks, and notifications, depending on how your leads prefer to communicate.',
  },
  {
    q: 'Can the system handle appointments?',
    a: 'Yes. Booking, confirmations, reminders, rescheduling, and no-show follow-up can all be built into your system.',
  },
  {
    q: 'Can you integrate AI?',
    a: 'Yes, where it provides real value — including lead qualification, FAQ handling, appointment assistance, and internal workflows.',
  },
  {
    q: 'Is every system customized?',
    a: "Yes. Your system is built to reflect your actual customer journey and business process — not a one-size-fits-all template.",
  },
]

function FAQItem({ q, a, isOpen, onClick }) {
  return (
    <div className="border-b border-slate-200 py-2">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between gap-4 rounded py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500"
        aria-expanded={isOpen}
      >
        <span className="font-display text-base font-bold text-ink-900 sm:text-lg">{q}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180 bg-brand-600 text-white' : ''
          }`}
        >
          <ChevronDownIcon className="h-4 w-4" />
        </span>
      </button>
      <div
        className="grid overflow-hidden transition-all duration-300 ease-in-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <p className="pb-5 pr-10 text-[15px] leading-relaxed text-slate-600">{a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="relative bg-white py-24 sm:py-28">
      <Container className="max-w-3xl">
        <Reveal className="text-center">
          <SectionTag>FAQ</SectionTag>
          <h2 className="mt-5 text-balance font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
            Common Questions
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-14">
          {faqs.map((item, i) => (
            <FAQItem
              key={item.q}
              {...item}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </Container>
    </section>
  )
}
