import { writeFile } from 'node:fs/promises'
import { Faker, en } from '@faker-js/faker'
import { tours, type TourPackage } from '../src/lib/tours'

const durations = [2, 3, 4, 5] as const
const plans = Object.fromEntries(tours.map((tour) => {
  const byDuration = Object.fromEntries(durations.map((days) => {
    const faker = new Faker({ locale: [en] })
    const seed = [...tour.slug].reduce((sum, char) => sum * 31 + char.charCodeAt(0), 7)
    faker.seed(seed + days * 997)
    const itinerary = Array.from({ length: days }, (_, index) => {
      const focus = faker.helpers.arrayElement(tour.ideas)
      const alternative = faker.helpers.arrayElement(tour.ideas.filter((idea) => idea !== focus))
      const time = faker.helpers.arrayElement(['08:30', '09:00', '09:30', '10:00'])
      const pace = faker.helpers.arrayElement(['Easy-going', 'Balanced', 'More active'])
      const title = index === 0 ? `Arrive in ${tour.start} & get oriented` : index === days - 1 ? 'A final look, at your own pace' : focus
      const description = index === 0
        ? `Settle in, get your bearings and choose a first ${focus.toLowerCase()} experience that suits your arrival time.`
        : index === days - 1
          ? `Keep the final day flexible for ${alternative.toLowerCase()}, a relaxed meal or onward travel.`
          : `Explore ${focus.toLowerCase()} with room for ${alternative.toLowerCase()} and breaks along the way.`
      return { title, time, focus, description, ideas: [focus, alternative], pace }
    })
    return [days, itinerary]
  }))
  return [tour.slug, byDuration]
}))

await writeFile(new URL('../src/lib/itinerary-plans.json', import.meta.url), `${JSON.stringify(plans, null, 2)}\n`)
console.log(`Generated deterministic 2–5 day sample plans for ${tours.length} packages.`)
