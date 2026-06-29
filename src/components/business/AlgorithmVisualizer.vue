<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import type { Visualization, VisualStep } from '@/types/leetcode'

const props = defineProps<{
  visualization: Visualization
}>()

// ========== 状态 ==========
const currentStep = ref(0)
const isPlaying = ref(false)
let playTimer: ReturnType<typeof setInterval> | null = null

const steps = computed(() => props.visualization.steps)
const step = computed(() => steps.value[currentStep.value] ?? steps.value[0])
const totalSteps = computed(() => steps.value.length)
const isLastStep = computed(() => currentStep.value >= totalSteps.value - 1)
const isFirstStep = computed(() => currentStep.value <= 0)

// ========== 颜色映射 ==========
const highlightColors: Record<string, string> = {
  primary: '#409EFF',
  success: '#67C23A',
  danger: '#F56C6C',
  warning: '#E6A23C',
  default: '#C0C4CC',
  none: 'transparent',
}
const pointerColors: Record<string, string> = {
  blue: '#409EFF',
  green: '#67C23A',
  red: '#F56C6C',
  orange: '#E6A23C',
}

// ========== 控件方法 ==========
function goToStep(index: number) {
  if (index >= 0 && index < totalSteps.value) {
    currentStep.value = index
  }
}

function prevStep() {
  if (!isFirstStep.value) {
    currentStep.value--
    stopPlay()
  }
}

function nextStep() {
  if (!isLastStep.value) {
    currentStep.value++
  } else {
    stopPlay()
  }
}

function resetSteps() {
  stopPlay()
  currentStep.value = 0
}

function togglePlay() {
  if (isPlaying.value) {
    stopPlay()
  } else {
    startPlay()
  }
}

function startPlay() {
  if (isLastStep.value) {
    currentStep.value = 0
  }
  isPlaying.value = true
  playTimer = setInterval(() => {
    if (isLastStep.value) {
      stopPlay()
    } else {
      currentStep.value++
    }
  }, 2000)
}

function stopPlay() {
  isPlaying.value = false
  if (playTimer) {
    clearInterval(playTimer)
    playTimer = null
  }
}

watch(() => props.visualization, () => {
  resetSteps()
})

onUnmounted(() => {
  stopPlay()
})

// ========== SVG 尺寸计算 ==========
const svgWidth = 720
const svgHeight = 220
const cellSize = 40
const cellGap = 8
const gridCellSize = 34

// 数组元素总宽度
function arrayTotalWidth(count: number): number {
  return count * cellSize + (count - 1) * cellGap
}

// 数组元素起始 X（居中）
function arrayStartX(count: number): number {
  return Math.max(20, (svgWidth - arrayTotalWidth(count)) / 2)
}

// 指针 Y 坐标
function pointerY(side: 'top' | 'bottom'): number {
  return side === 'top' ? 40 : 128
}

// 元素矩形 Y 坐标
const elementRectY = 60
</script>

