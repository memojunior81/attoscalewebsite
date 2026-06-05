'use client'

import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const gallery = [
  { label: 'Server Corridor', desc: 'Rack corridor with ambient teal lighting' },
  { label: 'Operations Centre', desc: 'NOC team monitoring infrastructure' },
  { label: 'Engineer Detail', desc: 'Hands-on equipment maintenance' },
  { label: 'Power Infrastructure', desc: 'UPS and cooling systems' },
  { label: 'Security', desc: 'Access control and biometrics' },
  { label: 'Facility Overview', desc: 'Wide shot of the data centre floor' },
]

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Gallery
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold text-ink leading-[1.15] mb-4 max-w-2xl">
            Our Facility
          </h2>
          <p className="text-ink-mute max-w-xl mb-16 text-base leading-relaxed">
            A premium data centre built to international standards, right here in Ghana.
          </p>
        </AnimatedSection>

        {/* Row 1 */}
        <div className="grid grid-cols-3 gap-3 mb-3">
          {gallery.slice(0, 3).map((item, i) => (
            <AnimatedSection key={i} delay={i * 80}>
              <button
                onClick={() => setLightbox(i)}
                className="group relative aspect-[4/3] rounded-[4px] overflow-hidden bg-surface-alt border border-border w-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-ink/5 to-teal/5 group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-300 flex items-end p-4">
                  <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white text-sm font-medium">{item.label}</p>
                    <p className="text-white/60 text-xs">{item.desc}</p>
                  </div>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>

        {/* Row 2 - 3 equal */}
        <div className="grid grid-cols-3 gap-3 mb-3">
          {gallery.slice(3, 6).map((item, i) => (
            <AnimatedSection key={i} delay={200 + i * 80}>
              <button
                onClick={() => setLightbox(i + 3)}
                className="group relative aspect-[4/3] rounded-[4px] overflow-hidden bg-surface-alt border border-border w-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal/5 via-ink/5 to-gold/5 group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-300 flex items-end p-4">
                  <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white text-sm font-medium">{item.label}</p>
                    <p className="text-white/60 text-xs">{item.desc}</p>
                  </div>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-xl flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setLightbox(lightbox > 0 ? lightbox - 1 : gallery.length - 1)
            }}
            className="absolute left-6 text-white/60 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div
            className="w-full max-w-4xl aspect-video rounded-lg bg-gradient-to-br from-gold/10 via-ink to-teal/10 border border-white/10 mx-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-xl font-display text-white mb-2">{gallery[lightbox].label}</p>
              <p className="text-white/50 text-sm">{gallery[lightbox].desc}</p>
              <p className="text-white/20 text-xs mt-4 font-mono">{lightbox + 1} / {gallery.length}</p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setLightbox(lightbox < gallery.length - 1 ? lightbox + 1 : 0)
            }}
            className="absolute right-6 text-white/60 hover:text-white transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </section>
  )
}
