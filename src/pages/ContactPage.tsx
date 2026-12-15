import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/common/PageHeader'

const faqs = [
  { q: 'How long does delivery take?', a: 'Standard UK delivery takes 2–4 working days. Orders over £150 ship free.' },
  { q: 'Can I colour the hair?', a: 'Yes. Our virgin hair can be lifted and toned. We recommend a professional colourist for best results.' },
  { q: 'What is your returns policy?', a: 'Unworn pieces with the lace uncut and packaging intact can be returned within 14 days.' },
]

const inputClass =
  'h-12 w-full border border-brand-deep/20 bg-paper px-4 text-sm placeholder:text-brand-deep/40 focus:border-brand focus:outline-none'

export function ContactPage() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageHeader
        eyebrow="We're Here To Help"
        title="Contact Us"
        description="Questions about textures, sizing or your order? Our hair specialists would love to help."
        crumbs={[{ label: 'Contact' }]}
      />
      <section className="mx-auto grid max-w-[1440px] gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <ul className="flex flex-col gap-6">
            {[
              { icon: Mail, label: 'Email', value: 'hello@jdcollection.example' },
              { icon: Phone, label: 'Phone', value: '+44 (0)20 0000 0000' },
              { icon: MapPin, label: 'Studio', value: 'London, United Kingdom' },
              { icon: Clock, label: 'Hours', value: 'Mon – Sat, 9am – 6pm' },
            ].map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-brand">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-brand-deep/55">{label}</span>
                  <span>{value}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <h2 className="mb-2 text-3xl">Frequently Asked</h2>
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-brand-deep/10 py-4">
                <summary className="cursor-pointer list-none font-medium marker:hidden">{faq.q}</summary>
                <p className="pt-3 text-sm leading-relaxed text-brand-deep/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="bg-paper p-6 md:p-12 lg:col-span-7">
          {sent ? (
            <div role="status" className="flex flex-col items-start gap-4 py-10">
              <h2 className="text-4xl">Thank you.</h2>
              <p className="leading-relaxed text-brand-deep/70">
                Your message has been noted. This is a preview, so messages are not delivered yet.
              </p>
              <button type="button" className="btn btn-outline mt-2" onClick={() => setSent(false)}>
                Send another
              </button>
            </div>
          ) : (
            <form
              className="flex flex-col gap-5"
              onSubmit={(event) => {
                event.preventDefault()
                setSent(true)
              }}
            >
              <h2 className="text-3xl md:text-4xl">Send a message</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                  Name
                  <input required name="name" autoComplete="name" className={inputClass} />
                </label>
                <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                  Email
                  <input required type="email" name="email" autoComplete="email" className={inputClass} />
                </label>
              </div>
              <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                Subject
                <select name="subject" className={inputClass}>
                  <option>Product advice</option>
                  <option>Order enquiry</option>
                  <option>Returns</option>
                  <option>Wholesale</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                Message
                <textarea
                  required
                  name="message"
                  rows={6}
                  className="w-full border border-brand-deep/20 bg-paper p-4 text-sm font-normal normal-case tracking-normal focus:border-brand focus:outline-none"
                />
              </label>
              <button type="submit" className="btn btn-primary self-start">
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
