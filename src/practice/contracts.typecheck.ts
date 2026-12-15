import type MovieCard from '../components/MovieCard.vue'
import { formatYear, type PracticeStatus } from './basics'
import type { Movie, MovieDraft, MovieSummary } from '../types/movie'

type CardProps = InstanceType<typeof MovieCard>['$props']

// Kept out of the runtime entry and checked by vue-tsc together with the Vue components.
export function checkContracts(
  movie: Movie,
  checkStatus: (value: PracticeStatus) => void,
  checkDraft: (value: MovieDraft) => void,
  checkSummary: (value: MovieSummary) => void,
  checkCard: (value: CardProps) => void,
  toggle: NonNullable<CardProps['onToggle']>,
) {
  checkStatus('done')
  checkCard({ movie })
  // @ts-expect-error Only idle, loading or done are accepted.
  checkStatus('finish')
  // @ts-expect-error Year is numeric.
  formatYear('2025')
  // @ts-expect-error Drafts cannot set their own id.
  checkDraft({ title: movie.title, year: movie.year, rating: movie.rating, id: 2 })
  // @ts-expect-error Drafts have no watched field.
  checkDraft({ title: movie.title, year: movie.year, rating: movie.rating, watched: false })
  // @ts-expect-error Summaries contain only title and year.
  checkSummary({ title: movie.title, year: movie.year, rating: movie.rating })
  // @ts-expect-error The movie prop is required.
  checkCard({ size: 'md' })
  // @ts-expect-error Card sizes are sm, md and lg.
  checkCard({ movie, size: 'xl' })
  // @ts-expect-error Movie ids must be numbers.
  checkCard({ movie: { ...movie, id: '1' } })
  // @ts-expect-error Movie years must be numbers.
  checkCard({ movie: { ...movie, year: '2025' } })
  // @ts-expect-error Toggle events emit a numeric id.
  toggle('abc')
}
