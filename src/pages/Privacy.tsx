import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../config/site'
import { useSeo } from '../hooks/useSeo'

export default function Privacy() {
  useSeo('Privacy Policy', 'How Webber Tech Limited handles enquiry data.', '/privacy')

  return (
    <div className="min-h-[70vh] bg-paper px-5 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-gold-dark"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back home
        </Link>

        <p className="eyebrow mt-12 text-navy-900/55">Legal</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.025em] text-ink sm:text-5xl">
          Privacy Policy
        </h1>

        <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          DRAFT: have this reviewed by a qualified adviser (including Kenya&apos;s Data Protection Act) before
          launch.
        </p>

        <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-700">
          <p>
            When you submit the contact form, {site.name} receives the details you enter (name, email,
            organization, service, budget, message) to respond to your enquiry. We do not sell your data.
          </p>
          <p>
            We keep enquiry information only for as long as needed to respond to you and meet any legal
            obligations. You can ask us to correct or delete your details by emailing{' '}
            <a href={`mailto:${site.email}`} className="font-semibold text-navy-900 underline">
              {site.email}
            </a>
            .
          </p>
          <p>
            This policy is a starting point and will be updated before the site takes live enquiries.
          </p>
        </div>
      </div>
    </div>
  )
}