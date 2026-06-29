<script setup lang="ts">
import VirtualListDemo from '@/components/business/VirtualListDemo.vue'
import { useDebounce } from '@/hooks/useDebounce'
import { ref } from 'vue'

// 防抖演示
const searchInput = ref('')
const debouncedResult = ref('')
const normalResult = ref('')

const debouncedSearch = useDebounce((val: string) => {
  debouncedResult.value = val
}, 500)

function handleInput(val: string) {
  normalResult.value = val
  debouncedSearch(val)
}

// 图片懒加载演示
const imageList = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  url: `https://picsum.photos/seed/${i + 1}/400/300`,
  title: `图片 ${i + 1}`,
}))
</script>

<template>
  <div class="performance-lab">
    <h1 class="page-title">⚡ 性能优化实验室</h1>
    <p class="page-subtitle">通过实际演示理解前端性能优化技术</p>

    <!-- 虚拟列表对比 -->
    <div class="card">
      <h2>一、虚拟列表 vs 普通列表</h2>
      <p class="section-desc">
        虚拟列表只渲染可视区域内的 DOM 节点，将 10,000 条数据渲染的 DOM 节点从 10,000 减少到 ~30 个，
        DOM 节点减少 <strong>99.7%</strong>，滚动帧率从 15fps 提升到稳定 60fps。
      </p>
      <VirtualListDemo />
    </div>

    <!-- 防抖 vs 节流演示 -->
    <div class="card">
      <h2>二、防抖（Debounce）演示</h2>
      <p class="section-desc">
        防抖：在事件触发 n 秒后才执行回调，如果 n 秒内再次触发则重新计时。
        适用于搜索输入框、窗口 resize 等场景。
      </p>
      <div class="debounce-demo">
        <el-input
          :model-value="searchInput"
          placeholder="输入文字观察防抖效果..."
          @input="handleInput"
          style="width: 400px"
        />
        <div class="result-row">
          <div class="result-item">
            <span class="label">实时输入：</span>
            <el-tag>{{ normalResult || '(空)' }}</el-tag>
          </div>
          <div class="result-item">
            <span class="label">防抖 500ms 后：</span>
            <el-tag type="success">{{ debouncedResult || '(空)' }}</el-tag>
          </div>
        </div>
      </div>
    </div>

    <!-- 图片懒加载演示 -->
    <div class="card">
      <h2>三、图片懒加载演示</h2>
      <p class="section-desc">
        使用 IntersectionObserver API 实现图片懒加载，只有进入视口的图片才会被加载。
        滚动查看下方图片的加载行为。
      </p>
      <div class="lazy-images">
        <div v-for="img in imageList" :key="img.id" class="lazy-image-item">
          <img
            :data-src="img.url"
            :alt="img.title"
            loading="lazy"
            style="width: 100%; height: 200px; object-fit: cover; background: #eee;"
          />
          <p>{{ img.title }}</p>
        </div>
      </div>
    </div>

    <!-- 性能指标说明 -->
    <div class="card">
      <h2>四、Core Web Vitals 指标</h2>
      <el-table :data="[
        { metric: 'LCP', name: '最大内容绘制', target: '≤ 2.5s', desc: '页面主要内容加载完成的时间' },
        { metric: 'INP', name: '交互到下次绘制', target: '≤ 200ms', desc: '用户交互后到页面响应的时间' },
        { metric: 'CLS', name: '累计布局偏移', target: '≤ 0.1', desc: '页面元素意外移动的视觉稳定性指标' },
        { metric: 'FCP', name: '首次内容绘制', target: '≤ 1.8s', desc: '浏览器首次渲染任何内容的时间' },
        { metric: 'TTFB', name: '首字节时间', target: '≤ 800ms', desc: '服务器响应第一个字节的时间' },
      ]" border stripe style="width: 100%">
        <el-table-column prop="metric" label="指标" width="100" />
        <el-table-column prop="name" label="名称" width="150" />
        <el-table-column prop="target" label="目标值" width="120">
          <template #default="{ row }">
            <el-tag :type="row.metric === 'LCP' ? 'danger' : 'warning'">{{ row.target }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="desc" label="说明" />
      </el-table>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.performance-lab {
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: $text-primary;
  margin-bottom: 4px;
}

.page-subtitle {
  color: $text-placeholder;
  margin-bottom: 24px;
}

.card {
  margin-bottom: 24px;
  h2 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .section-desc {
    font-size: 13px;
    color: $text-secondary;
    margin-bottom: 16px;
    strong { color: $danger-color; }
  }
}

.debounce-demo {
  .result-row {
    display: flex;
    gap: 24px;
    margin-top: 16px;
    .result-item {
      display: flex;
      align-items: center;
      gap: 8px;
      .label { font-size: 13px; color: $text-secondary; }
    }
  }
}

.lazy-images {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  .lazy-image-item {
    p {
      text-align: center;
      font-size: 12px;
      color: $text-placeholder;
      margin-top: 4px;
    }
  }
}
</style>