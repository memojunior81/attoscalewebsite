'use client'

import { AnimatedSection } from '@/components/ui/AnimatedSection'

export function TrustBar() {
  return (
    <section className="bg-ink border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        <AnimatedSection>
          <p className="text-center text-sm text-white/40 mb-6 font-mono tracking-wide">
            Trusted by schools, hospitals, fintechs, and enterprises across Ghana
          </p>
        </AnimatedSection>
        <AnimatedSection delay={150}>
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />

            <div className="flex gap-12 animate-marquee py-2">
              {[
                'Schools',
                'Hospitals',
                'Fintechs',
                'NGOs',
                'Government',
                'Banks',
                'Universities',
                'ISPs',
                'Enterprises',
                'SMEs',
              ].map((item, i) => (
                <span
                  key={i}
                  className="text-white/20 text-sm font-medium whitespace-nowrap tracking-wider uppercase text-[11px] font-mono"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
