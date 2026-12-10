import { useEffect, useRef } from 'react'
import { useRouter } from '@tanstack/react-router'
import { bindInteractions, renderPage } from '../lib/site'

export function SiteMarkup({ path }: { path: string }) {
  const router = useRouter()
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!pageRef.current) return
    return bindInteractions(pageRef.current, (to: string) => router.navigate({ to: to as never }))
  }, [path, router])

  return <div ref={pageRef} dangerouslySetInnerHTML={{ __html: renderPage(path) }} />
}
