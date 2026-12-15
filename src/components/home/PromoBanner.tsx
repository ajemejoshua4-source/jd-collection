import { Link } from 'react-router'
import { Reveal } from '@/components/ui/Reveal'

export function PromoBanner() {
  return (
    <section className="bg-brand text-ivory">
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[680px]">
          <img
            src="/images/promo.png"
            alt="Model with sleek straight hair photographed in profile"
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-8 px-6 py-16 md:px-14 lg:px-24">
          <Reveal className="flex flex-col gap-6">
            <p className="eyebrow text-gold">The Signature Edit</p>
            <h2 className="text-balance text-4xl leading-[1.02] md:text-5xl lg:text-6xl">
              Your Hair. Your Confidence. <em className="font-normal italic text-gold">Your Signature.</em>
            </h2>
            <p className="max-w-md leading-relaxed text-ivory/80">
              Hand-selected virgin hair with a natural lustre that lasts. Pre-plucked hairlines, bleached knots and
              lace that disappears, so you can step out feeling unmistakably you.
            </p>
            <dl className="grid max-w-md grid-cols-3 gap-4 border-y border-ivory/15 py-6">
              <div className="flex flex-col gap-1">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">Hair</dt>
                <dd className="font-serif text-xl">100% Virgin</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">Lace</dt>
                <dd className="font-serif text-xl">HD Swiss</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">Lifespan</dt>
                <dd className="font-serif text-xl">12+ Months</dd>
              </div>
            </dl>
            <Link to="/shop" className="btn btn-light self-start">
              Shop Now
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
