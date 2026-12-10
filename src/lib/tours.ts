import itineraryByTour from './itinerary-plans.json'

export type ItineraryLength = 2 | 3 | 4 | 5

export type TourDay = {
  title: string
  time: string
  focus: string
  description: string
  ideas: string[]
  pace: string
}

export type TourPackage = {
  slug: string
  title: string
  destination: string
  style: string
  image: string
  summary: string
  hero: string
  start: string
  ideas: string[]
  nights: number
  durationDays: number
  cities?: string[]
  hotelClass?: string
  startingFrom?: number
  itinerary?: string[]
  inclusions?: string[]
  exclusions?: string[]
  notes?: string[]
  sampleItineraries?: Partial<Record<ItineraryLength, TourDay[]>>
  activities?: string[]
  gallery?: string[]
}

export type TourDestination = {
  name: string
  slug: string
  tagline: string
  label: string
  image: string
}

const root = 'https://zaanyantravels.com/wp-content/uploads/2026/'
const image = {
  uzbekistan: `${root}10/dmitriy-efimov-IyeWrvpt7sQ-unsplash-1024x512.jpg`,
  egypt: `${root}09/noha-badawi-zRv06yXd-wY-unsplash-scaled.jpg`,
  dubai: `${root}03/BUGGY.jpg`,
  vietnam: `${root}07/chu-chu-fFghADH20qk-unsplash-scaled.jpg`,
  georgia: `${root}07/diane-picchiottino-bWelJNFkGnw-unsplash-scaled.jpg`,
  almaty: `${root}09/polina-skaia-ToJNyWpDn9I-unsplash-scaled.jpg`,
  maldives: `${root}07/mike-swigunski-k9Zeq6EH_bk-unsplash-scaled.jpg`,
  thailand: `${root}07/sumit-chinchane-jWKk-0ZBUyg-unsplash-scaled.jpg`,
  australia: `${root}09/stas-kulesh-K7SpoL5UOdM-unsplash-scaled.jpg`,
  singapore: `${root}09/kristijan-arsov-gKOs8E4BubE-unsplash-scaled.jpg`,
  malaysia: `${root}09/izuddin-helmi-adnan-1e71PSox7m8-unsplash.jpg`,
  azerbaijan: `${root}09/orkhan-farmanli-l_VCR_9aZvg-unsplash-scaled.jpg`,
  indonesia: `${root}07/sebastian-pena-lambarri-U_i6h9Y50wQ-unsplash-scaled.jpg`,
  // Destination Queenstown and Condé Nast Traveler imagery, copied from image-search results.
  newZealand: '/images/new-zealand-queenstown.jpg',
  europe: '/images/europe-paris.jpg',
  northAmerica: '/images/north-america-rockies.jpg',
}

