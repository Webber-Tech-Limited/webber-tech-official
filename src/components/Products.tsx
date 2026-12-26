import { ArrowUpRight } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Products() {
  return (
    <section id="products" aria-labelledby="products-heading" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              id="products-heading"
              eyebrow="02 — Products"
              title="Software built for real operations."
              text="Live platforms for mental wellbeing, beauty and spa bookings, and school management — built by Webber Tech and shaped around the people who use them."
            />
          </Reveal>
          <Reveal delay={120}>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-dark"
            >
              Explore our services
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-6">
          {products.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}