<template>
  <div class="algorithm-visualizer">
    <!-- SVG 渲染区 -->
    <div class="viz-canvas">
      <svg :width="svgWidth" :height="svgHeight" :viewBox="`0 0 ${svgWidth} ${svgHeight}`">
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#909399" />
          </marker>
          <marker id="arrowhead-blue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#409EFF" />
          </marker>
        </defs>

        <!-- ==================== Array 可视化 ==================== -->
        <template v-if="visualization.type === 'array' && step">
          <g v-for="(el, i) in (step.elements || [])" :key="i">
            <rect
              :x="arrayStartX((step.elements || []).length) + i * (cellSize + cellGap)"
              :y="elementRectY"
              :width="cellSize"
              :height="cellSize"
              :rx="4"
              :fill="el === undefined ? '#f5f5f5' :
                highlightColors[step.highlights?.find(h => h.index === i)?.color || ''] || '#fff'"
              :stroke="step.highlights?.find(h => h.index === i) ?
                highlightColors[step.highlights?.find(h => h.index === i)?.color || ''] || '#409EFF' : '#DCDFE6'"
              :stroke-width="step.highlights?.find(h => h.index === i) ? 2.5 : 1.5"
              class="viz-element"
            />
            <text
              :x="arrayStartX((step.elements || []).length) + i * (cellSize + cellGap) + cellSize / 2"
              :y="elementRectY + cellSize / 2 + 1"
              text-anchor="middle"
              dominant-baseline="central"
              :font-size="14"
              :font-weight="step.highlights?.find(h => h.index === i) ? 700 : 400"
              :fill="step.highlights?.find(h => h.index === i) ? '#fff' : '#303133'"
              class="viz-text"
            >
              {{ el ?? '_' }}
            </text>
            <!-- 索引标签 -->
            <text
              :x="arrayStartX((step.elements || []).length) + i * (cellSize + cellGap) + cellSize / 2"
              :y="elementRectY + cellSize + 16"
              text-anchor="middle"
              font-size="11"
              fill="#909399"
            >
              {{ i }}
            </text>
          </g>
          <!-- 指针 -->
          <g v-for="(ptr, pi) in (step.pointers || [])" :key="'p' + pi">
            <polygon
              :points="ptr.side === 'bottom' ?
                `${arrayStartX((step.elements || []).length) + ptr.index * (cellSize + cellGap) + cellSize / 2 - 6},${elementRectY + cellSize + 8}
                 ${arrayStartX((step.elements || []).length) + ptr.index * (cellSize + cellGap) + cellSize / 2 + 6},${elementRectY + cellSize + 8}
                 ${arrayStartX((step.elements || []).length) + ptr.index * (cellSize + cellGap) + cellSize / 2},${elementRectY + cellSize + 16}` :
                `${arrayStartX((step.elements || []).length) + ptr.index * (cellSize + cellGap) + cellSize / 2 - 6},${elementRectY - 8}
                 ${arrayStartX((step.elements || []).length) + ptr.index * (cellSize + cellGap) + cellSize / 2 + 6},${elementRectY - 8}
                 ${arrayStartX((step.elements || []).length) + ptr.index * (cellSize + cellGap) + cellSize / 2},${elementRectY - 16}`"
              :fill="pointerColors[ptr.color || ''] || '#409EFF'"
            />
            <text
              :x="arrayStartX((step.elements || []).length) + ptr.index * (cellSize + cellGap) + cellSize / 2"
              :y="ptr.side === 'bottom' ? elementRectY + cellSize + 32 : elementRectY - 22"
              text-anchor="middle"
              :font-size="12"
              :font-weight="700"
              :fill="pointerColors[ptr.color || ''] || '#409EFF'"
            >
              {{ ptr.name }}
            </text>
          </g>
        </template>

        <!-- ==================== Grid 可视化 ==================== -->
        <template v-if="visualization.type === 'grid' && step?.grid">
          <g v-for="row in step.grid.cells.length" :key="'r' + row">
            <g v-for="col in step.grid.cells[row - 1].length" :key="'c' + col">
              <rect
                :x="40 + (col - 1) * (gridCellSize + 2)"
                :y="20 + (row - 1) * (gridCellSize + 2)"
                :width="gridCellSize"
                :height="gridCellSize"
                :rx="3"
                :fill="step.grid.highlights?.find(h => h.row === row - 1 && h.col === col - 1) ?
                  highlightColors[step.grid.highlights?.find(h => h.row === row - 1 && h.col === col - 1)?.color || ''] || '#409EFF' :
                  step.grid.path?.find(p => p.row === row - 1 && p.col === col - 1) ? '#ECF5FF' : '#fff'"
                :stroke="step.grid.path?.find(p => p.row === row - 1 && p.col === col - 1) ? '#409EFF' : '#DCDFE6'"
                :stroke-width="step.grid.path?.find(p => p.row === row - 1 && p.col === col - 1) ? 2.5 : 1"
                class="viz-element"
              />
              <text
                :x="40 + (col - 1) * (gridCellSize + 2) + gridCellSize / 2"
                :y="20 + (row - 1) * (gridCellSize + 2) + gridCellSize / 2 + 1"
                text-anchor="middle"
                dominant-baseline="central"
                :font-size="13"
                :fill="step.grid.highlights?.find(h => h.row === row - 1 && h.col === col - 1) ? '#fff' : '#303133'"
                class="viz-text"
              >
                {{ step.grid.cells[row - 1][col - 1] }}
              </text>
            </g>
          </g>
        </template>

        <!-- ==================== Linked List 可视化 ==================== -->
        <template v-if="visualization.type === 'linked-list' && step?.linkedListNodes">
          <g v-for="(node, ni) in step.linkedListNodes" :key="'ln' + ni">
            <rect
              :x="30 + ni * 90"
              :y="70"
              :width="42"
              :height="42"
              :rx="4"
              :fill="node.highlight ? highlightColors[node.highlight] || '#409EFF' : '#fff'"
              :stroke="node.highlight ? highlightColors[node.highlight] || '#409EFF' : '#DCDFE6'"
              :stroke-width="node.highlight ? 2.5 : 1.5"
              class="viz-element"
            />
            <text
              :x="30 + ni * 90 + 21"
              :y="70 + 21 + 1"
              text-anchor="middle"
              dominant-baseline="central"
              :font-size="14"
              :font-weight="node.highlight ? 700 : 400"
              :fill="node.highlight ? '#fff' : '#303133'"
            >
              {{ node.value }}
            </text>
            <!-- 箭头 -->
            <line
              v-if="ni < (step.linkedListNodes?.length || 0) - 1"
              :x1="30 + ni * 90 + 42"
              :y1="91"
              :x2="30 + (ni + 1) * 90 - 4"
              :y2="91"
              stroke="#909399"
              stroke-width="2"
              marker-end="url(#arrowhead)"
            />
            <!-- null 标记 -->
            <text
              v-if="ni === (step.linkedListNodes?.length || 0) - 1"
              :x="30 + ni * 90 + 52"
              :y="91 + 5"
              font-size="11"
              fill="#C0C4CC"
            >
              →
            </text>
            <!-- 指针 -->
            <text
              v-if="step.pointers?.find(p => p.index === ni)"
              :x="30 + ni * 90 + 21"
              :y="55"
              text-anchor="middle"
              :font-size="11"
              :font-weight="700"
              :fill="pointerColors[step.pointers?.find(p => p.index === ni)?.color || ''] || '#409EFF'"
            >
              {{ step.pointers?.find(p => p.index === ni)?.name }}
            </text>
          </g>
        </template>

        <!-- ==================== Tree 可视化 ==================== -->
        <template v-if="visualization.type === 'tree' && step?.treeNodes">
          <g v-for="(node, ti) in step.treeNodes" :key="'tn' + ti">
            <circle
              :cx="125 + ti * 100"
              :cy="40 + (Math.floor(ti / 2)) * 70"
              :r="18"
              :fill="node.highlight ? highlightColors[node.highlight] || '#409EFF' : '#fff'"
              :stroke="node.highlight ? highlightColors[node.highlight] || '#409EFF' : '#DCDFE6'"
              :stroke-width="node.highlight ? 2.5 : 1.5"
              class="viz-element"
            />
            <text
              :x="125 + ti * 100"
              :y="40 + (Math.floor(ti / 2)) * 70 + 1"
              text-anchor="middle"
              dominant-baseline="central"
              :font-size="13"
              :font-weight="node.highlight ? 700 : 400"
              :fill="node.highlight ? '#fff' : '#303133'"
            >
              {{ node.value }}
            </text>
            <!-- 左子节点连接线 -->
            <line
              v-if="node.left !== null && node.left !== undefined"
              :x1="125 + ti * 100"
              :y1="40 + (Math.floor(ti / 2)) * 70 + 18"
              :x2="125 + node.left * 100"
              :y2="40 + (Math.floor(node.left / 2)) * 70 - 18"
              stroke="#909399"
              stroke-width="1.5"
            />
            <!-- 右子节点连接线 -->
            <line
              v-if="node.right !== null && node.right !== undefined"
              :x1="125 + ti * 100"
              :y1="40 + (Math.floor(ti / 2)) * 70 + 18"
              :x2="125 + node.right * 100"
              :y2="40 + (Math.floor(node.right / 2)) * 70 - 18"
              stroke="#909399"
              stroke-width="1.5"
            />
          </g>
        </template>

        <!-- ==================== Stack 可视化 ==================== -->
        <template v-if="visualization.type === 'stack' && step?.stackItems">
          <g v-for="(item, si) in step.stackItems" :key="'si' + si">
            <rect
              :x="svgWidth / 2 - 60"
              :y="elementRectY + 50 + (step.stackItems.length - 1 - si) * 36"
              :width="120"
              :height="30"
              :rx="3"
              :fill="si === step.stackItems.length - 1 ? '#ECF5FF' : '#fff'"
              :stroke="si === step.stackItems.length - 1 ? '#409EFF' : '#DCDFE6'"
              :stroke-width="si === step.stackItems.length - 1 ? 2 : 1.5"
              class="viz-element"
            />
            <text
              :x="svgWidth / 2"
              :y="elementRectY + 50 + (step.stackItems.length - 1 - si) * 36 + 15 + 1"
              text-anchor="middle"
              dominant-baseline="central"
              :font-size="13"
              :fill="si === step.stackItems.length - 1 ? '#409EFF' : '#303133'"
            >
              {{ item }}
            </text>
          </g>
          <text
            :x="svgWidth / 2"
            :y="elementRectY + 50 + step.stackItems.length * 36 + 16"
            text-anchor="middle"
            font-size="11"
            fill="#909399"
          >
            {{ step.stackItems.length === 0 ? '栈为空' : `栈顶 ↑` }}
          </text>
        </template>

        <!-- 默认占位 -->
        <text
          v-if="!step"
          :x="svgWidth / 2"
          :y="svgHeight / 2"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="14"
          fill="#C0C4CC"
        >
          暂无可视化数据
        </text>
      </svg>
    </div>

    <!-- 步骤描述 -->
    <div class="viz-description">
      <span class="step-number">{{ currentStep + 1 }} / {{ totalSteps }}</span>
      <span class="step-text">{{ step?.description || '点击开始' }}</span>
    </div>

    <!-- 控件 -->
    <div class="viz-controls">
      <el-button-group>
        <el-button size="small" :disabled="isFirstStep" @click="prevStep" :icon="'ArrowLeft'">
          上一步
        </el-button>
        <el-button
          size="small"
          :type="isPlaying ? 'warning' : 'primary'"
          @click="togglePlay"
        >
          {{ isPlaying ? '⏸ 暂停' : '▶ 自动播放' }}
        </el-button>
        <el-button size="small" :disabled="isLastStep" @click="nextStep">
          下一步 <el-icon style="margin-left: 2px"><component is="ArrowRight" /></el-icon>
        </el-button>
      </el-button-group>
      <el-button size="small" text @click="resetSteps">↺ 重置</el-button>
    </div>

    <!-- 步骤进度条 -->
    <div class="viz-progress">
      <div
        v-for="i in totalSteps"
        :key="i"
        class="progress-dot"
        :class="{
          active: i - 1 === currentStep,
          done: i - 1 < currentStep,
        }"
        @click="goToStep(i - 1)"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.algorithm-visualizer {
  background: #fafbfc;
  border-radius: $radius-md;
  padding: 16px;
  border: 1px solid $border-light;
}

