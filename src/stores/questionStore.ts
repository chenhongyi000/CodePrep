import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Question, QuestionProgress, Category, Difficulty } from '@/types'
import { questions } from '@/data/questions'

export const useQuestionStore = defineStore('question', () => {
  // ========== 状态 ==========
  const allQuestions = ref<Question[]>(questions)
  const progressMap = ref<Record<string, QuestionProgress>>(loadProgress())
  const searchKeyword = ref('')
  const filterCategory = ref<Category | ''>('')
  const filterDifficulty = ref<Difficulty | ''>('')

  // ========== 计算属性 ==========
  /** 筛选后的题目列表 */
  const filteredQuestions = computed(() => {
    let list = allQuestions.value

    if (filterCategory.value) {
      list = list.filter((q) => q.category === filterCategory.value)
    }
    if (filterDifficulty.value) {
      list = list.filter((q) => q.difficulty === filterDifficulty.value)
    }
    if (searchKeyword.value) {
      const kw = searchKeyword.value.toLowerCase()
      list = list.filter(
        (q) =>
          q.title.toLowerCase().includes(kw) ||
          q.tags.some((t) => t.toLowerCase().includes(kw)) ||
          q.description.toLowerCase().includes(kw)
      )
    }

    return list
  })

  /** 各分类题目数量统计 */
  const categoryStats = computed(() => {
    const stats: Record<string, { total: number; completed: number }> = {}
    for (const q of allQuestions.value) {
      if (!stats[q.category]) {
        stats[q.category] = { total: 0, completed: 0 }
      }
      stats[q.category].total++
      if (progressMap.value[q.id]?.completed) {
        stats[q.category].completed++
      }
    }
    return stats
  })

  /** 总体进度 */
  const overallProgress = computed(() => {
    const total = allQuestions.value.length
    const completed = Object.values(progressMap.value).filter((p) => p.completed).length
    return { total, completed, percent: total > 0 ? Math.round((completed / total) * 100) : 0 }
  })

  // ========== 方法 ==========
  function getProgress(questionId: string): QuestionProgress {
    return progressMap.value[questionId] || { questionId, completed: false, notes: '', lastReviewed: null }
  }

  function toggleComplete(questionId: string) {
    const p = getProgress(questionId)
    p.completed = !p.completed
    if (p.completed) {
      p.lastReviewed = new Date().toISOString()
    }
    progressMap.value[questionId] = p
    saveProgress()
  }

  function updateNotes(questionId: string, notes: string) {
    const p = getProgress(questionId)
    p.notes = notes
    progressMap.value[questionId] = p
    saveProgress()
  }

  function setFilters(category: Category | '', difficulty: Difficulty | '', keyword: string) {
    filterCategory.value = category
    filterDifficulty.value = difficulty
    searchKeyword.value = keyword
  }

  // ========== 持久化 ==========
  function loadProgress(): Record<string, QuestionProgress> {
    try {
      const data = localStorage.getItem('codeprep-progress')
      return data ? JSON.parse(data) : {}
    } catch {
      return {}
    }
  }

  function saveProgress() {
    localStorage.setItem('codeprep-progress', JSON.stringify(progressMap.value))
  }

  return {
    allQuestions,
    progressMap,
    searchKeyword,
    filterCategory,
    filterDifficulty,
    filteredQuestions,
    categoryStats,
    overallProgress,
    getProgress,
    toggleComplete,
    updateNotes,
    setFilters,
  }
})