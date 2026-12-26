import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Privacy from './pages/Privacy'
import Products from './pages/Products'
import Services from './pages/Services'
import { btnPrimaryLight } from './lib/classes'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route
          path="*"
          element={
            <div className="flex min-h-[70vh] items-center justify-center bg-paper px-5 py-24 sm:px-6">
              <div className="max-w-xl text-center">
                <p className="eyebrow text-navy-900/55">404</p>
                <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl">
                  Page not found
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  The page you are looking for does not exist or has moved.
                </p>
                <Link to="/" className={`${btnPrimaryLight} mt-8`}>
                  Back home
                </Link>
              </div>
            </div>
          }
        />
      </Route>
    </Routes>
  )
}
