import { expect, it, vi } from 'vitest'
import { fetchMovies } from './movies'

it('resolves a fresh seven-film list after the simulated delay', async () => {
  vi.useFakeTimers()
  try {
    const pending = fetchMovies()
    const received = vi.fn()
    void pending.then(received)
    await vi.advanceTimersByTimeAsync(299)
    expect(received).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(1)
    const films = await pending
    expect(films).toHaveLength(7)
    const sample = films[0]
    if (!sample) throw new Error('Expected a first fixture movie')
    sample.title = 'changed for the test'
    const reload = fetchMovies()
    await vi.advanceTimersByTimeAsync(300)
    expect((await reload)[0]?.title).toBe('哪吒之魔童闹海')
  } finally {
    vi.useRealTimers()
  }
})
