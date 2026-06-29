import type { Question } from '@/types'

// ==================== 面试题库 — 50+ 题 ====================
// 资深前端面试官视角，每题包含：题目描述 → 考察点 → 参考答案 → 代码示例 → 面试官追问

export const questions: Question[] = [

  // ==================== 一、Vue3 核心生态（10 题） ====================

  {
    id: 'vue-01',
    title: 'Vue3 Composition API 与 Options API 的本质区别是什么？为什么推荐使用 Composition API？',
    category: 'vue3-core',
    difficulty: 'easy',
    tags: ['Composition API', 'Options API', '逻辑复用', 'setup'],
    description: '考察候选人对 Vue3 核心设计理念的理解，以及是否真正在项目中实践过 Composition API 的优势场景。',
    inspectPoints: [
      '逻辑组织方式差异（选项分散 vs 功能聚合）',
      '逻辑复用能力（Mixin vs Hooks）',
      'TypeScript 类型推导支持',
      'Tree Shaking 友好性',
      'setup 语法糖的优势',
    ],
    answer: `Composition API 的核心优势在于「逻辑关注点聚合」而非「选项类型分散」。在 Options API 中，同一功能的数据、方法、计算属性分散在 data/methods/computed/watch 中，当组件复杂时维护成本急剧上升。Composition API 允许将同一功能的所有逻辑写在一起，并且可以抽取为自定义 Hook 实现真正的逻辑复用——而 Mixin 存在命名冲突、来源不清晰、类型推导困难等问题。此外，Composition API 对 TypeScript 的支持更好，且未使用的 API 可以被 Tree Shaking 移除。`,
    codeExamples: [
      {
        language: 'Composition API',
        code: `// useTableData.ts — 自定义 Hook 示例
import { ref, onMounted } from 'vue'

export function useTableData<T>(fetchFn: () => Promise<T[]>) {
  const data = ref<T[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function refresh() {
    loading.value = true
    error.value = null
    try {
      data.value = await fetchFn()
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  onMounted(refresh)

  return { data, loading, error, refresh }
}`,
      },
    ],
    followUps: [
      { question: 'Mixin 有哪些具体问题？举例说明', hint: '命名冲突、隐式依赖、类型推导、多 Mixin 来源追踪' },
      { question: 'setup 语法糖和 setup() 函数的区别？', hint: '组件注册、props 访问、defineExpose' },
    ],
  },

  {
    id: 'vue-02',
    title: 'Vue3 响应式原理：Proxy 比 Object.defineProperty 好在哪？',
    category: 'vue3-core',
    difficulty: 'medium',
    tags: ['响应式原理', 'Proxy', 'Object.defineProperty', 'reactive', 'ref'],
    description: '考察对 Vue3 响应式系统底层实现的理解，这是区分初级和中级候选人的关键问题。',
    inspectPoints: [
      'Proxy 能拦截 13 种操作（get/set/deleteProperty/has/ownKeys 等）',
      'Object.defineProperty 只能劫持 get/set',
      '数组索引和 length 的响应式处理',
      '对象新增/删除属性的检测',
      '性能对比（初始化时无需递归遍历）',
    ],
    answer: `Object.defineProperty 的局限：1) 无法检测对象属性的新增和删除（Vue2 用 Vue.set/delete 解决）；2) 对数组索引和 length 的修改无法直接监听（Vue2 重写了 7 个数组方法）；3) 初始化时需要递归遍历所有属性，对大对象性能开销大。Proxy 的优势：1) 拦截 13 种操作，包括属性增删、in 操作符、for...in 等；2) 对数组的索引和 length 修改天然支持；3) 惰性响应——只在访问时递归代理子对象，初始化性能远优于 Vue2 的递归劫持。`,
    codeExamples: [
      {
        language: '响应式原理对比',
        code: `// Vue2 — Object.defineProperty
function defineReactive(obj, key) {
  let val = obj[key]
  const dep = new Dep()
  Object.defineProperty(obj, key, {
    get() { dep.depend(); return val },
    set(newVal) { val = newVal; dep.notify() }
  })
  // 递归遍历所有属性
  Object.keys(obj).forEach(k => defineReactive(obj, k))
}

// Vue3 — Proxy
function reactive(target) {
  return new Proxy(target, {
    get(target, key, receiver) {
      track(target, key)  // 依赖收集
      const res = Reflect.get(target, key, receiver)
      return isObject(res) ? reactive(res) : res  // 惰性代理
    },
    set(target, key, value, receiver) {
      const oldValue = target[key]
      const result = Reflect.set(target, key, value, receiver)
      if (oldValue !== value) trigger(target, key)  // 派发更新
      return result
    },
    deleteProperty(target, key) {
      const hadKey = Object.prototype.hasOwnProperty.call(target, key)
      const result = Reflect.deleteProperty(target, key)
      if (hadKey) trigger(target, key)  // 删除属性也能触发更新！
      return result
    }
  })
}`,
      },
    ],
    followUps: [
      { question: 'ref 和 reactive 的区别？什么时候用 ref？', hint: '基本类型包装、解构保持响应性、模板自动解包' },
      { question: 'Vue3 的 effectScope 是做什么的？', hint: '批量管理副作用、组件卸载时自动清理' },
    ],
  },

  {
    id: 'vue-03',
    title: 'Teleport 和 Suspense 的使用场景与原理',
    category: 'vue3-core',
    difficulty: 'medium',
    tags: ['Teleport', 'Suspense', '内置组件', '异步组件'],
    description: '考察对 Vue3 新增内置组件的理解，以及实际项目中的应用场景。',
    inspectPoints: [
      'Teleport 的模态框/通知/toast 场景',
      'Teleport 的 to 属性（CSS 选择器）',
      'Suspense 的异步组件加载状态管理',
      'Suspense 的 fallback 和 error 插槽',
      '与异步 setup 配合使用',
    ],
    answer: `Teleport 将组件内容渲染到 DOM 树的任意位置，解决模态框、Toast 通知等需要脱离父组件层级（z-index/overflow）的场景。Suspense 用于优雅处理异步组件加载状态，支持 default 和 fallback 两个插槽，在异步组件加载完成前显示 fallback 内容。可以配合 async setup 使用，实现组件级别的异步数据加载。`,
    codeExamples: [
      {
        language: 'Teleport + Suspense',
        code: `// Teleport：模态框渲染到 body 下
<template>
  <Teleport to="body">
    <div class="modal-overlay" v-if="visible">
      <div class="modal-content">
        <slot />
      </div>
    </div>
  </Teleport>
</template>

// Suspense：异步组件加载骨架屏
<template>
  <Suspense>
    <template #default>
      <AsyncDashboard />
    </template>
    <template #fallback>
      <DashboardSkeleton />
    </template>
  </Suspense>
</template>

// 异步组件
const AsyncDashboard = defineAsyncComponent({
  loader: () => import('./Dashboard.vue'),
  loadingComponent: DashboardSkeleton,
  delay: 200,        // 200ms 后才显示 loading
  timeout: 10000,    // 10s 超时
})`,
      },
    ],
    followUps: [
      { question: 'Teleport 的内容会继承父组件的样式作用域吗？', hint: 'scoped style 的行为、:deep() 穿透' },
      { question: 'Suspense 和 ErrorBoundary 如何配合？', hint: 'onErrorCaptured 钩子' },
    ],
  },

  {
    id: 'vue-04',
    title: 'Pinia 与 Vuex 的区别？为什么 Vue3 官方推荐 Pinia？',
    category: 'vue3-core',
    difficulty: 'easy',
    tags: ['Pinia', 'Vuex', '状态管理', 'TypeScript'],
    description: '考察候选人对 Vue 生态状态管理方案的了解程度和实际选型能力。',
    inspectPoints: [
      'Pinia 的模块化设计（无需嵌套 modules）',
      'TypeScript 类型推导（无需手动声明类型）',
      '取消 mutations（action 直接修改 state）',
      '多个 Store 的自由组合',
      'DevTools 支持和 SSR 兼容',
    ],
    answer: `Pinia 相比 Vuex 的核心改进：1) 去掉了 mutations，action 可以直接修改 state，API 更简洁；2) 完美的 TypeScript 类型推导，无需额外类型声明；3) 模块化更自然——每个 Store 独立，不需要嵌套 modules 结构；4) 体积更小（约 1KB）；5) 支持多个 Store 间的自由组合和互相引用；6) 更好的 Code Splitting 支持。实际项目中，Pinia 的 setup store 写法与 Composition API 风格统一，团队学习成本更低。`,
    codeExamples: [
      {
        language: 'Pinia Setup Store',
        code: `// stores/userStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUserInfo, login } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  // state
  const userInfo = ref<UserInfo | null>(null)
  const token = ref(localStorage.getItem('token') || '')

  // getters
  const isLoggedIn = computed(() => !!token.value)
  const userName = computed(() => userInfo.value?.name ?? '未登录')

  // actions（直接修改 state，无需 mutations）
  async function loginAction(username: string, password: string) {
    const res = await login({ username, password })
    token.value = res.token
    localStorage.setItem('token', res.token)
    await fetchUserInfo()
  }

  async function fetchUserInfo() {
    userInfo.value = await getUserInfo()
  }

  return { userInfo, token, isLoggedIn, userName, loginAction, fetchUserInfo }
})`,
      },
    ],
    followUps: [
      { question: 'Pinia 如何实现持久化？', hint: '插件机制、localStorage 同步、pinia-plugin-persistedstate' },
      { question: '多个 Store 之间如何互相引用？', hint: '直接在 setup store 中调用 useOtherStore()' },
    ],
  },

  {
    id: 'vue-05',
    title: 'Vue Router 4 动态路由与权限控制的实现方案',
    category: 'vue3-core',
    difficulty: 'medium',
    tags: ['Vue Router', '动态路由', '权限控制', '路由守卫'],
    description: '考察 SPA 架构中路由权限设计能力，这是企业级项目的核心需求。',
    inspectPoints: [
      '动态路由添加（addRoute/removeRoute）',
      '路由守卫（beforeEach/beforeResolve/afterEach）',
      '菜单级/按钮级/接口级三级权限',
      '后端返回路由表 vs 前端维护路由表',
      '路由懒加载与权限的结合',
    ],
    answer: `企业级权限控制通常分三级：1) 菜单级——根据用户角色动态添加路由（router.addRoute）；2) 按钮级——通过自定义指令 v-permission 控制按钮显隐；3) 接口级——后端中间件拦截。实现方案：前端维护完整路由表，每个路由配置 meta.roles；登录后获取用户角色，在 beforeEach 中过滤路由并动态添加。关键点：路由懒加载需要在前端维护 component 映射，避免后端返回的组件路径无法解析。`,
    codeExamples: [
      {
        language: '动态路由 + 权限控制',
        code: `// router/permission.ts
import type { RouteRecordRaw } from 'vue-router'
import router from './index'

// 前端完整路由表（含权限标记）
export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/admin',
    component: () => import('@/layout/AdminLayout.vue'),
    meta: { roles: ['admin', 'super_admin'] },
    children: [
      { path: 'users', component: () => import('@/views/admin/Users.vue'), meta: { roles: ['admin'] } },
      { path: 'settings', component: () => import('@/views/admin/Settings.vue'), meta: { roles: ['super_admin'] } },
    ]
  }
]

// 根据角色过滤路由
function filterRoutes(routes: RouteRecordRaw[], roles: string[]) {
  return routes.filter(route => {
    if (route.meta?.roles) {
      return route.meta.roles.some((r: string) => roles.includes(r))
    }
    if (route.children) {
      route.children = filterRoutes(route.children, roles)
    }
    return true
  })
}

// 路由守卫
router.beforeEach(async (to, _from, next) => {
  const userStore = useUserStore()
  if (userStore.token) {
    if (!userStore.routesLoaded) {
      const filtered = filterRoutes(asyncRoutes, userStore.roles)
      filtered.forEach(r => router.addRoute(r))
      userStore.routesLoaded = true
      next({ ...to, replace: true })  // 重新触发路由匹配
    } else {
      next()
    }
  } else {
    next('/login')
  }
})`,
      },
    ],
    followUps: [
      { question: '如果后端返回路由表，前端如何动态加载组件？', hint: 'import.meta.glob 或组件映射表' },
      { question: '页面刷新后如何保持路由状态？', hint: 'localStorage 缓存路由 + 重新 addRoute' },
    ],
  },

  {
    id: 'vue-06',
    title: 'Vue 组件的生命周期在 Composition API 中如何对应？onMounted 和 watch 的执行顺序？',
    category: 'vue3-core',
    difficulty: 'easy',
    tags: ['生命周期', 'watch', 'onMounted', 'nextTick'],
    description: '考察对 Vue3 生命周期钩子的理解，以及实际开发中的常见陷阱。',
    inspectPoints: ['setup 的执行时机（beforeCreate + created）', 'onMounted 与子组件挂载的关系', 'watch 的 immediate 选项', 'nextTick 的使用场景', 'onUnmounted 清理副作用'],
    answer: `Composition API 中，setup() 在 beforeCreate 和 created 之间执行，替代了这两个钩子。onMounted 在所有子组件挂载完成后调用。watch 的 immediate: true 在 setup 执行时同步触发（早于 onMounted）。常见陷阱：watch immediate 中访问 DOM 会失败，需要 nextTick 或在 onMounted 中处理。`,
    codeExamples: [
      {
        language: '生命周期执行顺序',
        code: `// 执行顺序：
// 1. setup() 开始
// 2. watch(immediate: true) 回调
// 3. 子组件 setup
// 4. 子组件 onMounted
// 5. 父组件 onMounted

import { watch, onMounted, nextTick } from 'vue'

const data = ref(null)

// ❌ 此时 DOM 可能未挂载
watch(data, (val) => {
  console.log(document.querySelector('.box')) // null!
}, { immediate: true })

// ✅ 正确做法
watch(data, async (val) => {
  await nextTick()
  console.log(document.querySelector('.box')) // 正确获取
}, { immediate: true })

onMounted(() => {
  console.log('DOM 已挂载，可以安全访问')
})`,
      },
    ],
    followUps: [
      { question: 'onBeforeUnmount 和 onUnmounted 的区别？', hint: '前者可访问 DOM 和响应式数据，后者用于清理' },
    ],
  },

  {
    id: 'vue-07',
    title: 'Vue 中 keep-alive 的原理和缓存策略？如何动态控制缓存？',
    category: 'vue3-core',
    difficulty: 'medium',
    tags: ['keep-alive', '缓存策略', '组件实例管理', 'LRU'],
    description: '考察对 Vue 组件缓存机制的理解，以及多标签页场景的实践。',
    inspectPoints: ['include/exclude/max 属性', 'LRU 缓存淘汰策略', 'activated/deactivated 钩子', '缓存 key 的生成机制', '多标签页缓存管理'],
    answer: `keep-alive 使用 LRU（最近最少使用）算法管理缓存。当组件切换时，非活跃组件不会被销毁，而是调用 deactivated 钩子并缓存其 VNode 和 DOM。max 属性限制缓存数量，超出时淘汰最久未使用的实例。实际项目中常配合 Vue Router 的 meta.keepAlive 实现多标签页缓存，通过 include/exclude 动态控制。注意：缓存组件会占用内存，需要合理设置 max 值。`,
    codeExamples: [
      {
        language: '动态缓存控制',
        code: `// 多标签页缓存方案
<template>
  <router-view v-slot="{ Component, route }">
    <keep-alive :include="cachedViews">
      <component :is="Component" :key="route.fullPath" />
    </keep-alive>
  </router-view>
</template>

<script setup>
const cachedViews = ref<string[]>([])

// 标签页关闭时移除缓存
function closeTab(viewName: string) {
  const idx = cachedViews.value.indexOf(viewName)
  if (idx > -1) cachedViews.value.splice(idx, 1)
}

// 在路由 meta 中标记需要缓存的页面
// { path: '/list', meta: { keepAlive: true, name: 'OrderList' } }
router.afterEach((to) => {
  if (to.meta?.keepAlive && !cachedViews.value.includes(to.name as string)) {
    cachedViews.value.push(to.name as string)
  }
})
</script>`,
      },
    ],
    followUps: [
      { question: 'keep-alive 缓存过多会有什么问题？如何排查？', hint: '内存泄漏、componentInstance 未释放、Chrome Memory Profiler' },
    ],
  },

  {
    id: 'vue-08',
    title: 'Vue3 的 Diff 算法相比 Vue2 做了哪些优化？',
    category: 'vue3-core',
    difficulty: 'hard',
    tags: ['Diff 算法', '虚拟 DOM', '最长递增子序列', '静态标记'],
    description: '考察对 Vue3 编译优化和运行时优化底层原理的理解，高级问题。',
    inspectPoints: ['静态提升（HoistStatic）', 'PatchFlag 动态标记', 'Block Tree 靶向更新', '最长递增子序列算法', '编译时优化 vs 运行时优化'],
    answer: `Vue3 Diff 核心优化：1) 静态提升——将不会变化的静态节点提升到 render 函数外，避免重复创建 VNode；2) PatchFlag——编译阶段标记动态绑定的类型（class/style/text/props），运行时只比对这些标记位，跳过静态内容；3) Block Tree——将动态节点收集到 dynamicChildren 中，Diff 时只遍历动态节点；4) 最长递增子序列——在移动节点时，找到不需要移动的最长子序列，减少 DOM 移动操作。这些优化使 Vue3 的更新性能比 Vue2 提升 1.3~2 倍。`,
    codeExamples: [
      {
        language: '最长递增子序列',
        code: `// Vue3 使用最长递增子序列优化节点移动
function getSequence(arr: number[]): number[] {
  const p = arr.slice()
  const result = [0]
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[result[result.length - 1]]) {
      p[i] = result[result.length - 1]
      result.push(i)
    } else {
      let l = 0, r = result.length - 1
      while (l < r) {
        const mid = (l + r) >> 1
        if (arr[result[mid]] < arr[i]) l = mid + 1
        else r = mid
      }
      if (arr[i] < arr[result[l]]) {
        if (l > 0) p[i] = result[l - 1]
        result[l] = i
      }
    }
  }
  // 回溯构建最长递增子序列
  let len = result.length
  let last = result[len - 1]
  while (len-- > 0) {
    result[len] = last
    last = p[last]
  }
  return result
}`,
      },
    ],
    followUps: [
      { question: '什么场景下最长递增子序列的优化效果最明显？', hint: '列表排序变更、大量数据移动' },
    ],
  },

  {
    id: 'vue-09',
    title: '如何在 Vue3 中设计一个可复用的组件体系？谈谈你的 Page 组件设计思路',
    category: 'vue3-core',
    difficulty: 'medium',
    tags: ['组件设计', 'Page 组件', '配置驱动', '二次封装'],
    description: '考察候选人的组件抽象能力和工程化思维，结合简历中的 Page 组件体系。',
    inspectPoints: ['配置驱动的设计理念', 'Form + Table + Pagination 一体化', '插槽（slot）的灵活扩展', 'Props 的类型安全设计', '组件文档与规范'],
    answer: `Page 组件的核心设计思想是「配置驱动 + 插槽扩展」。将 Form（搜索区）、Table（数据区）、Pagination（分页区）封装为统一结构，通过 pageCode 或配置对象驱动界面生成。80% 的标准 CRUD 页面无需手写模板，20% 的复杂场景通过具名插槽和 render 函数扩展。关键设计点：1) 表单配置（FormField[]）描述字段类型和校验规则；2) 列配置（TableColumn[]）描述列属性和渲染方式；3) 统一的分页参数和事件回调；4) 合理的默认值和可覆盖性。`,
    codeExamples: [
      {
        language: 'Page 组件配置驱动',
        code: `// 使用 Page 组件 — 零模板代码创建 CRUD 页面
<template>
  <AppPage
    title="订单管理"
    :form-config="orderFormConfig"
    :table-columns="orderColumns"
    :table-data="orderData"
    :table-loading="loading"
    :table-total="total"
    show-search
    show-create
    @search="handleSearch"
    @create="handleCreate"
    @page-change="handlePageChange"
  >
    <template #table-toolbar>
      <el-button @click="exportData">导出 Excel</el-button>
    </template>
  </AppPage>
</template>

<script setup lang="ts">
import type { FormConfig, TableColumn } from '@/types'

const orderFormConfig: FormConfig = {
  labelWidth: '80px',
  cols: 4,
  fields: [
    { prop: 'orderNo', label: '订单号', type: 'input' },
    { prop: 'supplier', label: '供应商', type: 'select', options: supplierOptions },
    { prop: 'status', label: '状态', type: 'select', options: statusOptions },
    { prop: 'dateRange', label: '日期', type: 'date' },
  ]
}

const orderColumns: TableColumn[] = [
  { prop: 'orderNo', label: '订单号', width: 160, sortable: true },
  { prop: 'supplierName', label: '供应商', minWidth: 120 },
  { prop: 'status', label: '状态', width: 100, render: (row) => \`<el-tag>\${row.status}</el-tag>\` },
  { prop: 'amount', label: '金额', width: 120, sortable: true },
  { prop: 'createTime', label: '创建时间', width: 160, sortable: true },
]
</script>`,
      },
    ],
    followUps: [
      { question: '如果某个页面需要自定义表格列的操作按钮，如何设计？', hint: '具名插槽、render 函数、动态插槽' },
      { question: 'Page 组件如何支持不同的布局（如左侧树+右侧表格）？', hint: '插槽扩展、布局参数化' },
    ],
  },

  {
    id: 'vue-10',
    title: 'Vue 组件间通信方式有哪些？分别适用于什么场景？',
    category: 'vue3-core',
    difficulty: 'easy',
    tags: ['组件通信', 'props/emit', 'provide/inject', '事件总线', 'Pinia'],
    description: '考察对 Vue 组件通信机制的系统性理解，这是基础但重要的问题。',
    inspectPoints: [
      'props/emit 父子通信',
      'provide/inject 跨层级通信',
      'Pinia 全局状态共享',
      'v-model 双向绑定',
      'defineExpose 父子实例访问',
      'mitt 事件总线',
    ],
    answer: `Vue3 组件通信方案总结：1) props + emit——父子组件单向数据流，最常用；2) provide/inject——祖先向后代跨层级注入，适合主题、配置等全局上下文；3) Pinia/Vuex——全局状态共享，适合用户信息、权限等跨组件数据；4) v-model——父子双向绑定，Vue3 支持多个 v-model；5) defineExpose——父组件通过 ref 访问子组件暴露的方法/属性；6) mitt 事件总线——任意组件间通信，适合通知类场景（Vue3 移除了 $on/$off）。选择原则：距离近用 props/emit，距离远用 provide/inject，全局用 Pinia，临时通知用 mitt。`,
    followUps: [
      { question: 'provide/inject 的响应式如何保持？', hint: '提供 ref/reactive 或使用 computed' },
    ],
  },

  // ==================== 二、前端工程化（8 题） ====================

  {
    id: 'eng-01',
    title: 'Vite 为什么比 Webpack 快？ESM 原生模块化带来了什么变化？',
    category: 'engineering',
    difficulty: 'medium',
    tags: ['Vite', 'Webpack', 'ESM', 'HMR', 'esbuild'],
    description: '考察对新一代构建工具原理的理解，以及从 Webpack 迁移到 Vite 的实践经验。',
    inspectPoints: ['开发模式下的 unbundled 策略', 'esbuild 的预构建速度', 'HMR 机制差异（ESM 精确更新 vs 模块图重建）', '生产模式下的 Rollup 打包', '为何开发不用打包'],
    answer: `Vite 快的核心原因：1) 开发模式使用原生 ESM，浏览器直接按需加载模块，无需打包；2) 预构建使用 Go 编写的 esbuild，速度比 Webpack 的 JS 实现快 10-100 倍；3) HMR 基于 ESM，只精准更新变更模块，无需重建整个模块图；4) 冷启动时只转换当前页面需要的模块。Webpack 无论开发还是生产都需要完整打包，每次修改都要重新构建整个依赖图，大型项目 HMR 可能需要数秒。但 Vite 生产模式仍使用 Rollup 打包，因为原生 ESM 在生产环境会导致过多的网络请求。`,
    codeExamples: [
      {
        language: 'Vite 配置示例',
        code: `// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'element-plus': ['element-plus'],
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
        }
      }
    },
    chunkSizeWarningLimit: 500,
  },
  // 开发服务器配置
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true }
    }
  }
})`,
      },
    ],
    followUps: [
      { question: 'Vite 的预构建做了什么？为什么需要预构建？', hint: 'CJS 转 ESM、合并模块减少请求' },
      { question: '什么场景下不适合用 Vite？', hint: '大量 CJS 依赖、IE 兼容需求、Webpack 特有 loader 依赖' },
    ],
  },

  {
    id: 'eng-02',
    title: 'Tree Shaking 的原理是什么？为什么有时候不起作用？',
    category: 'engineering',
    difficulty: 'medium',
    tags: ['Tree Shaking', 'ESM', '副作用', 'sideEffects'],
    description: '考察对构建优化的理解深度，以及实际排查 Tree Shaking 失效的经验。',
    inspectPoints: ['ESM 静态分析 vs CJS 动态导入', 'sideEffects 配置', 'usedExports 优化', '函数副作用对 Tree Shaking 的影响', '如何验证 Tree Shaking 是否生效'],
    answer: `Tree Shaking 依赖 ESM 的静态结构（import/export 在编译时确定），打包工具可以分析哪些导出被使用，移除未使用的代码。失效的常见原因：1) 使用 CJS 模块（require/exports），无法静态分析；2) 代码有副作用（如 polyfill、全局 CSS import），被标记为 sideEffects 不可移除；3) 使用了 import *，无法精确分析；4) 第三方库的 package.json 未声明 sideEffects: false。排查方法：使用 webpack-bundle-analyzer 或 rollup-plugin-visualizer 分析打包产物。`,
    codeExamples: [
      {
        language: 'Tree Shaking 示例',
        code: `// utils.ts — ESM 导出，支持 Tree Shaking
export function add(a: number, b: number) { return a + b }
export function subtract(a: number, b: number) { return a - b }

// main.ts — 只用了 add，subtract 会被 Tree Shaking
import { add } from './utils'
console.log(add(1, 2))

// package.json — 声明无副作用
{ "sideEffects": false }
// 或标记特定文件有副作用
{ "sideEffects": ["*.css", "*.scss"] }

// ❌ 以下写法会导致 Tree Shaking 失效
import * as utils from './utils'  // 导入整个模块
export default { add, subtract }  // 默认导出对象，无法分析
require('./utils')                // CJS 语法，无法静态分析`,
      },
    ],
    followUps: [
      { question: '如何排查一个第三方库是否支持 Tree Shaking？', hint: '检查 package.json sideEffects、ESM 入口、bundle 分析' },
    ],
  },

  {
    id: 'eng-03',
    title: 'Code Splitting 的策略有哪些？如何设计合理的分包方案？',
    category: 'engineering',
    difficulty: 'medium',
    tags: ['Code Splitting', '路由懒加载', '动态导入', '分包策略'],
    description: '考察对大型 SPA 应用的代码分割实践经验。',
    inspectPoints: ['路由级别的懒加载', '组件级别的动态导入', '第三方库分包（vendor splitting）', '公共依赖提取', '预加载策略'],
    answer: `Code Splitting 核心策略：1) 路由懒加载——每个页面独立 chunk，首屏只加载当前路由；2) Vendor Splitting——node_modules 按使用频率分组（如框架核心、UI 库、工具库）；3) 公共模块提取——splitChunks 将多次引用的模块提取为公共 chunk；4) 异步组件——非首屏组件使用 defineAsyncComponent 动态导入；5) 预加载——对用户可能访问的页面使用 prefetch/preload。实际项目中，我们的方案将构建产物从 8.6MB 优化到 2.8MB。`,
    codeExamples: [
      {
        language: 'Vite 分包配置',
        code: `// vite.config.ts — 分包策略
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        // 框架核心（很少变化，利于浏览器缓存）
        'vue-vendor': ['vue', 'vue-router', 'pinia'],
        // UI 组件库（体积大，独立加载）
        'element-plus': ['element-plus'],
        // 图表库（仅特定页面使用）
        'echarts': ['echarts'],
        // 工具库
        'utils': ['lodash-es', 'dayjs'],
      }
    }
  }
}

// 路由懒加载
const routes = [
  { path: '/dashboard', component: () => import('@/views/Dashboard.vue') },
  { path: '/orders', component: () => import('@/views/Orders.vue') },
]

// 条件加载（只有特定场景才加载）
const loadMap = async () => {
  const AMap = await import('@amap/amap-jsapi-loader')
  return AMap
}`,
      },
    ],
    followUps: [
      { question: 'prefetch 和 preload 的区别？什么时候用？', hint: 'preload 当前页面必须、prefetch 未来可能访问' },
    ],
  },

  {
    id: 'eng-04',
    title: '如何实现按需引入？以 Element Plus 为例说明原理',
    category: 'engineering',
    difficulty: 'easy',
    tags: ['按需引入', 'Element Plus', 'unplugin', '自动导入'],
    description: '考察对 UI 库按需引入机制的理解，以及打包体积优化的实践。',
    inspectPoints: ['unplugin-vue-components 原理', 'unplugin-auto-import 原理', '手动按需引入 vs 自动按需引入', '样式按需引入', '对 Tree Shaking 的影响'],
    answer: `Element Plus 按需引入的两种方式：1) 手动按需——只导入需要的组件和样式，如 import { ElButton } from 'element-plus' + import 'element-plus/es/components/button/style/css'；2) 自动按需——使用 unplugin-vue-components 在编译时分析模板中使用的组件，自动生成导入语句，同时 unplugin-auto-import 自动导入 Composition API 等。底层原理是 unplugin 在 Vite/Webpack 构建阶段拦截模块解析，根据模板分析结果注入对应的 import 语句。`,
    followUps: [
      { question: '自动按需引入有什么潜在问题？', hint: '动态组件名、自定义组件名冲突、构建速度影响' },
    ],
  },

  {
    id: 'eng-05',
    title: 'CDN 外部化的原理和最佳实践？如何保证 CDN 资源的可靠性？',
    category: 'engineering',
    difficulty: 'medium',
    tags: ['CDN', 'externals', '资源加载', '回退方案'],
    description: '考察对资源加载优化和容灾方案的设计能力。',
    inspectPoints: ['externals 配置', 'CDN 资源选择策略', '加载失败的回退方案', 'CDN 缓存策略', '版本锁定'],
    answer: `CDN 外部化将 Vue、Element Plus 等大型库通过 CDN 加载，而不是打包到应用中。配置：Vite 使用 vite-plugin-cdn 或手动配置 rollupOptions.external + 在 HTML 中注入 script 标签。回退方案：使用 document.write 或动态创建 script 标签，CDN 失败时加载本地备份。关键实践：1) 锁定版本号避免 CDN 更新导致不兼容；2) 使用多个 CDN 源做容灾；3) 使用 SRI（Subresource Integrity）校验资源完整性；4) 评估是否真的需要——HTTP/2 多路复用下，CDN 的优势不如以前明显。`,
    followUps: [
      { question: 'HTTP/2 时代，CDN 外部化还有必要吗？', hint: '多路复用减少请求开销、但缓存和并行下载仍有优势' },
    ],
  },

  {
    id: 'eng-06',
    title: 'Gzip 和 Brotli 压缩的原理与区别？在项目中如何配置？',
    category: 'engineering',
    difficulty: 'easy',
    tags: ['Gzip', 'Brotli', '压缩算法', 'Nginx'],
    description: '考察对 HTTP 压缩和 Nginx 部署的实践经验。',
    inspectPoints: ['Gzip 压缩级别和策略', 'Brotli 相比 Gzip 的优势', 'Nginx 配置示例', '压缩的适用范围', '对构建产物大小的影响'],
    answer: `Gzip 使用 LZ77 + Huffman 编码，压缩率一般在 60-70%；Brotli 使用 LZ77 + Huffman + 二阶上下文建模，压缩率比 Gzip 高 15-25%，但压缩时间更长。实际项目中，静态资源构建时预压缩（vite-plugin-compression），Nginx 配置 gzip_static 和 brotli_static 直接返回 .gz/.br 文件，避免实时压缩开销。对于文本资源（HTML/CSS/JS/SVG/JSON），压缩效果显著；图片/视频等已压缩资源无需再压缩。`,
    codeExamples: [
      {
        language: 'Nginx Gzip 配置',
        code: `# Nginx Gzip 配置
gzip on;
gzip_min_length 1k;
gzip_comp_level 6;
gzip_types text/plain text/css application/json application/javascript text/xml image/svg+xml;
gzip_vary on;
gzip_static on;  # 优先使用预压缩的 .gz 文件

# Brotli（需要 ngx_brotli 模块）
brotli on;
brotli_comp_level 6;
brotli_types text/plain text/css application/json application/javascript;
brotli_static on;`,
      },
    ],
    followUps: [
      { question: '压缩级别越高越好吗？如何平衡压缩率和 CPU 开销？', hint: 'level 6 是性价比最优选择' },
    ],
  },

  {
    id: 'eng-07',
    title: 'CI/CD 流水线中前端项目的构建和部署流程是怎样的？',
    category: 'engineering',
    difficulty: 'medium',
    tags: ['CI/CD', 'Jenkins', 'GitLab CI', '多环境部署', '自动化'],
    description: '考察对前端工程化全链路（开发→构建→测试→部署）的理解。',
    inspectPoints: ['CI/CD 流程设计', '多环境配置管理', '构建缓存优化', '部署策略（蓝绿/滚动）', '回滚机制'],
    answer: `前端 CI/CD 流程：1) 代码推送触发 CI；2) 安装依赖 + 代码检查（ESLint/Prettier）+ 单元测试；3) 构建（npm run build），使用环境变量区分不同环境；4) 产物上传到 CDN/静态服务器；5) 通知相关人员。多环境策略：开发环境自动部署（develop 分支）、测试环境手动触发（test 分支）、生产环境审批后部署（main 分支）。构建优化：CI 缓存 node_modules 和 .vite 目录，避免每次全量安装。`,
    codeExamples: [
      {
        language: 'GitLab CI 配置',
        code: `# .gitlab-ci.yml
stages:
  - install
  - lint
  - build
  - deploy

cache:
  paths:
    - node_modules/
    - .vite/

install:
  stage: install
  script: npm ci

lint:
  stage: lint
  script: npm run lint

build:dev:
  stage: build
  script: npm run build:dev
  artifacts:
    paths: [dist/]
  only: [develop]

build:prod:
  stage: build
  script: npm run build:prod
  artifacts:
    paths: [dist/]
  only: [main]

deploy:dev:
  stage: deploy
  script: scp -r dist/* user@dev-server:/var/www/app/
  only: [develop]

deploy:prod:
  stage: deploy
  script: scp -r dist/* user@prod-server:/var/www/app/
  only: [main]
  when: manual  # 手动触发`,
      },
    ],
    followUps: [
      { question: '如何实现前端项目的灰度发布？', hint: 'Nginx 分流、Cookie 用户标识、Feature Flag' },
    ],
  },

  {
    id: 'eng-08',
    title: '如何设计一个前端项目的环境配置方案？（开发/测试/生产）',
    category: 'engineering',
    difficulty: 'easy',
    tags: ['环境配置', '.env', 'Vite 环境变量', '多环境'],
    description: '考察对多环境配置管理的实践经验。',
    inspectPoints: ['.env 文件层级', 'VITE_ 前缀', 'import.meta.env', '敏感信息管理', '构建时注入 vs 运行时获取'],
    answer: `Vite 环境配置方案：1) .env（通用）、.env.development（开发）、.env.production（生产）三个文件；2) 变量名必须以 VITE_ 开头才能在客户端访问；3) 通过 import.meta.env.VITE_XXX 使用；4) 敏感信息（如密钥）不应放在 .env 客户端变量中，应通过 API 获取；5) 运行时配置（如从后端获取系统参数）使用 JSON 配置文件或 API 动态加载。`,
    followUps: [
      { question: '如果需要在运行时动态切换 API 地址，如何实现？', hint: 'public/config.json 动态加载、window.__APP_CONFIG__' },
    ],
  },

  // ==================== 三、TypeScript（10 题） ====================

  {
    id: 'ts-01',
    title: 'TypeScript 的 type 和 interface 有什么区别？如何选择？',
    category: 'typescript',
    difficulty: 'easy',
    tags: ['type', 'interface', '类型系统', '区别'],
    description: '基础但高频的面试题，考察对 TS 类型系统的理解。',
    inspectPoints: ['interface 可声明合并', 'type 支持联合类型/交叉类型', 'interface 继承（extends）', 'type 映射类型（Mapped Types）', '实际选择的经验法则'],
    answer: `核心区别：1) interface 允许声明合并（多次定义自动合并），type 不允许；2) type 支持联合类型（|）和交叉类型（&），interface 不支持直接联合；3) type 可以使用映射类型、条件类型等高级特性；4) interface 继承使用 extends，type 使用 &；5) 性能上 interface 略优于 type（编译缓存更好）。选择法则：定义对象形状优先 interface，需要联合类型/映射类型/工具类型用 type，对外 API 用 interface 方便扩展。`,
    codeExamples: [
      {
        language: 'type vs interface',
        code: `// ✅ interface 适合：对象形状、可扩展的 API
interface User {
  name: string
  age: number
}
// 声明合并
interface User {
  email: string
}

// ✅ type 适合：联合类型、映射类型、工具类型
type Status = 'pending' | 'success' | 'failed'
type Nullable<T> = { [K in keyof T]: T[K] | null }
type Point = { x: number } & { y: number }

// ❌ type 不能声明合并
type User = { name: string }
type User = { age: number } // 报错！

// ❌ interface 不能直接表示联合类型
// interface Status = 'pending' | 'success'  // 报错！`,
      },
    ],
    followUps: [
      { question: 'interface 的声明合并在什么场景下有用？', hint: '第三方库类型扩展、全局类型补充' },
    ],
  },

  {
    id: 'ts-02',
    title: 'TypeScript 泛型工具类型：Partial、Required、Pick、Omit、Record、Exclude 的实现原理',
    category: 'typescript',
    difficulty: 'medium',
    tags: ['泛型', '工具类型', '映射类型', '条件类型'],
    description: '考察对 TS 内置工具类型的理解，以及是否能够自定义工具类型。',
    inspectPoints: ['Partial 的实现（映射类型 + ?）', 'Pick 的实现（keyof + in）', 'Exclude 的实现（条件类型 + never）', 'Record 的使用场景', '自定义工具类型的能力'],
    answer: `这些工具类型是 TS 类型系统的核心，面试官常让候选人手写实现：Partial<T> = { [P in keyof T]?: T[P] } 将所有属性变为可选；Required<T> = { [P in keyof T]-?: T[P] } 去除可选；Pick<T, K> = { [P in K]: T[P] } 从 T 中选取 K 指定的属性；Omit<T, K> = Pick<T, Exclude<keyof T, K>> 排除属性；Record<K, V> = { [P in K]: V } 构造键值对类型；Exclude<T, U> = T extends U ? never : T 从联合类型中排除。`,
    codeExamples: [
      {
        language: '工具类型实现',
        code: `// 手写常用工具类型
type MyPartial<T> = { [P in keyof T]?: T[P] }
type MyRequired<T> = { [P in keyof T]-?: T[P] }
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }
type MyOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>
type MyRecord<K extends keyof any, V> = { [P in K]: V }
type MyExclude<T, U> = T extends U ? never : T
type MyExtract<T, U> = T extends U ? T : never
type MyNonNullable<T> = T extends null | undefined ? never : T
type MyReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : never

// 实际使用：API 接口类型自动推导
interface OrderDto {
  orderNo: string
  amount: number
  status: string
  createTime: string
}

// 创建订单时只需要 orderNo 和 amount
type CreateOrderParams = MyPick<OrderDto, 'orderNo' | 'amount'>

// 更新订单时所有字段可选
type UpdateOrderParams = MyPartial<OrderDto>

// 列表查询条件
type OrderQuery = MyPartial<MyPick<OrderDto, 'status' | 'createTime'>> & { page: number; pageSize: number }`,
      },
    ],
    followUps: [
      { question: '如何实现一个 DeepPartial（递归 Partial）？', hint: '递归条件类型 + 映射类型' },
      { question: 'infer 关键字的作用是什么？', hint: '在条件类型中推断类型变量' },
    ],
  },

  {
    id: 'ts-03',
    title: 'TypeScript 的协变与逆变是什么？在函数参数和返回值中如何体现？',
    category: 'typescript',
    difficulty: 'hard',
    tags: ['协变', '逆变', '类型兼容', '函数类型'],
    description: '高级 TS 问题，考察对类型系统底层兼容规则的理解。',
    inspectPoints: ['协变（返回值）', '逆变（参数）', '双向协变（方法参数）', 'strictFunctionTypes 选项', '实际开发中的影响'],
    answer: `协变（Covariance）：子类型可以赋值给父类型，如返回值类型——() => Dog 可以赋值给 () => Animal。逆变（Contravariance）：父类型可以赋值给子类型，如参数类型——(arg: Animal) => void 可以赋值给 (arg: Dog) => void。TS 默认开启 strictFunctionTypes 后，函数参数严格逆变；方法参数（如接口中的方法）是双向协变（更宽松）。理解协变逆变有助于理解 TS 的类型兼容性和函数赋值规则。`,
    followUps: [
      { question: 'strictFunctionTypes 开启后什么代码会报错？', hint: '回调函数参数类型不匹配' },
    ],
  },

  {
    id: 'ts-04',
    title: '如何设计一个类型安全的 API 请求层？包含请求参数和响应类型的自动推导',
    category: 'typescript',
    difficulty: 'medium',
    tags: ['API 设计', '泛型', '类型推导', '请求层'],
    description: '考察工程化实践中 TypeScript 的应用能力，这是简历中"API 接口类型自动推导"的具体体现。',
    inspectPoints: ['泛型函数的类型推导', '请求参数类型约束', '响应类型映射', '错误类型处理', '统一错误码映射'],
    answer: `设计类型安全的 API 层：1) 定义通用响应结构 ApiResponse<T>；2) 每个 API 函数使用泛型声明返回类型，如 getOrderList(params: OrderQuery): Promise<ApiResponse<PageResult<Order>>>；3) 通过泛型约束确保请求参数的类型安全；4) 错误处理层统一捕获并映射错误码。这样调用方可以自动获得完整的类型提示和校验。`,
    codeExamples: [
      {
        language: '类型安全 API 层',
        code: `// types/api.ts
interface ApiResponse<T> {
  code: number
  data: T
  message: string
}

interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// api/order.ts
import { httpClient } from '@/utils/request'

export function getOrderList(params: OrderQuery) {
  return httpClient.post<ApiResponse<PageResult<Order>>>('/api/orders/list', params)
}

// 使用方自动获得类型推导
const { data } = await getOrderList({ page: 1, pageSize: 20 })
//    ^? ApiResponse<PageResult<Order>>
// data.data.list 自动推导为 Order[]`,
      },
    ],
    followUps: [
      { question: '如果后端返回的字段名是 snake_case，前端如何转为 camelCase？', hint: '拦截器统一转换、类型映射工具' },
    ],
  },

  {
    id: 'ts-05',
    title: 'TypeScript 的枚举（enum）有什么问题？为什么有些团队推荐用联合类型代替？',
    category: 'typescript',
    difficulty: 'easy',
    tags: ['enum', 'const enum', '联合类型', '最佳实践'],
    description: '考察对 TS 不同特性的取舍和工程实践判断。',
    inspectPoints: ['enum 编译后的 JS 代码', 'const enum 的局限', '联合类型的优势', 'Tree Shaking 影响', '实际选型建议'],
    answer: `enum 的问题：1) 编译后产生额外的 JS 代码（IIFE 对象），增加打包体积；2) 不支持 Tree Shaking；3) const enum 虽然不产生运行时代码，但需要开启 isolatedModules 时可能有问题，且跨项目引用时不可用；4) 字符串 enum 的值不能直接和字符串字面量互相赋值。联合类型（type Status = 'a' | 'b'）没有这些问题，完全在类型层面工作，不产生运行时代码。推荐：简单的状态枚举用联合类型，需要反向映射（值→键）或用数字枚举做位运算时用 enum。`,
    followUps: [
      { question: 'const enum 在什么场景下会失效？', hint: 'isolatedModules、babel 编译、跨项目引用' },
    ],
  },

  {
    id: 'ts-06',
    title: '如何实现一个类型安全的 EventEmitter？',
    category: 'typescript',
    difficulty: 'medium',
    tags: ['泛型', 'EventEmitter', '类型安全', '映射类型'],
    description: '考察用 TS 高级类型设计可复用工具的能力。',
    inspectPoints: ['事件名到参数类型的映射', '泛型约束', '类型推导', '实际应用场景'],
    answer: `使用映射类型将事件名映射到对应的回调参数类型，通过泛型约束确保 emit 和 on 的类型一致性。关键设计：Events 接口定义了事件名到参数类型的映射，on 的回调参数类型和 emit 的参数类型由同一个 Events 泛型约束，保证类型安全。`,
    codeExamples: [
      {
        language: '类型安全 EventEmitter',
        code: `// 类型安全的 EventEmitter
class TypedEmitter<Events extends Record<string, any[]>> {
  private handlers = new Map<keyof Events, Set<(...args: any[]) => void>>()

  on<E extends keyof Events>(event: E, handler: (...args: Events[E]) => void) {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set())
    this.handlers.get(event)!.add(handler)
  }

  off<E extends keyof Events>(event: E, handler: (...args: Events[E]) => void) {
    this.handlers.get(event)?.delete(handler)
  }

  emit<E extends keyof Events>(event: E, ...args: Events[E]) {
    this.handlers.get(event)?.forEach(h => h(...args))
  }
}

// 使用
interface AppEvents {
  userLogin: [userId: string, name: string]
  orderCreated: [orderId: string, amount: number]
  error: [message: string]
}

const emitter = new TypedEmitter<AppEvents>()
emitter.on('userLogin', (userId, name) => {
  // userId: string, name: string — 自动推导
})`,
      },
    ],
    followUps: [
      { question: '如何实现 once 方法（只监听一次）？', hint: '在 handler 执行后自动 off' },
    ],
  },

  {
    id: 'ts-07',
    title: 'TypeScript 的 satisfies 关键字解决什么问题？',
    category: 'typescript',
    difficulty: 'easy',
    tags: ['satisfies', '类型推断', 'TS 4.9'],
    description: '考察对 TS 新特性的了解程度。',
    inspectPoints: ['satisfies 与类型注解的区别', '保留字面量类型', '实际应用场景', '与 as 的区别'],
    answer: `satisfies（TS 4.9+）在保持类型检查的同时，不改变变量的推断类型。与类型注解（: type）不同，satisfies 不会丢失字面量类型信息。这对于既需要类型校验又需要保留精确类型推断的场景非常有用，比如配置对象、路由映射、颜色映射等。`,
    codeExamples: [
      {
        language: 'satisfies 示例',
        code: `// ❌ 类型注解 — 丢失字面量类型
const colors: Record<string, { r: number; g: number; b: number }> = {
  red: { r: 255, g: 0, b: 0 },
  blue: { r: 0, g: 0, b: 255 },
}
colors.red; // 类型：{ r: number; g: number; b: number }
// colors.green; // 不报错！undefined

// ✅ satisfies — 保留字面量类型 + 类型检查
const colors2 = {
  red: { r: 255, g: 0, b: 0 },
  blue: { r: 0, g: 0, b: 255 },
} satisfies Record<string, { r: number; g: number; b: number }>
// colors2.green; // 报错！Property 'green' does not exist`,
      },
    ],
    followUps: [
      { question: 'satisfies 和 as const 有什么区别？', hint: 'satisfies 校验类型，as const 将值变为只读字面量' },
    ],
  },

  {
    id: 'ts-08',
    title: '如何从服务端 JSON 响应中自动生成 TypeScript 类型？',
    category: 'typescript',
    difficulty: 'medium',
    tags: ['类型生成', 'JSON Schema', '自动化', '工程化'],
    description: '考察工程化思维和效率提升意识。',
    inspectPoints: ['json-schema-to-typescript', 'Swagger/OpenAPI 类型生成', '手动类型 vs 自动生成', '类型维护策略', '实际项目经验'],
    answer: `方案：1) 如果后端有 Swagger/OpenAPI 文档，使用 openapi-typescript 或 @hey-api/openapi-ts 自动生成类型；2) 如果后端返回 JSON 示例，使用 quicktype 等工具转换；3) 手动维护类型时，保持与后端接口文档同步，在 CI 中加入类型校验。实际项目中，自动生成的类型能减少 80% 的手写接口类型，但复杂嵌套类型仍需人工调整。`,
    followUps: [
      { question: '自动生成的类型和手动维护的类型如何共存？', hint: '继承/扩展自动生成的基础类型' },
    ],
  },

  {
    id: 'ts-09',
    title: 'TypeScript 中的 never 类型有什么用途？',
    category: 'typescript',
    difficulty: 'medium',
    tags: ['never', '穷尽检查', '类型系统', '底层类型'],
    description: '考察对 TS 底层类型和类型编程的理解。',
    inspectPoints: ['never 作为底层类型', 'switch 穷尽检查', '条件类型中过滤分支', '联合类型中移除成员', '实际应用'],
    answer: `never 表示永远不会发生的类型，是 TS 的底层类型（bottom type），可以赋值给任何类型。主要用途：1) 穷尽检查——在 switch/default 中使用 never 确保所有分支已处理；2) 过滤联合类型——条件类型中 extends ? never : T 移除不需要的成员；3) 函数永不返回——如抛出异常或无限循环的函数。`,
    codeExamples: [
      {
        language: 'never 的用途',
        code: `// 1. switch 穷尽检查
type Status = 'pending' | 'success' | 'failed'
function handleStatus(s: Status) {
  switch (s) {
    case 'pending': return '处理中'
    case 'success': return '成功'
    case 'failed': return '失败'
    default: {
      const _exhaustive: never = s  // 如果新增了 Status 成员，这里会编译报错
      return _exhaustive
    }
  }
}

// 2. 过滤联合类型
type NonNullable<T> = T extends null | undefined ? never : T

// 3. 永远不会返回的函数
function throwError(msg: string): never {
  throw new Error(msg)
}`,
      },
    ],
    followUps: [
      { question: 'never 和 void 的区别？', hint: 'void 返回 undefined，never 根本不返回' },
    ],
  },

  {
    id: 'ts-10',
    title: '如何在 Vue3 项目中用好 TypeScript？谈谈你的类型设计经验',
    category: 'typescript',
    difficulty: 'medium',
    tags: ['Vue3', 'TypeScript', '类型设计', '最佳实践'],
    description: '综合考察 TS 在 Vue3 项目中的实践能力。',
    inspectPoints: ['Props/Emits 类型定义', 'ref/reactive 类型推导', 'provide/inject 类型安全', '组件泛型', 'API 类型集成'],
    answer: `Vue3 + TS 最佳实践：1) Props 使用 defineProps<T>() 泛型语法，获得完整类型推导；2) Emits 使用 defineEmits<{...}>() 精确类型；3) 模板引用的类型标注 ref<HTMLElement | null>(null)；4) provide/inject 使用 InjectionKey<T> 确保类型安全；5) 组件泛型（Vue 3.3+）支持 defineProps<T>() 泛型组件；6) API 层的泛型封装（请求/响应/分页类型）。核心原则：让 TypeScript 尽可能推导，只在推导失败时手动标注。`,
    codeExamples: [
      {
        language: 'Vue3 + TS 最佳实践',
        code: `// Props 类型定义（Vue 3.3+）
interface Props {
  orderNo: string
  amount: number
  status?: 'pending' | 'success'
}

const props = withDefaults(defineProps<Props>(), {
  status: 'pending'
})

// Emits 类型定义
const emit = defineEmits<{
  update: [orderNo: string, data: Partial<Order>]
  delete: [orderNo: string]
}>()

// provide/inject 类型安全
import type { InjectionKey, Ref } from 'vue'
const userKey: InjectionKey<Ref<UserInfo>> = Symbol('user')
provide(userKey, userInfo)

// 模板引用
const tableRef = ref<InstanceType<typeof ElTable> | null>(null)

// 组件泛型
defineProps<{ items: T[]; value: T }>()`,
      },
    ],
    followUps: [
      { question: '如何为第三方组件库补充类型？', hint: '模块声明（declare module）、类型增强' },
    ],
  },

  // ==================== 四、性能优化（8 题） ====================

  {
    id: 'perf-01',
    title: 'Core Web Vitals 三大指标是什么？如何优化 LCP？',
    category: 'performance',
    difficulty: 'medium',
    tags: ['Core Web Vitals', 'LCP', 'FID', 'CLS', '性能指标'],
    description: '考察对 Web 性能指标体系的系统理解。',
    inspectPoints: ['LCP 的定义和阈值', 'FID/INP 的定义', 'CLS 的定义和优化', '各指标的优化策略', '实际监控方案'],
    answer: `Core Web Vitals：1) LCP（最大内容绘制）≤ 2.5s——页面主要内容加载速度；2) INP（交互到下次绘制，替代 FID）≤ 200ms——页面响应速度；3) CLS（累计布局偏移）≤ 0.1——视觉稳定性。LCP 优化：服务端响应时间（CDN/缓存）、资源加载（预加载关键资源、压缩）、渲染阻塞（内联关键 CSS、延迟非关键 JS）、客户端渲染（SSR/SSG 替代纯 CSR）。实际项目中，我们通过虚拟滚动、图片懒加载、Gzip 压缩将 LCP 从 3.8s 优化到 1.1s。`,
    followUps: [
      { question: '如何测量实际用户的 Core Web Vitals？', hint: 'web-vitals 库、RUM（真实用户监控）、Chrome UX Report' },
    ],
  },

  {
    id: 'perf-02',
    title: '虚拟列表的实现原理？如何计算可见区域和偏移量？',
    category: 'performance',
    difficulty: 'medium',
    tags: ['虚拟列表', '长列表优化', 'DOM 优化', '性能'],
    description: '考察对虚拟列表实现原理的理解，这是简历中明确提到的技术亮点。',
    inspectPoints: ['可见区域计算', 'startIndex/endIndex', '偏移量 transform', '缓冲区（overscan）', '动态高度处理'],
    answer: `虚拟列表通过只渲染可视区域的数据来减少 DOM 节点。核心计算：1) startIndex = Math.floor(scrollTop / itemHeight) - overscan；2) visibleCount = containerHeight / itemHeight；3) endIndex = startIndex + visibleCount + overscan * 2；4) 通过 transform: translateY(offsetY) 或 padding-top 定位可见区域。对于不定高列表，需要维护每项的高度缓存，通过预估高度 + 实际渲染后更新来实现。项目中我们将 10,000+ 条表格的 DOM 节点从 10,000 减少到约 30 个，渲染帧率从 15fps 提升到 60fps。`,
    codeExamples: [
      {
        language: '虚拟列表核心实现',
        code: `// 虚拟列表 Hook 核心逻辑
export function useVirtualList<T>(dataSource: Ref<T[]>, options: {
  containerHeight: number
  itemHeight: number
  overscan?: number
}) {
  const { containerHeight, itemHeight, overscan = 5 } = options
  const scrollTop = ref(0)

  const visibleCount = computed(() => Math.ceil(containerHeight / itemHeight))
  const startIndex = computed(() =>
    Math.max(0, Math.floor(scrollTop.value / itemHeight) - overscan)
  )
  const endIndex = computed(() =>
    Math.min(dataSource.value.length, startIndex.value + visibleCount.value + overscan * 2)
  )
  const visibleItems = computed(() =>
    dataSource.value.slice(startIndex.value, endIndex.value)
  )
  const totalHeight = computed(() => dataSource.value.length * itemHeight)
  const offsetY = computed(() => startIndex.value * itemHeight)

  return { visibleItems, totalHeight, offsetY, startIndex, endIndex }
}`,
      },
    ],
    followUps: [
      { question: '如果列表项高度不固定，如何实现虚拟列表？', hint: '维护高度缓存数组、ResizeObserver 监听、预估+修正' },
      { question: '虚拟列表配合搜索/筛选如何实现？', hint: '搜索后重置 scrollTop、调整数据源' },
    ],
  },

  {
    id: 'perf-03',
    title: '如何优化首屏加载速度？从网络层、渲染层、资源层分别说明',
    category: 'performance',
    difficulty: 'medium',
    tags: ['首屏优化', '性能优化', '全链路', '面试核心'],
    description: '考察前端性能优化的全局视野和系统方法论。',
    inspectPoints: ['网络层：CDN/DNS/HTTP2/压缩', '渲染层：SSR/关键渲染路径/骨架屏', '资源层：代码分割/懒加载/预加载', '构建层：Tree Shaking/按需引入/图片优化', '缓存策略'],
    answer: `全链路优化策略：网络层——CDN 加速、DNS 预解析、HTTP/2 多路复用、Gzip/Brotli 压缩、减少请求数量；资源层——路由懒加载、第三方库按需引入、图片 WebP 格式 + 懒加载、关键 CSS 内联、非关键 JS 延迟加载；渲染层——虚拟列表减少 DOM、骨架屏提升感知速度、SSR/SSG 提升首屏速度、避免强制同步布局；构建层——Tree Shaking、Code Splitting、生产环境移除 console。`,
    followUps: [
      { question: '如何衡量优化效果？', hint: 'Lighthouse 评分、Performance API、RUM 数据对比' },
    ],
  },

  {
    id: 'perf-04',
    title: '图片懒加载的实现原理？Intersection Observer 和 scroll 事件方案对比',
    category: 'performance',
    difficulty: 'easy',
    tags: ['懒加载', 'IntersectionObserver', '图片优化', 'LCP'],
    description: '考察对浏览器 API 的理解和实际性能优化经验。',
    inspectPoints: ['IntersectionObserver API', 'scroll 事件 + getBoundingClientRect', 'loading="lazy" 原生属性', '预加载策略（距离阈值）', '与 LCP 的关系'],
    answer: `IntersectionObserver 方案优于 scroll 事件：1) 异步回调，不阻塞主线程；2) 浏览器内部优化，性能更好；3) 自动处理各种可见性场景（如 CSS transform、opacity 等）。实现：当图片进入视口（rootMargin 预加载）时，将 data-src 赋值给 src。现代浏览器还支持原生 loading="lazy" 属性，但兼容性和可控性不如 IntersectionObserver。注意：首屏关键图片（LCP 元素）不应懒加载，应使用 fetchpriority="high" 提升优先级。`,
    codeExamples: [
      {
        language: '图片懒加载',
        code: `// 使用 IntersectionObserver 实现图片懒加载
const imageObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement
        img.src = img.dataset.src || ''
        img.onload = () => img.classList.add('loaded')
        imageObserver.unobserve(img)
      }
    })
  },
  { rootMargin: '100px' }  // 提前 100px 加载
)

// 监听所有懒加载图片
document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img)
})

// 或使用原生 loading="lazy"
<img src="placeholder.jpg" data-src="real.jpg" loading="lazy" alt="..." />`,
      },
    ],
    followUps: [
      { question: 'loading="lazy" 和 IntersectionObserver 如何选择？', hint: '简单场景用原生，复杂控制用 IO' },
    ],
  },

  {
    id: 'perf-05',
    title: '前端内存泄漏的常见场景和排查方法？',
    category: 'performance',
    difficulty: 'medium',
    tags: ['内存泄漏', 'Chrome DevTools', '排查', '垃圾回收'],
    description: '考察对前端内存管理的理解和实际排查能力。',
    inspectPoints: ['全局变量泄漏', '定时器未清理', '事件监听未移除', '闭包引用', 'DOM 引用保留', 'Chrome Memory Profiler 使用'],
    answer: `常见内存泄漏场景：1) 全局变量意外创建（未声明 const/let）；2) setInterval 未清除；3) addEventListener 未移除；4) 闭包中持有大对象引用；5) 分离的 DOM 节点（已从 DOM 树移除但 JS 仍引用）；6) keep-alive 缓存过多组件实例。排查方法：Chrome DevTools → Memory 面板 → 录制 Heap Snapshot → 对比两个快照的 Delta → 按 Shallow Size 排序查找增长对象。或使用 Performance Monitor 观察 JS Heap Size 趋势。`,
    followUps: [
      { question: 'WeakMap 和 WeakSet 如何帮助防止内存泄漏？', hint: '弱引用、自动 GC、DOM 节点关联数据' },
    ],
  },

  {
    id: 'perf-06',
    title: '如何优化大数据量表格的渲染性能？',
    category: 'performance',
    difficulty: 'medium',
    tags: ['表格优化', '虚拟滚动', 'DOM 优化', '分页'],
    description: '考察对表格类组件的性能优化经验，这是简历中明确提到的场景。',
    inspectPoints: ['虚拟滚动方案', '分页 vs 无限滚动', '列渲染优化', '数据缓存策略', '操作响应优化'],
    answer: `大数据量表格优化策略：1) 虚拟滚动——核心方案，只渲染可视区域的行（参考问题 perf-02）；2) 服务端分页——减少一次加载的数据量；3) 列渲染优化——使用 v-memo 缓存复杂的列渲染，避免不必要的重新渲染；4) 表格配置持久化——记住用户的筛选、排序、列配置，减少重复操作；5) 数据缓存——使用 Map 缓存已加载的数据，避免重复请求。实际项目中，我通过虚拟滚动将 5000+ 条表格的 DOM 节点减少 92%，帧率从 15fps 提升到 60fps。`,
    followUps: [
      { question: 'v-memo 的使用场景和原理？', hint: '缓存子树、依赖数组、避免不必要的 VNode 对比' },
    ],
  },

  {
    id: 'perf-07',
    title: 'Web Worker 在前端性能优化中的应用场景？',
    category: 'performance',
    difficulty: 'medium',
    tags: ['Web Worker', '多线程', '计算密集', '不阻塞主线程'],
    description: '考察对浏览器多线程能力的了解和应用经验。',
    inspectPoints: ['计算密集型任务（Excel 导出、数据聚合）', '加密/解密操作', '图像处理', '安全影响（无 DOM 访问）', 'Comlink 库简化通信'],
    answer: `Web Worker 适合将计算密集型任务移到后台线程，避免阻塞主线程导致页面卡顿。典型场景：Excel 大数据导出（10 万+ 行）、数据聚合与统计、图片/视频处理、加密解密。限制：不能访问 DOM、部分浏览器 API 不可用。可使用 Comlink 库简化主线程与 Worker 的通信，将 Worker 方法调用封装为 Promise。`,
    followUps: [
      { question: 'SharedWorker 和 Service Worker 的区别？', hint: 'SharedWorker 多页面共享、Service Worker 离线缓存和网络代理' },
    ],
  },

  {
    id: 'perf-08',
    title: '如何实现前端监控与性能度量体系？',
    category: 'performance',
    difficulty: 'medium',
    tags: ['前端监控', '性能度量', 'Sentry', 'Performance API', '埋点'],
    description: '考察对前端监控体系的全局理解。',
    inspectPoints: ['错误监控（JS 错误/资源错误/Promise 错误）', '性能监控（Core Web Vitals/自定义指标）', '用户行为监控（PV/UV/点击/停留）', 'Sentry 等工具的使用', '自定义埋点方案设计'],
    answer: `前端监控体系：1) 错误监控——window.onerror 捕获 JS 错误、addEventListener('error') 捕获资源加载错误、unhandledrejection 捕获 Promise 错误；2) 性能监控——Performance API 获取导航时间、资源加载时间、web-vitals 库采集 Core Web Vitals；3) 行为监控——自定义埋点 SDK，监听页面路由变化、按钮点击、接口调用耗时；4) 上报策略——使用 sendBeacon 在页面卸载时上报，避免阻塞。实际项目中使用 Sentry 做错误追踪 + 自定义埋点做业务监控。`,
    followUps: [
      { question: '如何避免监控 SDK 影响页面性能？', hint: '异步上报、数据采样、批量上报、Web Worker' },
    ],
  },

  // ==================== 五、组件与架构（8 题） ====================

  {
    id: 'arch-01',
    title: '如何设计一个企业级组件库？从组件分类、文档、测试、发布到版本管理',
    category: 'component-arch',
    difficulty: 'medium',
    tags: ['组件库', '设计系统', '工程化', '版本管理'],
    description: '考察组件库建设的全局视野。',
    inspectPoints: ['组件分类（基础/业务/模板）', 'API 设计原则（一致性）', '按需加载方案', '文档与示例', '版本管理与变更日志'],
    answer: `企业级组件库设计：1) 分层——基础组件（Button/Input/Table）、业务组件（Page/Form/Table 封装）、模板组件（CRUD 页面模板）；2) API 设计——保持一致性（如所有组件支持 v-model、size 属性）；3) 文档——使用 Storybook/VitePress 展示组件用法和示例；4) 测试——单元测试（Vitest）+ 快照测试 + E2E 测试；5) 发布——语义化版本 + CHANGELOG + npm publish；6) 按需加载——支持 unplugin 自动导入或手动按需引入。实际项目中，我们基于 Element Plus 封装了 12+ 业务组件，团队开发效率提升 40%+。`,
    followUps: [
      { question: '如何确保组件库的向后兼容性？', hint: '语义化版本、deprecation 警告、迁移指南' },
    ],
  },

  {
    id: 'arch-02',
    title: '微前端架构（qiankun）的原理？样式隔离和 JS 沙箱如何实现？',
    category: 'component-arch',
    difficulty: 'hard',
    tags: ['微前端', 'qiankun', '样式隔离', 'JS 沙箱', '架构'],
    description: '考察对微前端架构的理解，高级问题。',
    inspectPoints: ['qiankun 基于 single-spa', 'JS 沙箱（Proxy 快照沙箱）', '样式隔离（CSS Scope/Shadow DOM）', '应用间通信', '部署与集成'],
    answer: `qiankun 基于 single-spa，核心能力：1) JS 沙箱——使用 Proxy 代理 window 对象，在子应用激活时激活沙箱（记录 window 快照），卸载时恢复快照，实现多应用间的全局变量隔离；2) 样式隔离——experimentalStyleIsolation 将子应用样式包裹在特定作用域内，或使用 Shadow DOM 严格隔离；3) 生命周期——bootstrap/mount/unmount，子应用需导出这些钩子；4) 通信——通过 props 传递或全局状态（initGlobalState）。`,
    followUps: [
      { question: 'qiankun 的沙箱方案有什么局限性？', hint: '不能完全隔离 DOM 操作、性能开销、历史栈管理' },
    ],
  },

  {
    id: 'arch-03',
    title: '如何设计一个前端权限控制方案？菜单级/按钮级/接口级三级权限',
    category: 'component-arch',
    difficulty: 'medium',
    tags: ['权限控制', 'RBAC', '动态路由', '自定义指令'],
    description: '考察企业级应用的权限设计能力，这是简历中的核心亮点。',
    inspectPoints: ['菜单级权限（动态路由）', '按钮级权限（自定义指令）', '接口级权限（请求拦截）', '角色与权限的关系', '权限数据持久化'],
    answer: `三级权限方案：1) 菜单级——根据用户角色动态添加路由，无权限的路由页面不可见；2) 按钮级——使用 v-permission 自定义指令控制按钮显隐，指令内部检查当前用户角色是否包含所需权限；3) 接口级——后端中间件校验，前端在请求拦截器中处理 403 响应。权限数据在登录后获取并缓存，页面刷新时从 localStorage 恢复。`,
    codeExamples: [
      {
        language: '三级权限控制',
        code: `// 1. 菜单级 — 动态路由
router.beforeEach(async (to, from, next) => {
  const store = useUserStore()
  if (!store.routesLoaded) {
    const routes = filterRoutesByRole(asyncRoutes, store.roles)
    routes.forEach(r => router.addRoute(r))
    store.routesLoaded = true
    next({ ...to, replace: true })
  }
  next()
})

// 2. 按钮级 — 自定义指令
app.directive('permission', {
  mounted(el, binding) {
    const { value } = binding
    const roles = useUserStore().roles
    if (value && !roles.some(r => value.includes(r))) {
      el.parentNode?.removeChild(el)
    }
  }
})
// <el-button v-permission="['admin']">删除</el-button>

// 3. 接口级 — 请求拦截
httpClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 403) {
      ElMessage.error('无权限访问')
    }
    return Promise.reject(error)
  }
)`,
      },
    ],
    followUps: [
      { question: '如果权限变更了，如何实时生效？', hint: 'WebSocket 推送、定时轮询、关键操作前重新校验' },
    ],
  },

  {
    id: 'arch-04',
    title: '动态表单的设计思路？如何支持字段联动、条件显隐、动态校验？',
    category: 'component-arch',
    difficulty: 'medium',
    tags: ['动态表单', '配置驱动', '字段联动', '表单校验'],
    description: '考察对复杂表单场景的设计能力，这是简历中提到的 200+ 字段动态表单的基础。',
    inspectPoints: ['配置驱动的表单渲染', '字段联动（ifShow/ifRequired）', '动态校验规则', '表单数据模型设计', '表单性能优化'],
    answer: `动态表单通过 JSON 配置驱动：每个字段配置 type（组件类型）、prop（字段名）、label（标签）、rules（校验规则）、ifShow（条件显隐函数）、dependencies（依赖字段）。当依赖字段变更时，重新计算 ifShow 和 ifRequired。校验规则根据字段配置动态生成，支持正则、自定义校验函数、异步校验。对于 200+ 字段的大型表单，需要分步/分 Tab 渲染，避免一次性渲染过多组件。`,
    codeExamples: [
      {
        language: '动态表单配置',
        code: `interface FormField {
  prop: string
  label: string
  type: 'input' | 'select' | 'date' | 'number'
  rules?: FormRule[]
  ifShow?: (form: any) => boolean        // 条件显隐
  dependencies?: string[]                 // 依赖字段
  options?: { label: string; value: any }[]
}

const fields: FormField[] = [
  { prop: 'type', label: '类型', type: 'select', options: typeOptions },
  {
    prop: 'amount',
    label: '金额',
    type: 'number',
    ifShow: (form) => form.type === 'purchase',  // 只有采购类型才显示
    dependencies: ['type'],
    rules: [{ required: true, message: '请输入金额' }]
  }
]

// 监听依赖字段变化，重新计算显隐
watch(() => formData.type, () => {
  fields.forEach(f => {
    if (f.dependencies?.includes('type')) {
      f.visible = f.ifShow?.(formData) ?? true
    }
  })
})`,
      },
    ],
    followUps: [
      { question: '200+ 字段的动态表单如何保证性能？', hint: '分步/Tab 渲染、虚拟滚动、表单数据分片' },
    ],
  },

  {
    id: 'arch-05',
    title: '如何设计一个通用的 Hooks 体系？以 useTableHeight/useDict/useLoading 为例',
    category: 'component-arch',
    difficulty: 'easy',
    tags: ['Hooks', 'Composition API', '逻辑复用', '设计模式'],
    description: '考察 Composition API 的实践能力和逻辑抽象能力。',
    inspectPoints: ['Hooks 的设计原则（单一职责）', 'useTableHeight 的实现', 'useDict 的实现', 'useLoading 的实现', '团队 Hooks 规范'],
    answer: `Hooks 设计原则：单一职责、可组合、类型安全、无副作用（或副作用可控）。useTableHeight——自动计算表格高度（窗口高度 - 页头 - 搜索区 - 分页区）；useDict——字典数据加载与缓存（避免重复请求）；useLoading——统一管理异步操作的 loading 状态。建立团队 Hooks 规范文档，包括命名规范（use 前缀）、参数规范（options 对象）、返回值规范（ref/computed/function）。`,
    codeExamples: [
      {
        language: 'Hooks 封装示例',
        code: `// useTableHeight.ts — 自动计算表格高度
export function useTableHeight(offset = 240) {
  const height = ref(window.innerHeight - offset)
  const handleResize = () => { height.value = window.innerHeight - offset }
  onMounted(() => window.addEventListener('resize', handleResize))
  onUnmounted(() => window.removeEventListener('resize', handleResize))
  return { tableHeight: height }
}

// useDict.ts — 字典数据管理
export function useDict<T>(dictCode: string, fetchFn: () => Promise<T[]>) {
  const data = ref<T[]>([])
  const loading = ref(false)
  const map = computed(() => new Map(data.value.map(d => [(d as any).code, d])))

  const load = async () => {
    loading.value = true
    data.value = await fetchFn()
    loading.value = false
  }

  return { data, loading, map, load }
}`,
      },
    ],
    followUps: [
      { question: 'Hooks 之间如何通信？', hint: '通过共享 ref、Pinia Store、provide/inject' },
    ],
  },

  {
    id: 'arch-06',
    title: 'Vue 组件测试策略：单元测试、组件测试、E2E 测试如何选择？',
    category: 'component-arch',
    difficulty: 'medium',
    tags: ['测试', 'Vitest', '组件测试', 'E2E'],
    description: '考察对前端测试策略的理解。',
    inspectPoints: ['单元测试（工具函数/Hooks）', '组件测试（Vue Test Utils + Vitest）', 'E2E 测试（Playwright/Cypress）', '测试覆盖率目标', '测试金字塔原则'],
    answer: `测试金字塔：底层单元测试（多）——测试工具函数和 Hooks 逻辑；中层组件测试（中）——使用 Vue Test Utils 测试组件渲染和交互；顶层 E2E 测试（少）——使用 Playwright 测试核心用户流程。实际项目中，工具函数和 Hooks 要求 80%+ 覆盖率，核心业务组件要求关键交互覆盖，E2E 覆盖核心业务流程（登录→操作→退出）。`,
    followUps: [
      { question: '如何测试包含异步请求的组件？', hint: 'vi.mock 模拟 API、flushPromises、waitFor' },
    ],
  },

  {
    id: 'arch-07',
    title: '前端项目的目录结构设计原则？如何组织一个大型 Vue 项目？',
    category: 'component-arch',
    difficulty: 'easy',
    tags: ['目录结构', '项目组织', '工程化', '最佳实践'],
    description: '考察大型项目的架构组织能力。',
    inspectPoints: ['按功能模块 vs 按文件类型', '公共资源的组织', 'API 层的组织', '类型定义管理', '状态管理组织'],
    answer: `推荐按功能模块组织（而非按文件类型）：src/views/模块名/ 下包含该模块的组件、hooks、types。公共资源放在 src/components/、src/hooks/、src/utils/ 下。API 层按业务模块拆分。核心原则：高内聚低耦合——一个模块的代码尽量在一起，模块间通过明确的接口通信。`,
    followUps: [
      { question: '什么时候需要拆分出一个新的模块？', hint: '功能独立、团队独立维护、可独立部署' },
    ],
  },

  {
    id: 'arch-08',
    title: '如何设计一个统一 HTTP 请求层？包含加签、错误映射、重试、Loading 管理',
    category: 'component-arch',
    difficulty: 'medium',
    tags: ['HTTP 请求', 'axios', '拦截器', '加签', '重试'],
    description: '考察对 HTTP 请求层的架构设计能力，这是简历中明确提到的技术点。',
    inspectPoints: ['请求/响应拦截器设计', '请求头加签（时间戳+签名）', '错误码全局映射', '自动重试机制（指数退避）', 'Loading 状态管理', '请求取消（AbortController）'],
    answer: `统一 HTTP 请求层的设计要点：1) 请求拦截——添加时间戳、签名、Token 等通用请求头；2) 响应拦截——统一解析响应、错误码映射到中文提示、401 跳转登录、403 提示无权限；3) 自动重试——网络错误时指数退避重试（1s→2s→4s），最多重试 2-3 次；4) Loading 管理——可选的全局 Loading 或请求级 Loading；5) 请求取消——使用 AbortController 支持重复请求取消。`,
    codeExamples: [
      {
        language: 'HTTP 请求层设计',
        code: `// utils/request.ts
class HttpClient {
  async request<T>(url: string, options: RequestInit = {}): Promise<T> {
    const headers = {
      'Content-Type': 'application/json',
      'X-Timestamp': Date.now().toString(),
      ...options.headers,
    }

    let lastError: Error | null = null
    for (let attempt = 0; attempt <= 2; attempt++) {
      try {
        const res = await fetch(url, { ...options, headers })
        if (!res.ok) throw new Error(ERROR_MAP[res.status] || '请求失败')
        return await res.json()
      } catch (e: any) {
        lastError = e
        if (attempt < 2) {
          await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000))
        }
      }
    }
    throw lastError
  }
}`,
      },
    ],
    followUps: [
      { question: '如何取消重复请求？', hint: 'AbortController + 请求 key 去重、Map 存储 pending 请求' },
    ],
  },

  // ==================== 六、跨端开发（4 题） ====================

  {
    id: 'cross-01',
    title: 'UniApp 的原理和局限性？跨平台开发的选型策略',
    category: 'cross-platform',
    difficulty: 'medium',
    tags: ['UniApp', '跨平台', '小程序', 'H5', 'App'],
    description: '考察对跨端开发框架的理解和选型能力。',
    inspectPoints: ['UniApp 的编译原理', '条件编译', '原生能力调用', '性能瓶颈', '与 Taro/RN 的对比'],
    answer: `UniApp 通过编译时将 Vue 代码转换为各平台的原生代码：H5→Vue Web 应用、小程序→WXML/WXSS/JS、App→Weex 原生渲染。局限性：1) 性能不如原生（尤其是复杂动画和长列表）；2) 平台差异需要条件编译处理；3) 原生能力调用需要桥接层。选型策略：纯展示类应用适合 UniApp，性能敏感或深度集成硬件能力的应用（如 PDA 扫码）需要原生或混合方案。`,
    followUps: [
      { question: 'UniApp 如何调用 PDA 的硬件能力（蓝牙/扫码）？', hint: 'JS Bridge 通信、原生插件、广播监听' },
    ],
  },

  {
    id: 'cross-02',
    title: 'Electron 的主进程和渲染进程如何通信？IPC 方案对比',
    category: 'cross-platform',
    difficulty: 'medium',
    tags: ['Electron', 'IPC', '主进程', '渲染进程', '进程通信'],
    description: '考察对 Electron 架构的理解，这是简历中 JSSP 项目的核心技术。',
    inspectPoints: ['ipcMain/ipcRenderer 通信', 'contextBridge 安全暴露 API', 'preload 脚本的作用', 'MessagePort 高性能通信', '进程间数据同步'],
    answer: `Electron 进程通信：1) ipcMain ↔ ipcRenderer——异步消息传递，通过 channel 名称通信；2) contextBridge——在 preload 脚本中安全暴露 API 给渲染进程，避免直接暴露 Node.js 能力；3) MessagePort——基于 Chromium 的 MessageChannel，性能优于 ipc 通道，适合高频数据传输。实际项目中，我们使用 ipc 处理 EDI 报文接收和 SQLite 操作，通过 contextBridge 暴露安全的 API 给渲染进程。`,
    codeExamples: [
      {
        language: 'Electron IPC 通信',
        code: `// preload.ts — 安全暴露 API
import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  // 报文接收
  onEdiMessage: (callback: (msg: EdiMessage) => void) => {
    ipcRenderer.on('edi-message', (_event, msg) => callback(msg))
  },
  // 本地数据库操作
  saveToLocal: (data: any) => ipcRenderer.invoke('db:save', data),
  queryLocal: (sql: string) => ipcRenderer.invoke('db:query', sql),
  // 自动更新
  checkUpdate: () => ipcRenderer.invoke('app:check-update'),
})

// main.ts — 主进程
ipcMain.handle('db:save', async (_event, data) => {
  const db = await openDatabase()
  return db.run('INSERT INTO orders VALUES (?, ?, ?)', [data.id, data.name, data.status])
})

// 渲染进程使用
const msg = await window.electronAPI.queryLocal('SELECT * FROM orders')`,
      },
    ],
    followUps: [
      { question: 'contextBridge 的安全考虑？', hint: '不直接暴露 ipcRenderer、限定 API 范围、参数校验' },
    ],
  },

  {
    id: 'cross-03',
    title: '如何实现 PDA 多品牌扫码设备的兼容方案？',
    category: 'cross-platform',
    difficulty: 'medium',
    tags: ['PDA', '扫码', '广播监听', '兼容', '硬件适配'],
    description: '考察对移动端硬件适配的实践经验，这是简历中 PDA 项目的核心亮点。',
    inspectPoints: ['不同品牌 PDA 的扫码方式差异', '广播监听方案', '统一接入层设计', '设备能力检测', '降级方案'],
    answer: `PDA 扫码兼容的挑战：不同品牌（东大集成、iData、销邦等）的扫码触发方式不同——有的通过广播 Intent，有的通过键盘事件，有的通过 SDK API。统一方案：1) 设计扫码适配层，抽象 IScanner 接口（startScan/stopScan/onScan）；2) 各品牌实现独立的 Scanner 实现类；3) 设备检测——根据 UA 或设备特征自动选择对应实现；4) 键盘事件作为兜底方案。实际项目中，该方案使新设备适配成本从 2 天/台降至 0.5 天/台。`,
    codeExamples: [
      {
        language: 'PDA 扫码适配层',
        code: `// 扫码器接口
interface IScanner {
  start(): void
  stop(): void
  onScan(callback: (code: string) => void): void
}

// 键盘事件扫码器（通用兜底）
class KeyboardScanner implements IScanner {
  private buffer = ''
  private timer: number | null = null
  private callback: ((code: string) => void) | null = null

  start() { document.addEventListener('keydown', this.handleKeydown) }
  stop() { document.removeEventListener('keydown', this.handleKeydown) }

  private handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (this.buffer) this.callback?.(this.buffer)
      this.buffer = ''
    } else {
      this.buffer += e.key
      if (this.timer) clearTimeout(this.timer)
      this.timer = window.setTimeout(() => { this.buffer = '' }, 100)
    }
  }

  onScan(cb: (code: string) => void) { this.callback = cb }
}

// 根据设备自动选择扫码器
function createScanner(): IScanner {
  const ua = navigator.userAgent
  if (ua.includes('iData')) return new IDataScanner()
  if (ua.includes('Seuic')) return new SeuicScanner()
  return new KeyboardScanner()  // 兜底
}`,
      },
    ],
    followUps: [
      { question: '扫码识别准确率如何保证？', hint: '校验码规则、前后端双重校验、异常码记录' },
    ],
  },

  {
    id: 'cross-04',
    title: '移动端离线缓存策略？如何保证数据不丢失？',
    category: 'cross-platform',
    difficulty: 'medium',
    tags: ['离线缓存', 'PWA', 'Service Worker', 'localStorage', '数据同步'],
    description: '考察对移动端离线场景的处理能力。',
    inspectPoints: ['localStorage/IndexedDB 离线存储', 'Service Worker 离线缓存', '数据同步策略（队列+重试）', '冲突处理', '存储空间限制'],
    answer: `离线缓存策略：1) 数据层——使用 IndexedDB 存储业务数据，localStorage 存储配置和状态；2) 网络层——Service Worker 缓存静态资源和 API 响应；3) 同步机制——网络恢复时通过队列（按时间顺序）重放离线操作，使用乐观锁或版本号处理冲突；4) 数据安全——敏感数据加密存储，定期清理过期数据。实际 PDA 项目中，离线缓存使网络异常时操作数据可暂存，网络恢复后自动同步，数据丢失率降至 0。`,
    followUps: [
      { question: 'IndexedDB 和 localStorage 的选择？', hint: 'IndexedDB 适合大量结构化数据、支持事务、异步' },
    ],
  },

  // ==================== 七、综合场景题（6 题） ====================

  {
    id: 'scene-01',
    title: '从 0 到 1 设计一个供应链管理系统的前端架构',
    category: 'scenario',
    difficulty: 'hard',
    tags: ['系统设计', '架构', '供应链', '前端架构'],
    description: '综合考察前端架构设计能力，考察全局视野和技术选型能力。',
    inspectPoints: ['技术选型', '项目结构设计', '权限体系设计', '性能优化策略', '部署方案', '团队协作规范'],
    answer: `架构设计思路：1) 技术选型——Vue3 + TypeScript + Vite + Element Plus + Pinia；2) 目录结构——按功能模块组织（订单/运输/供应商/报表），每个模块独立维护；3) 权限体系——SSO 单点登录 + 动态路由 + 按钮级指令 + 接口级后端校验；4) 性能策略——路由懒加载、虚拟滚动（长列表）、CDN 资源外部化、Gzip 压缩；5) 组件体系——Page 组件（配置驱动）+ 统一 Table + 动态 Form；6) 部署方案——多环境 CI/CD、Nginx 集群、Docker 容器化。`,
    followUps: [
      { question: '如果让你重新设计，你会做什么不同的选择？', hint: 'SSR 的必要性、微前端适用性、状态管理选型' },
    ],
  },

  {
    id: 'scene-02',
    title: '如何处理 10 万+ 条数据的 Excel 导出？',
    category: 'scenario',
    difficulty: 'medium',
    tags: ['Excel 导出', '大数据', '性能', 'Web Worker'],
    description: '考察大数据量场景下的前端处理方案。',
    inspectPoints: ['前端导出 vs 后端导出', '流式处理', 'Web Worker 方案', '内存控制', '进度反馈'],
    answer: `方案对比：1) 后端导出（推荐）——前端传参，后端生成文件返回 URL，前端下载。适合所有数据量级；2) 前端导出——使用 Web Worker 在后台线程处理数据，分片写入 Blob，避免阻塞主线程。10 万+ 行数据建议后端导出，前端导出可能存在内存问题和浏览器兼容问题。如果必须前端导出，使用 Worker + 流式写入 + 分片下载。`,
    followUps: [
      { question: '前端导出时如何显示进度？', hint: 'Worker 通过 postMessage 发送进度、主线程更新进度条' },
    ],
  },

  {
    id: 'scene-03',
    title: 'SSO 单点登录的前端实现方案',
    category: 'scenario',
    difficulty: 'medium',
    tags: ['SSO', '单点登录', '认证', 'Token'],
    description: '考察对认证机制的理解，这是简历中提到的企业级功能。',
    inspectPoints: ['CAS/OAuth2 协议', 'Token 存储与传递', '登录态校验', 'Token 刷新机制', '多系统登录态同步'],
    answer: `SSO 前端实现：1) 用户访问系统 A → 检测无 Token → 跳转 SSO 登录页；2) SSO 认证成功 → 回调系统 A 并携带 code → 系统 A 用 code 换取 Token；3) Token 存储在 localStorage + Cookie 中；4) 用户访问系统 B → 检测到 SSO Cookie → 静默获取 Token → 直接登录；5) Token 过期 → 使用 refresh_token 刷新，失败则跳转 SSO 重新登录。关键点：Token 刷新需要防并发（队列机制），避免多个请求同时刷新。`,
    followUps: [
      { question: 'Token 刷新时前端请求如何排队？', hint: '维护刷新 Promise 队列、请求挂起等待刷新完成' },
    ],
  },

  {
    id: 'scene-04',
    title: '如何在项目中引入 AI 能力？以 OCR 文档解析为例',
    category: 'scenario',
    difficulty: 'medium',
    tags: ['AI', 'OCR', 'LLM', '前端 AI'],
    description: '考察对 AI 技术的理解和前端工程化集成能力。',
    inspectPoints: ['前端上传 + 云端处理流程', '异步任务状态管理', '结果可视化与人工校正', '置信度展示', '反馈闭环'],
    answer: `OCR + LLM 文档解析流程：1) 前端上传图片/PDF（支持拖拽、批量上传、进度显示）；2) 后端接收后调用 OCR 服务（如 Tesseract、百度 OCR）；3) OCR 结果传给 LLM 进行结构化提取（发票号、金额、日期等）；4) 前端展示解析结果，高亮低置信度字段，支持人工校正；5) 用户校正后提交，作为训练数据反馈给模型。前端关键技术：大文件分片上传、异步任务轮询、置信度可视化、标注校正 UI。`,
    followUps: [
      { question: 'RAG 文档检索在前端如何实现？', hint: '前端向量化、相似度计算、或后端 API 调用' },
    ],
  },

  {
    id: 'scene-05',
    title: '如何设计一个看板 Dashboard 的组件体系？',
    category: 'scenario',
    difficulty: 'medium',
    tags: ['Dashboard', '看板', 'ECharts', '组件化', '数据可视化'],
    description: '考察数据可视化组件设计能力。',
    inspectPoints: ['看板组件分类（指标卡/图表/表格/列表）', '统一数据接口设计', '自适应布局', '实时刷新方案', '性能优化'],
    answer: `Dashboard 组件体系：1) 指标卡——展示关键 KPI（数字+趋势箭头）；2) 图表区域——ECharts 封装（折线图/柱状图/饼图/地图），统一 props 接口；3) 数据表格——复用统一 Table 组件；4) 布局——使用 CSS Grid 实现响应式布局，支持拖拽自定义布局。数据层：统一 dataSource 接口，支持静态数据、API 轮询、WebSocket 推送三种模式。性能：图表按需渲染、使用 v-memo 缓存、数据聚合在前端或后端处理。`,
    followUps: [
      { question: '看板实时刷新时如何避免图表闪烁？', hint: 'ECharts 的 notMerge 参数、增量更新而非全量替换' },
    ],
  },

  {
    id: 'scene-06',
    title: '你如何保持技术成长？谈谈你对前端 AI 化趋势的理解',
    category: 'scenario',
    difficulty: 'easy',
    tags: ['技术成长', 'AI', '前端趋势', '开放题'],
    description: '开放题，考察技术视野、学习能力和对行业趋势的思考。',
    inspectPoints: ['学习路径和习惯', '对 AI 影响前端的理解', 'AI 编码工具的使用经验', '未来规划', '技术深度 vs 广度'],
    answer: `技术成长路径：1) 系统学习——通过官方文档、源码阅读、技术书籍建立知识体系；2) 项目驱动——在实战中应用新技术，如 JSSP 项目中的 Electron、SSP 中的虚拟滚动；3) 社区参与——关注 Vue/TS 等核心生态的 RFC 和更新；4) AI 工具——使用 Copilot/Cursor 提升编码效率，但不依赖——理解 AI 生成的代码再使用。对前端 AI 化的理解：AI 不会取代前端，但会改变工作方式——从写代码到设计系统、从手动优化到 AI 辅助决策。未来前端工程师需要：理解 AI 能力边界、掌握 Prompt Engineering、具备 AI 产品设计思维。`,
    followUps: [
      { question: 'MCP 协议对前端开发有什么影响？', hint: '工具集成标准化、AI Agent 与开发工具的互联' },
    ],
  },
]

// ==================== 分类统计工具 ====================
export function getQuestionsByCategory(category: string) {
  return questions.filter((q) => q.category === category)
}

export function getQuestionById(id: string) {
  return questions.find((q) => q.id === id)
}