import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { LeetCodeProblem, LeetCodeProgress, LeetCodeDifficulty, LeetCodeTag } from '@/types/leetcode'
import { leetcodeProblems } from '@/data/leetcode'

export const useLeetCodeStore = defineStore('leetcode', () => {
  // ========== 状态 ==========
  const allProblems = ref<LeetCodeProblem[]>(leetcodeProblems)
  const progressMap = ref<Record<string, LeetCodeProgress>>(loadProgress())
  const searchKeyword = ref('')
  const filterDifficulty = ref<LeetCodeDifficulty | ''>('')
  const filterTag = ref<LeetCodeTag | ''>('')

  // ========== 计算属性 ==========
  /** 筛选后的题目列表 */
  const filteredProblems = computed(() => {
    let list = allProblems.value

    if (filterDifficulty.value) {
      list = list.filter((p) => p.difficulty === filterDifficulty.value)
    }
    if (filterTag.value) {
      list = list.filter((p) => p.tags.includes(filterTag.value as LeetCodeTag))
    }
    if (searchKeyword.value) {
      const kw = searchKeyword.value.toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(kw) ||
          p.titleCn.toLowerCase().includes(kw) ||
          String(p.leetcodeNumber).includes(kw) ||
          p.tags.some((t) => t.toLowerCase().includes(kw))
      )
    }

    return list
  })

  /** 各标签题目数量统计 */
  const tagStats = computed(() => {
    const stats: Record<string, { total: number; completed: number }> = {}
    for (const p of allProblems.value) {
      for (const tag of p.tags) {
        if (!stats[tag]) {
          stats[tag] = { total: 0, completed: 0 }
        }
        stats[tag].total++
        if (progressMap.value[p.id]?.completed) {
          stats[tag].completed++
        }
      }
    }
    return stats
  })

  /** 总体进度 */
  const overallProgress = computed(() => {
    const total = allProblems.value.length
    const completed = Object.values(progressMap.value).filter((p) => p.completed).length
    return { total, completed, percent: total > 0 ? Math.round((completed / total) * 100) : 0 }
  })

  // ========== 方法 ==========
  function getProgress(problemId: string): LeetCodeProgress {
    return progressMap.value[problemId] || { problemId, completed: false, notes: '', lastReviewed: null }
  }

  function toggleComplete(problemId: string) {
    const p = getProgress(problemId)
    p.completed = !p.completed
    if (p.completed) {
      p.lastReviewed = new Date().toISOString()
    }
    progressMap.value[problemId] = p
    saveProgress()
  }

  function updateNotes(problemId: string, notes: string) {
    const p = getProgress(problemId)
    p.notes = notes
    progressMap.value[problemId] = p
    saveProgress()
  }

  function setFilters(difficulty: LeetCodeDifficulty | '', tag: LeetCodeTag | '', keyword: string) {
    filterDifficulty.value = difficulty
    filterTag.value = tag
    searchKeyword.value = keyword
  }

  // ========== 持久化 ==========
  function loadProgress(): Record<string, LeetCodeProgress> {
    try {
      const data = localStorage.getItem('codeprep-leetcode-progress')
      return data ? JSON.parse(data) : {}
    } catch {
      return {}
    }
  }

  function saveProgress() {
    localStorage.setItem('codeprep-leetcode-progress', JSON.stringify(progressMap.value))
  }

  return {
    allProblems,
    progressMap,
    searchKeyword,
    filterDifficulty,
    filterTag,
    filteredProblems,
    tagStats,
    overallProgress,
    getProgress,
    toggleComplete,
    updateNotes,
    setFilters,
  }
})