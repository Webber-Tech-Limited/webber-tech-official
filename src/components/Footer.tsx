import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import NavAnchor from './NavAnchor'
import { navItems, site, socialItems } from '../config/site'
import { products } from '../data/products'
import { services } from '../data/services'
import { btnPrimary } from '../lib/classes'

export default function Footer() {
  const socials = socialItems().filter((item) => Boolean(item.href))

  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Webber Tech home">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">{site.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/70 transition-colors hover:border-gold/40 hover:text-gold"
                >
                  {item.label}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="micro text-gold">Company</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <NavAnchor id={item.id} className="transition-colors hover:text-gold">
                    {item.label}
                  </NavAnchor>
                </li>
              ))}
              <li>
                <Link to="/privacy" className="transition-colors hover:text-gold">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="micro text-gold">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/?service=${service.id}#enquiry`}
                    className="transition-colors hover:text-gold"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="micro text-gold">Products</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {products.map((product) => (
                <li key={product.slug}>
                  <NavAnchor id={`product-${product.slug}`} className="transition-colors hover:text-gold">
                    {product.name}
                  </NavAnchor>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="micro text-gold">Start a project</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block break-words font-display text-xl font-bold text-white transition-colors hover:text-gold sm:text-2xl"
            >
              {site.email}
            </a>
            <p className="mt-2 text-sm text-slate-400">
              {site.phone} · {site.address}
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <NavAnchor id="contact" className={`${btnPrimary} !px-5 !py-3`}>
              Start a project
              <ArrowUpRight size={16} aria-hidden="true" />
            </NavAnchor>
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}