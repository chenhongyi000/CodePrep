<script setup lang="ts">
import type { LeetCodeProblem } from '@/types/leetcode'
import { LeetCodeDifficultyLabel, LeetCodeTagLabel } from '@/types/leetcode'
import type { LeetCodeTag } from '@/types/leetcode'

defineProps<{
  problem: LeetCodeProblem
}>()

const emit = defineEmits<{
  click: [problem: LeetCodeProblem]
}>()
</script>

<template>
  <div class="leetcode-card" @click="emit('click', problem)">
    <div class="lc-header">
      <span class="lc-number">#{{ problem.leetcodeNumber }}</span>
      <span class="lc-tag" :class="`tag-${problem.difficulty}`">
        {{ LeetCodeDifficultyLabel[problem.difficulty] }}
      </span>
    </div>
    <h3 class="lc-title">{{ problem.titleCn }}</h3>
    <p class="lc-en-title">{{ problem.title }}</p>
    <div class="lc-tags">
      <el-tag
        v-for="tag in problem.tags.slice(0, 4)"
        :key="tag"
        size="small"
        type="info"
        effect="plain"
      >
        {{ LeetCodeTagLabel[tag as LeetCodeTag] || tag }}
      </el-tag>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.leetcode-card {
  background: $bg-white;
  border-radius: $radius-md;
  padding: 16px 20px;
  cursor: pointer;
  transition: all $transition-fast;
  border: 1px solid $border-light;
  position: relative;

  &:hover {
    box-shadow: $shadow-md;
    transform: translateY(-2px);
    border-color: $primary-color;
  }

  .lc-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .lc-number {
    font-size: 12px;
    color: $text-placeholder;
    font-weight: 600;
    font-family: 'SF Mono', 'Fira Code', monospace;
  }

  .lc-tag {
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 10px;
    font-weight: 600;
  }

  .lc-title {
    font-size: 15px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 4px;
    line-height: 1.4;
  }

  .lc-en-title {
    font-size: 12px;
    color: $text-placeholder;
    margin-bottom: 10px;
    line-height: 1.3;
    font-style: italic;
  }

  .lc-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
}
</style>