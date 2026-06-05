'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X, Command, Server, Building2, HelpCircle, FileText, Phone } from 'lucide-react'

const searchData = [
  { category: 'Services', icon: Server, items: ['Managed Data Hosting', 'Colocation Services', 'Connectivity', 'Remote Hands', 'Backup & Recovery', 'Monitoring & Support'] },
  { category: 'Industries', icon: Building2, items: ['Education', 'Healthcare', 'Government', 'Financial Services', 'NGOs', 'Telecoms', 'Technology', 'Enterprises', 'SMEs'] },
  { category: 'FAQs', icon: HelpCircle, items: ['Do you offer 99.9% SLA?', 'How does colocation work?', 'What are your security protocols?', 'How fast is your support?', 'Is my data safe in Ghana?'] },
  { category: 'Resources', icon: FileText, items: ['Choosing a Data Centre Guide', 'Backup Strategy for SMEs', 'Understanding Colocation', 'Data Sovereignty in Ghana'] },
  { category: 'Contact', icon: Phone, items: ['Talk to Sales', 'Schedule Consultation', 'Support Request'] },
]

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape') setIsOpen(false)
    }
    const onSearch = () => setIsOpen(true)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('opensearch', onSearch)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('opensearch', onSearch)
    }
  }, [])

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100)
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const lowerQuery = query.toLowerCase()
  const results = query
    ? searchData
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => item.toLowerCase().includes(lowerQuery)),
        }))
        .filter((g) => g.items.length > 0)
    : []

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[90] transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

        {/* Panel */}
        <div
          className={`absolute top-[15vh] left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 transition-all duration-300 ${
            isOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
          }`}
        >
          <div className="bg-white rounded-xl shadow-[0_24px_80px_rgba(10,13,20,0.25)] overflow-hidden">
            {/* Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <Search className="w-5 h-5 text-ink-mute shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, guides, FAQs..."
                className="flex-1 text-lg text-ink placeholder:text-ink-mute/40 bg-transparent outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono text-ink-mute bg-surface-alt border border-border rounded-[2px]">
                ESC
              </kbd>
              <button onClick={() => setIsOpen(false)} className="text-ink-mute hover:text-ink transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results */}
            {query && (
              <div className="max-h-[50vh] overflow-y-auto p-4">
                {results.length === 0 ? (
                  <p className="text-center text-sm text-ink-mute py-8">
                    No results found for &quot;{query}&quot;
                  </p>
                ) : (
                  <div className="space-y-4">
                    {results.map((group) => (
                      <div key={group.category}>
                        <div className="flex items-center gap-2 mb-2">
                          <group.icon className="w-3.5 h-3.5 text-ink-mute" />
                          <span className="text-[10px] font-mono tracking-widest uppercase text-ink-mute">
                            {group.category}
                          </span>
                        </div>
                        <div className="space-y-0.5">
                          {group.items.map((item) => (
                            <a
                              key={item}
                              href="#"
                              className="block px-3 py-2.5 text-sm text-ink-soft hover:bg-gold-pale hover:text-ink rounded-[4px] transition-colors"
                              onClick={() => setIsOpen(false)}
                            >
                              {item}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!query && (
              <div className="p-4">
                <p className="text-[10px] font-mono tracking-widest uppercase text-ink-mute mb-3">
                  Quick Links
                </p>
                <div className="grid sm:grid-cols-2 gap-1">
                  {['Talk to Sales', 'View Services', 'Customer Portal', 'System Status'].map((link) => (
                    <a
                      key={link}
                      href="#"
                      className="flex items-center gap-2 px-3 py-2.5 text-sm text-ink-soft hover:bg-gold-pale rounded-[4px] transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