.viz-canvas {
  display: flex;
  justify-content: center;
  overflow-x: auto;
  padding: 8px 0;

  svg {
    max-width: 100%;
  }
}

.viz-element {
  transition: fill 0.3s ease, stroke 0.3s ease;
}

.viz-text {
  transition: fill 0.3s ease;
  font-family: 'SF Mono', 'Fira Code', 'Menlo', monospace;
}

.viz-description {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: center;
  padding: 10px 0 6px;

  .step-number {
    font-size: 12px;
    color: $text-placeholder;
    background: #f0f2f5;
    padding: 2px 8px;
    border-radius: 10px;
    font-family: 'SF Mono', 'Fira Code', monospace;
  }

  .step-text {
    font-size: 14px;
    color: $text-primary;
    font-weight: 500;
  }
}

.viz-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 6px 0;
}

.viz-progress {
  display: flex;
  justify-content: center;
  gap: 6px;
  padding: 8px 0 4px;

  .progress-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #E4E7ED;
    cursor: pointer;
    transition: all 0.2s ease;

    &.done {
      background: #A0CFFF;
    }

    &.active {
      background: #409EFF;
      transform: scale(1.3);
      box-shadow: 0 0 4px rgba(64, 158, 255, 0.4);
    }

    &:hover {
      background: #409EFF;
      opacity: 0.7;
    }
  }
}
</style>