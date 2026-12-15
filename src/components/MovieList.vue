<script setup lang="ts">
import { computed, ref } from 'vue'
import { formatYear, topN } from '../practice/basics'
import type { Movie } from '../types/movie'

const props = defineProps<{ movies: Movie[] }>()
const emit = defineEmits<{ toggle: [id: number]; remove: [id: number] }>()
const PAGE_SIZE = 3
const limit = ref(PAGE_SIZE)
const visible = computed(() => topN(props.movies, limit.value))

function loadMore() {
  limit.value = Math.min(props.movies.length, limit.value + PAGE_SIZE)
}
</script>

<template>
  <ul v-if="visible.length" class="movie-list" aria-label="电影列表">
    <li v-for="movie in visible" :key="movie.id" class="movie-row" data-test="item">
      <strong>{{ movie.title }}</strong>
      <span class="muted">{{ formatYear(movie.year) }}</span>
      <span :class="movie.watched ? 'watched' : 'unwatched'">{{ movie.watched ? '已观看' : '未观看' }}</span>
      <div class="movie-actions">
        <button data-test="toggle" type="button" @click="emit('toggle', movie.id)">
          {{ movie.watched ? '标记未看' : '标记已看' }}
        </button>
        <button data-test="remove" type="button" @click="emit('remove', movie.id)">删除</button>
      </div>
    </li>
  </ul>
  <p v-else>电影列表为空。</p>
  <p class="muted list-count" data-test="count" aria-live="polite">已显示 {{ visible.length }} / {{ movies.length }} 部</p>
  <button v-if="visible.length < movies.length" class="load-more" data-test="load-more" type="button" @click="loadMore">加载更多</button>
</template>
