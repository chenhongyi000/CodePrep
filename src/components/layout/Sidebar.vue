<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { CategoryLabel } from '@/types'
import type { Category } from '@/types'

const router = useRouter()
const route = useRoute()

const menuItems: { path: string; title: string; icon: string }[] = [
  { path: '/home', title: '首页', icon: '🏠' },
  { path: '/questions', title: '题库中心', icon: '📚' },
  { path: '/performance-lab', title: '性能实验室', icon: '⚡' },
  { path: '/component-lab', title: '组件实验室', icon: '🧩' },
  { path: '/architecture', title: '架构设计', icon: '🏗️' },
  { path: '/leetcode', title: 'LeetCode 算法', icon: '💻' },
]

const categoryList = Object.entries(CategoryLabel) as [Category, string][]

function navigateTo(path: string) {
  router.push(path)
}

function navigateToCategory(category: Category) {
  router.push({ path: '/questions', query: { category } })
}

function isActive(path: string): boolean {
  return route.path === path || route.path.startsWith(path + '/')
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header" @click="navigateTo('/home')">
      <div class="logo">📋</div>
      <div class="logo-text">
        <div class="logo-title">CodePrep</div>
        <div class="logo-subtitle">面试备考平台</div>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div
        v-for="item in menuItems"
        :key="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
        @click="navigateTo(item.path)"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <span class="nav-title">{{ item.title }}</span>
      </div>
    </nav>

    <div class="sidebar-divider" />

    <div class="sidebar-categories">
      <div class="category-title">技能分类</div>
      <div
        v-for="[key, label] in categoryList"
        :key="key"
        class="category-item"
        @click="navigateToCategory(key)"
      >
        <span class="category-dot" />
        <span class="category-label">{{ label }}</span>
      </div>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
.sidebar {
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  user-select: none;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 20px 16px;
  cursor: pointer;
  .logo {
    font-size: 28px;
  }
  .logo-title {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
  }
  .logo-subtitle {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 2px;
  }
}

.sidebar-nav {
  padding: 8px 12px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: $radius-md;
  cursor: pointer;
  transition: all $transition-fast;
  margin-bottom: 2px;

  .nav-icon {
    font-size: 16px;
  }
  .nav-title {
    font-size: 14px;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  &.active {
    background: rgba(255, 255, 255, 0.18);
    font-weight: 600;
  }
}

.sidebar-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.12);
  margin: 12px 20px;
}

.sidebar-categories {
  padding: 4px 12px 20px;
}

.category-title {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 8px 12px 8px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: $radius-sm;
  cursor: pointer;
  transition: all $transition-fast;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.75);

  .category-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    flex-shrink: 0;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }
}
</style>