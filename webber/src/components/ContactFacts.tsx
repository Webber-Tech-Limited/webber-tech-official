import { contactItems, socialItems } from '../config/site'

function visible(value: string) {
  return value.replace(/^https?:\/\//i, '').replace(/\/$/, '')
}

function Value({ value, href, external }: { value: string; href: string; external?: boolean }) {
  const shown = value.trim()
  if (!shown) return <span className="text-white/75">To be added</span>
  if (!href) return <span>{shown}</span>
  return (
    <a
      href={href}
      className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {visible(shown)}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  )
}

export default function ContactFacts() {
  return (
    <div className="mt-8 rounded-[1.6rem] bg-navy-900 p-6 text-white">
      <h3 className="font-display text-xl font-extrabold">Reach Webber Tech</h3>
      <dl className="mt-5 space-y-4">
        {contactItems().map((item) => (
          <div key={item.label}>
            <dt className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-electric-light">{item.label}</dt>
            <dd className="mt-1 text-sm font-semibold">
              <Value value={item.value} href={item.href} />
            </dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 space-y-4 border-t border-white/10 pt-5">
        {socialItems().map((item) => (
          <li key={item.label}>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-electric-light">{item.label}</p>
            <p className="mt-1 break-all text-sm font-semibold">
              <Value value={item.value} href={item.href} external={item.href.startsWith('http')} />
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
