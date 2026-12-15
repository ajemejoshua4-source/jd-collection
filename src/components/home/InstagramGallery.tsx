import { InstagramIcon as Instagram } from '@/components/common/SocialIcons'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const posts = [
  { src: '/images/p-honey-body-wave.png', alt: 'Honey blonde body wave wig styled loose' },
  { src: '/images/cat-curly.png', alt: 'Defined natural curls in warm light' },
  { src: '/images/p-bob-wig.png', alt: 'Sleek bob wig with a blunt cut' },
  { src: '/images/about.png', alt: 'Hair stylist preparing a lace front unit' },
  { src: '/images/p-water-wave.png', alt: 'Long water wave hair close up' },
  { src: '/images/cat-straight.png', alt: 'Glossy straight hair over the shoulder' },
]

export function InstagramGallery() {
  return (
    <section className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        eyebrow="@jdcollection"
        title="Follow The Beauty"
        description="Tag us in your install for a chance to be featured."
      />
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-6">
        {posts.map((post, index) => (
          <li key={post.src}>
            <Reveal delay={index * 0.05}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden bg-paper"
              >
                <img src={post.src} alt={post.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105" />
                <span className="absolute inset-0 flex items-center justify-center bg-brand-deep/0 text-ivory opacity-0 transition-all duration-300 group-hover:bg-brand-deep/45 group-hover:opacity-100 group-focus-visible:bg-brand-deep/45 group-focus-visible:opacity-100">
                  <Instagram size={24} aria-hidden="true" />
                  <span className="sr-only">View on Instagram</span>
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noreferrer"
        className="btn btn-outline self-center"
      >
        <Instagram size={16} aria-hidden="true" /> Follow on Instagram
      </a>
    </section>
  )
}
