'use client'

import { MapPin, HeadphonesIcon, Gauge, ShieldCheck, FileText, TrendingUp } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const pillars = [
  {
    icon: MapPin,
    title: 'Data Stays in Ghana',
    desc: 'Your data never crosses Ghana\'s borders without your explicit approval. Sovereignty is our promise.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Real Local Support',
    desc: 'Call or message real Ghanaian engineers — not a chatbot in another timezone. We are here, always.',
  },
  {
    icon: Gauge,
    title: 'Built for Uptime',
    desc: 'Redundant power, cooling, and connectivity designed for zero-tolerance availability.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    desc: 'Physical, network, and data security at every layer. Compliance-ready infrastructure.',
  },
  {
    icon: FileText,
    title: 'Transparent Pricing',
    desc: 'No hidden charges. Clear SLAs. You always know what you are paying for and why.',
  },
  {
    icon: TrendingUp,
    title: 'Grows With You',
    desc: 'Start with what you need. Scale up as your organisation grows — without changing providers.',
  },
]

export function WhyAttoS() {
  return (
    <section className="py-24 lg:py-32 bg-surface-alt">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Why AttoS
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            Built Different. Built for Ghana.
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            Six pillars that define every decision we make and every service we deliver.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <AnimatedSection key={i} delay={i * 80}>
              <div className="flex gap-5">
                <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-[4px] bg-gold-pale text-gold">
                  <pillar.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-ink mb-1.5">{pillar.title}</h3>
                  <p className="text-sm text-ink-mute leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
