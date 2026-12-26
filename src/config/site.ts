// Single source of truth for company, contact, and media.
// Leave a string empty until the real value is available.
// Empty contact fields render as "To be added" and are never invented here.

export const site = {
  name: 'Webber Tech',
  legalName: 'Webber Tech Limited',
  tagline: 'Software that moves your business forward.',
  description:
    'Webber Tech designs, builds, and supports custom software, AI-enabled applications, and digital infrastructure for businesses, schools, and institutions in Nairobi and beyond.',
  summary:
    'Software development and technology consultancy for businesses, schools, and institutions.',
  about:
    'Webber Tech is a software development and technology consultancy founded in 2024. We help organisations turn operational challenges into reliable software — from custom platforms and automation to AI-enabled workflows and digital learning tools.',
  established: '2024',
  audiences: ['Individuals', 'Businesses', 'Schools', 'Institutions'],
  aboutPoints: [
    {
      label: 'Who we are',
      text: 'Webber Tech is a software development and technology consultancy company.',
    },
    {
      label: 'What we do',
      text: 'We design, build, and support software for individuals, businesses, schools, and institutions.',
    },
    {
      label: 'Our commitment',
      text: 'To deliver practical, well-built software that remains useful long after launch.',
    },
  ],
  // Carried over from the current About page. Edit or clear these strings here.
  mission:
    'To build practical, accessible, and innovative technology solutions that help individuals and organisations solve problems and unlock new opportunities.',
  vision:
    'To become a trusted technology company known for developing useful digital products and empowering progress through technology.',
  values: [
    'Innovation',
    'Integrity',
    'User-centred thinking',
    'Collaboration',
    'Continuous learning',
    'Responsible technology',
  ],
  hero: {
    eyebrow: 'Software development & technology consultancy',
    text: 'We design, build, and support custom software, AI-enabled applications, and digital infrastructure that help businesses, schools, and institutions work smarter and grow with confidence.',
    primaryCta: 'Explore Our Solutions',
    secondaryCta: 'Start a Project',
    availability: 'Available for new projects',
    location: 'Nairobi, Kenya · Remote worldwide',
  },
  domain: 'https://webber-tech-official.vercel.app',
  email: 'webbertech001@gmail.com',
  phone: '+254113057490',
  address: 'Nairobi, Kenya',
  social: {
    github: 'https://github.com/ogitau',
    linkedin: 'https://www.linkedin.com/in/owen-njenga-002663265/',
    x: 'https://x.com/Owen_Gitau8',
    instagram: 'https://www.instagram.com/halimonfantos/',
    whatsapp: 'https://wa.me/254113057490',
  },
  /** Custom lockup is used by default. Set a public path to swap in an official logo. */
  logoImage: '',
  /** Public path to the hero background, e.g. '/images/hero.jpg'. */
  heroImage: '/images/hero-1-connected-products.png',
  heroImageAlt: 'Webber Tech connected products',
  /** Public path to the about image, e.g. '/images/about.jpg'. */
  aboutImage: '/images/about-1.png',
  aboutImageAlt: 'Webber Tech',
  /** Public path to the founder portrait. */
  founderImage: '/images/founder.jpg',
  founderImageAlt: 'Director Webber',
  /** Form provider endpoint (Formspree, Getform, or your own API). Leave empty until configured. */
  formEndpoint: '',
  ga4Id: '',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'why', label: 'Why' },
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
    { label: 'X', value: site.social.x, href: site.social.x },
    { label: 'Instagram', value: site.social.instagram, href: site.social.instagram },
    { label: 'WhatsApp', value: site.social.whatsapp, href: site.social.whatsapp },
  ]
}