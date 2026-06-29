<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { getLeetCodeProblemById } from '@/data/leetcode'
import { useLeetCodeStore } from '@/stores/leetcodeStore'
import { LeetCodeDifficultyLabel, LeetCodeTagLabel } from '@/types/leetcode'
import type { LeetCodeTag } from '@/types/leetcode'
import CodePlayground from '@/components/business/CodePlayground.vue'
import AlgorithmVisualizer from '@/components/business/AlgorithmVisualizer.vue'
import TestCaseRunner from '@/components/business/TestCaseRunner.vue'
import type { CodeExample } from '@/types'

const route = useRoute()
const router = useRouter()
const store = useLeetCodeStore()

const problem = computed(() => getLeetCodeProblemById(route.params.id as string))

const progress = computed(() => {
  if (!problem.value) return null
  return store.getProgress(problem.value.id)
})

function toggleComplete() {
  if (problem.value) {
    store.toggleComplete(problem.value.id)
  }
}

const notes = ref(progress.value?.notes || '')

function saveNotes() {
  if (problem.value) {
    store.updateNotes(problem.value.id, notes.value)
    ElMessage.success('笔记已保存')
  }
}

// 上一题/下一题
const prevId = computed(() => {
  if (!problem.value) return null
  const idx = store.allProblems.findIndex(p => p.id === problem.value!.id)
  return idx > 0 ? store.allProblems[idx - 1].id : null
})

const nextId = computed(() => {
  if (!problem.value) return null
  const idx = store.allProblems.findIndex(p => p.id === problem.value!.id)
  return idx < store.allProblems.length - 1 ? store.allProblems[idx + 1].id : null
})

function navigateTo(id: string) {
  router.push(`/leetcode/${id}`)
}

function goBack() {
  router.push('/leetcode')
}

// 将解法转换为 CodeExample 格式（复用 CodePlayground 组件）
const solutionExamples = computed<CodeExample[]>(() => {
  if (!problem.value) return []
  return problem.value.solutions.map((s) => ({
    language: s.approach,
    code: s.code,
  }))
})

// 当前激活的解法 tab
const activeSolutionIndex = ref(0)
</script>

<script lang="ts">
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
export default { name: 'LeetCodeDetailView' }
</script>

