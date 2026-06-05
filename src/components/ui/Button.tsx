'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  className?: string
  href?: string
  as?: 'button' | 'a'
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  href,
  as = 'button',
  ...props
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 active:scale-[0.97] select-none'

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-[4px]',
    md: 'px-6 py-3 text-[15px] rounded-[4px]',
    lg: 'px-8 py-4 text-base rounded-[4px]',
  }

  const variants = {
    primary:
      'bg-gold text-ink hover:bg-gold/90 shadow-[0_2px_8px_rgba(201,150,58,0.25)]',
    secondary:
      'border border-white/30 text-white hover:bg-white/10 backdrop-blur-sm',
    ghost:
      'text-ink-soft hover:text-ink hover:bg-surface-alt',
  }

  const classes = cn(base, sizes[size], variants[variant], className)

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
