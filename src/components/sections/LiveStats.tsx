'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'

function Counter({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  const displayValue = isInView ? value : 0

  return (
    <div ref={ref} className="text-center">
      <div className="text-[clamp(2.5rem,5vw,4rem)] font-display font-bold text-gold leading-none mb-2">
        {displayValue}{suffix}
      </div>
      <div className="text-sm text-white/40 font-mono tracking-wide uppercase text-[11px]">{label}</div>
    </div>
  )
}

export function LiveStats() {
  return (
    <section className="py-16 lg:py-20 bg-ink border-y border-white/5">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <Counter value={99.9} suffix="%" label="Uptime SLA" />
          <Counter value={200} suffix="+" label="Clients Served" />
          <Counter value={24} suffix="/7" label="Support Hours" />
          <div className="text-center">
            <div className="text-[clamp(2.5rem,5vw,4rem)] font-display font-bold text-gold leading-none mb-2">
              Est. 2024
            </div>
            <div className="text-sm text-white/40 font-mono tracking-wide uppercase text-[11px]">
              Years in Ghana
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
