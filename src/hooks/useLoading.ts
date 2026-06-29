import { ref, type Ref } from 'vue'

/**
 * 加载状态管理 Hook
 * 用于统一管理异步操作的 loading 状态
 */
export function useLoading(initialState = false) {
  const loading = ref(initialState)

  /**
   * 包裹异步函数，自动管理 loading 状态
   */
  async function withLoading<T>(fn: () => Promise<T>): Promise<T> {
    loading.value = true
    try {
      return await fn()
    } finally {
      loading.value = false
    }
  }

  return { loading, withLoading }
}

/**
 * 字典数据 Hook
 * 模拟从后端获取字典数据并缓存
 */
export function useDict<T extends Record<string, any>>(fetchFn: () => Promise<T[]>) {
  const dictData: Ref<T[]> = ref([])
  const loading = ref(false)
  const loaded = ref(false)

  async function loadDict() {
    if (loaded.value) return
    loading.value = true
    try {
      dictData.value = await fetchFn()
      loaded.value = true
    } finally {
      loading.value = false
    }
  }

  return { dictData, loading, loadDict, loaded }
}