import type { Movie } from '../types/movie'

export type PracticeStatus = 'idle' | 'loading' | 'done'

export const movieTitle: string = '哪吒之魔童闹海'
export const year: number = 2025
export const watched: boolean = false
export const tags: string[] = ['动画', '神话', '合家欢']
export const status: PracticeStatus = 'done'

export function formatYear(y: number): string {
  return `${y} 年`
}

export function topN<T>(list: readonly T[], n: number = 3): T[] {
  return list.slice(0, Math.max(0, n))
}

export function filterWatched(list: Movie[]): Movie[] {
  return list.filter(movie => movie.watched)
}

export function sortByRating(list: Movie[]): Movie[] {
  return [...list].sort((a, b) => b.rating - a.rating)
}
