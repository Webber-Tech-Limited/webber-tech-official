import { useNavigate } from 'react-router-dom'
import { ArrowRight, Code2, Compass, Globe, GraduationCap, Sparkles, Workflow, type LucideIcon } from 'lucide-react'
import { services } from '../data/services'
import SectionHeading from './SectionHeading'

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
    <section id="services" aria-labelledby="services-heading" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          id="services-heading"
          eyebrow="03 — Services"
          title="Services"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.id] ?? Code2
            return (
              <article
                key={service.id}
                className="hover-lift flex flex-col rounded-[1.6rem] border border-ink/10 bg-paper p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm font-extrabold tabular-nums text-electric-dark">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon size={20} aria-hidden="true" className="text-ink/50" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-[-0.015em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{service.text}</p>
                <button
                  type="button"
                  onClick={() => navigate(`/?service=${service.id}#enquiry`)}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-electric-dark hover:underline"
                >
                  Enquire about this service <ArrowRight size={14} aria-hidden="true" />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
