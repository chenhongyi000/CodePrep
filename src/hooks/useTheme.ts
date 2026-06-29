import { ref, watchEffect, type Ref } from 'vue'

type Theme = 'light' | 'dark'

/**
 * 主题切换 Hook
 * 支持亮色/暗色主题，自动写入 document.documentElement
 */
export function useTheme(defaultTheme: Theme = 'light') {
  const theme: Ref<Theme> = ref(defaultTheme)

  // 尝试从 localStorage 恢复
  const stored = localStorage.getItem('app-theme')
  if (stored === 'light' || stored === 'dark') {
    theme.value = stored
  }

  watchEffect(() => {
    document.documentElement.setAttribute('data-theme', theme.value)
    localStorage.setItem('app-theme', theme.value)
  })

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return { theme, toggleTheme }
}