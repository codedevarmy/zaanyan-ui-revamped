import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from '@tanstack/react-router'
import { PartnerAccessDropdown } from '@/components/PartnerAccessMenu'
import { bindInteractions, renderPage } from '../lib/site'

export function SiteMarkup({ path }: { path: string }) {
  const router = useRouter()
  const pageRef = useRef<HTMLDivElement>(null)
  const [menuMount, setMenuMount] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return

    const cleanupInteractions = bindInteractions(page, (to: string) =>
      router.navigate({ to: to as never }),
    )
    const mount = page.querySelector<HTMLElement>('#partner-menu-mount')
    mount?.replaceChildren()
    setMenuMount(mount)

    return cleanupInteractions
  }, [path, router])

  return (
    <>
      <div ref={pageRef} dangerouslySetInnerHTML={{ __html: renderPage(path) }} />
      {menuMount &&
        createPortal(
          <PartnerAccessDropdown onNavigate={(to) => router.navigate({ to: to as never })} />,
          menuMount,
        )}
    </>
  )
}
