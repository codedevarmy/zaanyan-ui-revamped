import { useMemo, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { tours } from '@/lib/tours'

export const Route = createFileRoute('/tours/')({
  head: () => ({ meta: [{ title: 'Tour ideas | Zaanyan Travels' }] }),
  component: ToursPage,
})

function ToursPage() {
  const [destination, setDestination] = useState('all')
  const [style, setStyle] = useState('all')
  const [duration, setDuration] = useState('all')
  const destinations = [...new Set(tours.map((tour) => tour.destination))].sort()
  const styles = [...new Set(tours.map((tour) => tour.style))].sort()
  const filtered = useMemo(() => tours.filter((tour) => {
    const daysMatch = duration === 'all' || (duration === 'short' && tour.durationDays <= 5) || (duration === 'week' && tour.durationDays >= 6 && tour.durationDays <= 8) || (duration === 'long' && tour.durationDays >= 9)
    return (destination === 'all' || tour.destination === destination) && (style === 'all' || tour.style === style) && daysMatch
  }), [destination, style, duration])
  const reset = () => { setDestination('all'); setStyle('all'); setDuration('all') }
  const selectClass = 'mt-2 h-11 w-full rounded-sm border border-[#d8d9d1] bg-white px-3 text-sm font-normal normal-case tracking-normal text-[#202923] focus-visible:outline-2 focus-visible:outline-[#316c5b]'
  const fieldClass = 'grid gap-1 text-[10px] font-bold uppercase tracking-wider text-[#48554c]'

  return <div className="min-h-screen bg-[#f8f6ef] text-[#202923]">
    <div className="bg-[#173d34] px-5 py-2 text-[11px] uppercase tracking-wider text-white"><div className="mx-auto flex max-w-7xl justify-between"><span>Thoughtful journeys. Personal service.</span><a href="tel:+918886604660">+91 88866 04660</a></div></div>
    <header className="sticky top-0 z-20 border-b border-[#173d34]/10 bg-[#f8f6ef]/95 backdrop-blur"><nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4"><Link to="/" className="font-serif text-xl text-[#173d34]">ZAANYAN <span className="text-xs tracking-widest">TRAVELS</span></Link><div className="flex gap-4 text-sm"><Link to="/">Home</Link><Link to="/destinations" search={{ dest: "all" }}>Destinations</Link><Link to="/tours" className="font-semibold text-[#316c5b]">Tours</Link><a href="mailto:info@zaanyantravels.com">Talk to us</a></div></nav></header>
    <main id="main"><section className="bg-[#173d34] px-5 py-16 text-white md:py-24"><div className="mx-auto max-w-7xl"><p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#f1d784]">A few ideas to get you started</p><h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-6xl">Find a trip that feels like yours.</h1><p className="mt-4 max-w-xl text-sm leading-7 text-white/80">Browse destination-led journeys, then filter by where you want to go, the way you like to travel and the time you have.</p></div></section>
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20"><div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#316c5b]">Made to be tailored</p><h2 className="font-serif text-4xl">Tour ideas, made personal.</h2></div><p className="max-w-md text-sm leading-6 text-[#6c746d]">These are starting points for a conversation. Route, inclusions, price and availability are confirmed in your quote.</p></div>
        <Card className="mb-4 rounded-sm border-[#e3e0d7] bg-[#fffefa] shadow-none"><CardContent className="grid gap-4 p-4 md:grid-cols-4 md:items-end"><label className={fieldClass}>Destination<select className={selectClass} value={destination} onChange={(event) => setDestination(event.target.value)}><option value="all">All destinations</option>{destinations.map((value) => <option key={value}>{value}</option>)}</select></label><label className={fieldClass}>Travel style<select className={selectClass} value={style} onChange={(event) => setStyle(event.target.value)}><option value="all">All styles</option>{styles.map((value) => <option key={value}>{value}</option>)}</select></label><label className={fieldClass}>Trip length<select className={selectClass} value={duration} onChange={(event) => setDuration(event.target.value)}><option value="all">Any duration</option><option value="short">Up to 5 days</option><option value="week">6–8 days</option><option value="long">9+ days</option></select></label><Button type="button" variant="outline" onClick={reset} className="h-11 rounded-sm border-[#173d34]/30 text-[10px] font-bold uppercase tracking-wider text-[#173d34]">Reset filters</Button></CardContent></Card>
        <p className="mb-4 text-xs text-[#6c746d]" aria-live="polite">Showing {filtered.length} {filtered.length === 1 ? 'trip idea' : 'trip ideas'}</p>
        {filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((tour) => <Card key={tour.slug} className="overflow-hidden rounded-sm border-[#e3e0d7] bg-[#fffefa] py-0 shadow-sm"><img src={tour.image} alt={`${tour.destination} journey`} loading="lazy" className="h-56 w-full object-cover"/><CardContent className="p-5"><div className="flex justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#316c5b]"><span>{tour.destination}</span><span>{tour.nights} nights · {tour.durationDays} days · {tour.style}</span></div><h3 className="mt-3 font-serif text-2xl">{tour.title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-[#6c746d]">{tour.summary}</p><div className="mt-5 flex items-center justify-between border-t border-[#e3e0d7] pt-4"><span className="text-[10px] font-bold uppercase tracking-wider text-[#316c5b]">{tour.startingFrom ? `From ₹${tour.startingFrom.toLocaleString('en-IN')} / person` : 'Tailored quote'}</span><Link to="/tours/$slug" params={{ slug: tour.slug }} className="inline-flex h-9 items-center rounded-sm border border-[#173d34]/30 px-3 text-xs font-semibold text-[#173d34] hover:bg-[#173d34]/5" style={{ color: '#173d34' }}>View package ↗</Link></div></CardContent></Card>)}</div> : <Card className="rounded-sm border-dashed bg-[#fffefa] shadow-none"><CardContent className="py-12 text-center"><h3 className="font-serif text-2xl">No trips match those filters.</h3><p className="mt-2 text-sm text-[#6c746d]">Try another destination or clear the filters.</p><Button variant="outline" onClick={reset} className="mt-4">Clear filters</Button></CardContent></Card>}
      </section>
    </main>
    <footer className="bg-[#102c25] px-5 py-9 text-sm text-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row"><p>Handcrafted international holidays, planned by one team.</p><div className="flex gap-5"><Link to="/destinations" search={{ dest: "all" }}>Destinations</Link><Link to="/tours/tashkent-amirsoy-chimgan-charvak">Amirsoy tour</Link><a href="mailto:info@zaanyantravels.com">Contact</a></div></div></footer>
  </div>
}
