import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Code2, Compass, Globe, GraduationCap, Sparkles, Workflow, type LucideIcon } from 'lucide-react'
import { services } from '../data/services'
import NavAnchor from './NavAnchor'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { btnPrimary } from '../lib/classes'

const icons: Record<string, LucideIcon> = {
  software: Code2,
  web: Globe,
  ai: Sparkles,
  automation: Workflow,
  edtech: GraduationCap,
  consulting: Compass,
}

export default function Services() {
  const navigate = useNavigate()

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <SectionHeading
            id="services-heading"
            eyebrow="03 — Services"
            title="Specialised engineering, practical delivery."
            text="From a single workflow to a full platform, we scope the problem, design the solution, and build software that your team can use with confidence."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.id] ?? Code2
            return (
              <Reveal key={service.id} delay={(index % 3) * 70} className="h-full">
                <article className="group relative flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-navy-900/20 hover:shadow-card">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs font-bold text-navy-900/40">
                      0{index + 1}
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-paper text-navy-900 transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-gold">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-xl font-bold leading-snug tracking-[-0.015em] text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{service.text}</p>

                  <button
                    type="button"
                    onClick={() => navigate(`/?service=${service.id}#enquiry`)}
                    className="group/link mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-dark"
                  >
                    Enquire about this service
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-gold to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-navy-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate-300">
              <span className="font-bold text-white">Not sure which service fits?</span> Tell us what you are building
              and we will recommend a practical path forward.
            </p>
          </div>
          <NavAnchor id="contact" className={`${btnPrimary} shrink-0`}>
            Start a project
            <ArrowRight size={16} aria-hidden="true" />
          </NavAnchor>
        </div>
      </div>
    </section>
  )
}