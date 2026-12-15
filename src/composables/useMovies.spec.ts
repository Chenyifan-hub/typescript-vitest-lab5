import { describe, expect, it } from 'vitest'
import { makeMovie } from '../test/fixtures'
import { MOVIES_KEY, useMovies } from './useMovies'

describe('T2 · useMovies', () => {
  it('generates distinct numeric ids and restores additions from storage', () => {
    const { add } = useMovies()
    const first = add({ title: '大话西游', year: 1995, rating: 8.9 })
    const second = add({ title: '无间道', year: 2002, rating: 9.1 })
    expect(first.id).toBeGreaterThan(0)
    expect(second.id).toBeGreaterThan(first.id)
    expect(useMovies().list.value).toEqual([first, second])
    expect(first.watched).toBe(false)
  })

  it('persists toggling and preserves the deliberately emptied list', () => {
    const movies = useMovies()
    movies.replace([makeMovie(1)])
    movies.toggle(1)
    expect(useMovies().list.value[0]?.watched).toBe(true)
    expect(movies.remove(1)).toBe(true)
    expect(movies.remove(1)).toBe(false)
    expect(useMovies().hasSavedList).toBe(true)
    expect(useMovies().list.value).toEqual([])
  })

  it('rejects corrupt or invalid local data so the exercise can reload', () => {
    localStorage.setItem(MOVIES_KEY, '{"bad":')
    expect(useMovies().hasSavedList).toBe(false)
    localStorage.setItem(MOVIES_KEY, JSON.stringify([{ ...makeMovie(1), year: '2025' }]))
    expect(useMovies().hasSavedList).toBe(false)
  })
})
