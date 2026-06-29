import { ref, watch, type Ref } from 'vue'

/**
 * localStorage 持久化 Hook
 * 自动将 ref 数据同步到 localStorage
 */
export function useLocalStorage<T>(key: string, defaultValue: T): Ref<T> {
  const stored = localStorage.getItem(key)
  const data = ref<T>(stored ? JSON.parse(stored) : defaultValue) as Ref<T>

  watch(
    data,
    (val) => {
      if (val === null || val === undefined) {
        localStorage.removeItem(key)
      } else {
        localStorage.setItem(key, JSON.stringify(val))
      }
    },
    { deep: true }
  )

  return data
}