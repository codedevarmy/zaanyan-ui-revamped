import { createFileRoute } from '@tanstack/react-router'
import { TourDetailPage } from '../../components/TourDetailPage'
import { getTourBySlug } from '@/lib/tours'

export const Route = createFileRoute('/tours/tashkent-amirsoy-chimgan-charvak')({
  head: () => ({ meta: [{ title: 'Amirsoy, Chimgan & Charvak Tour | Zaanyan Travels' }] }),
  component: () => <TourDetailPage tour={getTourBySlug("tashkent-amirsoy-chimgan-charvak")} />,
})
