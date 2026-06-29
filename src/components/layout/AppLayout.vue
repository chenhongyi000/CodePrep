<script setup lang="ts">
import { useTheme } from '@/hooks/useTheme'
import Sidebar from './Sidebar.vue'
import Topbar from './Topbar.vue'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <div class="app-layout" :class="theme">
    <Sidebar class="app-sidebar" />
    <div class="app-main">
      <Topbar :theme="theme" @toggle-theme="toggleTheme" />
      <div class="app-content">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;

  .app-sidebar {
    flex-shrink: 0;
    width: $sidebar-width;
    height: 100%;
  }

  .app-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .app-content {
    flex: 1;
    overflow-y: auto;
    padding: $content-padding;
    background: $bg-color;
  }
}

// 暗色主题
.app-layout.dark {
  .app-content {
    background: #1a1a2e;
  }
}
</style>