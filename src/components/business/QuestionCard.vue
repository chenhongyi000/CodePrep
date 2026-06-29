<script setup lang="ts">
import type { Question } from '@/types'
import { DifficultyLabel, CategoryLabel } from '@/types'

defineProps<{
  question: Question
}>()

const emit = defineEmits<{
  click: [question: Question]
}>()
</script>

<template>
  <div class="question-card" @click="emit('click', question)">
    <div class="qc-header">
      <span class="qc-tag" :class="`tag-${question.difficulty}`">
        {{ DifficultyLabel[question.difficulty] }}
      </span>
      <span class="qc-category">{{ CategoryLabel[question.category] }}</span>
    </div>
    <h3 class="qc-title">{{ question.title }}</h3>
    <p class="qc-desc">{{ question.description.slice(0, 80) }}...</p>
    <div class="qc-tags">
      <el-tag
        v-for="tag in question.tags.slice(0, 4)"
        :key="tag"
        size="small"
        type="info"
        effect="plain"
      >
        {{ tag }}
      </el-tag>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.question-card {
  background: $bg-white;
  border-radius: $radius-md;
  padding: 16px 20px;
  cursor: pointer;
  transition: all $transition-fast;
  border: 1px solid $border-light;

  &:hover {
    box-shadow: $shadow-md;
    transform: translateY(-2px);
    border-color: $primary-color;
  }

  .qc-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  .qc-tag {
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 10px;
    font-weight: 600;
  }

  .qc-category {
    font-size: 11px;
    color: $text-placeholder;
  }

  .qc-title {
    font-size: 15px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 6px;
    line-height: 1.4;
  }

  .qc-desc {
    font-size: 12px;
    color: $text-placeholder;
    margin-bottom: 10px;
    line-height: 1.5;
  }

  .qc-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
}
</style>