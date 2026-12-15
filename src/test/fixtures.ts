import type { Movie } from '../types/movie'

export function makeMovie(id: number, changes: Partial<Movie> = {}): Movie {
  return { id, title: `测试电影 ${id}`, year: 2025, rating: 8.6, watched: false, ...changes }
}
