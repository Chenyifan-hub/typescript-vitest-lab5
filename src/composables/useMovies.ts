import { ref } from 'vue'
import type { Movie, MovieDraft } from '../types/movie'

export const MOVIES_KEY = 'lab5.movies.v1'

function isMovie(value: unknown): value is Movie {
  if (!value || typeof value !== 'object') return false

  return 'id' in value && typeof value.id === 'number' && Number.isSafeInteger(value.id)
    && 'title' in value && typeof value.title === 'string'
    && 'year' in value && typeof value.year === 'number' && Number.isInteger(value.year)
    && 'rating' in value && typeof value.rating === 'number' && Number.isFinite(value.rating)
    && 'watched' in value && typeof value.watched === 'boolean'
}

function restore(): Movie[] | undefined {
  try {
    const raw = localStorage.getItem(MOVIES_KEY)
    if (raw === null) return

    const values: unknown = JSON.parse(raw)
    if (Array.isArray(values) && values.every(isMovie)) {
      const ids = new Set(values.map(movie => movie.id))
      if (ids.size === values.length) return values
    }
  } catch {
    // A failed restore still allows the sample list to load.
  }
}

export function useMovies() {
  const saved = restore()
  const list = ref<Movie[]>(saved ?? [])
  const storageError = ref(false)

  function save() {
    try {
      localStorage.setItem(MOVIES_KEY, JSON.stringify(list.value))
      storageError.value = false
    } catch {
      storageError.value = true
    }
  }

  function replace(movies: Movie[]) {
    list.value = movies.map(movie => ({ ...movie }))
    save()
  }

  function add(draft: MovieDraft): Movie {
    const highestId = list.value.reduce((highest, movie) => Math.max(highest, movie.id), Date.now())
    const movie = { ...draft, id: highestId + 1, watched: false }
    list.value = [...list.value, movie]
    save()
    return movie
  }

  function remove(id: number): boolean {
    const next = list.value.filter(movie => movie.id !== id)
    if (next.length === list.value.length) return false
    list.value = next
    save()
    return true
  }

  function toggle(id: number) {
    const movie = list.value.find(item => item.id === id)
    if (!movie) return
    movie.watched = !movie.watched
    save()
  }

  return { list, storageError, hasSavedList: saved !== undefined, replace, add, remove, toggle }
}
