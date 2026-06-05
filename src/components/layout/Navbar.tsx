'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const NAV_ITEMS = [
  {
    label: 'Solutions',
    href: '#services',
    children: [
      'Managed Data Hosting',
      'Colocation Services',
      'Connectivity',
      'Remote Hands',
      'Backup & Recovery',
      'Monitoring & Support',
    ],
  },
  {
    label: 'Industries',
    href: '#industries',
    children: [
      'Education',
      'Healthcare',
      'Government',
      'Financial Services',
      'NGOs',
      'Telecoms & ISPs',
      'Technology',
      'Enterprises',
      'SMEs',
    ],
  },
  { label: 'Infrastructure', href: '#globe' },
  { label: 'Resources', href: '#resources' },
  { label: 'Company', href: '#team' },
  { label: 'Support', href: '#contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeMega, setActiveMega] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {/* Utility Bar */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="h-8 bg-ink border-b border-white/5 flex items-center px-6 text-[11px] text-white/50 font-mono tracking-wider">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">🌐 English</span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
              System Status: Operational
            </span>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <a href="#contact" className="hover:text-white/80 transition-colors">Contact Us</a>
            <a href="#contact" className="hover:text-white/80 transition-colors">Support</a>
            <a href="#" className="hover:text-white/80 transition-colors hidden sm:inline">Customer Portal</a>
            <a href="tel:+233" className="hover:text-white/80 transition-colors hidden md:inline">📞 +233 000 0000</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'top-0' : 'top-8'
        }`}
      >
        <div
          className={`h-16 flex items-center px-6 transition-all duration-300 ${
            scrolled
              ? 'bg-white/90 backdrop-blur-xl border-b border-border shadow-[0_1px_8px_rgba(10,13,20,0.06)]'
              : 'bg-transparent'
          }`}
        >
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <span className={`text-xl font-display font-bold tracking-tight transition-colors ${
              scrolled ? 'text-ink' : 'text-white'
            }`}>
              Atto<span className="text-gold">S</span>
            </span>
            <span className={`hidden sm:inline text-[10px] font-mono tracking-widest uppercase transition-colors ${
              scrolled ? 'text-ink-mute' : 'text-white/40'
            }`}>
              Data Centre
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 ml-12">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveMega(item.label)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <button
                  className={`px-3 py-2 text-[13px] font-medium rounded-[4px] transition-colors flex items-center gap-1 ${
                    scrolled
                      ? 'text-ink-soft hover:text-ink hover:bg-surface-alt'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3" />}
                </button>

                {/* Mega Menu */}
                {item.children && activeMega === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-[640px] bg-white rounded-lg shadow-[0_8px_32px_rgba(10,13,20,0.12)] border border-border p-6 grid grid-cols-2 gap-2">
                    {item.children.map((child) => (
                      <a
                        key={child}
                        href="#"
                        className="block px-3 py-2 text-sm text-ink-soft hover:text-ink hover:bg-gold-pale rounded-[4px] transition-colors"
                      >
                        {child}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="ml-auto flex items-center gap-3">
            <button
              onClick={() => {
                const event = new CustomEvent('opensearch')
                window.dispatchEvent(event)
              }}
              className={`p-2 rounded-[4px] transition-colors ${
                scrolled
                  ? 'text-ink-mute hover:text-ink hover:bg-surface-alt'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>
            <span className={`hidden lg:inline text-[11px] font-mono transition-colors ${
              scrolled ? 'text-ink-mute/60' : 'text-white/30'
            }`}>
              ⌘K
            </span>
            <Button variant={scrolled ? 'primary' : 'secondary'} size="sm" href="#contact">
              Talk to Sales
            </Button>
            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-[4px] transition-colors ${
                scrolled
                  ? 'text-ink-mute hover:text-ink'
                  : 'text-white/70 hover:text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-ink/80 backdrop-blur-2xl"
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white p-8 transition-all duration-300 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-6 mt-12">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  className="text-lg font-medium text-ink hover:text-gold transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
                {item.children && (
                  <div className="mt-2 ml-4 flex flex-col gap-2">
                    {item.children.map((child) => (
                      <a
                        key={child}
                        href="#"
                        className="text-sm text-ink-mute hover:text-ink transition-colors"
                      >
                        {child}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-border">
              <Button variant="primary" className="w-full" href="#contact">
                Talk to Sales
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
