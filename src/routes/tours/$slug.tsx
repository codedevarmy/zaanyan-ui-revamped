import { createFileRoute } from '@tanstack/react-router'
import { TourDetailPage } from '@/components/TourDetailPage'
import { getTourBySlug, tours } from '@/lib/tours'

export const Route = createFileRoute('/tours/$slug')({
  loader: ({ params }) => getTourBySlug(params.slug),
  head: ({ params }) => ({
    meta: [{ title: `${tours.find((tour) => tour.slug === params.slug)?.title ?? 'Tour itinerary'} | Zaanyan Travels` }],
  }),
  component: TourDetailRoute,
})

function TourDetailRoute() {
  const tour = Route.useLoaderData()
  return <TourDetailPage tour={tour} />
}
