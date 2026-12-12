import { ArrowRight } from 'lucide-react'
import { site } from '../config/site'
import NavAnchor from './NavAnchor'
import { btnGhost, btnPrimary } from '../lib/classes'

const nodes = [
  { label: 'Individuals', x: '8%', y: '16%' },
  { label: 'Businesses', x: '62%', y: '10%' },
  { label: 'Schools', x: '68%', y: '62%' },
  { label: 'Institutions', x: '6%', y: '66%' },
]

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" className="relative overflow-hidden bg-navy-900 text-white">
      {site.heroImage ? (
        <img
          src={site.heroImage}
          alt={site.heroImageAlt}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-900/92 to-navy-800/80" />
      <div className="tech-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-6xl items-center gap-14 px-5 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div className="hero-in">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-electric-light">Webber Tech</p>
          <h1
            id="home-heading"
            className="mt-4 max-w-xl font-display text-[clamp(2.6rem,6vw,4.8rem)] font-extrabold leading-[0.96] tracking-[-0.035em]"
          >
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">{site.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <NavAnchor id="enquiry" className={btnPrimary}>
              Let's Talk <ArrowRight size={16} aria-hidden="true" />
            </NavAnchor>
            <NavAnchor id="products" className={btnGhost}>
              Explore Our Products
            </NavAnchor>
          </div>
          <p className="mt-8 text-sm font-semibold tracking-wide text-white/70">Established {site.established}</p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
          <div className="absolute inset-6 rounded-full border border-white/10" />
          <div className="spin-slow absolute inset-14 rounded-full border border-dashed border-electric-light/70" />
          <div className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-electric text-center shadow-card">
            <span className="font-display text-xl font-extrabold leading-tight">
              Webber
              <br />
              Tech
            </span>
          </div>
          {nodes.map((node) => (
            <span
              key={node.label}
              style={{ left: node.x, top: node.y }}
              className="absolute rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur"
            >
              {node.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
