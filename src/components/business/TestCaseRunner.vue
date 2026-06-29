<script setup lang="ts">
import { ref, computed } from 'vue'
import type { LeetCodeExample } from '@/types/leetcode'
import { runCode, parseInput, parseExpectedOutput, formatOutput, isEqual } from '@/utils/codeRunner'
import type { RunResult } from '@/utils/codeRunner'

const props = defineProps<{
  examples: LeetCodeExample[]
  currentCode: string
}>()

// ========== 状态 ==========
const activeExampleIndex = ref(0)
const useCustomInput = ref(false)
const customInput = ref('')
const customExpected = ref('')
const isRunning = ref(false)
const results = ref<RunResult[]>([])
const hasRun = ref(false)

// ========== 计算属性 ==========
const currentExample = computed(() => props.examples[activeExampleIndex.value])

const currentInput = computed(() => {
  if (useCustomInput.value) return customInput.value
  return currentExample.value?.input || ''
})

const currentExpected = computed(() => {
  if (useCustomInput.value) return customExpected.value
  return currentExample.value?.output || ''
})

const canRun = computed(() => {
  return props.currentCode.trim() && currentInput.value.trim() && !isRunning.value
})

// ========== 方法 ==========
function selectExample(index: number) {
  activeExampleIndex.value = index
  useCustomInput.value = false
}

function enableCustomInput() {
  useCustomInput.value = true
  if (!customInput.value) {
    customInput.value = currentExample.value?.input || ''
  }
  if (!customExpected.value) {
    customExpected.value = currentExample.value?.output || ''
  }
}

async function handleRun() {
  if (!canRun.value) return

  isRunning.value = true
  results.value = []

  try {
    // 解析输入
    const params = parseInput(currentInput.value)
    const expectedOutput = parseExpectedOutput(currentExpected.value)

    // 执行代码
    const result = runCode(props.currentCode, params)

    // 与期望输出对比
    result.expectedOutput = expectedOutput
    result.passed = !result.error && isEqual(result.output, expectedOutput)

    results.value = [result]
    hasRun.value = true
  } catch (err: any) {
    results.value = [{
      output: null,
      error: err.message || '运行失败',
      executionTime: 0,
    }]
    hasRun.value = true
  } finally {
    isRunning.value = false
  }
}

// 监听代码变化，重置运行结果
// (使用 watch 会有性能问题，改用 key 方式)
</script>

<template>
  <div class="test-case-runner">
    <div class="runner-header">
      <h4>🧪 运行测试</h4>
    </div>

    <!-- 测试用例选择 -->
    <div class="runner-tabs">
      <div class="tab-label">测试用例：</div>
      <div class="tab-list">
        <span
          v-for="(ex, i) in examples"
          :key="i"
          class="tab-item"
          :class="{ active: !useCustomInput && activeExampleIndex === i }"
          @click="selectExample(i)"
        >
          示例 {{ i + 1 }}
        </span>
        <span
          class="tab-item"
          :class="{ active: useCustomInput }"
          @click="enableCustomInput"
        >
          ✏️ 自定义
        </span>
      </div>
    </div>

    <!-- 输入/期望输出 -->
    <div class="runner-io">
      <div class="io-row">
        <span class="io-label">输入：</span>
        <el-input
          v-if="useCustomInput"
          v-model="customInput"
          placeholder="如：nums = [2,7,11,15], target = 9"
          size="small"
          class="io-input"
        />
        <code v-else class="io-value">{{ currentInput }}</code>
      </div>
      <div class="io-row">
        <span class="io-label">期望：</span>
        <el-input
          v-if="useCustomInput"
          v-model="customExpected"
          placeholder="如：[0,1]"
          size="small"
          class="io-input"
        />
        <code v-else class="io-value">{{ currentExpected }}</code>
      </div>
    </div>

    <!-- 运行按钮 -->
    <div class="runner-actions">
      <el-button
        type="primary"
        size="small"
        :disabled="!canRun"
        :loading="isRunning"
        @click="handleRun"
      >
        {{ isRunning ? '运行中...' : '▶ 运行代码' }}
      </el-button>
    </div>

    <!-- 运行结果 -->
    <div v-if="hasRun && results.length > 0" class="runner-results">
      <div
        v-for="(result, i) in results"
        :key="i"
        class="result-item"
        :class="{
          'result-pass': result.passed,
          'result-fail': !result.passed && !result.error,
          'result-error': !!result.error,
        }"
      >
        <div class="result-status">
          <span v-if="result.passed" class="status-badge pass">✅ 通过</span>
          <span v-else-if="result.error" class="status-badge error">❌ 错误</span>
          <span v-else class="status-badge fail">❌ 未通过</span>
          <span class="status-time">{{ result.executionTime }}ms</span>
        </div>

        <div v-if="!result.error" class="result-output">
          <div class="output-row">
            <span class="output-label">实际输出：</span>
            <code class="output-value actual">{{ formatOutput(result.output) }}</code>
          </div>
          <div v-if="!result.passed" class="output-row">
            <span class="output-label">期望输出：</span>
            <code class="output-value expected">{{ formatOutput(result.expectedOutput) }}</code>
          </div>
        </div>

        <div v-if="result.error" class="result-error-detail">
          <pre>{{ result.error }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.test-case-runner {
  border: 1px solid $border-color;
  border-radius: $radius-md;
  overflow: hidden;
  background: #fff;
}

.runner-header {
  padding: 10px 14px;
  background: #f8f9fa;
  border-bottom: 1px solid $border-light;

  h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
  }
}

