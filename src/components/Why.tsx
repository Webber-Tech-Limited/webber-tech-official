import {
  ArrowUpRight,
  Cpu,
  Handshake,
  Layers,
  LifeBuoy,
  Palette,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { whyUs } from '../data/why'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { btnPrimary } from '../lib/classes'

const icons: Record<string, LucideIcon> = {
  tailored: Layers,
  design: Palette,
  innovation: Cpu,
  support: LifeBuoy,
  scale: TrendingUp,
  collaboration: Handshake,
}

export default function Why() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-navy-900 py-24 text-white md:py-32"
    >
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full border border-gold/10" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <SectionHeading
              id="why-heading"
              dark
              eyebrow="04 — Why Webber Tech"
              title="The advantages that compound."
              text="Good software is not only features. It is fit, clarity, support, and a partner who stays involved as your business changes."
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="lg:pb-2">
              <p className="max-w-md text-sm leading-relaxed text-slate-300">
                We combine technical depth with a consulting mindset, so decisions are practical,
                delivery is transparent, and the result still works after the launch.
              </p>
              <a href="#contact" className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold transition-colors hover:text-gold-light">
                Start a project
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <p className="max-w-4xl font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
              We measure our work by what your business can do with it.
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
              That means clear ownership, realistic timelines, maintainable code, and support that
              understands the operational context — not just the technical requirements.
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, index) => {
            const Icon = icons[item.id] ?? Layers
            return (
              <Reveal key={item.id} delay={(index % 3) * 70}>
                <article className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-gold/40 hover:bg-white/[0.06]">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs font-bold text-gold">0{index + 1}</span>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-gold transition-colors duration-300 group-hover:border-gold/40 group-hover:bg-gold/10">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.text}</p>
                  <div
                    className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-gold/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a href="#contact" className={btnPrimary}>
            Start a project
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}