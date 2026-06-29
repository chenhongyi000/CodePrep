<script setup lang="ts">
import { ref } from 'vue'
import type { CodeExample } from '@/types'

const props = defineProps<{
  examples: CodeExample[]
}>()

const activeIndex = ref(0)

function copyCode(code: string) {
  navigator.clipboard.writeText(code).then(() => {
    ElMessage.success('代码已复制到剪贴板')
  })
}
</script>

<script lang="ts">
import { ElMessage } from 'element-plus'
export default { name: 'CodePlayground' }
</script>

<template>
  <div class="code-playground">
    <div v-if="examples.length > 1" class="cp-tabs">
      <span
        v-for="(ex, i) in examples"
        :key="i"
        class="cp-tab"
        :class="{ active: activeIndex === i }"
        @click="activeIndex = i"
      >
        {{ ex.language }}
      </span>
    </div>
    <div class="cp-code">
      <div class="cp-code-header">
        <span class="cp-lang">{{ examples[activeIndex]?.language }}</span>
        <el-button size="small" text @click="copyCode(examples[activeIndex]?.code || '')">
          复制代码
        </el-button>
      </div>
      <pre><code>{{ examples[activeIndex]?.code }}</code></pre>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.code-playground {
  border-radius: $radius-md;
  overflow: hidden;
  border: 1px solid $border-color;
}

.cp-tabs {
  display: flex;
  background: #21252b;
  padding: 0 12px;
  .cp-tab {
    padding: 8px 16px;
    font-size: 12px;
    color: #abb2bf;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    &.active {
      color: #61afef;
      border-bottom-color: #61afef;
    }
  }
}

.cp-code {
  .cp-code-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 16px;
    background: #282c34;
    .cp-lang {
      font-size: 11px;
      color: #5c6370;
      text-transform: uppercase;
    }
  }
  pre {
    margin: 0;
    border-radius: 0;
    max-height: 400px;
    overflow-y: auto;
  }
}
</style>