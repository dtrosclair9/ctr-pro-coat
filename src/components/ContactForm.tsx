'use client'

import { useEffect, useState } from 'react'
import { site } from '@/config/site'

// Formspree endpoint: create the form under daynetrosclair@icloud.com (testing),
// then switch the form's recipient to ctrprocoat@gmail.com before launch.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdegegzl'

type FormState = 'idle' | 'loading' | 'success' | 'error'

const SERVICE_OPTIONS = [
  'Ceramic coating',
  'Window tinting',
  'Paint correction',
  'Auto detailing',
  'Marine ceramic coating',
  'Residential or commercial window tint',
  'Car waxing',
  'RV ceramic coating',
  'Semi truck or tanker polishing',
  'Overspray removal',
  'Emergency oil overspray / industrial fallout',
  'Something else',
]

const field = 'w-full rounded-[2px] border border-coal/40 bg-white px-4 py-3 text-base text-coal focus:border-coal'
const lbl = 'mb-1.5 block text-[15px] font-semibold'

export default function ContactForm() {
  const [status, setStatus] = useState<FormState>('idle')
  const [error, setError] = useState('')
  const [service, setService] = useState('')

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('service')
    if (q === 'emergency') setService('Emergency oil overspray / industrial fallout')
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setStatus('loading')
    setError('')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (res.ok) {
        setStatus('success')
        form.reset()
        setService('')
      } else {
        const json = await res.json().catch(() => null)
        setError(json?.errors?.[0]?.message ?? 'Something went wrong sending the form.')
        setStatus('error')
      }
    } catch {
      setError('The form could not reach our inbox.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="border-l-4 border-red bg-paper p-6">
        <h2 className="h3">Thanks, we got it.</h2>
        <p className="mt-2">We will get back to you about your request. If it is urgent, call {site.phone}.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <input type="hidden" name="_subject" value="New quote request from ctrprocoat.com" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={lbl}>Name <span aria-hidden="true">*</span></label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={lbl}>Phone <span aria-hidden="true">*</span></label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className={lbl}>Email</label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={lbl}>Service <span aria-hidden="true">*</span></label>
          <select id="service" name="service" required value={service} onChange={(e) => setService(e.target.value)} className={field}>
            <option value="" disabled>Choose one</option>
            {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="vehicle" className={lbl}>Vehicle, boat or property (year, make, model or address)</label>
          <input id="vehicle" name="vehicle" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className={lbl}>What do you need done?</label>
        <textarea id="message" name="message" rows={5} className={field} />
        <p className="mt-1.5 text-sm">For plant or fleet incidents, include the number of vehicles and where they are parked.</p>
      </div>
      {status === 'error' && (
        <p role="alert" className="border-l-4 border-red-dark bg-paper p-4 font-semibold">{error} Please call {site.phone}.</p>
      )}
      <button type="submit" disabled={status === 'loading'} className="btn-red w-full sm:w-auto">
        {status === 'loading' ? 'Sending...' : 'Send Quote Request'}
      </button>
      <p className="text-sm">Fields marked * are required. We use your details only to answer your request. See our <a href="/privacy" className="link">privacy policy</a>.</p>
    </form>
  )
}
