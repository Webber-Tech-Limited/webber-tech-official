import { site } from '../config/site'
import { useSeo } from '../hooks/useSeo'

export default function Privacy() {
  useSeo('Privacy Policy', 'How Webber Tech Limited handles enquiry data.', '/privacy')
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink">Privacy Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        DRAFT: have this reviewed by a qualified adviser (including Kenya's Data Protection Act) before launch.
      </p>
      <p className="mt-4 leading-relaxed text-slate-600">
        When you submit the contact form, {site.name} receives the details you enter (name, email, organization, service,
        budget, message) to respond to your enquiry. We do not sell your data.
      </p>
    </div>
  )
}
