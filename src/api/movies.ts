import type { Movie } from '../types/movie'

const demoMovies: readonly Movie[] = [
  { id: 1, title: '哪吒之魔童闹海', year: 2025, rating: 8.6, watched: true },
  { id: 2, title: '让子弹飞', year: 2010, rating: 9.0, watched: false },
  { id: 3, title: '流浪地球2', year: 2023, rating: 8.3, watched: true },
  { id: 4, title: '无间道', year: 2002, rating: 9.1, watched: false },
  { id: 5, title: '千与千寻', year: 2001, rating: 9.2, watched: true },
  { id: 6, title: '大话西游之大圣娶亲', year: 1995, rating: 8.9, watched: false },
  { id: 7, title: '霸王别姬', year: 1993, rating: 9.3, watched: false },
]

export async function fetchMovies(): Promise<Movie[]> {
  await new Promise<void>(resolve => setTimeout(resolve, 300))
  return demoMovies.map(movie => ({ ...movie }))
}
