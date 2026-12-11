import { createFileRoute } from '@tanstack/react-router'
import { SiteMarkup } from '@/components/SiteMarkup'

export const Route = createFileRoute('/b2b-partner')({
  head: () => ({
    meta: [
      { title: 'Become a Zaanyan Partner | Zaanyan Travels' },
      { name: 'description', content: 'Explore Zaanyan’s travel-agency partner programme.' },
    ],
  }),
  component: () => <SiteMarkup path="/b2b-partner" />,
})
