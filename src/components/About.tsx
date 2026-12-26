import { ArrowUpRight, Github, Instagram, Linkedin, MessageCircle, X as XIcon } from 'lucide-react'
import { site } from '../config/site'
import { founder } from '../data/profile'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const founderSocials = [
  { label: 'GitHub', href: site.social.github, Icon: Github },
  { label: 'LinkedIn', href: site.social.linkedin, Icon: Linkedin },
  { label: 'X', href: site.social.x, Icon: XIcon },
  { label: 'Instagram', href: site.social.instagram, Icon: Instagram },
  { label: 'WhatsApp', href: site.social.whatsapp, Icon: MessageCircle },
].filter((social) => Boolean(social.href))

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal className="relative">
            <div
              className="absolute -left-4 -top-4 h-28 w-28 border-l border-t border-gold/60 md:-left-6 md:-top-6"
              aria-hidden="true"
            />
            <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-navy-900 shadow-card">
              <img
                src={site.aboutImage}
                alt={site.aboutImageAlt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-navy-900 px-6 py-5 text-white shadow-lift sm:right-6">
              <p className="micro text-gold">Established</p>
              <p className="mt-1 font-display text-3xl font-bold leading-none">{site.established}</p>
              <p className="mt-2 text-xs text-white/60">{site.address}</p>
            </div>
            <div className="absolute -right-3 top-10 hidden rounded-full border border-gold/40 bg-paper px-4 py-2 md:block">
              <p className="micro text-navy-900">Built to last</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                id="about-heading"
                eyebrow="01 — About"
                title="Technology that fits the way you work."
                text={site.about}
              />
            </Reveal>

            <Reveal delay={100}>
              <dl className="mt-8 space-y-5">
                {site.aboutPoints.map((point) => (
                  <div key={point.label} className="border-l-2 border-gold pl-4">
                    <dt className="text-sm font-bold text-ink">{point.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-600">{point.text}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={150}>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Who we work with">
                {site.audiences.map((audience) => (
                  <li
                    key={audience}
                    className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-sm font-semibold text-ink"
                  >
                    {audience}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
                {founder.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">{stat.value}</p>
                    <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-[0.68rem]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          <Reveal className="h-full">
            <article className="h-full rounded-2xl border border-ink/10 bg-white p-6">
              <p className="micro text-navy-900/60">Mission</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{site.mission}</p>
            </article>
          </Reveal>
          <Reveal className="h-full" delay={80}>
            <article className="h-full rounded-2xl border border-ink/10 bg-white p-6">
              <p className="micro text-navy-900/60">Vision</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{site.vision}</p>
            </article>
          </Reveal>
          <Reveal className="h-full" delay={160}>
            <article className="h-full rounded-2xl border border-ink/10 bg-white p-6">
              <p className="micro text-navy-900/60">Core values</p>
              <ul className="mt-4 space-y-2.5">
                {site.values.map((value) => (
                  <li key={value} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                    {value}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-navy-900 text-white lg:grid-cols-[0.75fr_1.25fr]">
            <div className="relative min-h-[24rem] lg:min-h-[34rem]">
              <img
                src={site.founderImage}
                alt={site.founderImageAlt}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-white/5" />
            </div>
            <div className="p-8 sm:p-12">
              <p className="micro text-gold">Founder</p>
              <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em]">{founder.name}</h3>
              <p className="mt-1 text-sm font-semibold text-gold-light">
                {founder.role} · {founder.location}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-slate-300">{founder.bio}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {founder.skills.slice(0, 6).map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/70"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {founderSocials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} on ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-navy-900"
                >
                  Start a conversation
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="micro text-navy-900/60">Selected experience</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                From product teams to independent delivery
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              A mix of in-house engineering, technical consulting, and freelance work across Nairobi and beyond.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {founder.experience.map((exp, index) => (
              <li
                key={exp.id}
                className="group relative rounded-2xl border border-ink/10 bg-white p-6 transition-colors duration-300 hover:border-gold/60"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-bold text-navy-900/40">0{index + 1}</span>
                  <span className="rounded-full border border-ink/10 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-slate-500">
                    {exp.type}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold leading-snug text-ink">{exp.role}</h4>
                <p className="mt-1 text-sm font-semibold text-navy-900/70">
                  {exp.company} · {exp.period}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{exp.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tech.slice(0, 4).map((tech) => (
                    <span key={tech} className="rounded-md bg-paper px-2 py-1 text-[0.64rem] font-semibold text-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}