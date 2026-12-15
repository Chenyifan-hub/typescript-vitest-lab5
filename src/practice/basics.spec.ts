import { expect, it } from 'vitest'
import { makeMovie } from '../test/fixtures'
import { filterWatched, formatYear, sortByRating, topN } from './basics'

it('formats numeric years and uses the default generic list length', () => {
  expect(formatYear(2025)).toBe('2025 年')
  expect(topN([1, 2, 3, 4])).toEqual([1, 2, 3])
  expect(topN(['a', 'b'], 1)).toEqual(['a'])
})

it('filters watched movies and sorts a copy without changing original order', () => {
  const first = makeMovie(1, { rating: 6 })
  const second = makeMovie(2, { rating: 8, watched: true })
  const original = [first, second]
  expect(filterWatched(original)).toEqual([second])
  expect(sortByRating(original)).toEqual([second, first])
  expect(original).toEqual([first, second])
})
