'use client'

import { AnimatedSection } from '@/components/ui/AnimatedSection'

const regions = [
  { name: 'West Africa', status: 'Primary', latency: '5ms', msg: 'Primary connectivity hub for Ghana and neighbouring regions.' },
  { name: 'North Africa', status: 'Connected', latency: '35ms', msg: 'Growing connectivity corridor through Mediterranean routes.' },
  { name: 'Europe', status: 'Connected', latency: '85ms', msg: 'Direct peering with major European internet exchanges.' },
  { name: 'North America', status: 'Connected', latency: '140ms', msg: 'Transatlantic connectivity for global business operations.' },
  { name: 'Asia Pacific', status: 'Connected', latency: '200ms', msg: 'Emerging connectivity to APAC markets.' },
  { name: 'Middle East', status: 'Connected', latency: '110ms', msg: 'Strategic Middle East connectivity via Gulf routes.' },
]

export function GlobeSection() {
  return (
    <section id="globe" className="py-24 lg:py-32 bg-ink text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <AnimatedSection>
          <span className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase text-gold mb-4">
            Global Infrastructure
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-display font-bold leading-[1.15] mb-4 max-w-2xl">
            Our Global Reach Starts in Ghana
          </h2>
          <p className="text-white/50 max-w-xl mb-16 text-base leading-relaxed">
            Connected to the world, anchored in Accra. Our infrastructure spans six regions
            with Ghana as the data sovereignty anchor.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* SVG Globe Visualization */}
          <AnimatedSection delay={150}>
            <div className="relative aspect-square max-w-[500px] mx-auto">
              <svg viewBox="0 0 400 400" className="w-full h-full">
                <defs>
                  <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C9963A" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#C9963A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Globe glow */}
                <circle cx="200" cy="200" r="200" fill="url(#globeGlow)" />

                {/* Globe circle */}
                <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                {/* Lat/long lines */}
                <ellipse cx="200" cy="200" rx="120" ry="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <ellipse cx="200" cy="200" rx="40" ry="120" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <ellipse cx="200" cy="200" rx="120" ry="80" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                <ellipse cx="200" cy="200" rx="80" ry="120" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />

                {/* Land masses - simplified */}
                <path d="M160 160 Q180 155 200 160 Q220 165 230 180 Q240 195 220 200 Q200 205 180 200 Q160 195 155 180 Z" fill="rgba(255,255,255,0.08)" />
                <path d="M230 210 Q250 205 270 215 Q285 225 275 240 Q265 255 245 250 Q225 245 220 230 Z" fill="rgba(255,255,255,0.08)" />

                {/* Ghana highlight */}
                <path d="M195 165 Q200 162 205 165 Q208 170 205 175 Q200 178 195 175 Q192 170 195 165 Z" fill="#C9963A" opacity="0.8" />

                {/* Accra node */}
                <circle cx="200" cy="170" r="4" fill="#C9963A" />
                <circle cx="200" cy="170" r="8" fill="none" stroke="#C9963A" strokeWidth="0.5" opacity="0.6">
                  <animate attributeName="r" values="8;14;8" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
                </circle>

                {/* Connection arcs */}
                <path d="M200 170 Q280 120 320 160" fill="none" stroke="rgba(10,123,107,0.4)" strokeWidth="1" strokeDasharray="4 2">
                  <animate attributeName="strokeDashoffset" values="0;-30" dur="2s" repeatCount="indefinite" />
                </path>
                <path d="M200 170 Q120 100 80 140" fill="none" stroke="rgba(10,123,107,0.4)" strokeWidth="1" strokeDasharray="4 2">
                  <animate attributeName="strokeDashoffset" values="0;-30" dur="2s" repeatCount="indefinite" />
                </path>
                <path d="M200 170 Q260 250 300 280" fill="none" stroke="rgba(10,123,107,0.3)" strokeWidth="1" strokeDasharray="4 2">
                  <animate attributeName="strokeDashoffset" values="0;-30" dur="2.5s" repeatCount="indefinite" />
                </path>
                <path d="M200 170 Q150 270 120 300" fill="none" stroke="rgba(10,123,107,0.3)" strokeWidth="1" strokeDasharray="4 2">
                  <animate attributeName="strokeDashoffset" values="0;-30" dur="2.5s" repeatCount="indefinite" />
                </path>
                <path d="M200 170 Q200 250 200 310" fill="none" stroke="rgba(10,123,107,0.25)" strokeWidth="1" strokeDasharray="4 2">
                  <animate attributeName="strokeDashoffset" values="0;-30" dur="3s" repeatCount="indefinite" />
                </path>

                {/* Other nodes */}
                <circle cx="320" cy="160" r="3" fill="#0A7B6B" opacity="0.6" />
                <circle cx="80" cy="140" r="3" fill="#0A7B6B" opacity="0.6" />
                <circle cx="300" cy="280" r="3" fill="#0A7B6B" opacity="0.5" />
                <circle cx="120" cy="300" r="3" fill="#0A7B6B" opacity="0.5" />
                <circle cx="200" cy="310" r="3" fill="#0A7B6B" opacity="0.4" />

                <text x="200" y="350" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="9" fontFamily="DM Mono, monospace">
                  AttoS Global Network
                </text>
              </svg>
            </div>
          </AnimatedSection>

          {/* Region panels */}
          <div className="space-y-3">
            {regions.map((region, i) => (
              <AnimatedSection key={i} delay={200 + i * 80}>
                <div className="group flex items-center justify-between p-4 border border-white/10 rounded-[4px] hover:border-gold/30 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${
                      region.status === 'Primary' ? 'bg-gold' : 'bg-teal'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-white group-hover:text-gold transition-colors">{region.name}</p>
                      <p className="text-xs text-white/30">{region.msg}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-mono text-white/40">{region.latency}</p>
                    <p className="text-[10px] font-mono tracking-wider uppercase text-white/20">{region.status}</p>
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
