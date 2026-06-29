<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { getQuestionById } from '@/data/questions'
import { useQuestionStore } from '@/stores/questionStore'
import { CategoryLabel, DifficultyLabel } from '@/types'
import CodePlayground from '@/components/business/CodePlayground.vue'
import { marked } from 'marked'

const route = useRoute()
const router = useRouter()
const store = useQuestionStore()

const question = computed(() => getQuestionById(route.params.id as string))

// 配置 marked
marked.setOptions({ breaks: true, gfm: true })

const renderedAnswer = computed(() => {
  if (!question.value) return ''
  return marked.parse(question.value.answer) as string
})

const progress = computed(() => {
  if (!question.value) return null
  return store.getProgress(question.value.id)
})

function toggleComplete() {
  if (question.value) {
    store.toggleComplete(question.value.id)
  }
}

const notes = ref(progress.value?.notes || '')

function saveNotes() {
  if (question.value) {
    store.updateNotes(question.value.id, notes.value)
    ElMessage.success('笔记已保存')
  }
}

// 上一题/下一题
const prevId = computed(() => {
  if (!question.value) return null
  const idx = store.allQuestions.findIndex(q => q.id === question.value!.id)
  return idx > 0 ? store.allQuestions[idx - 1].id : null
})

const nextId = computed(() => {
  if (!question.value) return null
  const idx = store.allQuestions.findIndex(q => q.id === question.value!.id)
  return idx < store.allQuestions.length - 1 ? store.allQuestions[idx + 1].id : null
})

function navigateTo(id: string) {
  router.push(`/question/${id}`)
}

function goBack() {
  router.push('/questions')
}
</script>

<script lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
export default { name: 'QuestionDetailView' }
</script>

<template>
  <div class="question-detail" v-if="question">
    <!-- 导航 -->
    <div class="detail-nav">
      <el-button text @click="goBack">← 返回题库</el-button>
      <div class="nav-arrows">
        <el-button :disabled="!prevId" size="small" @click="navigateTo(prevId!)">上一题</el-button>
        <el-button :disabled="!nextId" size="small" @click="navigateTo(nextId!)">下一题</el-button>
      </div>
    </div>

    <!-- 题目头部 -->
    <div class="detail-header card">
      <div class="header-meta">
        <span class="tag" :class="`tag-${question.difficulty}`">
          {{ DifficultyLabel[question.difficulty] }}
        </span>
        <span class="category">{{ CategoryLabel[question.category] }}</span>
      </div>
      <h1 class="title">{{ question.title }}</h1>
      <div class="tags">
        <el-tag v-for="tag in question.tags" :key="tag" size="small" effect="plain">{{ tag }}</el-tag>
      </div>
    </div>

    <div class="detail-body">
      <!-- 左侧内容 -->
      <div class="detail-main">
        <!-- 题目描述 -->
        <div class="card">
          <h3>📝 题目描述</h3>
          <p class="description">{{ question.description }}</p>
        </div>

        <!-- 考察点 -->
        <div class="card">
          <h3>🎯 考察点</h3>
          <ul class="inspect-list">
            <li v-for="point in question.inspectPoints" :key="point">{{ point }}</li>
          </ul>
        </div>

        <!-- 参考答案 -->
        <div class="card">
          <h3>💡 参考答案</h3>
          <div class="answer-content" v-html="renderedAnswer" />
        </div>

        <!-- 代码示例 -->
        <div v-if="question.codeExamples?.length" class="card">
          <h3>📋 代码示例</h3>
          <CodePlayground :examples="question.codeExamples" />
        </div>

        <!-- 面试官追问 -->
        <div v-if="question.followUps?.length" class="card">
          <h3>🔍 面试官追问</h3>
          <el-collapse>
            <el-collapse-item
              v-for="(fu, i) in question.followUps"
              :key="i"
              :title="fu.question"
            >
              <div class="followup-hint">
                <strong>提示：</strong>{{ fu.hint }}
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
      </div>

      <!-- 右侧边栏 -->
      <div class="detail-sidebar">
        <!-- 学习状态 -->
        <div class="card sidebar-card">
          <h3>学习状态</h3>
          <div class="status-toggle">
            <el-switch
              :model-value="progress?.completed"
              @change="toggleComplete"
              active-text="已掌握"
              inactive-text="学习中"
            />
          </div>
          <div v-if="progress?.lastReviewed" class="last-review">
            最近复习：{{ new Date(progress.lastReviewed).toLocaleDateString() }}
          </div>
        </div>

        <!-- 笔记 -->
        <div class="card sidebar-card">
          <h3>📒 笔记</h3>
          <el-input
            v-model="notes"
            type="textarea"
            :rows="6"
            placeholder="记录你的理解和思考..."
          />
          <el-button type="primary" size="small" style="margin-top: 8px" @click="saveNotes">
            保存笔记
          </el-button>
        </div>

        <!-- 相关题目 -->
        <div class="card sidebar-card">
          <h3>相关题目</h3>
          <div
            v-for="q in store.allQuestions.filter(q => q.category === question.category && q.id !== question.id).slice(0, 5)"
            :key="q.id"
            class="related-item"
            @click="navigateTo(q.id)"
          >
            <span class="tag-sm" :class="`tag-${q.difficulty}`" />
            {{ q.title.slice(0, 30) }}...
          </div>
        </div>
      </div>
    </div>
  </div>

  <el-empty v-else description="题目不存在" />
</template>

<style lang="scss" scoped>
.question-detail {
  max-width: 1200px;
  margin: 0 auto;
}

.detail-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  .nav-arrows {
    display: flex;
    gap: 8px;
  }
}

.detail-header {
  .header-meta {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }
  .tag {
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 10px;
    font-weight: 600;
  }
  .category {
    font-size: 12px;
    color: $text-placeholder;
  }
  .title {
    font-size: 22px;
    font-weight: 700;
    color: $text-primary;
    margin-bottom: 10px;
    line-height: 1.4;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
}

.detail-body {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 20px;
  margin-top: 20px;
}

.detail-main {
  h3 {
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 10px;
    color: $text-primary;
  }
  .description {
    font-size: 14px;
    color: $text-secondary;
    line-height: 1.7;
  }
  .inspect-list li {
    font-size: 13px;
    color: $text-secondary;
    padding: 3px 0;
    &::before { content: '✓ '; color: $success-color; font-weight: bold; }
  }
  .answer-content {
    font-size: 14px;
    line-height: 1.8;
    color: $text-regular;
    :deep(code) {
      background: #f0f2f5;
      padding: 2px 6px;
      border-radius: 3px;
      font-size: 12px;
    }
    :deep(ul), :deep(ol) {
      padding-left: 20px;
    }
  }
  .followup-hint {
    font-size: 13px;
    color: $text-secondary;
    padding: 8px 0;
  }
}

.detail-sidebar {
  .sidebar-card {
    h3 {
      font-size: 14px;
      font-weight: 600;
      margin-bottom: 10px;
    }
  }
  .status-toggle {
    margin-bottom: 8px;
  }
  .last-review {
    font-size: 11px;
    color: $text-placeholder;
  }
  .related-item {
    padding: 6px 0;
    font-size: 12px;
    color: $text-secondary;
    cursor: pointer;
    border-bottom: 1px solid $border-light;
    display: flex;
    align-items: center;
    gap: 6px;
    &:hover { color: $primary-color; }
    .tag-sm {
      width: 8px; height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }
  }
}
</style>