import { Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon as Facebook, InstagramIcon as Instagram, YoutubeIcon as Youtube } from '@/components/common/SocialIcons'
import { Link } from 'react-router'
import { categories } from '@/data/categories'
import { NewsletterForm } from '@/components/common/NewsletterForm'
import { Wordmark } from '@/components/common/Wordmark'

const serviceLinks = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Shipping & Delivery', to: '/contact' },
  { label: 'Returns & Exchanges', to: '/contact' },
  { label: 'Hair Care Guide', to: '/about' },
  { label: 'My Wishlist', to: '/wishlist' },
]

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.6 2.6 0 0 1 3.4-2.47V9.68a5.7 5.7 0 0 0-.81-.06A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.68-5.69V9.01a7.35 7.35 0 0 0 4.29 1.37V7.3a4.28 4.28 0 0 1-3.23-1.48Z" />
    </svg>
  )
}

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', icon: <Instagram size={18} aria-hidden="true" /> },
  { label: 'TikTok', href: 'https://tiktok.com', icon: <TikTokIcon /> },
  { label: 'Facebook', href: 'https://facebook.com', icon: <Facebook size={18} aria-hidden="true" /> },
  { label: 'YouTube', href: 'https://youtube.com', icon: <Youtube size={18} aria-hidden="true" /> },
]

export function Footer() {
  return (
    <footer className="bg-brand-deep text-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col items-start gap-6 lg:col-span-4">
          <Wordmark tone="light" className="items-start" />
          <p className="max-w-sm text-sm leading-relaxed text-ivory/70">
            JD Collection curates premium virgin human hair for women who want to feel effortlessly beautiful.
            Ethically sourced, expertly crafted and made to last.
          </p>
          <ul className="flex gap-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`JD Collection on ${social.label}`}
                  className="flex size-10 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold"
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Shop" className="flex flex-col gap-5 lg:col-span-2">
          <h2 className="eyebrow font-sans text-gold">Shop</h2>
          <ul className="flex flex-col gap-3 text-sm text-ivory/75">
            <li>
              <Link to="/shop" className="hover:text-ivory">
                Shop All
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link to={`/shop?category=${category.slug}`} className="hover:text-ivory">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Customer service" className="flex flex-col gap-5 lg:col-span-2">
          <h2 className="eyebrow font-sans text-gold">Customer Care</h2>
          <ul className="flex flex-col gap-3 text-sm text-ivory/75">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-8 md:col-span-2 lg:col-span-4">
          <div className="flex flex-col gap-5">
            <h2 className="eyebrow font-sans text-gold">Contact</h2>
            <ul className="flex flex-col gap-3 text-sm text-ivory/75">
              <li className="flex items-center gap-3">
                <Mail size={16} aria-hidden="true" className="shrink-0 text-gold" /> hello@jdcollection.example
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} aria-hidden="true" className="shrink-0 text-gold" /> +44 (0)20 0000 0000
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} aria-hidden="true" className="shrink-0 text-gold" /> London, United Kingdom
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="eyebrow font-sans text-gold">The Inner Circle</h2>
            <p className="text-sm text-ivory/70">Early access to new releases and members-only offers.</p>
            <NewsletterForm tone="light" compact />
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 text-xs text-ivory/55 md:flex-row md:items-center md:justify-between md:px-8">
          <p>&copy; {new Date().getFullYear()} JD Collection. All rights reserved.</p>
          <p className="font-serif text-sm italic text-ivory/70">Luxury Hair. Timeless Beauty.</p>
        </div>
      </div>
    </footer>
  )
}
