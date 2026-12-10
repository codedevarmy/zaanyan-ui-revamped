import { createFileRoute } from '@tanstack/react-router'
import { DestinationCatalogPage } from '@/components/DestinationCatalogPage'

export const Route = createFileRoute('/destinations/')({
  validateSearch: (search: Record<string, unknown>) => ({
    dest: typeof search.dest === 'string' ? search.dest : 'all',
  }),
  head: () => ({ meta: [{ title: 'Destinations | Zaanyan Travels' }] }),
  component: DestinationsRoute,
})

function DestinationsRoute() {
  const { dest } = Route.useSearch()
  return <DestinationCatalogPage key={dest} destinationSlug={dest === 'all' ? undefined : dest} />
}
