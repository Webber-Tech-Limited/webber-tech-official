import { site } from '../config/site'
import SectionHeading from './SectionHeading'

export default function About() {
  const showDirection = Boolean(site.mission || site.vision || site.values.length)

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-navy-900 shadow-card">
            {site.aboutImage ? (
              <img
                src={site.aboutImage}
                alt={site.aboutImageAlt || 'Webber Tech'}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div
                className="hatch flex aspect-[4/5] flex-col justify-between p-6 text-white"
                role="img"
                aria-label="Image placeholder for Webber Tech. Replace aboutImage in the site configuration."
              >
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-electric-light">Image placeholder</p>
                <div>
                <p className="font-display text-4xl font-extrabold tracking-tight">Webber Tech</p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300">Official image to be added.</p>
                </div>
              </div>
            )}
          </div>
          <div className="absolute -bottom-5 right-6 rounded-2xl bg-electric px-5 py-4 text-white shadow-card">
            <p className="font-display text-3xl font-extrabold leading-none">{site.established}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Established</p>
          </div>
        </div>

        <div>
          <SectionHeading id="about-heading" eyebrow="01 — About" title="About Webber Tech" />
          <p className="mt-6 text-lg leading-relaxed text-slate-700">{site.about}</p>
          <dl className="mt-8 space-y-4">
            {site.aboutPoints.map((point) => (
              <div key={point.label} className="border-l-2 border-electric pl-4">
                <dt className="text-sm font-bold text-ink">{point.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">{point.text}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Who we work with">
            {site.audiences.map((audience) => (
              <li key={audience} className="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-sm font-semibold text-ink">
                {audience}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {showDirection ? (
        <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-5 sm:px-6 md:grid-cols-3">
          {site.mission ? (
            <article className="rounded-3xl border border-ink/10 bg-paper p-6">
              <h3 className="font-display text-xl font-extrabold text-ink">Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{site.mission}</p>
            </article>
          ) : null}
          {site.vision ? (
            <article className="rounded-3xl border border-ink/10 bg-paper p-6">
              <h3 className="font-display text-xl font-extrabold text-ink">Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{site.vision}</p>
            </article>
          ) : null}
          {site.values.length ? (
            <article className="rounded-3xl border border-ink/10 bg-paper p-6">
              <h3 className="font-display text-xl font-extrabold text-ink">Core values</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {site.values.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </article>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
