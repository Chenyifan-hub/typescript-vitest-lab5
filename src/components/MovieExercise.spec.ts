import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchMovies } from '../api/movies'
import { makeMovie } from '../test/fixtures'
import MovieExercise from './MovieExercise.vue'

vi.mock('../api/movies')

describe('T3 · API mock', () => {
  beforeEach(() => { vi.resetAllMocks() })

  it('shows loading, then renders the mocked response', async () => {
    vi.mocked(fetchMovies).mockResolvedValue([makeMovie(1, { title: '无间道' })])
    const wrapper = mount(MovieExercise)
    expect(wrapper.get('[data-test="loading"]').text()).toContain('正在加载')
    await flushPromises()
    expect(wrapper.findAll('[data-test="item"]')).toHaveLength(1)
    expect(wrapper.text()).toContain('无间道')
    expect(fetchMovies).toHaveBeenCalledOnce()
  })

  it('shows a failure, then recovers when retried', async () => {
    vi.mocked(fetchMovies)
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce([makeMovie(2, { title: '流浪地球2' })])
    const wrapper = mount(MovieExercise)
    await flushPromises()
    expect(wrapper.get('[data-test="error"]').text()).toContain('加载失败')
    await wrapper.get('[data-test="error"] button').trigger('click')
    await flushPromises()
    expect(wrapper.find('[data-test="error"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('流浪地球2')
    expect(fetchMovies).toHaveBeenCalledTimes(2)
  })
})
