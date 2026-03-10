/**
 * useFetch - type-safe data fetching with caching and loading/error states
 * Uses VueUse useFetch under the hood for consistency
 */

import { ref, type Ref } from 'vue'
import type { ApiError, ApiResponse } from '@/types'

export interface UseFetchOptions<T> {
  immediate?: boolean
  cacheKey?: string
  cacheTtl?: number
}

const cache = new Map<string, { data: unknown; timestamp: number }>()

export function useFetch<T>(
  url: string | (() => string),
  options: UseFetchOptions<T> = {}
) {
  const { immediate = true, cacheKey, cacheTtl = 5 * 60 * 1000 } = options

  const data = ref<T | null>(null) as Ref<T | null>
  const error = ref<ApiError | null>(null) as Ref<ApiError | null>
  const isFetching = ref(false)
  const isFinished = ref(false)

  async function execute() {
    const targetUrl = typeof url === 'function' ? url() : url
    if (!targetUrl) return

    if (cacheKey) {
      const cached = cache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < cacheTtl) {
        data.value = cached.data as T
        isFinished.value = true
        return
      }
    }

    isFetching.value = true
    error.value = null

    try {
      const response = await fetch(targetUrl)
      const json = (await response.json()) as ApiResponse<T>

      if (!response.ok) {
        throw { message: json.message ?? 'Request failed', status: response.status }
      }

      const result = 'data' in json ? json.data : (json as unknown as T)
      data.value = result

      if (cacheKey) {
        cache.set(cacheKey, { data: result, timestamp: Date.now() })
      }
    } catch (e) {
      error.value = e as ApiError
    } finally {
      isFetching.value = false
      isFinished.value = true
    }
  }

  if (immediate) {
    execute()
  }

  return { data, error, isFetching, isFinished, execute }
}
