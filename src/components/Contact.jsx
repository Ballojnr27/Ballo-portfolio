import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { PROFILE, SOCIALS } from '../data/portfolio.js'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

const INITIAL_FORM = { name: '', email: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CONTACT_CARDS = [
  { icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  {
    icon: Phone,
    label: 'Phone',
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone.replace(/\s/g, '')}`,
  },
  { icon: MapPin, label: 'Location', value: PROFILE.location },
]

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [feedback, setFeedback] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (status !== 'idle') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (status === 'sending') return

    if (!ACCESS_KEY) {
      setStatus('error')
      setFeedback(
        'Form key is not configured yet. Please email me directly at ' + PROFILE.email + '.',
      )
      return
    }

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!name || !email || !message) {
      setStatus('error')
      setFeedback('Please fill in your name, email, and message.')
      return
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus('error')
      setFeedback('Please enter a valid email address.')
      return
    }

    const isBot = event.currentTarget.elements.botcheck?.checked === true

    setStatus('sending')
    setFeedback('')

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name,
          email,
          message,
          from_name: 'Portfolio Contact Form',
          subject: `New portfolio message from ${name}`,
          botcheck: isBot ? 'on' : '',
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus('success')
        setFeedback("Message sent successfully! I'll get back to you as soon as possible.")
        setForm(INITIAL_FORM)
      } else {
        setStatus('error')
        setFeedback(data.message || 'Something went wrong. Please try again or email me directly.')
      }
    } catch (error) {
      setStatus('error')
      setFeedback(
        error.name === 'AbortError'
          ? 'The request timed out. Please try again or email me directly.'
          : 'Network error — please check your connection and try again.',
      )
    } finally {
      clearTimeout(timeoutId)
    }
  }

  return (
    <section id="contact">
      <div className="section">
        <SectionHeading
          eyebrow="05. Contact"
          title="Let's work together"
          subtitle="Hiring for a backend role, need a Laravel API built, or want mentoring? My inbox is always open."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          {/* Direct info */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              {CONTACT_CARDS.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {label}
                      </span>
                      <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {value}
                      </span>
                    </span>
                  </>
                )

                const classes =
                  'card card-hover flex items-center gap-4 p-4 text-left dark:hover:bg-slate-900'

                return href ? (
                  <a key={label} href={href} className={classes}>
                    {content}
                  </a>
                ) : (
                  <div key={label} className={classes}>
                    {content}
                  </div>
                )
              })}

              <div className="card p-4">
                <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Socials
                </span>
                <div className="mt-2 flex gap-3">
                  <a
                    href={SOCIALS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                  >
                    LinkedIn
                  </a>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <a
                    href={SOCIALS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                  >
                    GitHub
                  </a>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <a
                    href={SOCIALS.x}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                  >
                    X (Twitter)
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="card h-full p-7"
              noValidate
              aria-busy={status === 'sending'}
            >
              {/* Web3Forms honeypot — hidden from humans, checked by bots */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about the role, project, or how I can help…"
                  value={form.message}
                  onChange={handleChange}
                  className="input-field resize-y"
                />
              </div>

              {/* Feedback states */}
              <div aria-live="polite">
                {status === 'success' && (
                  <p className="mt-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    {feedback}
                  </p>
                )}
                {status === 'error' && (
                  <p className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {feedback}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-blue-500 dark:shadow-blue-500/25 dark:hover:bg-blue-400"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
