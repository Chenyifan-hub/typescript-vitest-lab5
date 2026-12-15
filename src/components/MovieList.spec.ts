import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { makeMovie } from '../test/fixtures'
import MovieList from './MovieList.vue'

describe('T1 · MovieList', () => {
  it('loads 3 more per click and stops at the end of the list', async () => {
    const movies = Array.from({ length: 7 }, (_, index) => makeMovie(index + 1))
    const wrapper = mount(MovieList, { props: { movies } })
    expect(wrapper.findAll('[data-test="item"]')).toHaveLength(3)
    await wrapper.get('[data-test="load-more"]').trigger('click')
    expect(wrapper.findAll('[data-test="item"]')).toHaveLength(6)
    await wrapper.get('[data-test="load-more"]').trigger('click')
    expect(wrapper.get('[data-test="count"]').text()).toBe('已显示 7 / 7 部')
    expect(wrapper.find('[data-test="load-more"]').exists()).toBe(false)
    await wrapper.setProps({ movies: movies.slice(0, 2) })
    expect(wrapper.get('[data-test="count"]').text()).toBe('已显示 2 / 2 部')
  })

  it('emits the id selected for removal', async () => {
    const wrapper = mount(MovieList, { props: { movies: [makeMovie(4)] } })
    await wrapper.get('[data-test="remove"]').trigger('click')
    expect(wrapper.emitted('remove')).toEqual([[4]])
  })
})
