import { useRef, useState } from 'react'
import { EMAIL } from './siteConfig'

const idleStatus = { state: 'idle', message: '' }
const SUBMIT_TIMEOUT_MS = 20000

export default function ContactForm() {
  const [status, setStatus] = useState(idleStatus)
  const [submitting, setSubmitting] = useState(false)
  const submittingRef = useRef(false)

  async function handleSubmit(event) {
    event.preventDefault()

    // Guard against a fast double click or Enter repeat before React re-renders
    // the disabled button.
    if (submittingRef.current) {
      return
    }

    const form = event.currentTarget
    submittingRef.current = true
    setSubmitting(true)
    setStatus({ state: 'sending', message: 'Sending your message.' })

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS)

    try {
      const body = new URLSearchParams(new FormData(form)).toString()
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        signal: controller.signal,
      })

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`)
      }

      form.reset()
      setStatus({
        state: 'success',
        message: 'Thanks - your message has been sent. We aim to reply within 2 business days.',
      })
    } catch (error) {
      console.error('Contact form submission failed', error)
      const isAbortError = error instanceof Error && error.name === 'AbortError'
      const message = isAbortError
        ? `The request timed out. Please email ${EMAIL} instead.`
        : `Sorry, the form could not be sent. Please email ${EMAIL} instead.`
      setStatus({ state: 'error', message })
    } finally {
      window.clearTimeout(timeoutId)
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      name="contact"
      method="POST"
      action="/thanks"
      data-netlify="true"
      netlify-honeypot="bot-field"
      aria-labelledby="contact-form-title"
      aria-busy={submitting}
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="contact" />

      <p className="form-honeypot" aria-hidden="true">
        <label htmlFor="contact-bot-field">Leave this field empty</label>
        <input id="contact-bot-field" name="bot-field" tabIndex={-1} autoComplete="off" />
      </p>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-phone">
            Phone <span>(optional)</span>
          </label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="form-field">
          <label htmlFor="contact-service">
            Service <span>(optional)</span>
          </label>
          <select id="contact-service" name="service" defaultValue="" autoComplete="off">
            <option value="" disabled>
              Select a service
            </option>
            <option value="Website">Website</option>
            <option value="Web application">Web application</option>
            <option value="Custom software">Custom software</option>
            <option value="Not sure">Not sure</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows="5"
          required
          autoComplete="off"
          placeholder="The goal, who will use it, and anything already in place."
        />
      </div>

      <div className="form-field">
        <label htmlFor="contact-deadline">
          Deadline <span>(optional)</span>
        </label>
        <input
          id="contact-deadline"
          name="deadline"
          type="text"
          autoComplete="off"
          placeholder="e.g. Before the next school term"
        />
      </div>

      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? 'Sending.' : 'Send message'}
        </button>
        <p className="form-status" role="status" aria-live="polite" data-state={status.state}>
          {status.message}
        </p>
      </div>
    </form>
  )
}
