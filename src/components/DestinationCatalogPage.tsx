import { useMemo, useState } from 'react'
import { SiteHeader } from '@/components/SiteHeader'
import { Link, useNavigate } from '@tanstack/react-router'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { destinations, destinationFromSlug, tours, type TourPackage } from '@/lib/tours'

type SortOption = 'featured' | 'price-low' | 'price-high' | 'nights-low' | 'nights-high'

const formatPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`

export function DestinationCatalogPage({ destinationSlug }: { destinationSlug?: string }) {
  const navigate = useNavigate()
  const selectedDestination = destinationFromSlug(destinationSlug)
  const invalidDestination = Boolean(destinationSlug && !selectedDestination)
  const [sort, setSort] = useState<SortOption>('featured')
  const [nights, setNights] = useState('all')
  const [city, setCity] = useState('all')
  const [duration, setDuration] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [activity, setActivity] = useState('all')

  const destinationTours = useMemo(
    () => selectedDestination ? tours.filter((tour) => tour.destination === selectedDestination.name) : [],
    [selectedDestination],
  )
  const nightOptions = [...new Set(destinationTours.map((tour) => tour.nights))].sort((a, b) => a - b)
  const cityOptions = [...new Set(destinationTours.flatMap((tour) => tour.cities ?? [tour.start]))].sort()
  const activityOptions = [...new Set(destinationTours.flatMap((tour) => tour.activities ?? []))].sort()
  const filteredTours = destinationTours.filter((tour) => {
    const durationMatches = duration === 'all' || (duration === 'short' && tour.durationDays <= 5) || (duration === 'week' && tour.durationDays >= 6 && tour.durationDays <= 8) || (duration === 'long' && tour.durationDays >= 9)
    const priceMatches = priceRange === 'all' || (priceRange === 'quote' && tour.startingFrom === undefined) || (priceRange === 'under-80' && tour.startingFrom !== undefined && tour.startingFrom < 80000) || (priceRange === '80-100' && tour.startingFrom !== undefined && tour.startingFrom >= 80000 && tour.startingFrom <= 100000) || (priceRange === 'over-100' && tour.startingFrom !== undefined && tour.startingFrom > 100000)
    return (nights === 'all' || tour.nights === Number(nights)) && (city === 'all' || (tour.cities ?? [tour.start]).includes(city)) && durationMatches && priceMatches && (activity === 'all' || tour.activities?.includes(activity))
  })
  const sortedTours = [...filteredTours].sort((a, b) => {
    if (sort === 'price-low') return (a.startingFrom ?? Number.MAX_SAFE_INTEGER) - (b.startingFrom ?? Number.MAX_SAFE_INTEGER)
    if (sort === 'price-high') return (b.startingFrom ?? 0) - (a.startingFrom ?? 0)
    if (sort === 'nights-low') return a.nights - b.nights
    if (sort === 'nights-high') return b.nights - a.nights
    return destinationTours.indexOf(a) - destinationTours.indexOf(b)
  })
  const prices = destinationTours.map((tour) => tour.startingFrom).filter((price): price is number => typeof price === 'number')
  const citiesCount = new Set(destinationTours.flatMap((tour) => tour.cities ?? [tour.start])).size
  const selectClass = 'mt-1 h-11 w-full rounded-sm border border-[#d8d9d1] bg-white px-3 text-sm text-[#202923] focus-visible:outline-2 focus-visible:outline-[#316c5b]'

  return <div className="min-h-screen bg-[#f8f6ef] text-[#202923]">

    <SiteHeader />

    <main id="main">
      {selectedDestination ? <>
        <section className="relative isolate flex min-h-[310px] items-end overflow-hidden bg-[#173d34] text-white"><img src={selectedDestination.image} alt={`${selectedDestination.name} travel`} className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"/><div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102c25]/90 via-[#102c25]/55 to-transparent"/><div className="mx-auto w-full max-w-7xl px-5 py-10"><p className="mb-3 text-xs text-white/75"><Link to="/">Home</Link> / <Link to="/destinations" search={{ dest: 'all' }}>Destinations</Link> / {selectedDestination.name}</p><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#f1d784]">{selectedDestination.label}</p><h1 className="mt-2 font-serif text-5xl md:text-6xl">{selectedDestination.name}</h1><p className="mt-3 max-w-xl text-sm leading-6 text-white/85">{selectedDestination.tagline} Choose a package or ask us to shape one around your dates.</p></div></section>
        <section className="mx-auto max-w-7xl px-5 py-8 md:py-12">
          <div className="flex flex-col justify-between gap-5 border-b border-[#e3e0d7] pb-6 md:flex-row md:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#316c5b]">Destination packages</p><h2 className="mt-2 font-serif text-3xl text-[#173d34]">Journeys in {selectedDestination.name}</h2><p className="mt-2 text-sm text-[#6c746d]">{destinationTours.length} {destinationTours.length === 1 ? 'package' : 'packages'}{prices.length ? ` from ${formatPrice(Math.min(...prices))} per person` : ''} · {nightOptions.length === 1 ? `${nightOptions[0]} nights` : nightOptions.length ? `${Math.min(...nightOptions)}–${Math.max(...nightOptions)} nights` : 'tailored stays'} · {citiesCount} {citiesCount === 1 ? 'city' : 'cities'}</p></div><label className="w-full max-w-xs text-[10px] font-bold uppercase tracking-wider text-[#48554c]">Explore another destination<select className={selectClass} value={selectedDestination.slug} onChange={(event) => void navigate({ to: '/destinations', search: { dest: event.target.value } })}>{destinations.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label></div>

          {destinationTours.length > 0 ? <>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><label className="flex items-center gap-2 text-sm text-[#48554c]">Sort by<select className="h-10 rounded-sm border border-[#d8d9d1] bg-white px-3 text-sm" value={sort} onChange={(event) => setSort(event.target.value as SortOption)}><option value="featured">Featured</option>{prices.length === destinationTours.length && <><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></>}<option value="nights-low">Nights: short to long</option><option value="nights-high">Nights: long to short</option></select></label><p className="text-xs text-[#6c746d]" aria-live="polite">Showing {sortedTours.length} of {destinationTours.length} packages</p></div>
            <div className="mt-4 grid gap-4 rounded-sm border border-[#e3e0d7] bg-[#fffefa] p-4 md:grid-cols-2 xl:grid-cols-3"><label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#48554c]">Nights<select className={selectClass} value={nights} onChange={(event) => setNights(event.target.value)}><option value="all">All nights</option>{nightOptions.map((value) => <option key={value} value={value}>{value}N</option>)}</select></label><label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#48554c]">City<select className={selectClass} value={city} onChange={(event) => setCity(event.target.value)}><option value="all">All cities</option>{cityOptions.map((value) => <option key={value}>{value}</option>)}</select></label><label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#48554c]">Duration<select className={selectClass} value={duration} onChange={(event) => setDuration(event.target.value)}><option value="all">Any duration</option><option value="short">Up to 5 days</option><option value="week">6–8 days</option><option value="long">9+ days</option></select></label><label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#48554c]">Price range<select className={selectClass} value={priceRange} onChange={(event) => setPriceRange(event.target.value)}><option value="all">Any price</option><option value="under-80">Under ₹80,000</option><option value="80-100">₹80,000–₹1,00,000</option><option value="over-100">Over ₹1,00,000</option><option value="quote">Quote only</option></select></label><label className="grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#48554c]">Activity type<select className={selectClass} value={activity} onChange={(event) => setActivity(event.target.value)}><option value="all">All activities</option>{activityOptions.map((item) => <option key={item}>{item}</option>)}</select></label></div>
            {sortedTours.length ? <div className="mt-6 grid gap-5 lg:grid-cols-2">{sortedTours.map((tour) => <PackageCard key={tour.slug} tour={tour} />)}</div> : <div className="mt-6 rounded-sm border border-dashed border-[#c9c9be] bg-[#fffefa] p-10 text-center"><h3 className="font-serif text-2xl">No packages match those filters.</h3><p className="mt-2 text-sm text-[#6c746d]">Clear the filters to see the full destination collection.</p><Button variant="outline" onClick={() => { setNights('all'); setCity('all'); setDuration('all'); setPriceRange('all'); setActivity('all') }} className="mt-4">Clear filters</Button></div>}
            {prices.length > 0 && <p className="mt-5 text-xs leading-5 text-[#6c746d]">Published starting rates can change with season and availability. Confirm the final price, inclusions and dates with a travel planner before booking.</p>}
          </> : <div className="mt-8 rounded-sm border border-dashed border-[#c9c9be] bg-[#fffefa] px-6 py-12 text-center"><h3 className="font-serif text-2xl text-[#173d34]">A tailor-made trip starts here.</h3><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#6c746d]">We don’t have a published sample package for {selectedDestination.name} yet. Tell us your travel dates and interests and our team can prepare a custom proposal.</p><a className="mt-5 inline-flex h-11 items-center justify-center rounded-sm bg-[#173d34] px-5 text-sm font-semibold text-white" style={{ color: '#fff' }} href={`mailto:info@zaanyantravels.com?subject=${encodeURIComponent(`Plan a trip to ${selectedDestination.name}`)}`}>Ask about {selectedDestination.name} ↗</a></div>}
        </section>
      </> : <>
        <section className="bg-[#173d34] px-5 py-16 text-white md:py-24"><div className="mx-auto max-w-7xl"><p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#f1d784]">A world of possibilities</p><h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-6xl">Find your somewhere.</h1><p className="mt-4 max-w-xl text-sm leading-7 text-white/80">Choose a destination to see available packages, trip lengths and city options.</p></div></section>
        <section className="mx-auto max-w-7xl px-5 py-12 md:py-16"><div className="mb-7 flex items-end justify-between gap-5"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#316c5b]">Explore destinations</p><h2 className="mt-2 font-serif text-3xl text-[#173d34]">Pick a place to begin.</h2></div><p className="hidden max-w-md text-sm leading-6 text-[#6c746d] md:block">Browse published package ideas or ask us to design a custom trip.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{destinations.map((destination) => {const count = tours.filter((tour) => tour.destination === destination.name).length;return <Link key={destination.slug} to="/destinations" search={{ dest: destination.slug }} className="group overflow-hidden rounded-sm border border-[#e3e0d7] bg-[#fffefa] shadow-sm transition hover:-translate-y-1 hover:shadow-md"><div className="relative h-52 overflow-hidden"><img src={destination.image} alt={`${destination.name} travel`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-4 top-4 bg-[#fffefa]/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#316c5b]">{destination.label}</span></div><div className="p-5"><div className="flex items-start justify-between gap-3"><h3 className="font-serif text-2xl text-[#173d34]">{destination.name}</h3><span className="text-lg text-[#8a6a24]">↗</span></div><p className="mt-2 text-sm leading-6 text-[#6c746d]">{destination.tagline}</p><p className="mt-4 border-t border-[#e3e0d7] pt-3 text-xs font-semibold text-[#316c5b]">{count ? `${count} ${count === 1 ? 'package' : 'packages'} to explore` : 'Custom journeys available'}</p></div></Link>})}</div></section>
      </>}
      {invalidDestination && <div role="alert" className="mx-auto max-w-7xl px-5 pb-8 text-sm text-red-800">That destination wasn’t found. Choose another from the destinations list.</div>}
    </main>
    <footer className="bg-[#102c25] px-5 py-8 text-sm text-white"><div className="mx-auto flex max-w-7xl justify-between gap-4"><p>Handcrafted holidays, planned around you.</p><Link to="/tours">Browse tour ideas</Link></div></footer>
  </div>
}

function PackageCard({ tour }: { tour: TourPackage }) {
  const cities = tour.cities ?? [tour.start]
  return <Card className="overflow-hidden rounded-sm border-[#e3e0d7] bg-[#fffefa] py-0 shadow-sm"><img src={tour.image} alt={`${tour.destination} · ${tour.title}`} loading="lazy" className="h-56 w-full object-cover"/><CardContent className="p-5">
    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#316c5b]"><span>{tour.nights} Nights / {tour.durationDays} Days · {tour.hotelClass ?? 'Tailor made'}</span><span>{tour.style}</span></div>
    <h3 className="mt-3 font-serif text-2xl text-[#173d34]">{tour.title}</h3><p className="mt-2 text-sm leading-6 text-[#6c746d]">{tour.summary}</p>
    <div className="mt-3 flex flex-wrap gap-2">{cities.map((item) => <span key={item} className="rounded-full bg-[#eef1e9] px-3 py-1 text-xs text-[#48554c]">{item}</span>)}</div>
    {tour.itinerary?.length ? <details className="mt-5 border-t border-[#e3e0d7] pt-4"><summary className="cursor-pointer text-sm font-semibold text-[#173d34]">Show day-wise itinerary</summary><ol className="mt-3 grid gap-2 pl-5 text-sm leading-6 text-[#6c746d]">{tour.itinerary.map((day, index) => <li key={day}><strong className="text-[#48554c]">Day {index + 1}.</strong> {day}</li>)}</ol></details> : <ul className="mt-4 flex flex-wrap gap-2">{tour.ideas.slice(0, 3).map((idea) => <li key={idea} className="rounded-sm bg-[#f2f1eb] px-2.5 py-1.5 text-[11px] text-[#48554c]">{idea}</li>)}</ul>}
    <div className="mt-5 flex flex-col gap-4 border-t border-[#e3e0d7] pt-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] font-bold uppercase tracking-wider text-[#316c5b]">Starting from</p><p className="mt-1 font-serif text-2xl text-[#173d34]">{tour.startingFrom ? `${formatPrice(tour.startingFrom)} / person` : 'Quote on request'}</p></div><Link to="/tours/$slug" params={{ slug: tour.slug }} className="inline-flex h-10 items-center justify-center rounded-sm bg-[#173d34] px-4 text-sm font-semibold text-white hover:bg-[#245247]" style={{ color: '#fff' }}>View package ↗</Link></div>
    {tour.inclusions?.length ? <details className="mt-4 border-t border-[#e3e0d7] pt-3 text-sm"><summary className="cursor-pointer font-semibold text-[#173d34]">Inclusions, exclusions & notes</summary><div className="mt-3 grid gap-4 sm:grid-cols-3">{([["Inclusions", tour.inclusions], ["Exclusions", tour.exclusions], ["Notes", tour.notes]] as const).map(([heading, items]) => <div key={heading}><h4 className="text-xs font-bold uppercase tracking-wider text-[#316c5b]">{heading}</h4><ul className="mt-2 grid gap-2 text-xs leading-5 text-[#6c746d]">{items?.map((item) => <li key={item}>• {item}</li>)}</ul></div>)}</div></details> : null}
  </CardContent></Card>
}
