'use client'

import { useRef, ReactNode } from 'react'
import { useInView } from 'framer-motion'

interface Props {
  children: ReactNode
  className?: string
  delay?: number
}

export function AnimatedSection({ children, className = '', delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(24px)',
        filter: isInView ? 'blur(0)' : 'blur(4px)',
        transition: `opacity 700ms var(--ease-entrance) ${delay}ms, transform 700ms var(--ease-entrance) ${delay}ms, filter 700ms var(--ease-entrance) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export function StaggerGrid({
  children,
  className = '',
  baseDelay = 0,
  staggerMs = 80,
}: {
  children: ReactNode[]
  className?: string
  baseDelay?: number
  staggerMs?: number
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <AnimatedSection key={i} delay={baseDelay + i * staggerMs}>
          {child}
        </AnimatedSection>
      ))}
    </div>
  )
}
