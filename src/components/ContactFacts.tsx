import { ArrowUpRight } from 'lucide-react'
import { contactItems, socialItems } from '../config/site'

function Value({ value, href, external }: { value: string; href: string; external?: boolean }) {
  const shown = value.trim()
  if (!shown) return <span className="text-white/60">To be added</span>
  if (!href) return <span>{shown}</span>
  return (
    <a
      href={href}
      className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {shown.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  )
}

export default function ContactFacts() {
  const socials = socialItems().filter((item) => Boolean(item.href))

  return (
    <div className="mt-6 rounded-2xl bg-navy-900 p-6 text-white sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-xl font-bold">Reach Webber Tech</h3>
        <span className="rounded-full border border-gold/30 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-gold">
          Open
        </span>
      </div>

      <dl className="mt-6 space-y-4">
        {contactItems().map((item) => (
          <div key={item.label}>
            <dt className="micro text-gold">{item.label}</dt>
            <dd className="mt-1 text-sm font-semibold">
              <Value value={item.value} href={item.href} external={item.href.startsWith('http')} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="micro text-gold">Socials</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/75 transition-colors hover:border-gold/40 hover:text-gold"
            >
              {item.label}
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}