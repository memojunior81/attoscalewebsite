'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    const track = async () => {
      try {
        await fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event_name: 'page_view',
            page_url: pathname,
            session_id: sessionStorage.getItem('session_id') || crypto.randomUUID(),
          }),
        })
      } catch {}
    }
    track()
  }, [pathname])

  return <>{children}</>
}
