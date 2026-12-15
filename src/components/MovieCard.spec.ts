import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { makeMovie } from '../test/fixtures'
import MovieCard from './MovieCard.vue'

describe('T1 · MovieCard', () => {
  it('renders the title, formatted year and default size', () => {
    const wrapper = mount(MovieCard, { props: { movie: makeMovie(1, { title: '无间道', year: 2002 }) } })
    expect(wrapper.get('[data-test="title"]').text()).toBe('无间道')
    expect(wrapper.get('[data-test="year"]').text()).toBe('2002 年')
    expect(wrapper.classes()).toContain('movie-card--md')
  })

  it('emits one numeric id when the button is clicked', async () => {
    const wrapper = mount(MovieCard, { props: { movie: makeMovie(7), size: 'sm' } })
    await wrapper.get('[data-test="toggle"]').trigger('click')
    expect(wrapper.emitted('toggle')).toEqual([[7]])
  })

  it('updates the title, status button and style when props change', async () => {
    const wrapper = mount(MovieCard, { props: { movie: makeMovie(1) } })
    await wrapper.setProps({ movie: makeMovie(2, { title: '霸王别姬', watched: true }), size: 'lg' })
    expect(wrapper.get('[data-test="title"]').text()).toBe('霸王别姬')
    expect(wrapper.get('[data-test="toggle"]').text()).toBe('标记未看')
    expect(wrapper.classes()).toContain('movie-card--lg')
  })
})
