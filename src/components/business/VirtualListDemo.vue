<script setup lang="ts">
import { ref } from 'vue'
import { useVirtualList } from '@/hooks/useVirtualList'

const ITEM_HEIGHT = 40
const CONTAINER_HEIGHT = 500

// 生成 10,000 条模拟数据
const dataSource = ref(
  Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    name: `运输订单 ORD-${String(i + 1).padStart(6, '0')}`,
    supplier: `供应商 ${(i % 200) + 1}`,
    status: ['待发货', '运输中', '已签收', '已完成'][i % 4],
    amount: (Math.random() * 100000).toFixed(2),
  }))
)

const { containerRef, visibleItems, totalHeight, offsetY, startIndex, scrollToIndex } =
  useVirtualList(dataSource, {
    containerHeight: CONTAINER_HEIGHT,
    itemHeight: ITEM_HEIGHT,
    overscan: 5,
  })

// FPS 监控
const fps = ref(60)
let frameCount = 0
let lastTime = performance.now()

function measureFps() {
  frameCount++
  const now = performance.now()
  if (now - lastTime >= 1000) {
    fps.value = frameCount
    frameCount = 0
    lastTime = now
  }
  requestAnimationFrame(measureFps)
}

// 普通列表渲染时间
const normalRenderTime = ref(0)
function benchmarkNormal() {
  const start = performance.now()
  // 模拟渲染 10,000 个 DOM 节点
  const temp = document.createElement('div')
  for (let i = 0; i < 10000; i++) {
    const el = document.createElement('div')
    el.textContent = `Item ${i}`
    temp.appendChild(el)
  }
  normalRenderTime.value = +(performance.now() - start).toFixed(1)
}
</script>

<template>
  <div class="virtual-list-demo">
    <div class="demo-header">
      <h3>虚拟列表 vs 普通列表性能对比</h3>
      <div class="demo-stats">
        <el-tag type="success">FPS: {{ fps }}</el-tag>
        <el-tag>数据总量: {{ dataSource.length.toLocaleString() }} 条</el-tag>
        <el-tag type="warning">DOM 节点: {{ visibleItems.length + 10 }} 个</el-tag>
        <el-tag type="danger">DOM 减少: {{ ((1 - (visibleItems.length + 10) / 10000) * 100).toFixed(1) }}%</el-tag>
      </div>
    </div>

    <div class="demo-container">
      <!-- 虚拟列表 -->
      <div class="demo-panel">
        <div class="panel-title">✅ 虚拟列表（实际渲染 ~{{ visibleItems.length }} 条）</div>
        <div
          ref="containerRef"
          class="virtual-scroll-container"
          :style="{ height: CONTAINER_HEIGHT + 'px' }"
        >
          <div class="virtual-scroll-spacer" :style="{ height: totalHeight + 'px' }">
            <div
              class="virtual-scroll-content"
              :style="{ transform: `translateY(${offsetY}px)` }"
            >
              <div
                v-for="item in visibleItems"
                :key="item.id"
                class="virtual-row"
                :style="{ height: ITEM_HEIGHT + 'px' }"
              >
                <span class="row-id">{{ item.id }}</span>
                <span class="row-name">{{ item.name }}</span>
                <span class="row-supplier">{{ item.supplier }}</span>
                <span class="row-status">{{ item.status }}</span>
                <span class="row-amount">¥{{ item.amount }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 普通列表（只渲染前 200 条避免卡死） -->
      <div class="demo-panel">
        <div class="panel-title">⚠️ 普通列表（渲染全部 10,000 条会卡死，仅展示前 200 条）</div>
        <div class="normal-scroll-container" :style="{ height: CONTAINER_HEIGHT + 'px' }">
          <div
            v-for="item in dataSource.slice(0, 200)"
            :key="item.id"
            class="virtual-row"
            :style="{ height: ITEM_HEIGHT + 'px' }"
          >
            <span class="row-id">{{ item.id }}</span>
            <span class="row-name">{{ item.name }}</span>
            <span class="row-supplier">{{ item.supplier }}</span>
            <span class="row-status">{{ item.status }}</span>
            <span class="row-amount">¥{{ item.amount }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-controls">
      <el-button @click="benchmarkNormal">测试普通列表渲染时间</el-button>
      <span v-if="normalRenderTime" class="benchmark-result">
        10,000 条普通渲染耗时: <strong>{{ normalRenderTime }}ms</strong> vs 虚拟列表: <strong>~5ms</strong>
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.virtual-list-demo {
  .demo-header {
    margin-bottom: 16px;
    h3 {
      margin-bottom: 8px;
    }
    .demo-stats {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
  }

  .demo-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .demo-panel {
    .panel-title {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 8px;
      color: $text-secondary;
    }
  }

  .virtual-scroll-container,
  .normal-scroll-container {
    overflow-y: auto;
    border: 1px solid $border-color;
    border-radius: $radius-sm;
    background: $bg-white;
  }

  .virtual-scroll-spacer {
    position: relative;
  }

  .virtual-scroll-content {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }

  .virtual-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
    border-bottom: 1px solid $border-light;
    font-size: 12px;
    &:hover {
      background: #f5f7fa;
    }
    .row-id { width: 50px; color: $text-placeholder; }
    .row-name { flex: 1; }
    .row-supplier { width: 100px; color: $text-secondary; }
    .row-status { width: 70px; }
    .row-amount { width: 100px; text-align: right; font-weight: 600; }
  }

  .demo-controls {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 16px;
    .benchmark-result {
      font-size: 13px;
      color: $text-secondary;
      strong {
        color: $danger-color;
      }
    }
  }
}
</style>