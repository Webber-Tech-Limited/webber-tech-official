import { ArrowUpRight } from 'lucide-react'
import ContactFacts from './ContactFacts'
import Enquiry from './Enquiry'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <SectionHeading
              id="contact-heading"
              eyebrow="05 — Contact"
              title="Let's build something worth shipping."
              text="Tell us about your business, your constraints, and what success looks like. We will reply with a practical next step."
            />

            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <p className="text-sm font-semibold text-ink">Available for new projects</p>
              <span className="ml-auto hidden text-xs font-medium text-slate-500 sm:block">Nairobi / Remote</span>
            </div>

            <ContactFacts />
          </Reveal>

          <Reveal delay={120}>
            <div
              id="enquiry"
              className="rounded-[2rem] border border-ink/10 bg-white p-5 shadow-card sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="micro text-navy-900/60">Enquiry</p>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-ink">
                    Start a project
                  </h3>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 text-gold">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Share the basics and we will take it from there. No jargon, no pressure.
              </p>
              <Enquiry />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}