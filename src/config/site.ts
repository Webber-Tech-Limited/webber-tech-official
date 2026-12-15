// Single source of truth for company, contact, and media.
// Leave a string empty until the real value is available.
// Empty contact fields render as "To be added" and are never invented here.

export const site = {
  name: 'Webber Tech',
  legalName: 'Webber Tech Limited',
  tagline: 'Building Smart Software Solutions for a Connected World.',
  description:
    'Webber Tech is a software development and technology consultancy company dedicated to delivering innovative digital solutions that empower individuals, businesses, and institutions.',
  summary:
    'Software development and technology consultancy for individuals, businesses, schools, and institutions.',
  about:
    'Established in 2024 to provide the best software solutions to individuals, businesses and institutions in the region.',
  established: '2024',
  audiences: ['Individuals', 'Businesses', 'Schools', 'Institutions'],
  aboutPoints: [
    {
      label: 'Who we are',
      text: 'Webber Tech is a software development and technology consultancy company.',
    },
    {
      label: 'What we do',
      text: 'We provide software solutions for individuals, businesses, schools, and institutions.',
    },
    {
      label: 'Our commitment',
      text: 'To provide the best software solutions in the region.',
    },
  ],
  // Carried over from the current About page. Edit or clear these strings here.
  mission:
    'To build practical, accessible, and innovative technology solutions that help individuals and organizations solve problems and unlock new opportunities.',
  vision:
    'To become a trusted technology company known for developing useful digital products and empowering progress through technology.',
  values: [
    'Innovation',
    'Integrity',
    'User-centered thinking',
    'Collaboration',
    'Continuous learning',
    'Responsible technology',
  ],
  domain: '',
  email: 'webbertech001@gmail.com',
  phone: '+254113057490',
  address: 'Nairobi, Kenya',
  social: {
    github: 'https://github.com/Webber-Tech-Limited',
    linkedin: '',
    /** Optional extra profile. Leave empty until a URL is available. */
    x: '',
  },
  /** Public path to the official logo, e.g. '/images/logo.svg'. Use a light logo on the dark bar. */
  logoImage: '/images/webber-tech-logo-black.png',
  /** Public path to the hero background, e.g. '/images/hero.jpg'. */
  heroImage: '/images/hero-1-connected-products.png',
  heroImageAlt: 'Webber Tech connected products',
  /** Public path to the about image, e.g. '/images/about.jpg'. */
  aboutImage: '/images/about-1.png',
  aboutImageAlt: 'Webber Tech',
  /** Form provider endpoint (Formspree, Getform, or your own API). Leave empty until configured. */
  formEndpoint: '',
  ga4Id: '',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const

export type ContactItem = { label: string; value: string; href: string }

export function contactItems(): ContactItem[] {
  return [
    { label: 'Email', value: site.email, href: site.email ? `mailto:${site.email}` : '' },
    { label: 'Phone', value: site.phone, href: site.phone ? `tel:${site.phone.replace(/\s+/g, '')}` : '' },
    { label: 'Location', value: site.address, href: '' },
  ]
}

export function socialItems(): ContactItem[] {
  return [
    { label: 'GitHub', value: site.social.github, href: site.social.github },
    { label: 'LinkedIn', value: site.social.linkedin, href: site.social.linkedin },
    { label: 'Other social', value: site.social.x, href: site.social.x },
  ]
}
