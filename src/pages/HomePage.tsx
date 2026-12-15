import { bestSellers, newArrivals } from '@/data/products'
import { FeaturedCategories } from '@/components/home/FeaturedCategories'
import { Hero } from '@/components/home/Hero'
import { InstagramGallery } from '@/components/home/InstagramGallery'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { ProductShowcase } from '@/components/home/ProductShowcase'
import { PromoBanner } from '@/components/home/PromoBanner'
import { Testimonials } from '@/components/home/Testimonials'
import { WhyChoose } from '@/components/home/WhyChoose'

export function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ProductShowcase eyebrow="Most Loved" title="Our Best Sellers" products={bestSellers.slice(0, 8)} viewAllHref="/shop?best=1" />
      <PromoBanner />
      <ProductShowcase eyebrow="New Season" title="Just Landed" products={newArrivals.slice(0, 4)} viewAllHref="/shop?sort=newest" />
      <WhyChoose />
      <Testimonials />
      <InstagramGallery />
      <NewsletterSection />
    </>
  )
}
