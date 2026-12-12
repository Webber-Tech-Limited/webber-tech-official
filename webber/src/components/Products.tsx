import { products } from '../data/products'
import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'

export default function Products() {
  return (
    <section id="products" aria-labelledby="products-heading" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          id="products-heading"
          eyebrow="02 — Products"
          title="Our Products"
          text="Psyche-ed, Pearl Petals, and School System. Descriptions and live sites will appear as they are added."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
