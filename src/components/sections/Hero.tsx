'use client'

import { Button } from '@/components/ui/Button'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] bg-ink overflow-hidden flex items-center">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-radial from-gold/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-radial from-teal/8 to-transparent blur-3xl pointer-events-none" />

      {/* 3D Network mesh background */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 1440 900" fill="none" className="w-full h-full">
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="1440" height="900" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <AnimatedSection>
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 text-[11px] font-mono tracking-widest uppercase border border-gold/40 text-gold rounded-[2px] mb-8">
                🇬🇭 Ghana-Owned · Accra, Ghana
              </span>

              <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-display font-bold leading-[1.1] tracking-tight text-white mb-4">
                Ghana&apos;s Trusted{' '}
                <span className="text-gold">Data Infrastructure</span>{' '}
                Partner
              </h1>

              <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-lg">
                Secure hosting, reliable colocation, and enterprise-grade infrastructure —{' '}
                built for organisations that cannot afford downtime.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Button variant="primary" size="lg" href="#services">
                  Explore Solutions →
                </Button>
                <Button variant="secondary" size="lg" href="#contact">
                  Talk to Sales
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  '✓ Ghana-Based',
                  '✓ 24/7 Support',
                  '✓ Enterprise Ready',
                  '✓ Data Sovereignty',
                ].map((chip) => (
                  <span
                    key={chip}
                    className="px-3 py-1.5 text-[12px] text-white/60 border border-white/10 rounded-full"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right Visual */}
          <AnimatedSection delay={200}>
            <div className="relative hidden lg:block">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gradient-to-br from-gold/5 via-ink to-teal/5 border border-white/10">
                {/* Abstract node mesh */}
                <svg viewBox="0 0 600 450" className="w-full h-full opacity-60">
                  {/* Connection lines */}
                  <g stroke="rgba(201,150,58,0.3)" strokeWidth="1">
                    <line x1="200" y1="100" x2="350" y2="200" />
                    <line x1="350" y1="200" x2="300" y2="350" />
                    <line x1="300" y1="350" x2="150" y2="300" />
                    <line x1="150" y1="300" x2="200" y2="100" />
                    <line x1="200" y1="100" x2="400" y2="80" />
                    <line x1="400" y1="80" x2="500" y2="180" />
                    <line x1="500" y1="180" x2="350" y2="200" />
                    <line x1="400" y1="80" x2="450" y2="280" />
                    <line x1="450" y1="280" x2="300" y2="350" />
                    <line x1="150" y1="300" x2="100" y2="150" />
                    <line x1="100" y1="150" x2="200" y2="100" />
                  </g>
                  {/* Nodes */}
                  {[
                    [200, 100],
                    [350, 200],
                    [300, 350],
                    [150, 300],
                    [400, 80],
                    [500, 180],
                    [450, 280],
                    [100, 150],
                  ].map(([cx, cy], i) => (
                    <g key={i}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={i === 0 ? 8 : 4}
                        fill={i === 0 ? '#C9963A' : '#0A7B6B'}
                        opacity={i === 0 ? 1 : 0.6}
                      />
                      {i === 0 && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={14}
                          fill="none"
                          stroke="#C9963A"
                          strokeWidth="1"
                          opacity="0.4"
                        >
                          <animate
                            attributeName="r"
                            values="14;20;14"
                            dur="3s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.4;0;0.4"
                            dur="3s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                    </g>
                  ))}
                </svg>

                {/* Glow accent */}
                <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-ink/80 backdrop-blur-md border border-white/10 rounded-[4px] text-[10px] font-mono text-white/40">
                  Accra Node · Active
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
