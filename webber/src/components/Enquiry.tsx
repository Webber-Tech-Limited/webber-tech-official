import { FormEvent, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { site } from '../config/site'
import { services } from '../data/services'
import { btnPrimary, field } from '../lib/classes'

type State = 'idle' | 'sending' | 'sent' | 'error'

export default function Enquiry() {
  const [params] = useSearchParams()
  const [state, setState] = useState<State>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [service, setService] = useState(params.get('service') ?? '')
  const ready = Boolean(site.formEndpoint)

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
      const response = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Request failed')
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

  return (
    <form onSubmit={submit} noValidate className="mt-6 space-y-4">
      {!ready && (
        <p role="status" className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-950">
          Enquiries can't be sent yet: no form endpoint is configured. Set <code>formEndpoint</code> in{' '}
          <code>src/config/site.ts</code>.
        </p>
      )}
      {state === 'sent' && (
        <p role="status" className="rounded-2xl bg-green-50 p-3 text-sm text-green-900">
          Thanks. Your enquiry was delivered.
        </p>
      )}
      {state === 'error' && (
        <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm text-red-800">
          We couldn't send your enquiry. Check your connection and try again.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            Full name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={field}
            aria-describedby="name-error"
            aria-invalid={!!errors.name}
          />
          <ErrorText name="name" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            aria-describedby="email-error"
            aria-invalid={!!errors.email}
          />
          <ErrorText name="email" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="org" className="text-sm font-semibold">
            Organization (optional)
          </label>
          <input id="org" name="organization" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-semibold">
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
        <label htmlFor="budget" className="text-sm font-semibold">
          Project budget (optional)
        </label>
        <input id="budget" name="budget" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={field}
          aria-describedby="message-error"
          aria-invalid={!!errors.message}
        />
        <ErrorText name="message" />
      </div>

      <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="consent" value="yes" className="mt-1" />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="font-semibold text-electric-dark underline">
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
        {state === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  )
}