export const destinations: TourDestination[] = [
  { name: 'Egypt', slug: 'egypt-tours', tagline: '5,000 years in the making, ready for you.', label: 'Ancient wonders', image: image.egypt },
  { name: 'Dubai', slug: 'dubai-tours', tagline: 'Desert dunes, gold souks and record-breaking skylines.', label: 'City & desert', image: image.dubai },
  { name: 'Vietnam', slug: 'vietnam-tours', tagline: 'Emerald bays, lantern-lit old towns and Mekong mornings.', label: 'Culture & coast', image: image.vietnam },
  { name: 'Singapore', slug: 'singapore-tours', tagline: 'A garden city of light, flavour and effortless days.', label: 'City break', image: image.singapore },
  { name: 'Malaysia', slug: 'malaysia-tours', tagline: 'Rainforest, island coastline and a futuristic skyline.', label: 'Island escape', image: image.malaysia },
  { name: 'Azerbaijan', slug: 'azerbaijan-tours', tagline: 'Ancient fire temples meet the glass curves of Baku.', label: 'Newly added', image: image.azerbaijan },
  { name: 'Thailand', slug: 'thailand-tours', tagline: 'Island beaches by day, street-food markets by night.', label: 'Island life', image: image.thailand },
  { name: 'Indonesia', slug: 'indonesia-tours', tagline: 'Volcano sunrises, rice terraces and temple mornings.', label: 'Slow travel', image: image.indonesia },
  { name: 'Australia', slug: 'australia-tours', tagline: 'Reef, coastline and the long open road.', label: 'Outdoors', image: image.australia },
  { name: 'New Zealand', slug: 'new-zealand-tours', tagline: 'Alpine lakes, volcanic landscapes and open-air adventures.', label: 'Nature & adventure', image: image.newZealand },
  { name: 'Europe', slug: 'europe-tours', tagline: 'Historic streets, great food and journeys between iconic cities.', label: 'Culture & rail', image: image.europe },
  { name: 'Asia', slug: 'asia-tours', tagline: 'Temple mornings, lively food streets and tropical landscapes.', label: 'Culture & coast', image: image.vietnam },
  { name: 'North America', slug: 'north-america-tours', tagline: 'Mountain lakes, scenic roads and landmark cities.', label: 'Outdoors & cities', image: image.northAmerica },
  { name: 'Almaty', slug: 'almaty-tours', tagline: 'Alpine lakes and wide streets beneath the Tien Shan.', label: 'Newly added', image: image.almaty },
  { name: 'Georgia', slug: 'georgia-tours', tagline: 'Caucasus peaks, cave towns and Tbilisi’s old quarter.', label: 'Mountain culture', image: image.georgia },
  { name: 'Maldives', slug: 'maldives-tours', tagline: 'Quiet atolls, house reefs and clear lagoon water.', label: 'Barefoot luxury', image: image.maldives },
  { name: 'Uzbekistan', slug: 'uzbekistan-tours', tagline: 'Mountain air and open skies beyond Tashkent.', label: 'Mountain escape', image: image.uzbekistan },
]

