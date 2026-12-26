import { FormEvent, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { site } from '../config/site'
import { services } from '../data/services'
import { btnPrimary, field, fieldError } from '../lib/classes'

type State = 'idle' | 'sending' | 'sent' | 'error'

export default function Enquiry() {
  const [params] = useSearchParams()
  const [state, setState] = useState<State>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [service, setService] = useState(params.get('service') ?? '')
  const ready = Boolean(site.formEndpoint || site.email)
  const direct = !site.formEndpoint && Boolean(site.email)

  useEffect(() => {
    const next = params.get('service')
    if (next) setService(next)
  }, [params])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const nextErrors: Record<string, string> = {}
    if (!data.name?.trim()) nextErrors.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(data.email || '')) nextErrors.email = 'Enter a valid email address.'
    if ((data.message || '').trim().length < 10) nextErrors.message = 'Tell us a little more (at least 10 characters).'
    if (!data.consent) nextErrors.consent = 'Please agree to the privacy notice.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length || !ready || data.company_website) return

    setState('sending')
    try {
      if (site.formEndpoint) {
        const response = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        })
        if (!response.ok) throw new Error('Request failed')
      } else if (site.email) {
        const subject = encodeURIComponent(`Enquiry from ${data.name}`)
        const body = encodeURIComponent(
          `Name: ${data.name}\nEmail: ${data.email}\nOrganization: ${data.organization || '-'}\nService: ${data.service || '-'}\nBudget: ${data.budget || '-'}\n\nMessage:\n${data.message}`,
        )
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      }
      setState('sent')
      form.reset()
      setService('')
    } catch {
      setState('error')
    }
  }

  function ErrorText({ name }: { name: string }) {
    if (!errors[name]) return null
    return (
      <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
        {errors[name]}
      </p>
    )
  }

  const describedBy = (name: string) => (errors[name] ? `${name}-error` : undefined)
  const successMessage = site.formEndpoint
    ? 'Thanks. Your enquiry was sent.'
    : `Your email app should be opening now. If it does not, email us at ${site.email}.`

  return (
    <form onSubmit={submit} noValidate className="mt-6 space-y-4">
      {!ready && (
        <p role="status" className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-950">
          Enquiries can&apos;t be sent yet: no form endpoint or company email is configured. Set{' '}
          <code>formEndpoint</code> or <code>email</code> in <code>src/config/site.ts</code>.
        </p>
      )}
      {state === 'sent' && (
        <p role="status" className="rounded-2xl bg-green-50 p-3 text-sm text-green-900">
          {successMessage}
        </p>
      )}
      {state === 'error' && (
        <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm text-red-800">
          We couldn&apos;t send your enquiry. Check your connection and try again.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-ink">
            Full name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            className={`${field} ${errors.name ? fieldError : ''}`}
            aria-describedby={describedBy('name')}
            aria-invalid={Boolean(errors.name)}
          />
          <ErrorText name="name" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            className={`${field} ${errors.email ? fieldError : ''}`}
            aria-describedby={describedBy('email')}
            aria-invalid={Boolean(errors.email)}
          />
          <ErrorText name="email" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="org" className="block text-sm font-semibold text-ink">
            Organization (optional)
          </label>
          <input id="org" name="organization" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-ink">
            Service of interest
          </label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            className={field}
          >
            <option value="">Not sure yet</option>
            {services.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-semibold text-ink">
          Project budget (optional)
        </label>
        <select id="budget" name="budget" className={field} defaultValue="">
          <option value="">Not sure yet</option>
          <option>Under $10,000</option>
          <option>$10,000 — $50,000</option>
          <option>$50,000 — $100,000</option>
          <option>$100,000+</option>
          <option>Let&apos;s discuss</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-required="true"
          className={`${field} ${errors.message ? fieldError : ''}`}
          aria-describedby={describedBy('message')}
          aria-invalid={Boolean(errors.message)}
        />
        <ErrorText name="message" />
      </div>

      <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div>
        <label className="flex items-start gap-2.5 text-sm text-ink">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            aria-required="true"
            aria-describedby={describedBy('consent')}
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink/25 accent-navy-900"
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="font-semibold text-navy-900 underline">
              privacy notice
            </Link>
            .
          </span>
        </label>
        <ErrorText name="consent" />
      </div>

      <button
        type="submit"
        disabled={!ready || state === 'sending'}
        className={`${btnPrimary} disabled:cursor-not-allowed disabled:opacity-50`}
      >
        {state === 'sending'
          ? 'Sending…'
          : site.formEndpoint
            ? 'Send enquiry'
            : 'Open email draft'}
      </button>
      <p className="text-[0.7rem] leading-relaxed text-slate-500">
        We use your details only to respond to your enquiry. See our privacy policy for more information.
      </p>
    </form>
  )
}