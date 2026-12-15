import { enableAutoUnmount } from '@vue/test-utils'
import { afterEach, beforeEach } from 'vitest'

enableAutoUnmount(afterEach)

beforeEach(() => {
  localStorage.clear()
})
