'use client'

import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NewsletterForm } from '@/components/features/NewsletterForm'

const FOOTER_LINKS = {
  Solutions: [
    'Managed Data Hosting',
    'Colocation Services',
    'Connectivity',
    'Remote Hands',
    'Backup & Recovery',
    'Monitoring & Support',
  ],
  Company: [
    'About Us',
    'Leadership',
    'Careers',
    'Partners',
    'News',
    'Sustainability',
  ],
  Resources: [
    'Blog',
    'Guides',
    'FAQs',
    'Documentation',
    'Case Studies',
    'System Status',
  ],
  Support: [
    'Help Centre',
    'Customer Portal',
    'Contact',
    'Schedule Consultation',
    'Talk to Sales',
  ],
}

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-ink text-white">
      <div className="max-w-[1400px] mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <a href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="text-2xl font-display font-bold">
                Atto<span className="text-gold">S</span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-4">
              Ghana-owned data infrastructure powering the digital future of Ghana&apos;s enterprises,
              schools, hospitals, and government institutions.
            </p>
            <span className="inline-block px-3 py-1 text-[10px] font-mono tracking-widest uppercase border border-gold/30 text-gold rounded-[2px]">
              Ghana-Owned · Ghana-Powered
            </span>
            <div className="flex gap-3 mt-6">
              {['LinkedIn', 'X', 'Facebook', 'Instagram', 'YouTube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 flex items-center justify-center rounded-[4px] bg-white/5 text-white/40 hover:bg-gold/20 hover:text-gold text-[10px] font-mono transition-all"
                >
                  {s[0]}
                </a>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-[11px] font-mono tracking-widest uppercase text-white/40 mb-3">
                Stay Updated
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[11px] font-mono tracking-widest uppercase text-white/40 mb-4">
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/30 font-mono">
          <span>&copy; 2025 AttoScale Data Centre. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookie Preferences</a>
            <a href="#" className="hover:text-white/60 transition-colors">DPA</a>
          </div>
          <button
            onClick={scrollToTop}
            className={`flex items-center gap-1.5 hover:text-white/60 transition-all ${
              showBackToTop ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Back to Top <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  )
}