.runner-tabs {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid $border-light;

  .tab-label {
    font-size: 12px;
    color: $text-secondary;
    white-space: nowrap;
  }

  .tab-list {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  .tab-item {
    font-size: 12px;
    padding: 3px 10px;
    border-radius: 12px;
    cursor: pointer;
    border: 1px solid $border-light;
    color: $text-secondary;
    transition: all 0.2s;
    user-select: none;

    &:hover {
      border-color: $primary-color;
      color: $primary-color;
    }

    &.active {
      background: $primary-color;
      color: #fff;
      border-color: $primary-color;
    }
  }
}

.runner-io {
  padding: 10px 14px;
  border-bottom: 1px solid $border-light;

  .io-row {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 6px;

    &:last-child {
      margin-bottom: 0;
    }

    .io-label {
      font-size: 12px;
      color: $text-secondary;
      white-space: nowrap;
      min-width: 36px;
      line-height: 28px;
    }

    .io-value {
      font-size: 12px;
      font-family: 'SF Mono', 'Fira Code', monospace;
      background: #f0f2f5;
      padding: 3px 8px;
      border-radius: 3px;
      color: $text-primary;
      word-break: break-all;
      line-height: 1.6;
    }

    .io-input {
      flex: 1;
    }
  }
}

.runner-actions {
  padding: 10px 14px;
  border-bottom: 1px solid $border-light;
}

.runner-results {
  padding: 10px 14px;
}

.result-item {
  padding: 10px 12px;
  border-radius: $radius-sm;
  border-left: 3px solid #DCDFE6;

  &.result-pass {
    background: #f0f9eb;
    border-left-color: #67C23A;
  }

  &.result-fail {
    background: #fef0f0;
    border-left-color: #F56C6C;
  }

  &.result-error {
    background: #fdf6ec;
    border-left-color: #E6A23C;
  }
}

.result-status {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;

  .status-badge {
    font-size: 13px;
    font-weight: 600;
  }

  .status-time {
    font-size: 11px;
    color: $text-placeholder;
    font-family: 'SF Mono', 'Fira Code', monospace;
  }
}

.result-output {
  .output-row {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 4px;

    .output-label {
      font-size: 12px;
      color: $text-secondary;
      white-space: nowrap;
    }

    .output-value {
      font-size: 12px;
      font-family: 'SF Mono', 'Fira Code', monospace;
      padding: 2px 6px;
      border-radius: 3px;
      word-break: break-all;

      &.actual {
        background: rgba(103, 194, 58, 0.1);
        color: #67C23A;
      }

      &.expected {
        background: rgba(245, 108, 108, 0.1);
        color: #F56C6C;
      }
    }
  }
}

.result-error-detail {
  pre {
    margin: 4px 0 0;
    font-size: 12px;
    color: #E6A23C;
    background: rgba(230, 162, 60, 0.08);
    padding: 8px;
    border-radius: 3px;
    white-space: pre-wrap;
    word-break: break-all;
    font-family: 'SF Mono', 'Fira Code', monospace;
  }
}
</style>