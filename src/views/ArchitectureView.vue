<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Mermaid 图表数据
const spaArchDiagram = ref('')
const permissionFlowDiagram = ref('')
const microFrontendDiagram = ref('')

onMounted(async () => {
  try {
    const mermaid = await import('mermaid')
    mermaid.default.initialize({ startOnLoad: false, theme: 'default' })

    const spaArch = await mermaid.default.render('spa-arch', `
graph TB
    subgraph "浏览器"
        A[用户访问] --> B[路由守卫]
        B --> C{已登录?}
        C -->|否| D[SSO 登录页]
        C -->|是| E[动态路由加载]
        E --> F[权限过滤]
        F --> G[页面渲染]
    end

    subgraph "前端应用层"
        G --> H[Layout 布局]
        H --> I[Sidebar 导航]
        H --> J[Page 页面组件]
        J --> K[AppTable]
        J --> L[AppForm]
        J --> M[AppDialog]
    end

    subgraph "数据层"
        N[Pinia Store] --> O[HTTP Client]
        O --> P[请求拦截器]
        P --> Q[加签/Token]
        Q --> R[后端 API]
        R --> S[响应拦截器]
        S --> T[错误码映射]
    end

    subgraph "优化层"
        U[路由懒加载]
        V[虚拟滚动]
        W[图片懒加载]
        X[CDN 外部化]
        Y[Gzip 压缩]
    end

    G --> N
    G --> U
    J --> V
    J --> W
    style A fill:#0f3460,color:#fff
    style G fill:#27ae60,color:#fff
    style R fill:#e74c3c,color:#fff
    `)
    spaArchDiagram.value = spaArch.svg

    const permFlow = await mermaid.default.render('perm-flow', `
flowchart LR
    A[用户登录] --> B[获取角色权限]
    B --> C[路由权限过滤]
    C --> D[动态添加路由]
    D --> E[菜单级权限]
    E --> F[按钮级权限<br/>v-permission]
    F --> G[接口级权限<br/>后端校验]

    subgraph "三级权限控制"
        E
        F
        G
    end

    B --> H[Token 存储]
    H --> I[请求拦截器<br/>自动携带]
    I --> J[Token 过期?]
    J -->|是| K[refresh_token]
    J -->|否| L[正常请求]
    K -->|失败| M[重新登录]
    K -->|成功| H

    style A fill:#0f3460,color:#fff
    style E fill:#f39c12,color:#fff
    style F fill:#27ae60,color:#fff
    style G fill:#e74c3c,color:#fff
    `)
    permissionFlowDiagram.value = permFlow.svg

    const mfArch = await mermaid.default.render('mf-arch', `
graph TB
    subgraph "主应用 - Main App"
        A[基座应用] --> B[qiankun registerMicroApps]
        A --> C[全局状态管理]
        A --> D[公共组件/工具]
    end

    subgraph "子应用 A - SSP 平台"
        E[Vue3 App]
        E --> F[独立路由]
        E --> G[独立 Store]
        E --> H[导出生命周期]
    end

    subgraph "子应用 B - JSSP 系统"
        I[Vue3 App]
        I --> J[独立路由]
        I --> K[独立 Store]
        I --> L[导出生命周期]
    end

    subgraph "子应用 C - PDA 端"
        M[UniApp]
        M --> N[独立路由]
        M --> O[独立 Store]
        M --> P[导出生命周期]
    end

    B --> E
    B --> I
    B --> M

    subgraph "隔离机制"
        Q[JS 沙箱<br/>Proxy 快照]
        R[样式隔离<br/>CSS Scope]
        S[通信<br/>initGlobalState]
    end

    Q -.-> E
    Q -.-> I
    Q -.-> M
    R -.-> E
    R -.-> I
    R -.-> M

    style A fill:#0f3460,color:#fff
    style Q fill:#e74c3c,color:#fff
    style R fill:#f39c12,color:#fff
    style S fill:#27ae60,color:#fff
    `)
    microFrontendDiagram.value = mfArch.svg
  } catch (e) {
    console.warn('Mermaid 加载失败，使用备用方案', e)
  }
})
</script>

<template>
  <div class="architecture-view">
    <h1 class="page-title">🏗️ 架构设计</h1>
    <p class="page-subtitle">SPA 架构设计、权限控制流程、微前端架构</p>

    <!-- SPA 架构 -->
    <div class="card">
      <h2>一、SPA 应用架构设计</h2>
      <p class="section-desc">
        完整的企业级 SPA 架构包含：路由层（权限/懒加载）、布局层（Layout 组件）、
        组件层（Page/Table/Form 封装）、数据层（Pinia + HTTP Client）、
        优化层（虚拟滚动/懒加载/CDN/压缩）。
      </p>
      <div class="mermaid-container" v-html="spaArchDiagram" />
    </div>

    <!-- 权限控制 -->
    <div class="card">
      <h2>二、三级权限控制流程</h2>
      <p class="section-desc">
        菜单级权限（动态路由）→ 按钮级权限（v-permission 指令）→ 接口级权限（后端校验）
        的三级权限体系，确保系统安全。
      </p>
      <div class="mermaid-container" v-html="permissionFlowDiagram" />
    </div>

    <!-- 微前端架构 -->
    <div class="card">
      <h2>三、微前端架构（qiankun）</h2>
      <p class="section-desc">
        基座应用统一管理子应用，通过 JS 沙箱（Proxy 快照）和样式隔离（CSS Scope）
        确保应用间互不影响。initGlobalState 实现应用间通信。
      </p>
      <div class="mermaid-container" v-html="microFrontendDiagram" />
    </div>

    <!-- 技术选型说明 -->
    <div class="card">
      <h2>四、技术选型策略</h2>
      <el-table :data="[
        { scenario: '中大型后台管理系统', choice: 'Vue3 + Element Plus + Pinia', reason: '生态成熟、组件丰富、团队学习成本低' },
        { scenario: '移动端跨平台应用', choice: 'UniApp + Vue3', reason: '一套代码多端发布、小程序/H5/App 全覆盖' },
        { scenario: '桌面客户端', choice: 'Electron + Vue3', reason: 'Web 技术栈开发桌面应用、丰富的系统 API' },
        { scenario: '数据可视化大屏', choice: 'Vue3 + ECharts + Grid', reason: '高性能图表渲染、响应式布局、实时刷新' },
        { scenario: '微前端架构', choice: 'qiankun + Vue3', reason: '多团队协作、独立部署、技术栈无关' },
        { scenario: '构建工具', choice: 'Vite 5.x', reason: '开发体验好、HMR 快、生态兼容性持续提升' },
      ]" border stripe style="width: 100%">
        <el-table-column prop="scenario" label="场景" width="180" />
        <el-table-column prop="choice" label="推荐方案" width="220" />
        <el-table-column prop="reason" label="选型理由" />
      </el-table>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.architecture-view {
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
    line-height: 1.6;
  }
}

.mermaid-container {
  background: #fafbfc;
  border-radius: $radius-md;
  padding: 20px;
  overflow-x: auto;
  :deep(svg) {
    max-width: 100%;
  }
}
</style>