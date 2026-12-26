import { ArrowUpRight, ExternalLink } from 'lucide-react'
import type { Product } from '../data/products'
import { isLiveUrl } from '../data/products'
import { btnPrimaryLight } from '../lib/classes'

type Props = {
  product: Product
  index: number
  featured?: boolean
}

export default function ProductCard({ product, index, featured = false }: Props) {
  const live = isLiveUrl(product.liveUrl)

  return (
    <article
      id={`product-${product.slug}`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-navy-900/20 hover:shadow-lift ${
        featured ? 'lg:col-span-6 lg:flex-row' : 'lg:col-span-3'
      }`}
    >
      <div
        className={`relative overflow-hidden bg-navy-900 ${
          featured ? 'lg:h-auto lg:w-1/2 lg:min-h-[30rem]' : 'aspect-[16/10]'
        }`}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={`${product.name} homepage preview`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div
            className="flex h-full flex-col justify-between bg-navy-900 p-5 text-white"
            role="img"
            aria-label={`${product.name} image placeholder`}
          >
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-gold">Screenshot placeholder</p>
            <p className="font-display text-2xl font-bold tracking-[-0.015em]">{product.name}</p>
          </div>
        )}

        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-navy-900/70 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
            {product.category}
          </span>
        </div>

        {live ? (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-navy-900">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Live
          </span>
        ) : null}
      </div>

      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured ? 'lg:w-1/2 lg:p-10' : ''}`}>
        <p className="micro text-navy-900/50">
          Product / 0{index + 1}
        </p>
        <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-3xl">
          {product.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">{product.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-6">
          {live ? (
            <a
              href={product.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={btnPrimaryLight}
            >
              View live site
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <button type="button" className={btnPrimaryLight} disabled>
              Coming soon
            </button>
          )}

          {live ? (
            <a
              href={product.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-1.5 break-words text-xs font-semibold text-slate-500 transition-colors hover:text-navy-900"
            >
              <ExternalLink size={14} aria-hidden="true" />
              {product.liveUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}