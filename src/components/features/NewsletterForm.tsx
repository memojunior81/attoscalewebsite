'use client'

import { useState } from 'react'
import { Loader2, Check } from 'lucide-react'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/newsletter' as any, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (res.status === 409) {
        setErrorMsg('You are already subscribed.')
        setStatus('error')
        return
      }

      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setErrorMsg('Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex items-center gap-2 text-teal text-sm">
        <Check className="w-4 h-4" />
        Subscribed successfully
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="flex-1 px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-[4px] text-white placeholder:text-white/20 focus:outline-none focus:border-gold/40 transition-colors"
        required
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="px-4 py-2 bg-gold text-ink text-sm font-medium rounded-[4px] hover:bg-gold/90 transition-colors disabled:opacity-60"
      >
        {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Subscribe'}
      </button>
    </form>
  )
}
