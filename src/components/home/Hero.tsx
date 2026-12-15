import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  })

  return (
    <section className="relative isolate overflow-hidden bg-brand-deep text-ivory">
      <motion.img
        src="/images/hero.png"
        alt="Model with long, glossy body wave hair in soft natural light"
        className="absolute inset-0 -z-10 size-full object-cover object-[70%_center] md:object-center"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease }}
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-deep/85 via-brand-deep/35 to-brand-deep/5 md:bg-gradient-to-r md:from-brand-deep/80 md:via-brand-deep/35 md:to-transparent" />

      <div className="mx-auto flex min-h-[calc(100dvh-6.25rem)] max-w-[1440px] flex-col justify-end px-5 pb-14 pt-32 md:min-h-[720px] md:justify-center md:px-8 md:py-24 lg:min-h-[calc(100dvh-7.25rem)]">
        <div className="flex max-w-xl flex-col gap-6 md:gap-8">
          <motion.p {...rise(0.2)} className="eyebrow text-gold">
            The Signature Collection
          </motion.p>
          <motion.h1 {...rise(0.35)} className="text-balance text-5xl leading-[0.98] sm:text-6xl lg:text-[5.5rem]">
            Beauty Begins With The <em className="font-normal italic text-gold">Perfect</em> Hair.
          </motion.h1>
          <motion.p {...rise(0.5)} className="max-w-md text-pretty leading-relaxed text-ivory/85 md:text-lg">
            Discover premium hair collections designed to celebrate your confidence, elegance and individuality.
          </motion.p>
          <motion.div {...rise(0.65)} className="flex flex-col gap-3 sm:flex-row">
            <Link to="/collections" className="btn btn-light">
              Shop Collection
            </Link>
            <Link
              to="/shop?sort=featured&best=1"
              className="btn border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory/10"
            >
              Explore Best Sellers
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
