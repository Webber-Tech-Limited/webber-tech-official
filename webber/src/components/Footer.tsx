import { Link } from 'react-router-dom'
import Logo from './Logo'
import NavAnchor from './NavAnchor'
import { contactItems, navItems, site, socialItems } from '../config/site'
import { products } from '../data/products'

function Fact({ label, value, href, external }: { label: string; value: string; href: string; external?: boolean }) {
  const shown = value.trim()
  return (
    <li>
      <span className="text-slate-400">{label}: </span>
      {shown && href ? (
        <a
          href={href}
          className="break-all hover:text-white"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {shown.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
          {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </a>
      ) : (
        <span>{shown || 'To be added'}</span>
      )}
    </li>
  )
}

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">{site.summary}</p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Navigate</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <NavAnchor id={item.id} className="hover:text-white">
                  {item.label}
                </NavAnchor>
              </li>
            ))}
            <li>
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Products</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {products.map((product) => (
              <li key={product.slug}>
                <NavAnchor id={`product-${product.slug}`} className="hover:text-white">
                  {product.name}
                </NavAnchor>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {contactItems().map((item) => (
              <Fact key={item.label} label={item.label} value={item.value} href={item.href} />
            ))}
            {socialItems().map((item) => (
              <Fact
                key={item.label}
                label={item.label}
                value={item.value}
                href={item.href}
                external={item.href.startsWith('http')}
              />
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-5 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {site.legalName}
      </p>
    </footer>
  )
}
