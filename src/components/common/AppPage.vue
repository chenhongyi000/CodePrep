<script setup lang="ts">
import type { FormConfig, TableColumn } from '@/types'

defineProps<{
  title: string
  formConfig?: FormConfig
  tableColumns?: TableColumn[]
  tableData?: Record<string, any>[]
  tableLoading?: boolean
  tableTotal?: number
  showSearch?: boolean
  showCreate?: boolean
}>()

const emit = defineEmits<{
  search: [formData: Record<string, any>]
  create: []
  reset: []
  pageChange: [page: number]
}>()

const searchForm = ref<Record<string, any>>({})

function handleSearch() {
  emit('search', { ...searchForm.value })
}

function handleReset() {
  searchForm.value = {}
  emit('reset')
}
</script>

<script lang="ts">
import { ref } from 'vue'
export default { name: 'AppPage' }
</script>

<template>
  <div class="app-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">{{ title }}</h2>
      <div class="page-actions">
        <slot name="actions" />
        <el-button v-if="showCreate" type="primary" @click="emit('create')">
          <el-icon><Plus /></el-icon>
          新增
        </el-button>
      </div>
    </div>

    <!-- 搜索区域 -->
    <div v-if="showSearch && formConfig" class="page-search card">
      <AppForm
        v-if="formConfig"
        :config="formConfig"
        v-model="searchForm"
      />
      <div class="search-actions">
        <el-button type="primary" @click="handleSearch">
          <el-icon><Search /></el-icon>
          查询
        </el-button>
        <el-button @click="handleReset">
          <el-icon><Refresh /></el-icon>
          重置
        </el-button>
      </div>
    </div>

    <!-- 表格区域 -->
    <div class="page-table card">
      <slot name="table-toolbar" />
      <AppTable
        v-if="tableColumns"
        :columns="tableColumns"
        :data="tableData || []"
        :loading="tableLoading"
        :total="tableTotal"
        @page-change="(p: number) => emit('pageChange', p)"
      />
      <slot v-else />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    .page-title {
      font-size: $font-size-xl;
      font-weight: 700;
      color: $text-primary;
    }
    .page-actions {
      display: flex;
      gap: 8px;
    }
  }

  .page-search {
    margin-bottom: 16px;
    .search-actions {
      display: flex;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid $border-light;
    }
  }

  .page-table {
    min-height: 200px;
  }
}
</style>