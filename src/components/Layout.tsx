import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

export default function Layout() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
      return
    }
    const id = decodeURIComponent(location.hash.replace(/^#/, ''))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const headerOffset = 96
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id)
      if (!target) return
      const top = window.scrollY + target.getBoundingClientRect().top - headerOffset
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
