import { ref, onUnmounted } from 'vue'

/**
 * 防抖 Hook
 * @param fn 需要防抖的函数
 * @param delay 延迟时间（毫秒）
 */
export function useDebounce<T extends (...args: any[]) => any>(fn: T, delay = 300) {
  const timer = ref<ReturnType<typeof setTimeout> | null>(null)

  const debouncedFn = (...args: Parameters<T>) => {
    if (timer.value) clearTimeout(timer.value)
    timer.value = setTimeout(() => {
      fn(...args)
    }, delay)
  }

  onUnmounted(() => {
    if (timer.value) clearTimeout(timer.value)
  })

  return debouncedFn
}

/**
 * 节流 Hook
 * @param fn 需要节流的函数
 * @param delay 间隔时间（毫秒）
 */
export function useThrottle<T extends (...args: any[]) => any>(fn: T, delay = 300) {
  const lastTime = ref(0)

  const throttledFn = (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastTime.value >= delay) {
      lastTime.value = now
      fn(...args)
    }
  }

  return throttledFn
}