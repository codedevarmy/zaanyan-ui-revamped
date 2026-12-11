import { createFileRoute } from '@tanstack/react-router'
import { SiteMarkup } from '@/components/SiteMarkup'

export const Route = createFileRoute('/login')({
  head: () => ({
    meta: [
      { title: 'Agent Login | Zaanyan Travels' },
      { name: 'description', content: 'A partner portal sign-in page for Zaanyan travel agents.' },
    ],
  }),
  component: () => <SiteMarkup path="/login" />,
})
