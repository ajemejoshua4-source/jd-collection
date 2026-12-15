import { Crown, Gem, HeartHandshake, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const benefits = [
  {
    icon: Gem,
    title: 'Premium Hair Quality',
    text: '100% virgin human hair from single donors, with cuticles intact for softness and minimal tangling.',
  },
  {
    icon: Sparkles,
    title: 'Natural & Beautiful Textures',
    text: 'From glass-straight to tight coils, each texture is chosen to move and blend like your own.',
  },
  {
    icon: HeartHandshake,
    title: 'Exceptional Customer Experience',
    text: 'Personal styling advice, tracked delivery and a 14-day return window on unworn pieces.',
  },
  {
    icon: Crown,
    title: 'Timeless Beauty & Confidence',
    text: 'Pieces made to be worn, styled and loved for a year or more with the right care.',
  },
]

export function WhyChoose() {
  return (
    <section className="border-y border-brand-deep/10 bg-paper">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="The JD Difference" title="Why Choose JD Collection?" />
        <ul className="grid gap-px bg-brand-deep/10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="bg-paper">
              <Reveal delay={index * 0.08} className="flex h-full flex-col items-center gap-5 px-6 py-10 text-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-gold/60 text-brand">
                  <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3 className="text-balance text-2xl leading-tight">{title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-brand-deep/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
