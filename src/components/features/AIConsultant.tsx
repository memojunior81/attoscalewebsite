'use client'

import { useState, useEffect, useRef } from 'react'
import { X, Send, Loader2, MessageSquare } from 'lucide-react'

const GREETING = 'Hello! I\'m the AttoS AI Consultant. How can I help you today? You can ask about our services, pricing, or anything about our infrastructure.'

const AUTO_REPLIES: Record<string, string> = {
  colocation: 'Colocation means housing your own servers in our secure, climate-controlled facility. You retain full control of your hardware while we provide power, cooling, connectivity, and 24/7 physical security. It is ideal for organisations that already own their servers but need enterprise-grade facilities.',
  hosting: 'Managed Data Hosting is our fully managed service where we handle everything — storage, security, backups, and monitoring. You focus on your business while we manage the infrastructure. It starts from competitive rates. Would you like a consultation to discuss your specific needs?',
  pricing: 'Our pricing is transparent and tailored to your specific needs. We offer managed hosting, colocation, and connectivity — each priced based on your requirements. The best way to get an accurate quote is to schedule a quick consultation. Would you like me to help you book one?',
  pricing2: 'We believe in transparent pricing with no hidden charges. Every service comes with a clear SLA. Contact our sales team for a custom quote tailored to your organisation.',
  support: 'We offer 24/7 support with real Ghanaian engineers. You can reach us by phone, email, or through the customer portal. Our average response time is under 30 minutes for critical issues.',
  security: 'Security is at the core of everything we do. Our facility features multi-layer physical security, biometric access control, 24/7 CCTV monitoring, and robust network security. All data stays in Ghana unless you explicitly approve otherwise.',
  contact: 'You can reach us at hello@attoscale.com, call +233 000 0000, or use the contact form on this page. Our team responds within 4 business hours.',
}

function getAutoReply(message: string): string {
  const lower = message.toLowerCase()
  for (const [key, reply] of Object.entries(AUTO_REPLIES)) {
    if (lower.includes(key)) return reply
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Hello! Welcome to AttoS. How can I assist you with your infrastructure needs today?'
  }
  if (lower.includes('thank')) {
    return 'You are welcome! Is there anything else I can help you with?'
  }
  if (lower.includes('price') || lower.includes('cost') || lower.includes('how much')) {
    return AUTO_REPLIES.pricing
  }
  return 'Thank you for your question. For the most accurate and detailed information, I recommend speaking with our team. Would you like me to help you schedule a consultation, or is there something specific about our services I can explain?'
}

export function AIConsultant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: GREETING },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = async () => {
    if (!input.trim() || isTyping) return

    const userMsg = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }])
    setIsTyping(true)

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600))

    const reply = getAutoReply(userMsg)
    setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    setIsTyping(false)
  }

  return (
    <>
      {/* Collapsed button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-ink border border-gold/20 shadow-[0_8px_32px_rgba(10,13,20,0.25)] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-[0.97] ${
          isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
        aria-label="Open AI Consultant"
      >
        <div className="relative">
          <span className="text-lg font-display font-bold text-gold">A</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-teal animate-pulse" />
        </div>
      </button>

      {/* Panel */}
      <div
        className={`fixed bottom-6 right-6 z-50 transition-all duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] origin-bottom-right ${
          isOpen
            ? 'scale-100 opacity-100 pointer-events-auto'
            : 'scale-[0.92] opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-[380px] h-[540px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)] bg-black/90 backdrop-blur-2xl border border-gold/15 rounded-xl shadow-[0_8px_32px_rgba(10,13,20,0.3)] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-ink border border-gold/20 flex items-center justify-center">
                <span className="text-xs font-display font-bold text-gold">A</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">AttoS AI Consultant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                  <span className="text-[10px] text-white/40 font-mono tracking-wider">Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/30 hover:text-white/70 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gold text-ink rounded-[4px] rounded-br-[2px]'
                      : 'bg-white/10 text-white/80 rounded-[4px] rounded-bl-[2px]'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 text-white/50 px-4 py-2.5 rounded-[4px] rounded-bl-[2px] text-sm">
                  <span className="inline-flex gap-1">
                    <span className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-5 py-4 border-t border-white/10">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about our services..."
                className="flex-1 bg-white/5 border border-white/10 rounded-[4px] px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-gold/40 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 flex items-center justify-center bg-gold text-ink rounded-[4px] hover:bg-gold/90 transition-colors disabled:opacity-40"
              >
                {isTyping ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: expand to full screen */}
      <style jsx>{`
        @media (max-width: 480px) {
          div[class*="origin-bottom-right"] > div {
            width: calc(100vw - 2rem) !important;
            max-height: calc(100vh - 2rem) !important;
            right: 1rem;
          }
        }
      `}</style>
    </>
  )
}
