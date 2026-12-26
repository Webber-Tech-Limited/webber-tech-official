import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from './Logo'
import NavAnchor from './NavAnchor'
import { navItems, site } from '../config/site'
import { btnPrimary } from '../lib/classes'

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (pathname !== '/') return
    const nodes = navItems
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node))
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [pathname])

  const itemClass = (id: string, mobile = false) =>
    `relative transition-colors ${mobile ? 'text-base' : 'text-sm'} ${
      pathname === '/' && active === id ? 'text-white' : 'text-white/60 hover:text-white'
    }`

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/10 bg-navy-900/95 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-white/5 bg-navy-900/80 backdrop-blur'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6">
        <Link to="/" aria-label="Webber Tech home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavAnchor
              key={item.id}
              id={item.id}
              className={`${itemClass(item.id)} px-3 py-2`}
              onClick={() => setOpen(false)}
              current={pathname === '/' && active === item.id}
            >
              {item.label}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-px bg-gold transition-opacity duration-300 ${
                  pathname === '/' && active === item.id ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />
            </NavAnchor>
          ))}
          <NavAnchor id="contact" className={`${btnPrimary} ml-3`}>
            Start a Project
            <ArrowUpRight size={15} aria-hidden="true" />
          </NavAnchor>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-navigation"
          className="menu-in max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-white/10 bg-navy-900 px-5 pb-6 pt-2 lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col">
            {navItems.map((item) => (
              <NavAnchor
                key={item.id}
                id={item.id}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-white/10 px-1 py-4 text-left font-display text-2xl font-bold transition-colors last:border-0 ${
                  pathname === '/' && active === item.id ? 'text-gold' : 'text-white/90 hover:text-gold'
                }`}
              >
                {item.label}
                <ArrowUpRight size={18} className="text-white/30" aria-hidden="true" />
              </NavAnchor>
            ))}
            <div className="mt-6">
              <NavAnchor id="contact" className={`${btnPrimary} w-full`} onClick={() => setOpen(false)}>
                Start a Project
                <ArrowUpRight size={16} aria-hidden="true" />
              </NavAnchor>
            </div>
            <div className="mt-6 space-y-1 border-t border-white/10 pt-5 text-sm text-white/50">
              <p>{site.address}</p>
              <a href={`mailto:${site.email}`} className="block font-semibold text-white/80 hover:text-gold">
                {site.email}
              </a>
              <a href={`tel:${site.phone.replace(/\s+/g, '')}`} className="block font-semibold text-white/80 hover:text-gold">
                {site.phone}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}