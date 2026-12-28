import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../content/profile.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const update = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    if (status !== 'idle' && status !== 'sending') { setStatus('idle'); setError('') }
  }
  const submit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.error || 'Message delivery failed.')
      setForm({ name: '', email: '', message: '' })
      setStatus('sent')
    } catch (err) {
      setError(err.message || 'Message delivery failed. Please try again.')
      setStatus('error')
    }
  }
  return <main className="subpage contact-page">
    <Link className="back-link" to="/"><ArrowLeft size={14} />Home</Link>
    <p className="eyebrow">Get in touch</p>
    <h1 className="subpage-title">Contact<span>.</span></h1>
    <p className="subpage-intro">Have a project or a question? Send me a message.</p>
    <form className="contact-form" onSubmit={submit}>
      <label>Your name<input name="name" value={form.name} onChange={update} maxLength={100} autoComplete="name" required /></label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={update} maxLength={254} autoComplete="email" required /></label>
      <label>Message<textarea name="message" value={form.message} onChange={update} maxLength={3000} rows={7} required /></label>
      <button className="button button-primary" type="submit" disabled={status === 'sending'}><Send size={16} />{status === 'sending' ? 'Sending' : 'Send message'}</button>
      <div className="contact-feedback" aria-live="polite">{status === 'sent' && 'Your message was sent.'}{status === 'error' && error}</div>
    </form>
    <a className="inline-more" href={'mailto:' + profile.email}>Email me directly<ArrowUpRight size={14} /></a>
  </main>
}
