import { createFileRoute } from '@tanstack/react-router'
import { DestinationCatalogPage } from '@/components/DestinationCatalogPage'
import { destinationFromSlug } from '@/lib/tours'

export const Route = createFileRoute('/destinations/$slug')({
  head: ({ params }) => ({
    meta: [{ title: `${destinationFromSlug(params.slug)?.name ?? 'Destination'} | Zaanyan Travels` }],
  }),
  component: DestinationRoute,
})

function DestinationRoute() {
  const { slug } = Route.useParams()
  return <DestinationCatalogPage key={slug} destinationSlug={slug} />
}
