import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '@/data/testimonials'
import { cn } from '@/utils'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stars } from '@/components/ui/Stars'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const active = testimonials[index]
  const go = (step: number) => setIndex((value) => (value + step + testimonials.length) % testimonials.length)

  return (
    <section className="bg-brand-deep text-ivory">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="Real Reviews" title="Love From Our Customers" tone="dark" />

        <figure className="flex min-h-72 w-full flex-col items-center gap-8 text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-8"
            >
              <Stars rating={active.rating} size={18} />
              <blockquote className="text-balance font-serif text-2xl italic leading-snug md:text-4xl">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
              <figcaption className="flex flex-col items-center gap-1">
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">{active.name}</span>
                <span className="text-sm text-ivory/60">
                  {active.location} &middot; {active.product}
                </span>
              </figcaption>
            </motion.div>
          </AnimatePresence>
        </figure>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="flex size-11 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((testimonial, dotIndex) => (
              <button
                key={testimonial.id}
                type="button"
                onClick={() => setIndex(dotIndex)}
                aria-label={`Show review ${dotIndex + 1}`}
                aria-current={dotIndex === index}
                className="flex h-6 items-center"
              >
                <span className={cn('block h-px transition-all duration-500', dotIndex === index ? 'w-10 bg-gold' : 'w-5 bg-ivory/30')} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            className="flex size-11 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-ivory/45">Sample reviews shown for preview purposes.</p>
      </div>
    </section>
  )
}
