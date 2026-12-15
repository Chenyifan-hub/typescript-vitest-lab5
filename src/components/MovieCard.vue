<script setup lang="ts">
import { formatYear } from '../practice/basics'
import type { Movie, MovieCardSize } from '../types/movie'

withDefaults(defineProps<{ movie: Movie; size?: MovieCardSize }>(), { size: 'md' })
const emit = defineEmits<{ toggle: [id: number] }>()
</script>

<template>
  <article class="movie-card" :class="`movie-card--${size}`">
    <h3 data-test="title">{{ movie.title }}</h3>
    <p><span data-test="year">{{ formatYear(movie.year) }}</span> · 评分 {{ movie.rating.toFixed(1) }}</p>
    <p>当前尺寸：{{ size }}</p>
    <button data-test="toggle" type="button" @click="emit('toggle', movie.id)">
      {{ movie.watched ? '标记未看' : '标记已看' }}
    </button>
  </article>
</template>

<style scoped>
.movie-card {
  padding: 16px;
  border: 1px solid #cbd0d9;
  border-radius: 8px;
  background: white;
  font-size: 1rem;
}
.movie-card h3 { font-size: 1.15em; }
.movie-card p { margin: 0 0 12px; }
.movie-card--sm { padding: 12px; font-size: .9rem; }
.movie-card--lg { padding: 20px; font-size: 1.15rem; }
</style>
