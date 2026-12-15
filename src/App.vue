<script setup lang="ts">
import { ref } from 'vue'
import MovieCard from './components/MovieCard.vue'
import MovieExercise from './components/MovieExercise.vue'
import { filterWatched, formatYear, movieTitle, sortByRating, status, tags, topN, watched, year } from './practice/basics'
import type { Movie, MovieCardSize, MovieDraft, MovieSummary } from './types/movie'

const sizes: MovieCardSize[] = ['sm', 'md', 'lg']
const sample = ref<Movie>({ id: 1, title: movieTitle, year, rating: 8.6, watched })
const draft: MovieDraft = { title: movieTitle, year, rating: 8.6 }
const summary: MovieSummary = { title: draft.title, year: draft.year }
const examples: Movie[] = [
  { ...draft, id: 1, watched: true },
  { id: 2, title: '让子弹飞', year: 2010, rating: 9.0, watched: false },
  { id: 3, title: '流浪地球2', year: 2023, rating: 8.3, watched: true },
]

function toggleSample(id: number) {
  if (sample.value.id === id) sample.value.watched = !sample.value.watched
}
</script>

<template>
  <main>
    <h1>实验五：TypeScript 与 Vitest 练习</h1>
    <MovieExercise />

    <section aria-labelledby="cards-heading">
      <h2 id="cards-heading">Lab 3：TypedMovieCard 类型化组件</h2>
      <div class="cards">
        <MovieCard v-for="size in sizes" :key="size" :movie="sample" :size="size" @toggle="toggleSample" />
      </div>
    </section>

    <section aria-labelledby="basics-heading">
      <h2 id="basics-heading">Lab 1：类型基础</h2>
      <dl class="results">
        <div><dt>标题和上映年份</dt><dd>{{ movieTitle }} · {{ formatYear(year) }}</dd></div>
        <div><dt>当前状态</dt><dd>{{ status }} · {{ watched ? '已观看' : '未观看' }}</dd></div>
        <div><dt>数组与默认参数</dt><dd>{{ topN(tags).join('、') }}</dd></div>
      </dl>
    </section>

    <section aria-labelledby="model-heading">
      <h2 id="model-heading">Lab 2：数据模型与工具类型</h2>
      <dl class="results">
        <div><dt>新增表单数据</dt><dd>{{ draft.title }} · {{ formatYear(draft.year) }} · 评分 {{ draft.rating }}</dd></div>
        <div><dt>电影摘要</dt><dd>{{ summary.title }} · {{ formatYear(summary.year) }}</dd></div>
        <div><dt>已看影片</dt><dd>{{ filterWatched(examples).map(movie => movie.title).join('、') }}</dd></div>
        <div><dt>评分从高到低</dt><dd>{{ sortByRating(examples).map(movie => movie.title).join('、') }}</dd></div>
      </dl>
    </section>
  </main>
</template>