// The public source currently displays these Australia package names, itineraries,
// rates and inclusions: https://zaanyantravels.com/destinations/?dest=australia-tours
// Prices below are INR per person and should be reconfirmed before booking.
const baseTours: TourPackage[] = [
  { slug: 'tashkent-amirsoy-chimgan-charvak', title: 'Amirsoy, Chimgan & Charvak', destination: 'Uzbekistan', style: 'Nature & outdoors', image: image.uzbekistan, hero: 'Tashkent', summary: 'Mountain resort views, outdoor activities and a day beside the reservoir.', start: 'Tashkent', ideas: ['Amirsoy resort and mountain scenery', 'Chimgan trails and outdoor options', 'Charvak Reservoir and lakeside time', 'A relaxed Tashkent arrival and departure'], nights: 4, durationDays: 5 },
  { slug: 'cairo-nile', title: 'Cairo & the Nile', destination: 'Egypt', style: 'Culture & history', image: image.egypt, hero: 'Cairo', summary: 'Ancient landmarks, Cairo streets and a slower stretch along the Nile.', start: 'Cairo', ideas: ['Historic Cairo and landmark visits', 'Local markets and neighbourhood walks', 'A Nile-side pause or cruise option', 'Egyptian food and cultural time'], nights: 6, durationDays: 7 },
  { slug: 'dubai-city-desert', title: 'Dubai: City & Desert', destination: 'Dubai', style: 'City & desert', image: image.dubai, hero: 'Dubai', summary: 'Pair skyline days with time in the desert and room to set your own pace.', start: 'Dubai', ideas: ['Downtown architecture and city viewpoints', 'Old Dubai and creek-side areas', 'Desert scenery and optional activities', 'Unstructured time for shopping or rest'], nights: 4, durationDays: 5 },
  { slug: 'hanoi-to-the-bay', title: 'Vietnam: Hanoi to the Bay', destination: 'Vietnam', style: 'Culture & coast', image: image.vietnam, hero: 'Hanoi', summary: 'Old-quarter wandering, local flavours and time around the limestone coast.', start: 'Hanoi', ideas: ['Hanoi Old Quarter and local food', 'Cultural stops and city neighbourhoods', 'A bay excursion with scenic sailing options', 'Leisure time between city and coast'], nights: 7, durationDays: 8 },
  { slug: 'tbilisi-caucasus', title: 'Tbilisi & the Caucasus', destination: 'Georgia', style: 'Mountain & culture', image: image.georgia, hero: 'Tbilisi', summary: 'City lanes, regional food and an unhurried route towards the mountains.', start: 'Tbilisi', ideas: ['Tbilisi old town and hillside views', 'Regional flavours and local markets', 'A countryside or mountain day trip', 'Architecture, museums and relaxed café time'], nights: 6, durationDays: 7 },
  { slug: 'almaty-tien-shan', title: 'Almaty & the Tien Shan', destination: 'Almaty', style: 'Nature & outdoors', image: image.almaty, hero: 'Almaty', summary: 'A city base with room for mountain scenery and fresh-air day trips.', start: 'Almaty', ideas: ['Almaty city centre and local food', 'Mountain viewpoints and outdoor time', 'A lakeside or foothills excursion', 'Markets, parks and a flexible city day'], nights: 4, durationDays: 5 },
  { slug: 'maldives-island-time', title: 'Maldives: Island Time', destination: 'Maldives', style: 'Island escape', image: image.maldives, hero: 'Malé', summary: 'A restful island stay with time for the reef, the water and doing very little.', start: 'Malé', ideas: ['Island arrival and a slow first afternoon', 'Reef or lagoon time, subject to conditions', 'Optional boat outing or water activity', 'Quiet resort time and a flexible finish'], nights: 4, durationDays: 5 },
  { slug: 'thailand-old-town-to-shore', title: 'Thailand: Old Town to Shore', destination: 'Thailand', style: 'Culture & coast', image: image.thailand, hero: 'Bangkok', summary: 'Blend market mornings, cultural stops and a few slower days by the sea.', start: 'Bangkok', ideas: ['Old-town temples and city lanes', 'Markets and Thai food experiences', 'A coastal or island day, route dependent', 'Easy time for a beach and sunset'], nights: 7, durationDays: 8 },
  {
    slug: 'australia-coast-country', title: 'Discover Australia 6N/7D', destination: 'Australia', style: 'Road trip', image: image.australia, hero: 'Sydney', summary: 'A city-to-coast journey through Sydney and Melbourne, with the Harbour, Blue Mountains, Phillip Island and the Great Ocean Road.', start: 'Sydney', nights: 6, durationDays: 7, cities: ['Sydney', 'Melbourne'], hotelClass: '3 Star', startingFrom: 103999,
    ideas: ['Sydney Harbour and the Opera House', 'Blue Mountains and Sydney Zoo', 'Melbourne city time', 'Phillip Island and the Great Ocean Road'],
    itinerary: ['Arrival in Sydney with airport transfer and an evening harbour dinner cruise.', 'Sydney Opera House walking tour and a choice of three city attractions.', 'Blue Mountains sightseeing with Scenic World rides and Sydney Zoo.', 'Transfer from Sydney to Melbourne, with airport transfers in both cities.', 'Phillip Island eco-tour and the evening Penguin Parade.', 'Great Ocean Road, Great Otway National Park and the Twelve Apostles.', 'Transfer to Melbourne Airport for departure.'],
    inclusions: ['Six hotel nights: three in Sydney and three in Melbourne, with breakfast.', 'Daily hotel breakfast and airport transfers in both cities.', 'Sydney Harbour sunset dinner cruise and Opera House walking tour.', 'Sydney attraction pass for any three included attractions.', 'Blue Mountains tour with Scenic World rides and Sydney Zoo.', 'Phillip Island tour and Great Ocean Road day tour.'],
    exclusions: ['Airfare and visa charges.', 'Meals not specified in the inclusions.', 'Optional helicopter ride at the Twelve Apostles.', 'Personal expenses, tips and anything not listed as included.'],
    notes: ['3-star hotels in both cities.', 'Tours operate on seat-in-coach basis unless stated otherwise.', 'Rates may change during peak season and holidays.'],
  },
  {
    slug: 'australian-escape-5n-6d', title: 'Australian Escape 5N/6D', destination: 'Australia', style: 'Road trip', image: image.australia, hero: 'Sydney', summary: 'A six-day Australia escape with Sydney landmarks, Blue Mountains, Melbourne city highlights and Phillip Island.', start: 'Sydney', nights: 5, durationDays: 6, cities: ['Sydney', 'Melbourne'], hotelClass: '3 Star', startingFrom: 87999,
    ideas: ['Sydney Opera House and city attractions', 'Blue Mountains and Sydney Zoo', 'Melbourne city and Yarra River', 'Phillip Island Penguin Parade'],
    itinerary: ['Arrival in Sydney with airport transfer and free time.', 'Sydney Opera House walking tour and a choice of three city attractions.', 'Blue Mountains, Scenic World rides, Echo Point and Sydney Zoo.', 'Transfer from Sydney to Melbourne with airport transfers.', 'Melbourne city tour, Yarra River cruise and Phillip Island eco-tour.', 'Transfer from Melbourne hotel to the airport for departure.'],
    inclusions: ['Five hotel nights: three in Sydney and two in Melbourne, with breakfast.', 'Daily hotel breakfast and airport transfers in both cities.', 'Sydney Opera House tour, city attraction pass and Blue Mountains tour.', 'Melbourne city tour with Yarra River cruise.', 'Phillip Island tour with evening Penguin Parade.'],
    exclusions: ['Airfare and visa charges.', 'Meals not specified in the inclusions.', 'Personal expenses, tips, optional activities and upgrades.'],
    notes: ['3-star hotels in both cities.', 'Tours operate on seat-in-coach basis unless stated otherwise.', 'Rates may change during peak season and holidays.'],
  },
  {
    slug: 'australia-unveiled-4n-5d', title: 'Australia Unveiled 4N/5D', destination: 'Australia', style: 'Road trip', image: image.australia, hero: 'Sydney', summary: 'A five-day city and country snapshot pairing Sydney Harbour and Blue Mountains with Melbourne, Yarra Valley and the MCG.', start: 'Sydney', nights: 4, durationDays: 5, cities: ['Sydney', 'Melbourne'], hotelClass: '3 Star', startingFrom: 78999,
    ideas: ['Sydney Harbour dinner cruise', 'Blue Mountains and Sydney Zoo', 'Yarra Valley tasting and Eureka Skydeck', 'Melbourne Cricket Ground tour'],
    itinerary: ['Arrival in Sydney, airport transfer and an evening harbour dinner cruise.', 'Blue Mountains with Scenic World rides, Echo Point and Sydney Zoo.', 'Transfer from Sydney to Melbourne; free time on arrival.', 'Yarra Valley wine tasting, gourmet stops, Eureka Skydeck and an MCG tour.', 'Transfer from Melbourne hotel to the airport for departure.'],
    inclusions: ['Four hotel nights: two in Sydney and two in Melbourne, with breakfast.', 'Daily hotel breakfast and airport transfers in both cities.', 'Sydney Harbour sunset dinner cruise.', 'Blue Mountains tour with Scenic World rides and Sydney Zoo.', 'Yarra Valley tour with picnic lunch, Eureka Skydeck and MCG stadium tour.'],
    exclusions: ['Airfare and visa charges.', 'Meals not specified in the inclusions.', 'Personal expenses, tips, optional activities and upgrades.'],
    notes: ['3-star hotels in both cities.', 'Tours operate on seat-in-coach basis unless stated otherwise.', 'Rates may change during peak season and holidays.'],
  },
  { slug: 'singapore-city-break', title: 'Singapore: A City Break', destination: 'Singapore', style: 'City break', image: image.singapore, hero: 'Singapore', summary: 'Neighbourhood food, gardens and easy-going city days.', start: 'Singapore', ideas: ['Gardens and waterfront promenades', 'Neighbourhood food and cultural enclaves', 'City views and architecture', 'A relaxed final morning'], nights: 3, durationDays: 4 },
  { slug: 'new-zealand-alpine-coast', title: 'New Zealand: Alpine & Coast', destination: 'New Zealand', style: 'Nature & adventure', image: image.newZealand, hero: 'Auckland', summary: 'An illustrative route idea linking Auckland, Rotorua and Queenstown; routing and activities are tailored to dates and availability.', start: 'Auckland', ideas: ['Auckland waterfront and neighbourhoods', 'Rotorua geothermal parks and Māori cultural experiences', 'Queenstown lakefront and alpine scenery', 'Optional scenic drives and outdoor activities'], nights: 10, durationDays: 11, cities: ['Auckland', 'Rotorua', 'Queenstown'], notes: ['Sample route concept only; transport, activities and final itinerary are confirmed in a tailored quote.'] },
  { slug: 'europe-classic-cities', title: 'Europe: Classic Cities by Rail', destination: 'Europe', style: 'Culture & rail', image: image.europe, hero: 'Paris', summary: 'A flexible sample concept for Paris, Lucerne and Rome, with the order, rail connections and stay length tailored to your trip.', start: 'Paris', ideas: ['Paris neighbourhood walks and landmarks', 'Lucerne old town and lake scenery', 'Rome historic centre and food markets', 'Optional museums, rail journeys and free time'], nights: 10, durationDays: 11, cities: ['Paris', 'Lucerne', 'Rome'], notes: ['Sample route concept only; destinations, rail schedules, inclusions and final pricing depend on travel dates.'] },
  { slug: 'asia-culture-and-coast', title: 'Asia: Culture & Coast', destination: 'Asia', style: 'Culture & coast', image: image.vietnam, gallery: [image.vietnam, image.thailand], hero: 'Bangkok', summary: 'An illustrative Southeast Asia route concept pairing Bangkok and Hanoi with room for a coastal extension.', start: 'Bangkok', cities: ['Bangkok', 'Hanoi'], nights: 8, durationDays: 9, ideas: ['Bangkok temples and canal-side neighborhoods', 'Hanoi Old Quarter and local food', 'A scenic bay or coastal excursion', 'Flexible time for markets and cafes'], notes: ['Sample regional concept only; flights, routes and availability are not confirmed.'] },
  { slug: 'north-america-rockies-and-city', title: 'North America: Rockies & City Lights', destination: 'North America', style: 'Nature & city', image: image.northAmerica, gallery: [image.northAmerica], hero: 'Vancouver', summary: 'A sample western Canada route concept combining Vancouver with the Canadian Rockies; transport and stops depend on your dates.', start: 'Vancouver', cities: ['Vancouver', 'Banff', 'Lake Louise'], nights: 9, durationDays: 10, ideas: ['Vancouver waterfront and neighborhoods', 'Canadian Rockies viewpoints', 'Lake Louise and alpine scenery', 'Flexible scenic-drive and city time'], notes: ['Sample route concept only; transport, park access, inclusions and final quote must be confirmed.'] },
]

