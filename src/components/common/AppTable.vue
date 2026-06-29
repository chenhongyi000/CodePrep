<script setup lang="ts" generic="T extends Record<string, any>">
import type { TableColumn } from '@/types'

const props = withDefaults(
  defineProps<{
    columns: TableColumn<T>[]
    data: T[]
    loading?: boolean
    total?: number
    pageSize?: number
    currentPage?: number
    showPagination?: boolean
    showSelection?: boolean
    border?: boolean
    stripe?: boolean
  }>(),
  {
    loading: false,
    total: 0,
    pageSize: 20,
    currentPage: 1,
    showPagination: true,
    showSelection: false,
    border: true,
    stripe: true,
  }
)

const emit = defineEmits<{
  'page-change': [page: number]
  'size-change': [size: number]
  'selection-change': [rows: T[]]
  'sort-change': [sort: { prop: string; order: string }]
}>()

function handlePageChange(page: number) {
  emit('page-change', page)
}

function handleSizeChange(size: number) {
  emit('size-change', size)
}

function handleSelectionChange(rows: T[]) {
  emit('selection-change', rows)
}
</script>

<template>
  <div class="app-table">
    <el-table
      :data="data"
      :border="border"
      :stripe="stripe"
      v-loading="loading"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column
        v-if="showSelection"
        type="selection"
        width="50"
        align="center"
      />
      <el-table-column
        v-for="col in columns"
        :key="col.prop"
        :prop="col.prop"
        :label="col.label"
        :width="col.width"
        :min-width="col.minWidth"
        :sortable="col.sortable"
        :fixed="col.fixed"
        show-overflow-tooltip
      >
        <template v-if="col.render" #default="{ row }">
          <span v-html="col.render(row)" />
        </template>
      </el-table-column>
    </el-table>

    <div v-if="showPagination && total > 0" class="table-pagination">
      <el-pagination
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @current-change="handlePageChange"
        @size-change="handleSizeChange"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-table {
  .table-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }
}
</style>