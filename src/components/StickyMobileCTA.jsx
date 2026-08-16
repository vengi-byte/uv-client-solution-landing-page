import { useEffect, useState } from 'react'
import Button from './ui/Button'
import { ArrowRightIcon } from './ui/Icons'
import { BOOKING_URL } from '../lib/links'

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-card-lg backdrop-blur transition-transform duration-300 lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <Button href={BOOKING_URL} size="md" className="w-full">
        Build My Client System
        <ArrowRightIcon className="h-4 w-4" />
      </Button>
    </div>
  )
}
