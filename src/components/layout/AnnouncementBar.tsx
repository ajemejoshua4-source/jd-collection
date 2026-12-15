import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const messages = [
  'Welcome to JD Collection  |  Discover Your Signature Look',
  'Complimentary UK delivery on orders over £150',
  '100% virgin human hair  |  14-day hassle-free returns',
]

export function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setIndex((value) => (value + 1) % messages.length), 4500)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="relative flex h-9 items-center justify-center overflow-hidden bg-brand-deep px-4 text-ivory">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="truncate whitespace-pre text-center text-[11px] uppercase tracking-[0.22em]"
        >
          {messages[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
