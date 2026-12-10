import { useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { Card, CardContent } from '@/components/ui/card'
import { tours } from '@/lib/tours'

type TourLength = 2 | 3 | 4 | 5

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10)
}

function formatTravelDate(value: string) {
  if (!value) return 'Select a travel date'
  return new Intl.DateTimeFormat('en', { dateStyle: 'long' }).format(new Date(`${value}T12:00:00`))
}

export function BookingCheckout({ slug, initialDays }: { slug: string; initialDays: TourLength }) {
  const tour = tours.find((item) => item.slug === slug)
  const [step, setStep] = useState<'details' | 'review'>('details')
  const [travelDate, setTravelDate] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [acknowledged, setAcknowledged] = useState(false)
  const [error, setError] = useState('')

  if (!tour) {
    return <main id="main" className="mx-auto max-w-3xl px-5 py-20"><h1 className="font-serif text-4xl">Tour not found</h1><Link className="mt-5 inline-block text-[#316c5b] underline" to="/tours">Back to tours</Link></main>
  }

  const emailSubject = `Booking request: ${tour.title}`
  const emailBody = [
    'Hello Zaanyan Travels,',
    '',
    'Please check availability and share a tailored quote for this trip request:',
    `Tour: ${tour.title} (${tour.destination})`,
    `Duration: ${initialDays} days`,
    `Preferred start date: ${travelDate}`,
    `Guests: ${adults} adult${adults === 1 ? '' : 's'}${children ? `, ${children} child${children === 1 ? '' : 'ren'}` : ''}`,
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'I understand this is a request only, not a confirmed reservation. Please confirm availability, inclusions and price before any booking.',
  ].join('\n')
  const mailto = `mailto:info@zaanyantravels.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

  function reviewRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (travelDate < todayIsoDate()) {
      setError('Please choose today or a future date.')
      return
    }
    setStep('review')
    setAcknowledged(false)
  }

  return <div className="min-h-screen bg-[#f8f6ef] text-[#202923]">
    <div className="bg-[#173d34] px-5 py-2 text-[11px] uppercase tracking-wider text-white"><div className="mx-auto flex max-w-7xl justify-between"><span>Thoughtful journeys. Personal service.</span><a href="tel:+918886604660">+91 88866 04660</a></div></div>
    <header className="border-b border-[#173d34]/10 bg-[#f8f6ef]"><nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4"><Link to="/" className="font-serif text-xl text-[#173d34]">ZAANYAN <span className="text-xs tracking-widest">TRAVELS</span></Link><div className="flex gap-4 text-sm"><Link to="/">Home</Link><Link to="/destinations" search={{ dest: 'all' }}>Destinations</Link><Link to="/tours">Tours</Link><a href="mailto:info@zaanyantravels.com">Talk to us</a></div></nav></header>
    <main id="main" className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:py-16">
      <section>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#316c5b]">Booking request · no payment</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl">Plan your {tour.destination} trip</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6c746d]">Choose a preferred date and party size, then review your request. Our team will confirm availability and send a tailored quote before anything is booked.</p>
        <div className="my-8 flex items-center gap-3 text-xs font-semibold text-[#6c746d]" aria-label={`Step ${step === 'details' ? '1' : '2'} of 2`}>
          <span className={`grid size-8 place-items-center rounded-full ${step === 'details' ? 'bg-[#173d34] text-white' : 'bg-[#dce8df] text-[#173d34]'}`}>1</span><span className={step === 'details' ? 'text-[#173d34]' : ''}>Trip details</span><span className="h-px w-10 bg-[#d8d9d1]"/><span className={`grid size-8 place-items-center rounded-full ${step === 'review' ? 'bg-[#173d34] text-white' : 'bg-[#e9e7df] text-[#6c746d]'}`}>2</span><span className={step === 'review' ? 'text-[#173d34]' : ''}>Review request</span>
        </div>

        {step === 'details' ? <Card className="rounded-sm border-[#e3e0d7] bg-[#fffefa] shadow-sm"><CardContent className="p-5 md:p-7">
          <form onSubmit={reviewRequest} className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-xs font-semibold text-[#48554c]" htmlFor="booking-date">Preferred start date<input id="booking-date" type="date" min={todayIsoDate()} value={travelDate} onChange={(event) => setTravelDate(event.target.value)} required className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-3 text-sm text-[#202923] focus:border-[#316c5b] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/20" /></label>
              <label className="grid gap-2 text-xs font-semibold text-[#48554c]" htmlFor="booking-duration">Trip length<select id="booking-duration" value={initialDays} disabled className="rounded-sm border border-[#d8d9d1] bg-[#f4f2eb] px-3 py-3 text-sm text-[#202923]"><option value={initialDays}>{initialDays} days</option></select></label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-xs font-semibold text-[#48554c]" htmlFor="booking-adults">Adults<select id="booking-adults" value={adults} onChange={(event) => setAdults(Number(event.target.value))} className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-3 text-sm text-[#202923] focus:border-[#316c5b] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/20">{Array.from({ length: 12 }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count} {count === 1 ? 'adult' : 'adults'}</option>)}</select></label>
              <label className="grid gap-2 text-xs font-semibold text-[#48554c]" htmlFor="booking-children">Children<select id="booking-children" value={children} onChange={(event) => setChildren(Number(event.target.value))} className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-3 text-sm text-[#202923] focus:border-[#316c5b] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/20">{Array.from({ length: 9 }, (_, index) => <option key={index} value={index}>{index} {index === 1 ? 'child' : 'children'}</option>)}</select></label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-xs font-semibold text-[#48554c]" htmlFor="booking-name">Your name<input id="booking-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={100} className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-3 text-sm font-normal text-[#202923] focus:border-[#316c5b] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/20" /></label>
              <label className="grid gap-2 text-xs font-semibold text-[#48554c]" htmlFor="booking-email">Email address<input id="booking-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} className="rounded-sm border border-[#d8d9d1] bg-white px-3 py-3 text-sm font-normal text-[#202923] focus:border-[#316c5b] focus:outline-none focus:ring-2 focus:ring-[#316c5b]/20" /></label>
            </div>
            {error && <p role="alert" className="text-sm font-medium text-red-800">{error}</p>}
            <button type="submit" className="mt-2 inline-flex min-h-12 items-center justify-center rounded-sm bg-[#173d34] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245247] focus:outline-none focus:ring-2 focus:ring-[#316c5b] focus:ring-offset-2">Review your request <span aria-hidden="true" className="ml-2">→</span></button>
          </form>
        </CardContent></Card> : <Card className="rounded-sm border-[#e3e0d7] bg-[#fffefa] shadow-sm"><CardContent className="p-5 md:p-7">
          <h2 className="font-serif text-2xl text-[#173d34]">Review your trip request</h2>
          <dl className="mt-5 grid gap-4 border-y border-[#e3e0d7] py-5 text-sm sm:grid-cols-2">
            <div><dt className="text-xs text-[#6c746d]">Tour</dt><dd className="mt-1 font-semibold">{tour.title}</dd></div>
            <div><dt className="text-xs text-[#6c746d]">Trip length</dt><dd className="mt-1 font-semibold">{initialDays} days</dd></div>
            <div><dt className="text-xs text-[#6c746d]">Preferred start</dt><dd className="mt-1 font-semibold">{formatTravelDate(travelDate)}</dd></div>
            <div><dt className="text-xs text-[#6c746d]">Guests</dt><dd className="mt-1 font-semibold">{adults} {adults === 1 ? 'adult' : 'adults'}{children > 0 ? `, ${children} ${children === 1 ? 'child' : 'children'}` : ''}</dd></div>
            <div className="sm:col-span-2"><dt className="text-xs text-[#6c746d]">Contact</dt><dd className="mt-1 font-semibold">{name} · {email}</dd></div>
          </dl>
          <p className="text-sm leading-6 text-[#6c746d]">No price or availability is assumed here. Your email app will open with this request filled in; press Send there so our team can respond.</p>
          <label className="mt-5 flex items-start gap-3 rounded-sm bg-[#f2f1eb] p-4 text-sm leading-6 text-[#48554c]"><input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} className="mt-1 size-4 accent-[#173d34]" /><span>I understand this is a request only. The trip is not booked until Zaanyan Travels confirms availability and sends the final quote; no payment is taken on this site.</span></label>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={() => setStep('details')} className="min-h-11 rounded-sm border border-[#173d34]/30 px-4 text-sm font-semibold text-[#173d34] hover:bg-[#f2f1eb]">Back to details</button>
            {acknowledged ? <a href={mailto} className="inline-flex min-h-11 items-center justify-center rounded-sm bg-[#173d34] px-5 text-sm font-semibold text-white hover:bg-[#245247]" style={{ color: '#ffffff' }}>Open email to request availability ↗</a> : <button type="button" disabled className="min-h-11 cursor-not-allowed rounded-sm bg-[#aeb8b0] px-5 text-sm font-semibold text-white">Confirm the note above to continue</button>}
          </div>
        </CardContent></Card>}
      </section>

      <aside className="lg:sticky lg:top-8 lg:self-start"><Card className="overflow-hidden rounded-sm border-[#e3e0d7] bg-[#fffefa] shadow-sm"><img src={tour.image} alt={`${tour.destination} scenery`} className="h-48 w-full object-cover"/><CardContent className="p-5"><p className="text-[10px] font-bold uppercase tracking-wider text-[#316c5b]">Your selected journey</p><h2 className="mt-2 font-serif text-2xl text-[#173d34]">{tour.title}</h2><p className="mt-2 text-sm leading-6 text-[#6c746d]">{tour.summary}</p><div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#e3e0d7] pt-4 text-sm"><div><span className="block text-xs text-[#6c746d]">Duration</span><strong>{initialDays} days</strong></div><div><span className="block text-xs text-[#6c746d]">Starting point</span><strong>{tour.start}</strong></div></div><p className="mt-4 rounded-sm bg-[#eef1e9] p-3 text-xs leading-5 text-[#48554c]">The itinerary is a sample plan. Final timings, inclusions, price and availability are confirmed by your travel planner.</p><Link to="/tours/$slug" params={{ slug: tour.slug }} className="mt-4 inline-block text-sm font-semibold text-[#316c5b] underline underline-offset-4">Back to itinerary</Link></CardContent></Card></aside>
    </main>
    <footer className="bg-[#102c25] px-5 py-8 text-sm text-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row"><p>Handcrafted holidays, planned around you.</p><a href="mailto:info@zaanyantravels.com">Questions? Talk to our team</a></div></footer>
  </div>
}
