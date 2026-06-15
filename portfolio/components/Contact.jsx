'use client'

import { useState } from 'react'
import { Mail, MapPin, Send, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import Reveal from './Reveal'
import TerminalWindow from './TerminalWindow'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error('Request failed')

      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 max-w-6xl mx-auto px-6 md:px-10">
      <Reveal>
        <p className="eyebrow mb-3">Contact</p>
        <h2 className="font-body font-bold text-3xl md:text-4xl mb-3">Let&apos;s work together</h2>
        <p className="text-muted max-w-xl mb-12">
          Have an internship opening or want to chat about my work? Send me a message below.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10">
        <Reveal>
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-panel border border-line flex items-center justify-center text-cyan">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-sm text-muted">Email</p>
                <p className="font-medium">ridmidissanayake1@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-panel border border-line flex items-center justify-center text-cyan">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-sm text-muted">Location</p>
                <p className="font-medium">Sri Lanka</p>
              </div>
            </div>

            <TerminalWindow title="status.log" className="mt-4">
              <p className="text-muted">$ check_availability --intern</p>
              <p className="text-pass mt-1">✓ open_to_internships: true</p>
              <p className="text-pass">✓ response_time: ~1 business day</p>
            </TerminalWindow>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="bg-panel border border-line rounded-xl p-6 space-y-5">
            <div>
              <label htmlFor="name" className="block font-mono text-xs text-muted mb-2">
                name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-deep border border-line rounded-lg px-4 py-3 text-sm focus:border-cyan outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block font-mono text-xs text-muted mb-2">
                email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full bg-deep border border-line rounded-lg px-4 py-3 text-sm focus:border-cyan outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-mono text-xs text-muted mb-2">
                message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about the opportunity..."
                className="w-full bg-deep border border-line rounded-lg px-4 py-3 text-sm focus:border-cyan outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-cyan text-deep font-medium shadow-glow hover:bg-cyan-dim transition-colors disabled:opacity-60"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={18} /> Send message
                </>
              )}
            </button>

            {status === 'success' && (
              <p className="flex items-center gap-2 text-sm text-pass">
                <CheckCircle2 size={16} /> Message sent — thanks for reaching out!
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-2 text-sm text-red-400">
                <XCircle size={16} /> Something went wrong. Please email me directly instead.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
