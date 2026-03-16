import Section from '../components/Section'
import Button from '../components/Button'
import Toast from '../components/Toast'
import { useState } from 'react'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [loading, setLoading] = useState(false)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    if (!form.name.trim()) return 'Please enter your name.'
    if (!emailOk) return 'Please enter a valid email.'
    if (form.message.trim().length < 10) return 'Message should be at least 10 characters.'
    return null
  }

  const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  const error = validate()
  if (error) return setToast({ type: 'error', message: error })
  setLoading(true)

  try {
    await emailjs.send(
      'service_mkukz4n',   // e.g. service_abc123
      'template_oj7p893',  // e.g. template_xyz456
      {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
        sent_at: new Date().toLocaleString(),
      },
                    // { name, email, message }
      'u2c4jEyXcJk87L10B'    // e.g. your public key from EmailJS dashboard
    )

    setToast({ type: 'success', message: 'Thanks! I will get back to you soon.' })
    setForm({ name: '', email: '', message: '' })
  } catch (err) {
    console.error(err)
    setToast({ type: 'error', message: 'Something went wrong. Please try again.' })
  } finally {
    setLoading(false)
  }
}
  return (
    <Section id="contact" title="Contact" className="bg-[#0a0a0a]">
      <form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-4 rounded-2xl border border-border p-6">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm">Name</label>
          <input id="name" name="name" value={form.name} onChange={onChange} required
            className="w-full rounded-xl border border-border bg-background px-3 py-2 outline-none focus-visible:ring-2 ring-primary" placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={onChange} required
            className="w-full rounded-xl border border-border bg-background px-3 py-2 outline-none focus-visible:ring-2 ring-primary" placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-sm">Message</label>
          <textarea id="message" name="message" rows={5} value={form.message} onChange={onChange} required
            className="w-full rounded-xl border border-border bg-background px-3 py-2 outline-none focus-visible:ring-2 ring-primary" placeholder="How can I help?" />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted">I aim to reply within 24–48 hours.</p>
          <Button>{loading ? 'Sending…' : 'Send'}</Button>
        </div>
      </form>
      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </Section>
  )
}
