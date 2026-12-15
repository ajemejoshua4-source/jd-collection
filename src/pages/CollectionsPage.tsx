import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { cn } from '@/utils'
import { PageHeader } from '@/components/common/PageHeader'
import { Reveal } from '@/components/ui/Reveal'

export function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Curated Textures"
        title="Our Collections"
        description="Six signature collections, each defined by a texture, a finish and a feeling."
        crumbs={[{ label: 'Collections' }]}
      />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-20 px-5 py-16 md:gap-28 md:px-8 md:py-24">
        {categories.map((category, index) => {
          const count = products.filter((product) => product.categories.includes(category.slug)).length
          const reversed = index % 2 === 1
          return (
            <Reveal key={category.slug}>
              <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                <Link
                  to={`/shop?category=${category.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={cn('group block aspect-[4/5] overflow-hidden bg-paper md:aspect-[5/6]', reversed && 'md:order-2')}
                >
                  <img src={category.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-105" />
                </Link>
                <div className="flex flex-col items-start gap-5">
                  <p className="eyebrow text-brand">{count} {count === 1 ? 'piece' : 'pieces'}</p>
                  <h2 className="text-4xl leading-tight md:text-6xl">{category.name}</h2>
                  <p className="max-w-md leading-relaxed text-brand-deep/70">{category.description}</p>
                  <Link to={`/shop?category=${category.slug}`} className="btn btn-outline mt-2">
                    Explore Collection <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </>
  )
}
