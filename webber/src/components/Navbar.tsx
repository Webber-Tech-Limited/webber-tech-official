import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import NavAnchor from './NavAnchor'
import { navItems } from '../config/site'
import { btnPrimary } from '../lib/classes'

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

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
    `rounded-lg font-semibold ${mobile ? 'px-3 py-3 text-base' : 'px-3 py-2 text-sm'} ${
      pathname === '/' && active === id ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link to="/" aria-label="Webber Tech home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavAnchor
              key={item.id}
              id={item.id}
              className={itemClass(item.id)}
              onClick={() => setOpen(false)}
              current={pathname === '/' && active === item.id}
            >
              {item.label}
            </NavAnchor>
          ))}
          <NavAnchor id="enquiry" className={`${btnPrimary} ml-3`}>
            Let's Talk
          </NavAnchor>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-white/10 bg-navy-900 px-5 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navItems.map((item) => (
              <NavAnchor
                key={item.id}
                id={item.id}
                className={itemClass(item.id, true)}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavAnchor>
            ))}
            <NavAnchor id="enquiry" className={`${btnPrimary} mt-3`} onClick={() => setOpen(false)}>
              Let's Talk
            </NavAnchor>
          </div>
        </div>
      ) : null}
    </header>
  )
}
