export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  watched: boolean
}

export type MovieDraft = Omit<Movie, 'id' | 'watched'>
export type MovieSummary = Pick<Movie, 'title' | 'year'>
export type MovieCardSize = 'sm' | 'md' | 'lg'
export type LoadStatus = 'idle' | 'loading' | 'done' | 'error'
