export interface Product {
  slug: string
  name: string
  /** Shown on the card. Replace the placeholder when the description is ready. */
  description: string
  /** Public website. Leave '' until the URL is known — the card shows Coming Soon. */
  liveUrl: string
  /** File in /public, e.g. '/images/psyche-ed.jpg'. Leave '' to keep the placeholder. */
  image: string
}

/**
 * Official product catalogue. Add, remove, or update entries here only.
 *
 * Earlier repository entries, kept so they can be restored if needed:
 * - Okoa Mwanaichi — https://github.com/Webber-Tech-Limited/okoa-mwanaichi
 * - Cinematic Portfolio — https://github.com/Webber-Tech-Limited/cinematic-portfolio
 * - Python for AI — https://github.com/Webber-Tech-Limited/Python-for-AI
 */
export const products: Product[] = [
  {
    slug: 'psyche-ed',
    name: 'Psyche-ed',
    description: '[PRODUCT DESCRIPTION TO BE ADDED LATER]',
    liveUrl: '',
    image: '',
  },
  {
    slug: 'pearl-petals',
    name: 'Pearl Petals',
    description: '[PRODUCT DESCRIPTION TO BE ADDED LATER]',
    liveUrl: '',
    image: '',
  },
  {
    slug: 'school-system',
    name: 'School System',
    description: '[PRODUCT DESCRIPTION TO BE ADDED LATER]',
    liveUrl: '',
    image: '',
  },
]

export function isLiveUrl(url: string) {
  return /^https?:\/\//i.test(url.trim())
}
