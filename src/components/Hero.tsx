import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from 'lucide-react'
import { site } from '../config/site'
import { founder } from '../data/profile'
import NavAnchor from './NavAnchor'
import { btnGhost, btnPrimary } from '../lib/classes'

const steps = ['Discover', 'Design', 'Build', 'Launch']
const tags = ['Custom software', 'AI integrations', 'EdTech']

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative overflow-hidden bg-navy-900 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(198,166,107,0.18),transparent_55%),linear-gradient(180deg,#0B1424_0%,#0B1424_58%,#111827_100%)]" />
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full border border-gold/15" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-[22rem] w-[22rem] rounded-full border border-white/10" />

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-16 px-5 py-20 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-28">
        <div className="relative z-10 max-w-2xl">
          <div className="hero-item flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
            {site.hero.eyebrow}
          </div>

          <h1
            id="home-heading"
            className="hero-item d1 mt-6 font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.035em]"
          >
            Software that <span className="text-gold">moves your business</span> forward.
          </h1>

          <p className="hero-item d2 mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
            {site.hero.text}
          </p>

          <div className="hero-item d3 mt-9 flex flex-wrap items-center gap-3">
            <NavAnchor id="services" className={btnPrimary}>
              {site.hero.primaryCta}
              <ArrowRight size={16} aria-hidden="true" />
            </NavAnchor>
            <NavAnchor id="contact" className={btnGhost}>
              {site.hero.secondaryCta}
              <ArrowUpRight size={16} aria-hidden="true" />
            </NavAnchor>
          </div>

          <div className="hero-item d4 mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
            {founder.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/60 sm:text-[0.7rem]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="hero-item d4 mt-6 flex items-center gap-2 text-xs font-medium text-white/60">
            <MapPin size={14} className="text-gold" aria-hidden="true" />
            {site.hero.location}
          </p>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-lg" aria-hidden="true">
          <div className="absolute -inset-10 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.04] p-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <div className="rounded-[1.6rem] border border-white/10 bg-navy-900/85 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                    <Sparkles size={16} />
                  </span>
                  <div>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white/60">Delivery room</p>
                    <p className="font-display text-sm font-bold text-white">Webber Tech</p>
                  </div>
                </div>
                <span className="rounded-full border border-gold/30 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-gold">
                  In motion
                </span>
              </div>

              <div className="mt-6 grid grid-cols-5 gap-3">
                <div className="col-span-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="micro text-white/60">Approach</p>
                  <ol className="mt-4 space-y-3">
                    {steps.map((step, index) => (
                      <li key={step} className="flex items-center gap-3">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/15 text-[0.6rem] font-bold text-gold">
                          0{index + 1}
                        </span>
                        <span className="text-xs font-medium text-white/75">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <svg
                    viewBox="0 0 220 150"
                    className="h-24 w-full"
                    role="presentation"
                  >
                    <defs>
                      <linearGradient id="hero-chart-line" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#C6A66B" />
                        <stop offset="1" stopColor="#D9C194" />
                      </linearGradient>
                    </defs>
                    <path d="M0 118h220" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                    <path
                      d="M0 105 C28 100 38 72 64 76s38 24 62 8 44-30 68-38 34-14 26-10"
                      fill="none"
                      stroke="url(#hero-chart-line)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="192" cy="20" r="3" fill="#D9C194" />
                  </svg>
                  <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[0.55rem] uppercase tracking-[0.16em] text-white/30">
                    <span>Delivery</span>
                    <span>2026</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-[0.64rem] font-semibold text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="float-slow absolute -right-3 -top-6 hidden items-center gap-3 rounded-2xl border border-white/15 bg-navy-900/95 px-4 py-3 shadow-2xl backdrop-blur md:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <div>
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white">Available</p>
              <p className="text-[0.7rem] text-white/55">New projects & partnerships</p>
            </div>
          </div>

          <div
            className="float-slow absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-white/15 bg-navy-900/95 px-4 py-3 shadow-2xl backdrop-blur md:flex"
            style={{ animationDelay: '1.2s' }}
          >
            <MapPin size={18} className="text-gold" />
            <div>
              <p className="text-[0.7rem] font-bold text-white">Nairobi, Kenya</p>
              <p className="text-[0.7rem] text-white/55">Working remotely worldwide</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}