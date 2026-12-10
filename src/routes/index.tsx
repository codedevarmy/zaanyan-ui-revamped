import { createFileRoute } from '@tanstack/react-router'
import { SiteMarkup } from '../components/SiteMarkup'

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Zaanyan Travels — Curated Journeys' }] }),
  component: () => <SiteMarkup path="/" />,
})
