import { useEffect } from 'react'
import About from '../components/About'
import Contact from '../components/Contact'
import Hero from '../components/Hero'
import Products from '../components/Products'
import Services from '../components/Services'
import Why from '../components/Why'
import { site } from '../config/site'
import { useSeo } from '../hooks/useSeo'

export default function Home() {
  useSeo('Home', site.description, '/')

  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.legalName,
      alternateName: site.name,
      description: site.description,
      foundingDate: site.established,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      sameAs: [
        site.social.github,
        site.social.linkedin,
        site.social.x,
        site.social.instagram,
        site.social.whatsapp,
      ].filter(Boolean),
    }
    let script = document.getElementById('org-ld') as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = 'org-ld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(data)
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Products />
      <Services />
      <Why />
      <Contact />
    </>
  )
}