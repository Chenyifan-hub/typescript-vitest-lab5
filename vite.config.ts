import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.spec.ts'],
    setupFiles: ['src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/api/**/*.ts', 'src/components/**/*.vue', 'src/composables/**/*.ts', 'src/practice/basics.ts'],
      reporter: ['text', 'html'],
    },
  },
})