<template>
  <div class="leetcode-detail" v-if="problem">
    <!-- 导航 -->
    <div class="detail-nav">
      <el-button text @click="goBack">← 返回列表</el-button>
      <div class="nav-arrows">
        <el-button :disabled="!prevId" size="small" @click="navigateTo(prevId!)">上一题</el-button>
        <el-button :disabled="!nextId" size="small" @click="navigateTo(nextId!)">下一题</el-button>
      </div>
    </div>

    <!-- 题目头部 -->
    <div class="detail-header card">
      <div class="header-meta">
        <span class="lc-number">#{{ problem.leetcodeNumber }}</span>
        <span class="tag" :class="`tag-${problem.difficulty}`">
          {{ LeetCodeDifficultyLabel[problem.difficulty] }}
        </span>
        <a :href="problem.leetcodeUrl" target="_blank" class="leetcode-link">
          <el-button size="small" text type="primary">🔗 在 LeetCode 中打开</el-button>
        </a>
      </div>
      <h1 class="title">{{ problem.titleCn }}</h1>
      <p class="en-title">{{ problem.title }}</p>
      <div class="tags">
        <el-tag
          v-for="tag in problem.tags"
          :key="tag"
          size="small"
          effect="plain"
        >
          {{ LeetCodeTagLabel[tag as LeetCodeTag] || tag }}
        </el-tag>
      </div>
    </div>

    <div class="detail-body">
      <!-- 左侧内容 -->
      <div class="detail-main">
        <!-- 题目描述 -->
        <div class="card">
          <h3>📝 题目描述</h3>
          <div class="description">
            <p v-for="(line, i) in problem.description.split('\n').filter(Boolean)" :key="i">
              {{ line }}
            </p>
          </div>
        </div>

        <!-- 算法可视化 -->
        <div v-if="problem.visualization" class="card">
          <h3>🎬 算法图示</h3>
          <AlgorithmVisualizer :visualization="problem.visualization" />
        </div>

        <!-- 示例 -->
        <div class="card">
          <h3>📋 示例</h3>
          <div v-for="(ex, i) in problem.examples" :key="i" class="example-item">
            <div class="example-label">示例 {{ i + 1 }}：</div>
            <div class="example-io">
              <div class="example-input">
                <strong>输入：</strong>
                <code>{{ ex.input }}</code>
              </div>
              <div class="example-output">
                <strong>输出：</strong>
                <code>{{ ex.output }}</code>
              </div>
              <div v-if="ex.explanation" class="example-explanation">
                <strong>解释：</strong>{{ ex.explanation }}
              </div>
            </div>
          </div>
        </div>

        <!-- 解法 -->
        <div class="card">
          <h3>💡 解法</h3>
          <div class="solutions-tabs">
            <el-tabs v-model="activeSolutionIndex" type="card">
              <el-tab-pane
                v-for="(sol, i) in problem.solutions"
                :key="i"
                :label="sol.approach"
                :name="i"
              >
                <div class="solution-info">
                  <div class="complexity">
                    <el-tag size="small" type="warning">时间复杂度：{{ sol.timeComplexity }}</el-tag>
                    <el-tag size="small" type="info">空间复杂度：{{ sol.spaceComplexity }}</el-tag>
                  </div>
                  <div class="solution-explanation">
                    <p>{{ sol.explanation }}</p>
                  </div>
                </div>
                <CodePlayground :examples="[solutionExamples[i]]" />
              </el-tab-pane>
            </el-tabs>
          </div>
        </div>

        <!-- 运行测试 -->
        <div v-if="solutionExamples.length > 0" class="card">
          <h3>🧪 运行测试</h3>
          <TestCaseRunner
            :key="activeSolutionIndex"
            :examples="problem.examples"
            :currentCode="problem.solutions[activeSolutionIndex].code"
          />
        </div>

        <!-- 提示 -->
        <div v-if="problem.hints.length" class="card">
          <h3>💭 解题提示</h3>
          <el-collapse>
            <el-collapse-item
              v-for="(hint, i) in problem.hints"
              :key="i"
              :title="`提示 ${i + 1}`"
            >
              <div class="hint-content">{{ hint }}</div>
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

        <!-- 相关题目（同标签） -->
        <div class="card sidebar-card">
          <h3>相关题目</h3>
          <div
            v-for="p in store.allProblems.filter(p => p.id !== problem.id && p.tags.some(t => problem.tags.includes(t))).slice(0, 5)"
            :key="p.id"
            class="related-item"
            @click="navigateTo(p.id)"
          >
            <span class="tag-sm" :class="`tag-${p.difficulty}`" />
            <span class="related-num">#{{ p.leetcodeNumber }}</span>
            {{ p.titleCn.slice(0, 20) }}
          </div>
        </div>
      </div>
    </div>
  </div>

  <el-empty v-else description="题目不存在" />
</template>

<style lang="scss" scoped>
.leetcode-detail {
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
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }
  .lc-number {
    font-size: 16px;
    font-weight: 700;
    color: $text-secondary;
    font-family: 'SF Mono', 'Fira Code', monospace;
  }
  .tag {
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 10px;
    font-weight: 600;
  }
  .leetcode-link {
    margin-left: auto;
  }
  .title {
    font-size: 22px;
    font-weight: 700;
    color: $text-primary;
    margin-bottom: 4px;
    line-height: 1.4;
  }
  .en-title {
    font-size: 14px;
    color: $text-placeholder;
    margin-bottom: 10px;
    font-style: italic;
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
  .description p {
    font-size: 14px;
    color: $text-secondary;
    line-height: 1.8;
    margin-bottom: 4px;
  }
}

.example-item {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid $border-light;

  &:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }

  .example-label {
    font-size: 13px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 8px;
  }

  .example-io {
    font-size: 13px;
    color: $text-secondary;
    line-height: 1.8;

    code {
      background: #f0f2f5;
      padding: 2px 6px;
      border-radius: 3px;
      font-size: 12px;
      font-family: 'SF Mono', 'Fira Code', monospace;
    }

    .example-explanation {
      color: $text-placeholder;
      font-size: 12px;
      margin-top: 4px;
    }
  }
}

.solutions-tabs {
  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }
}

.solution-info {
  margin-bottom: 12px;

  .complexity {
    display: flex;
    gap: 8px;
    margin-bottom: 8px;
  }

  .solution-explanation {
    font-size: 13px;
    color: $text-secondary;
    line-height: 1.7;
    padding: 10px 12px;
    background: #f8f9fa;
    border-radius: $radius-sm;
    border-left: 3px solid $primary-color;
  }
}

.hint-content {
  font-size: 13px;
  color: $text-secondary;
  padding: 8px 0;
  line-height: 1.7;
}

.detail-sidebar {
  .sidebar-card {
    margin-bottom: 16px;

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
    .related-num {
      color: $text-placeholder;
      font-family: 'SF Mono', 'Fira Code', monospace;
      font-size: 11px;
    }
  }
}
</style>