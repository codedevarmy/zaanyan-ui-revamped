import { useState } from 'react'
import { tours } from '@/lib/tours'
import { publishedCustomerReviews, type ReviewCategory } from '@/lib/reviews'

const categories: { value: ReviewCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All experiences' },
  { value: 'guiding', label: 'Guides & service' },
  { value: 'activities', label: 'Activities & sightseeing' },
  { value: 'accommodation', label: 'Accommodation' },
  { value: 'food', label: 'Food & dining' },
  { value: 'value', label: 'Value & planning' },
]

const categoryLabel = Object.fromEntries(categories.map((category) => [category.value, category.label])) as Record<ReviewCategory | 'all', string>
const destinationOptions = [...new Set(tours.map((tour) => tour.destination))].sort()

export function DestinationReviews({ currentDestination }: { currentDestination: string }) {
  const [destination, setDestination] = useState(currentDestination)
  const [category, setCategory] = useState<ReviewCategory | 'all'>('all')
  const [minimumRating, setMinimumRating] = useState(0)
  const selectedReviews = publishedCustomerReviews.filter((review) =>
    review.verified
    && (destination === 'all' || review.destination === destination)
    && (category === 'all' || review.category === category)
    && review.rating >= minimumRating,
  )
  const averageRating = selectedReviews.length
    ? selectedReviews.reduce((total, review) => total + review.rating, 0) / selectedReviews.length
    : 0

  return <section aria-labelledby="traveller-reviews-title" className="mx-auto max-w-7xl px-5 pb-14">
    <div className="border-t border-[#e3e0d7] pt-10">
      <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#316c5b]">Guest feedback</p>
      <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><h2 id="traveller-reviews-title" className="font-serif text-3xl text-[#173d34]">Traveller reviews & ratings</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-[#6c746d]">Browse guest feedback by destination, experience and rating. Only published, verified customer reviews are shown.</p></div>
        {selectedReviews.length > 0 && <p className="shrink-0 text-sm font-semibold text-[#173d34]" aria-live="polite">{averageRating.toFixed(1)} / 5 · {selectedReviews.length} {selectedReviews.length === 1 ? 'review' : 'reviews'}</p>}
      </div>

      <div className="mt-6 grid gap-4 rounded-sm border border-[#e3e0d7] bg-[#fffefa] p-4 sm:grid-cols-3">
        <label className="grid gap-1.5 text-xs font-semibold text-[#48554c]" htmlFor="review-destination">Destination<select id="review-destination" value={destination} onChange={(event) => setDestination(event.target.value)} className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-2.5 text-sm font-normal text-[#202923] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/25"><option value="all">All destinations</option>{destinationOptions.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
        <label className="grid gap-1.5 text-xs font-semibold text-[#48554c]" htmlFor="review-category">Experience category<select id="review-category" value={category} onChange={(event) => setCategory(event.target.value as ReviewCategory | 'all')} className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-2.5 text-sm font-normal text-[#202923] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/25">{categories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
        <label className="grid gap-1.5 text-xs font-semibold text-[#48554c]" htmlFor="review-rating">Minimum rating<select id="review-rating" value={minimumRating} onChange={(event) => setMinimumRating(Number(event.target.value))} className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-2.5 text-sm font-normal text-[#202923] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/25"><option value={0}>Any rating</option><option value={4}>4 stars & above</option><option value={5}>5 stars</option></select></label>
      </div>

      {selectedReviews.length === 0 ? <div className="mt-4 rounded-sm border border-dashed border-[#c9c9be] bg-[#f2f1eb] px-5 py-8 text-center" aria-live="polite">
        <p className="font-serif text-xl text-[#173d34]">No verified reviews published yet</p>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#6c746d]">{destination === 'all' ? 'There are no guest reviews available for these filters yet.' : `There are no published guest reviews for ${destination}${category !== 'all' ? ` in ${categoryLabel[category].toLowerCase()}` : ''} yet.`} We’ll show real ratings here once customer feedback has been collected and verified.</p>
      </div> : <div className="mt-5 grid gap-4 md:grid-cols-2">{selectedReviews.map((review) => <article key={review.id} className="rounded-sm border border-[#e3e0d7] bg-[#fffefa] p-5">
        <div className="flex items-start justify-between gap-4"><div><h3 className="font-serif text-xl text-[#173d34]">{review.title}</h3><p className="mt-1 text-xs text-[#6c746d]">{review.destination} · {categoryLabel[review.category]}</p></div><span aria-label={`${review.rating} out of 5 stars`} className="shrink-0 text-sm font-semibold text-[#8b6416]">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)} <span className="text-[#202923]">{review.rating}.0</span></span></div>
        <p className="mt-4 text-sm leading-6 text-[#48554c]">{review.text}</p>
        <div className="mt-5 flex items-center justify-between border-t border-[#e3e0d7] pt-3 text-xs text-[#6c746d]"><span>{review.author}{review.verified ? ' · Verified guest' : ''}</span><time dateTime={review.date}>{new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(`${review.date}T12:00:00`))}</time></div>
      </article>)}</div>}
    </div>
  </section>
}
