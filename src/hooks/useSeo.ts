import { useEffect } from 'react'
import { site } from '../config/site'

const OG_IMAGE = '/images/hero-1-connected-products.png'

export function useSeo(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title === 'Home' ? `${site.name} | ${site.tagline}` : `${title} | ${site.name}`

    const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    const url = site.domain ? `${site.domain}${path}` : window.location.href
    const image = site.domain
      ? `${site.domain}${OG_IMAGE}`
      : `${window.location.origin}${OG_IMAGE}`

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', document.title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', document.title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    if (site.domain) {
      let canonical = document.head.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', url)
    }
  }, [title, description, path])
}