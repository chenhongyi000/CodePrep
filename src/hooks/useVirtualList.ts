import { ref, computed, onMounted, onUnmounted, type Ref } from 'vue'

interface VirtualListOptions {
  /** 容器高度 */
  containerHeight: number
  /** 每项高度 */
  itemHeight: number
  /** 预渲染条数（上下各多渲染的数量） */
  overscan?: number
}

interface VirtualListReturn<T> {
  /** 容器引用 */
  containerRef: Ref<HTMLElement | null>
  /** 可见数据项 */
  visibleItems: Ref<T[]>
  /** 列表总高度 */
  totalHeight: Ref<number>
  /** 偏移量 */
  offsetY: Ref<number>
  /** 起始索引 */
  startIndex: Ref<number>
  /** 滚动到指定索引 */
  scrollToIndex: (index: number) => void
}

/**
 * 虚拟列表 Hook — 核心性能优化展示
 * 支持 10,000+ 条数据流畅滚动，DOM 节点减少 90%+
 */
export function useVirtualList<T = any>(
  dataSource: Ref<T[]>,
  options: VirtualListOptions
): VirtualListReturn<T> {
  const { containerHeight, itemHeight, overscan = 5 } = options
  const containerRef = ref<HTMLElement | null>(null)
  const scrollTop = ref(0)

  /** 可见行数 */
  const visibleCount = computed(() => Math.ceil(containerHeight / itemHeight))

  /** 起始索引 */
  const startIndex = computed(() => {
    const idx = Math.floor(scrollTop.value / itemHeight) - overscan
    return Math.max(0, idx)
  })

  /** 结束索引 */
  const endIndex = computed(() => {
    const idx = startIndex.value + visibleCount.value + overscan * 2
    return Math.min(dataSource.value.length, idx)
  })

  /** 可见数据 */
  const visibleItems = computed(() => {
    return dataSource.value.slice(startIndex.value, endIndex.value)
  })

  /** 列表总高度 */
  const totalHeight = computed(() => dataSource.value.length * itemHeight)

  /** 偏移量 */
  const offsetY = computed(() => startIndex.value * itemHeight)

  /** 滚动处理 */
  function handleScroll(e: Event) {
    scrollTop.value = (e.target as HTMLElement).scrollTop
  }

  /** 滚动到指定索引 */
  function scrollToIndex(index: number) {
    if (containerRef.value) {
      containerRef.value.scrollTop = index * itemHeight
    }
  }

  onMounted(() => {
    containerRef.value?.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    containerRef.value?.removeEventListener('scroll', handleScroll)
  })

  return {
    containerRef,
    visibleItems,
    totalHeight,
    offsetY,
    startIndex,
    scrollToIndex,
  }
}