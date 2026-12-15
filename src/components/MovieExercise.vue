<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchMovies } from '../api/movies'
import { useMovies } from '../composables/useMovies'
import type { LoadStatus } from '../types/movie'
import MovieList from './MovieList.vue'

const movies = useMovies()
const { list, storageError, replace, remove, toggle } = movies
const status = ref<LoadStatus>(movies.hasSavedList ? 'done' : 'idle')

async function load() {
  if (status.value === 'loading') return
  status.value = 'loading'

  try {
    replace(await fetchMovies())
    status.value = 'done'
  } catch {
    status.value = 'error'
  }
}

onMounted(() => {
  if (status.value === 'idle') void load()
})
</script>

<template>
  <section aria-labelledby="list-heading">
    <h2 id="list-heading">Lab 4：电影列表（分页加载更多）</h2>
    <p v-if="status === 'idle' || status === 'loading'" role="status" data-test="loading">正在加载电影…</p>
    <div v-else-if="status === 'error'" class="load-error" role="alert" data-test="error">
      <p>加载失败，请稍后重试。</p>
      <button type="button" @click="load">重试</button>
    </div>
    <MovieList v-else :movies="list" @toggle="toggle" @remove="remove" />
    <p v-if="storageError" role="alert" class="load-error">浏览器存储不可用，刷新后可能丢失本次操作。</p>
  </section>
</template>
