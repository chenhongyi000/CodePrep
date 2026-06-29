<script setup lang="ts">
import { useQuestionStore } from '@/stores/questionStore'
import { CategoryLabel, DifficultyLabel } from '@/types'
import type { Category } from '@/types'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import { onMounted, ref, nextTick } from 'vue'

const store = useQuestionStore()
const router = useRouter()

// 进度环形图
const progressChartRef = ref<HTMLElement>()
const radarChartRef = ref<HTMLElement>()

onMounted(async () => {
  await nextTick()
  initProgressChart()
  initRadarChart()
})

function initProgressChart() {
  if (!progressChartRef.value) return
  const chart = echarts.init(progressChartRef.value)
  chart.setOption({
    series: [{
      type: 'gauge',
      startAngle: 210,
      endAngle: -30,
      center: ['50%', '60%'],
      radius: '90%',
      min: 0,
      max: 100,
      axisLine: {
        lineStyle: {
          width: 20,
          color: [[0.3, '#e74c3c'], [0.7, '#f39c12'], [1, '#27ae60']]
        }
      },
      pointer: { length: '60%', width: 6 },
      detail: {
        valueAnimation: true,
        formatter: '{value}%',
        fontSize: 28,
        fontWeight: 'bold',
        offsetCenter: [0, '80%']
      },
      data: [{ value: store.overallProgress.percent, name: '学习进度' }]
    }]
  })
}

function initRadarChart() {
  if (!radarChartRef.value) return
  const chart = echarts.init(radarChartRef.value)
  const categories = Object.entries(CategoryLabel) as [Category, string][]
  chart.setOption({
    radar: {
      indicator: categories.map(([key, label]) => {
        const stats = store.categoryStats[key] || { total: 0, completed: 0 }
        return { name: label, max: stats.total || 1 }
      }),
      center: ['50%', '55%'],
      radius: '75%',
    },
    series: [{
      type: 'radar',
      data: [{
        value: categories.map(([key]) => {
          const stats = store.categoryStats[key] || { total: 0, completed: 0 }
          return stats.completed
        }),
        name: '已掌握',
        areaStyle: { color: 'rgba(15, 52, 96, 0.2)' },
        lineStyle: { color: '#0f3460', width: 2 },
        itemStyle: { color: '#0f3460' },
      }]
    }]
  })
}

// 最近完成的题目
const recentCompleted = computed(() => {
  return store.allQuestions
    .filter(q => store.getProgress(q.id).completed)
    .sort((a, b) => {
      const da = store.getProgress(a.id).lastReviewed
      const db = store.getProgress(b.id).lastReviewed
      return (db || '').localeCompare(da || '')
    })
    .slice(0, 5)
})

function navigateToQuestion(id: string) {
  router.push(`/question/${id}`)
}

function navigateToCategory(category: Category) {
  router.push({ path: '/questions', query: { category } })
}
</script>

<script lang="ts">
import { computed } from 'vue'
export default { name: 'HomeView' }
</script>

<template>
  <div class="home">
    <h1 class="page-title">📋 CodePrep</h1>
    <p class="page-subtitle">前端面试 + LeetCode 算法 · 30+ 高频算法题 · 可视化图示 · 在线运行</p>

    <!-- 统计卡片 -->
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-value">{{ store.overallProgress.total }}</div>
        <div class="stat-label">题库总数</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ store.overallProgress.completed }}</div>
        <div class="stat-label">已完成</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ store.overallProgress.percent }}%</div>
        <div class="stat-label">掌握率</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ Object.keys(CategoryLabel).length }}</div>
        <div class="stat-label">技能分类</div>
      </div>
    </div>

    <!-- 图表区域 -->
    <div class="charts-row">
      <div class="card chart-card">
        <h3>学习进度</h3>
        <div ref="progressChartRef" style="width: 100%; height: 280px" />
      </div>
      <div class="card chart-card">
        <h3>技能雷达图</h3>
        <div ref="radarChartRef" style="width: 100%; height: 280px" />
      </div>
    </div>

    <!-- 分类导航 -->
    <div class="card">
      <h3>技能分类</h3>
      <div class="category-grid">
        <div
          v-for="[key, label] in Object.entries(CategoryLabel)"
          :key="key"
          class="category-card"
          @click="navigateToCategory(key as Category)"
        >
          <div class="cc-name">{{ label }}</div>
          <div class="cc-progress">
            <el-progress
              :percentage="(() => {
                const s = store.categoryStats[key]
                return s ? Math.round((s.completed / s.total) * 100) : 0
              })()"
              :stroke-width="6"
              :show-text="false"
            />
          </div>
          <div class="cc-count">
            {{ store.categoryStats[key]?.completed || 0 }} / {{ store.categoryStats[key]?.total || 0 }}
          </div>
        </div>
      </div>
    </div>

    <!-- 最近完成 -->
    <div v-if="recentCompleted.length" class="card">
      <h3>最近完成</h3>
      <div class="recent-list">
        <div
          v-for="q in recentCompleted"
          :key="q.id"
          class="recent-item"
          @click="navigateToQuestion(q.id)"
        >
          <span class="recent-tag" :class="`tag-${q.difficulty}`">
            {{ DifficultyLabel[q.difficulty] }}
          </span>
          <span class="recent-title">{{ q.title }}</span>
          <span class="recent-date">{{ new Date(store.getProgress(q.id).lastReviewed || '').toLocaleDateString() }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: $text-primary;
  margin-bottom: 4px;
}

.page-subtitle {
  font-size: 14px;
  color: $text-placeholder;
  margin-bottom: 24px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  background: $bg-white;
  border-radius: $radius-md;
  padding: 20px;
  text-align: center;
  box-shadow: $shadow-sm;
  .stat-value {
    font-size: 28px;
    font-weight: 700;
    color: $primary-color;
  }
  .stat-label {
    font-size: 12px;
    color: $text-placeholder;
    margin-top: 4px;
  }
}

.charts-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
}

.chart-card {
  h3 {
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 8px;
  }
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
}

.category-card {
  background: #f7f8fa;
  border-radius: $radius-sm;
  padding: 14px 16px;
  cursor: pointer;
  transition: all $transition-fast;
  &:hover {
    background: #e8f0fe;
  }
  .cc-name {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .cc-progress {
    margin-bottom: 4px;
  }
  .cc-count {
    font-size: 11px;
    color: $text-placeholder;
  }
}

.recent-list {
  .recent-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid $border-light;
    cursor: pointer;
    &:last-child { border-bottom: none; }
    &:hover { color: $primary-color; }
    .recent-tag {
      font-size: 10px;
      padding: 1px 6px;
      border-radius: 8px;
      white-space: nowrap;
    }
    .recent-title {
      flex: 1;
      font-size: 13px;
    }
    .recent-date {
      font-size: 11px;
      color: $text-placeholder;
    }
  }
}
</style>