import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Privacy from './pages/Privacy'
import Products from './pages/Products'
import Services from './pages/Services'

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
            <div className="px-5 py-24 text-center">
              <h1 className="font-display text-4xl font-extrabold text-ink">Page not found</h1>
              <Link to="/" className="mt-4 inline-block font-bold text-electric-dark underline">
                Back home
              </Link>
            </div>
          }
        />
      </Route>
    </Routes>
  )
}
