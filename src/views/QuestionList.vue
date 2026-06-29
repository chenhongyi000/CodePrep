<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useQuestionStore } from '@/stores/questionStore'
import { CategoryLabel, DifficultyLabel } from '@/types'
import type { Category, Difficulty } from '@/types'
import QuestionCard from '@/components/business/QuestionCard.vue'
import type { Question } from '@/types'

const store = useQuestionStore()
const router = useRouter()
const route = useRoute()

// 从 URL 参数初始化筛选条件
const activeCategory = ref<Category | ''>((route.query.category as Category) || '')
const activeDifficulty = ref<Difficulty | ''>((route.query.difficulty as Difficulty) || '')
const keyword = ref('')

// 同步筛选条件到 store
watch([activeCategory, activeDifficulty, keyword], () => {
  store.setFilters(activeCategory.value, activeDifficulty.value, keyword.value)
}, { immediate: true })

function handleQuestionClick(question: Question) {
  router.push(`/question/${question.id}`)
}
</script>

<script lang="ts">
import { ref, watch } from 'vue'
export default { name: 'QuestionListView' }
</script>

<template>
  <div class="question-list-page">
    <div class="page-header">
      <h1>题库中心</h1>
      <span class="question-count">共 {{ store.filteredQuestions.length }} 题</span>
    </div>

    <!-- 搜索和筛选 -->
    <div class="filter-bar card">
      <el-input
        v-model="keyword"
        placeholder="搜索题目、标签..."
        prefix-icon="Search"
        clearable
        style="width: 320px"
      />
      <div class="filter-tags">
        <el-radio-group v-model="activeCategory" size="small">
          <el-radio-button value="">全部</el-radio-button>
          <el-radio-button
            v-for="[key, label] in Object.entries(CategoryLabel)"
            :key="key"
            :value="key"
          >
            {{ label }}
          </el-radio-button>
        </el-radio-group>
      </div>
      <div class="filter-difficulty">
        <el-radio-group v-model="activeDifficulty" size="small">
          <el-radio-button value="">全部难度</el-radio-button>
          <el-radio-button value="easy">🟢 初级</el-radio-button>
          <el-radio-button value="medium">🟡 中级</el-radio-button>
          <el-radio-button value="hard">🔴 高级</el-radio-button>
        </el-radio-group>
      </div>
    </div>

    <!-- 题目列表 -->
    <div class="question-grid">
      <QuestionCard
        v-for="q in store.filteredQuestions"
        :key="q.id"
        :question="q"
        @click="handleQuestionClick"
      />
    </div>

    <el-empty v-if="store.filteredQuestions.length === 0" description="没有找到匹配的题目" />
  </div>
</template>

<style lang="scss" scoped>
.question-list-page {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 16px;
  h1 {
    font-size: 24px;
    font-weight: 700;
    color: $text-primary;
  }
  .question-count {
    color: $text-placeholder;
    font-size: 13px;
  }
}

.filter-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.filter-tags {
  :deep(.el-radio-group) {
    flex-wrap: wrap;
  }
}

.question-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 16px;
}
</style>