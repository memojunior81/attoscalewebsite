'use client'

import { useState } from 'react'
import { Phone, Mail, MessageCircle, MapPin, Clock, Send, Loader2 } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { createClient } from '@/shared/supabase/client'
import type { Database } from '@/shared/types/database'

const services = [
  'Managed Data Hosting',
  'Colocation Services',
  'Connectivity',
  'Remote Hands',
  'Backup & Recovery',
  'Monitoring & Support',
  'Not Sure Yet',
]

export function Contact() {
  const [form, setForm] = useState({ name: '', organisation: '', email: '', phone: '', service: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.')
      return
    }
    setSubmitting(true)
    setError('')

    try {
      const supabase = createClient()
      const { error: dbError } = await supabase
        .from('contacts' as any)
        .insert({
          name: form.name,
          organisation: form.organisation || null,
          email: form.email,
          phone: form.phone || null,
          service_interest: form.service || null,
          message: form.message,
        } as any)
      if (dbError) throw dbError
      setDone(true)
    } catch {
      setError('Something went wrong. Please try again or email us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Contact
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            Let&apos;s Talk About Your Infrastructure
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            Every conversation starts with understanding your needs. Reach out any way that works for you.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            {done ? (
              <AnimatedSection>
                <div className="p-12 bg-gold-pale border border-gold/30 rounded-[4px] text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/20 flex items-center justify-center">
                    <Send className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="text-xl font-semibold text-ink mb-2">Thank You</h3>
                  <p className="text-ink-mute">
                    We&apos;ll be in touch within 4 business hours.
                  </p>
                </div>
              </AnimatedSection>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-[4px] text-sm bg-white text-ink placeholder:text-ink-mute/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">Organisation</label>
                    <input
                      type="text"
                      value={form.organisation}
                      onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-[4px] text-sm bg-white text-ink placeholder:text-ink-mute/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="Company or institution"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-[4px] text-sm bg-white text-ink placeholder:text-ink-mute/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="you@organisation.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-[4px] text-sm bg-white text-ink placeholder:text-ink-mute/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                      placeholder="+233 XX XXX XXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Service of Interest</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3 border border-border rounded-[4px] text-sm bg-white text-ink focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                  >
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-[4px] text-sm bg-white text-ink placeholder:text-ink-mute/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all resize-none"
                    placeholder="Tell us about your infrastructure needs..."
                  />
                </div>
                {error && (
                  <p className="text-sm text-accent-red">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3 bg-gold text-ink font-medium rounded-[4px] hover:bg-gold/90 transition-all duration-200 active:scale-[0.97] disabled:opacity-60 inline-flex items-center gap-2"
                >
                  {submitting ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                  ) : (
                    <><Send className="w-4 h-4" /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Channels */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedSection delay={200}>
              <a href="tel:+233" className="flex items-center gap-4 p-4 border border-border rounded-[4px] hover:border-gold/30 transition-colors group">
                <div className="w-12 h-12 flex items-center justify-center rounded-[4px] bg-gold-pale text-gold group-hover:bg-gold-soft transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono tracking-widest uppercase text-ink-mute/60 mb-0.5">Phone</p>
                  <p className="text-sm font-medium text-ink">+233 000 0000</p>
                </div>
              </a>
            </AnimatedSection>

            <AnimatedSection delay={250}>
              <a href="mailto:hello@attoscale.com" className="flex items-center gap-4 p-4 border border-border rounded-[4px] hover:border-gold/30 transition-colors group">
                <div className="w-12 h-12 flex items-center justify-center rounded-[4px] bg-gold-pale text-gold group-hover:bg-gold-soft transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono tracking-widest uppercase text-ink-mute/60 mb-0.5">Email</p>
                  <p className="text-sm font-medium text-ink">hello@attoscale.com</p>
                </div>
              </a>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <a href="#" className="flex items-center gap-4 p-4 border border-border rounded-[4px] hover:border-gold/30 transition-colors group">
                <div className="w-12 h-12 flex items-center justify-center rounded-[4px] bg-teal-pale text-teal group-hover:bg-teal-soft transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono tracking-widest uppercase text-ink-mute/60 mb-0.5">WhatsApp</p>
                  <p className="text-sm font-medium text-teal">Chat with us</p>
                </div>
              </a>
            </AnimatedSection>

            <AnimatedSection delay={350}>
              <div className="flex items-center gap-4 p-4 border border-border rounded-[4px]">
                <div className="w-12 h-12 flex items-center justify-center rounded-[4px] bg-surface-alt text-ink-mute">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono tracking-widest uppercase text-ink-mute/60 mb-0.5">Address</p>
                  <p className="text-sm font-medium text-ink">Accra, Ghana</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="flex items-center gap-4 p-4 border border-border rounded-[4px]">
                <div className="w-12 h-12 flex items-center justify-center rounded-[4px] bg-surface-alt text-ink-mute">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono tracking-widest uppercase text-ink-mute/60 mb-0.5">Office Hours</p>
                  <p className="text-sm font-medium text-ink">Mon–Fri: 8am–6pm GMT</p>
                  <p className="text-xs text-ink-mute">Support: 24/7</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Map */}
            <AnimatedSection delay={450}>
              <div className="aspect-[16/9] rounded-[4px] bg-ink border border-border overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-6 h-6 text-gold/50 mx-auto mb-2" />
                  <p className="text-white/30 text-xs font-mono">Accra, Ghana</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
