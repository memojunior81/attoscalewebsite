'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { MessageSquare, ClipboardList, FileText, HandshakeIcon, ArrowRight, Power, RefreshCw } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const steps = [
  { icon: MessageSquare, label: 'Contact Us', desc: 'Reach out by phone, email, WhatsApp, or form. We respond within 4 business hours.' },
  { icon: ClipboardList, label: 'Requirements Session', desc: 'A dedicated consultant works through your data volume, sensitivity, and uptime needs.' },
  { icon: FileText, label: 'Solution Design', desc: 'We propose the right combination of services — sized for your needs and budget.' },
  { icon: HandshakeIcon, label: 'Agreement & Onboarding', desc: 'Clear SLA, transparent pricing, no surprises. Onboarding handled by our team.' },
  { icon: ArrowRight, label: 'Migration & Setup', desc: 'Smooth migration with zero data loss. We test everything before you go live.' },
  { icon: Power, label: 'Go Live', desc: 'Your data is live in our facility. Full monitoring begins immediately.' },
  { icon: RefreshCw, label: 'Ongoing Partnership', desc: '24/7 monitoring, quarterly reviews, and a dedicated account contact who knows your business.' },
]

export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 lg:py-32 bg-surface-alt">
      <div className="max-w-[1000px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Client Journey
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            From First Contact to Ongoing Partnership
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            Seven steps. Clear process. No surprises.
          </p>
        </AnimatedSection>

        <div ref={ref} className="relative">
          {/* Timeline line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-border" />

          {/* Animated line fill */}
          <div
            className="absolute left-[23px] top-0 w-[2px] bg-gold transition-all duration-[1500ms] var(--ease-entrance)"
            style={{
              height: isInView ? '100%' : '0%',
            }}
          />

          <div className="relative space-y-0">
            {steps.map((step, i) => (
              <AnimatedSection key={i} delay={i * 120}>
                <div className="flex gap-6 pb-12 last:pb-0 relative">
                  <div className="shrink-0 relative z-10">
                    <div className="w-[48px] h-[48px] rounded-full bg-white border-2 border-border flex items-center justify-center transition-all duration-300">
                      <step.icon className="w-4 h-4 text-gold" />
                    </div>
                  </div>
                  <div className="pt-2.5">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gold-pale text-gold text-[11px] font-mono font-medium mb-1">
                      {i + 1}
                    </span>
                    <h3 className="text-base font-semibold text-ink mb-1">{step.label}</h3>
                    <p className="text-sm text-ink-mute leading-relaxed max-w-lg">{step.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
