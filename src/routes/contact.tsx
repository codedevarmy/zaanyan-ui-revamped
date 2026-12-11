import { createFileRoute } from '@tanstack/react-router'
import { SiteMarkup } from '../components/SiteMarkup'

export const Route = createFileRoute('/contact')({
  head: () => ({
    meta: [
      { title: 'Contact Us | Zaanyan Travels' },
      { name: 'description', content: 'Get in touch with Zaanyan Travels about your next journey.' },
    ],
  }),
  component: () => <SiteMarkup path="/contact" />,
})