const generatedItineraries = itineraryByTour as unknown as Record<string, Partial<Record<ItineraryLength, TourDay[]>>>
const styleActivities: Record<string, string[]> = { 'Nature & outdoors': ['Nature', 'Hiking'], 'Culture & history': ['Culture', 'History'], 'City & desert': ['City sightseeing', 'Desert activities'], 'Culture & coast': ['Culture', 'Coastal activities'], 'Mountain & culture': ['Culture', 'Mountain activities'], 'Island escape': ['Beach', 'Water activities'], 'Road trip': ['Road trip', 'City sightseeing'], 'City break': ['City sightseeing', 'Food'], 'Nature & adventure': ['Nature', 'Outdoor adventure'], 'Culture & rail': ['Culture', 'Rail travel'], 'Nature & city': ['Nature', 'City sightseeing'] }
export const tours: TourPackage[] = baseTours.map((tour) => ({
  ...tour,
  activities: tour.activities ?? styleActivities[tour.style] ?? ['Sightseeing'],
  gallery: tour.gallery ?? [tour.image],
  sampleItineraries: generatedItineraries[tour.slug],
}))

export function getTourBySlug(slug: string) {
  return tours.find((tour) => tour.slug === slug)
}

export function destinationFromSlug(slug: string | undefined) {
  if (!slug) return undefined
  const normalized = slug.toLowerCase().replace(/-tours$/, '').replace(/-tours$/, '')
  return destinations.find((destination) => destination.name.toLowerCase() === normalized || destination.slug === slug)
}
