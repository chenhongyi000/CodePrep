<script setup lang="ts">
import { useQuestionStore } from '@/stores/questionStore'
import type { Theme } from '@/hooks/useTheme'

defineProps<{
  theme: Theme
}>()

const emit = defineEmits<{
  'toggleTheme': []
}>()

const store = useQuestionStore()
</script>

<template>
  <header class="topbar">
    <div class="topbar-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="topbar-right">
      <!-- 进度条 -->
      <div class="progress-info">
        <span class="progress-label">学习进度</span>
        <el-progress
          :percentage="store.overallProgress.percent"
          :stroke-width="8"
          :show-text="false"
          style="width: 120px"
        />
        <span class="progress-text">
          {{ store.overallProgress.completed }} / {{ store.overallProgress.total }}
        </span>
      </div>

      <!-- 主题切换 -->
      <el-tooltip :content="theme === 'light' ? '切换暗色主题' : '切换亮色主题'" placement="bottom">
        <el-button
          :icon="theme === 'light' ? 'Moon' : 'Sunny'"
          circle
          size="small"
          @click="emit('toggleTheme')"
        />
      </el-tooltip>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: $topbar-height;
  padding: 0 24px;
  background: $bg-white;
  border-bottom: 1px solid $border-light;
  flex-shrink: 0;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.progress-info {
  display: flex;
  align-items: center;
  gap: 10px;
  .progress-label {
    font-size: 12px;
    color: $text-secondary;
    white-space: nowrap;
  }
  .progress-text {
    font-size: 12px;
    color: $text-placeholder;
    white-space: nowrap;
  }
}
</style>