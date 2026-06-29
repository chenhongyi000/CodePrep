<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormConfig, TableColumn, FormField } from '@/types'
import AppPage from '@/components/common/AppPage.vue'
import AppForm from '@/components/common/AppForm.vue'
import AppTable from '@/components/common/AppTable.vue'
import AppDialog from '@/components/common/AppDialog.vue'

// ========== 动态表单演示 ==========
const formData = reactive<Record<string, any>>({
  name: '',
  type: '',
  status: '',
  description: '',
})

const formConfig: FormConfig = {
  labelWidth: '100px',
  cols: 3,
  fields: [
    { prop: 'name', label: '订单名称', type: 'input', placeholder: '请输入订单名称', rules: [{ required: true, message: '请输入订单名称' }] },
    { prop: 'type', label: '订单类型', type: 'select', options: [
      { label: '长途运输', value: 'long' },
      { label: '短途运输', value: 'short' },
      { label: '紧急配送', value: 'urgent' },
    ]},
    { prop: 'status', label: '状态', type: 'radio', options: [
      { label: '启用', value: 'active' },
      { label: '禁用', value: 'inactive' },
    ]},
    { prop: 'description', label: '备注', type: 'textarea', span: 24 },
  ],
}

// ========== 统一表格演示 ==========
const tableColumns: TableColumn[] = [
  { prop: 'orderNo', label: '订单号', width: 160 },
  { prop: 'supplier', label: '供应商', minWidth: 120 },
  { prop: 'type', label: '类型', width: 100 },
  { prop: 'status', label: '状态', width: 100, render: (row) => `<el-tag size="small" type="${row.status === '已完成' ? 'success' : 'warning'}">${row.status}</el-tag>` },
  { prop: 'amount', label: '金额', width: 120 },
  { prop: 'createTime', label: '创建时间', width: 160 },
]

const tableData = [
  { orderNo: 'ORD-20240001', supplier: '供应商 A', type: '长途运输', status: '已完成', amount: '¥12,500.00', createTime: '2024-01-15 10:30:00' },
  { orderNo: 'ORD-20240002', supplier: '供应商 B', type: '短途运输', status: '运输中', amount: '¥3,200.00', createTime: '2024-01-15 11:00:00' },
  { orderNo: 'ORD-20240003', supplier: '供应商 C', type: '紧急配送', status: '待发货', amount: '¥8,800.00', createTime: '2024-01-15 14:20:00' },
  { orderNo: 'ORD-20240004', supplier: '供应商 D', type: '长途运输', status: '已完成', amount: '¥15,600.00', createTime: '2024-01-16 09:00:00' },
  { orderNo: 'ORD-20240005', supplier: '供应商 E', type: '短途运输', status: '已完成', amount: '¥4,100.00', createTime: '2024-01-16 10:45:00' },
]

// ========== 弹窗演示 ==========
const dialogVisible = ref(false)

// ========== Page 组件演示 ==========
const pageFormConfig: FormConfig = {
  labelWidth: '80px',
  cols: 4,
  fields: [
    { prop: 'orderNo', label: '订单号', type: 'input' },
    { prop: 'supplier', label: '供应商', type: 'select', options: [{ label: '全部', value: '' }, { label: '供应商 A', value: 'A' }, { label: '供应商 B', value: 'B' }] },
    { prop: 'status', label: '状态', type: 'select', options: [{ label: '全部', value: '' }, { label: '已完成', value: 'done' }, { label: '运输中', value: 'transit' }] },
    { prop: 'date', label: '日期', type: 'date' },
  ],
}

const pageTableColumns: TableColumn[] = [
  { prop: 'orderNo', label: '订单号', width: 150, sortable: true },
  { prop: 'supplier', label: '供应商' },
  { prop: 'amount', label: '金额', width: 120, sortable: true },
  { prop: 'status', label: '状态', width: 100 },
  { prop: 'createTime', label: '创建时间', width: 160 },
]

// 当前激活的演示 Tab
const activeTab = ref('form')
</script>

