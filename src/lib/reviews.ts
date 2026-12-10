export type ReviewCategory = 'guiding' | 'activities' | 'accommodation' | 'food' | 'value'

export type PublishedCustomerReview = {
  id: string
  destination: string
  category: ReviewCategory
  rating: 1 | 2 | 3 | 4 | 5
  title: string
  text: string
  author: string
  date: string
  verified: boolean
}

// Add only genuine guest feedback that Zaanyan is authorized to publish.
// The empty list intentionally avoids presenting invented testimonials or ratings as real.
export const publishedCustomerReviews: PublishedCustomerReview[] = []
