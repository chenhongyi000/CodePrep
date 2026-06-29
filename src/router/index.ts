import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页', icon: 'HomeFilled' },
  },
  {
    path: '/questions',
    name: 'QuestionList',
    component: () => import('@/views/QuestionList.vue'),
    meta: { title: '题库', icon: 'Document' },
  },
  {
    path: '/question/:id',
    name: 'QuestionDetail',
    component: () => import('@/views/QuestionDetail.vue'),
    meta: { title: '题目详情', hidden: true },
  },
  {
    path: '/performance-lab',
    name: 'PerformanceLab',
    component: () => import('@/views/PerformanceLab.vue'),
    meta: { title: '性能实验室', icon: 'Odometer' },
  },
  {
    path: '/component-lab',
    name: 'ComponentLab',
    component: () => import('@/views/ComponentLab.vue'),
    meta: { title: '组件实验室', icon: 'Grid' },
  },
  {
    path: '/architecture',
    name: 'ArchitectureView',
    component: () => import('@/views/ArchitectureView.vue'),
    meta: { title: '架构设计', icon: 'Connection' },
  },
  {
    path: '/leetcode',
    name: 'LeetCodeList',
    component: () => import('@/views/LeetCodeList.vue'),
    meta: { title: 'LeetCode 算法', icon: 'DataAnalysis' },
  },
  {
    path: '/leetcode/:id',
    name: 'LeetCodeDetail',
    component: () => import('@/views/LeetCodeDetail.vue'),
    meta: { title: '算法题目详情', hidden: true },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// 路由守卫：设置页面标题
router.beforeEach((to, _from, next) => {
  const title = to.meta?.title as string | undefined
  document.title = title ? `${title} — CodePrep` : 'CodePrep — 面试备考平台'
  next()
})

export default router