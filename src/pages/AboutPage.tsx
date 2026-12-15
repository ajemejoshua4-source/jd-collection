import { Link } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { WhyChoose } from '@/components/home/WhyChoose'
import { Reveal } from '@/components/ui/Reveal'

const values = [
  { title: 'Sourced With Care', text: 'We work with a small network of trusted suppliers who share our standards for ethical collection and fair pay.' },
  { title: 'Inspected By Hand', text: 'Every bundle and unit is checked for cuticle alignment, density and lace quality before it reaches you.' },
  { title: 'Made To Last', text: 'Our hair is selected to be coloured, styled and worn for a year or more, not a single season.' },
]

export function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our Story" title="About JD Collection" crumbs={[{ label: 'About Us' }]} />

      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
        <Reveal className="aspect-[4/5] overflow-hidden bg-paper">
          <img src="/images/about.png" alt="JD Collection stylist preparing a lace front unit in the studio" className="size-full object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6">
          <p className="eyebrow text-brand">Founded on a simple belief</p>
          <h2 className="text-balance text-4xl leading-tight md:text-5xl">
            Every woman deserves hair that feels like <em className="italic text-brand">her own.</em>
          </h2>
          <p className="leading-relaxed text-brand-deep/75">
            JD Collection began with a frustration shared by so many: beautiful hair that looked nothing like the photos,
            lace that never quite melted and textures that lost their life after a few washes.
          </p>
          <p className="leading-relaxed text-brand-deep/75">
            So we set out to do it properly. We curate a focused range of virgin hair, inspect every piece by hand and
            pair it with honest advice, so the hair you receive is the hair you fell in love with.
          </p>
          <Link to="/collections" className="btn btn-primary self-start">
            Discover The Collections
          </Link>
        </Reveal>
      </section>

      <section className="bg-brand text-ivory">
        <ul className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-3 md:px-8 md:py-24">
          {values.map((value, index) => (
            <li key={value.title}>
              <Reveal delay={index * 0.1} className="flex flex-col gap-4 border-t border-gold/50 pt-6">
                <h3 className="text-3xl">{value.title}</h3>
                <p className="leading-relaxed text-ivory/75">{value.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <WhyChoose />
    </>
  )
}
