export interface Product {
  slug: string
  name: string
  category: string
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
    category: 'HealthTech',
    description:
      'A confidential, evidence-based mental health platform offering accessible assessments and guided wellbeing insights to help individuals understand and support their mental health.',
    liveUrl: 'https://psyche-compass-wellbeing-path.vercel.app/',
    image: '/images/psyche-ed.jpg',
  },
  {
    slug: 'pearl-petals',
    name: 'Pearl Petals',
    category: 'Beauty & Spa',
    description:
      'A modern beauty and spa web platform featuring online visit booking, service pricing, and an interactive Style Studio to preview hairstyles.',
    liveUrl: 'https://pearl-petals.vercel.app/',
    image: '/images/pearl-petals.jpg',
  },
  {
    slug: 'school-system',
    name: 'School System',
    category: 'EdTech',
    description:
      'A unified school management platform built to streamline school operations—bringing inventory, student, and staff management together under one secure system.',
    liveUrl: 'https://webber-tech-school-management-system.onrender.com',
    image: '/images/school-system.jpg',
  },
]

export function isLiveUrl(url: string) {
  return /^https?:\/\//i.test(url.trim())
}