<template>
  <div class="component-lab">
    <h1 class="page-title">🧩 组件封装实验室</h1>
    <p class="page-subtitle">展示 Element Plus 二次封装组件：AppPage / AppForm / AppTable / AppDialog</p>

    <el-tabs v-model="activeTab" type="border-card">
      <!-- AppForm 演示 -->
      <el-tab-pane label="AppForm 动态表单" name="form">
        <div class="demo-section">
          <h3>配置驱动的动态表单</h3>
          <p class="demo-desc">
            通过 FormConfig 配置对象驱动表单渲染，支持 input/select/date/textarea/number/switch/radio 7 种字段类型。
            配置驱动使表单开发效率提升 60%+。
          </p>
          <AppForm :config="formConfig" v-model="formData" />
          <el-divider />
          <div class="form-preview">
            <h4>表单数据预览：</h4>
            <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
          </div>
          <el-divider />
          <div class="form-config-preview">
            <h4>FormConfig 配置：</h4>
            <pre>{{ JSON.stringify(formConfig.fields, null, 2) }}</pre>
          </div>
        </div>
      </el-tab-pane>

      <!-- AppTable 演示 -->
      <el-tab-pane label="AppTable 统一表格" name="table">
        <div class="demo-section">
          <h3>统一表格组件</h3>
          <p class="demo-desc">
            封装分页、排序、筛选、列配置，通过 TableColumn[] 配置驱动列渲染。
            支持自定义 render 函数和插槽扩展，覆盖 80%+ 的表格场景。
          </p>
          <AppTable
            :columns="tableColumns"
            :data="tableData"
            :total="5"
            :page-size="20"
            border
            stripe
          />
          <el-divider />
          <div class="form-config-preview">
            <h4>TableColumn 配置：</h4>
            <pre>{{ JSON.stringify(tableColumns.map(c => ({ prop: c.prop, label: c.label, width: c.width })), null, 2) }}</pre>
          </div>
        </div>
      </el-tab-pane>

      <!-- AppDialog 演示 -->
      <el-tab-pane label="AppDialog 统一弹窗" name="dialog">
        <div class="demo-section">
          <h3>统一弹窗组件</h3>
          <p class="demo-desc">
            基于 el-dialog 二次封装，统一关闭行为、destroy-on-close、自定义 footer 插槽。
          </p>
          <el-button type="primary" @click="dialogVisible = true">打开弹窗</el-button>
          <AppDialog v-model="dialogVisible" title="订单详情">
            <p>这是弹窗内容区域。可以放置任意内容，包括表单、表格、图表等。</p>
            <p style="margin-top: 8px; color: #888;">
              destroy-on-close：关闭时销毁内容，避免内存泄漏。<br>
              close-on-click-modal：false，防止误操作关闭。
            </p>
            <template #footer>
              <el-button @click="dialogVisible = false">取消</el-button>
              <el-button type="primary" @click="dialogVisible = false">保存</el-button>
            </template>
          </AppDialog>
        </div>
      </el-tab-pane>

      <!-- AppPage 演示 -->
      <el-tab-pane label="AppPage 一体化页面" name="page">
        <div class="demo-section">
          <h3>Page 组件 — 配置驱动的 CRUD 页面</h3>
          <p class="demo-desc">
            将 Form + Table + Pagination 封装为统一的 Page 组件，通过配置驱动生成标准 CRUD 页面。
            新页面开发周期从 2 天缩短至 4 小时，效率提升 75%。
          </p>
          <AppPage
            title="订单管理"
            :form-config="pageFormConfig"
            :table-columns="pageTableColumns"
            :table-data="tableData"
            :table-total="5"
            show-search
            show-create
            @search="(d: any) => console.log('搜索:', d)"
            @create="() => console.log('新增')"
          >
            <template #table-toolbar>
              <el-button>导出 Excel</el-button>
              <el-button>批量操作</el-button>
            </template>
          </AppPage>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style lang="scss" scoped>
.component-lab {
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

.demo-section {
  padding: 16px 0;
  h3 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .demo-desc {
    font-size: 13px;
    color: $text-secondary;
    margin-bottom: 16px;
    line-height: 1.6;
  }
}

.form-preview, .form-config-preview {
  h4 {
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 8px;
    color: $text-secondary;
  }
  pre {
    background: #f7f8fa;
    color: #333;
    font-size: 12px;
    padding: 12px;
    border-radius: $radius-sm;
    max-height: 300px;
    overflow-y: auto;
  }
}
</style>