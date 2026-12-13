import { ExternalLink } from 'lucide-react'
import type { Product } from '../data/products'
import { isLiveUrl } from '../data/products'
import { btnLine, btnPrimary } from '../lib/classes'

export default function ProductCard({ product }: { product: Product }) {
  const live = isLiveUrl(product.liveUrl)
  const pendingCopy = /to be added/i.test(product.description)

  return (
    <article
      id={`product-${product.slug}`}
      className="hover-lift flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-ink/10 bg-white shadow-card"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-ink/10 bg-navy-900">
        {product.image ? (
          <img
            src={product.image}
            alt={`${product.name} homepage preview`}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div
            className="hatch flex h-full flex-col justify-between p-5 text-white"
            role="img"
            aria-label={`${product.name} image placeholder`}
          >
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-electric-light">Screenshot placeholder</p>
            <p className="font-display text-2xl font-bold tracking-[-0.015em]">{product.name}</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-electric-dark">Product</p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.015em] text-ink">{product.name}</h3>
        {pendingCopy ? (
          <p className="mt-3 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-500">Description placeholder</p>
        ) : null}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{product.description}</p>
        <div className="mt-auto pt-6">
          {live ? (
            <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              View Live Site
              <ExternalLink size={15} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <button type="button" className={`${btnLine} cursor-not-allowed opacity-80`} disabled>
              Coming Soon
              <span className="sr-only">. Live site URL to be added.</span>
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
