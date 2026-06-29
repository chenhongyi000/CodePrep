<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useLeetCodeStore } from '@/stores/leetcodeStore'
import { LeetCodeDifficultyLabel, LeetCodeTagLabel } from '@/types/leetcode'
import type { LeetCodeDifficulty, LeetCodeTag } from '@/types/leetcode'
import { allLeetCodeTags } from '@/data/leetcode'
import LeetCodeCard from '@/components/business/LeetCodeCard.vue'
import type { LeetCodeProblem } from '@/types/leetcode'

const store = useLeetCodeStore()
const router = useRouter()
const route = useRoute()

// 从 URL 参数初始化筛选
const activeDifficulty = ref<LeetCodeDifficulty | ''>((route.query.difficulty as LeetCodeDifficulty) || '')
const activeTag = ref<LeetCodeTag | ''>((route.query.tag as LeetCodeTag) || '')
const keyword = ref('')

// 同步筛选条件到 store
watch([activeDifficulty, activeTag, keyword], () => {
  store.setFilters(activeDifficulty.value, activeTag.value, keyword.value)
}, { immediate: true })

function handleProblemClick(problem: LeetCodeProblem) {
  router.push(`/leetcode/${problem.id}`)
}

// 热门标签（题目数量最多的前 8 个）
const hotTags = computed(() => {
  return Object.entries(store.tagStats)
    .sort(([, a], [, b]) => b.total - a.total)
    .slice(0, 8)
    .map(([tag]) => tag as LeetCodeTag)
})
</script>

<script lang="ts">
import { ref, watch, computed } from 'vue'
export default { name: 'LeetCodeListView' }
</script>

<template>
  <div class="leetcode-list-page">
    <div class="page-header">
      <div class="header-left">
        <h1>LeetCode 算法</h1>
        <span class="problem-count">共 {{ store.filteredProblems.length }} 题</span>
        <div class="progress-badge">
          <el-progress
            :percentage="store.overallProgress.percent"
            :stroke-width="6"
            style="width: 120px"
            :color="'#409EFF'"
          />
          <span class="progress-text">
            {{ store.overallProgress.completed }}/{{ store.overallProgress.total }}
          </span>
        </div>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="filter-bar card">
      <div class="filter-row">
        <el-input
          v-model="keyword"
          placeholder="搜索题号、题目名称、标签..."
          prefix-icon="Search"
          clearable
          style="width: 360px"
        />
        <el-radio-group v-model="activeDifficulty" size="small">
          <el-radio-button value="">全部难度</el-radio-button>
          <el-radio-button value="easy">🟢 简单</el-radio-button>
          <el-radio-button value="medium">🟡 中等</el-radio-button>
          <el-radio-button value="hard">🔴 困难</el-radio-button>
        </el-radio-group>
      </div>
      <div class="filter-row">
        <span class="tag-label">热门标签：</span>
        <el-checkbox-group v-model="activeTag" :max="1" size="small">
          <el-checkbox-button
            v-for="tag in hotTags"
            :key="tag"
            :value="tag"
          >
            {{ LeetCodeTagLabel[tag] || tag }}
          </el-checkbox-button>
        </el-checkbox-group>
        <el-button
          v-if="activeTag"
          size="small"
          text
          type="danger"
          @click="activeTag = ''"
        >
          清除标签筛选
        </el-button>
      </div>
    </div>

    <!-- 题目列表 -->
    <div class="question-grid">
      <LeetCodeCard
        v-for="p in store.filteredProblems"
        :key="p.id"
        :problem="p"
        @click="handleProblemClick"
      />
    </div>

    <el-empty v-if="store.filteredProblems.length === 0" description="没有找到匹配的题目" />
  </div>
</template>

<style lang="scss" scoped>
.leetcode-list-page {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;

  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  h1 {
    font-size: 24px;
    font-weight: 700;
    color: $text-primary;
  }

  .problem-count {
    color: $text-placeholder;
    font-size: 13px;
  }

  .progress-badge {
    display: flex;
    align-items: center;
    gap: 8px;

    .progress-text {
      font-size: 12px;
      color: $text-secondary;
      white-space: nowrap;
    }
  }
}

.filter-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  .tag-label {
    font-size: 13px;
    color: $text-secondary;
    white-space: nowrap;
  }
}

.question-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}
</style>