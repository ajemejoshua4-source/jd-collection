import { categories } from '@/data/categories'
import { CategoryCard } from '@/components/products/CategoryCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const spans = [
  'aspect-[4/5] md:col-span-2 md:row-span-2 md:aspect-auto',
  'aspect-[4/5] md:aspect-[4/5]',
  'aspect-[4/5] md:aspect-[4/5]',
  'aspect-[4/5] md:aspect-[4/5]',
  'aspect-[4/5] md:aspect-[4/5]',
  'aspect-[4/5] col-span-2 sm:aspect-[16/9] md:col-span-4 md:aspect-[21/7]',
]

export function FeaturedCategories() {
  return (
    <section className="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        eyebrow="Curated For You"
        title="Explore Our Collections"
        description="From undetectable lace to single-donor bundles, every piece is chosen for its quality, movement and natural finish."
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {categories.map((category, index) => (
          <Reveal key={category.slug} delay={(index % 3) * 0.08} className={spans[index]}>
            <CategoryCard category={category} className="size-full min-h-full" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
