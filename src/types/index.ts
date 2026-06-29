// ==================== 面试题库类型定义 ====================

/** 题目难度 */
export type Difficulty = 'easy' | 'medium' | 'hard'

/** 题目分类 */
export type Category =
  | 'vue3-core'
  | 'engineering'
  | 'typescript'
  | 'performance'
  | 'component-arch'
  | 'cross-platform'
  | 'scenario'

/** 分类中文映射 */
export const CategoryLabel: Record<Category, string> = {
  'vue3-core': 'Vue3 核心生态',
  'engineering': '前端工程化',
  'typescript': 'TypeScript',
  'performance': '性能优化',
  'component-arch': '组件与架构',
  'cross-platform': '跨端开发',
  'scenario': '综合场景题',
}

/** 难度中文映射 */
export const DifficultyLabel: Record<Difficulty, string> = {
  easy: '🟢 初级',
  medium: '🟡 中级',
  hard: '🔴 高级',
}

/** 代码示例 */
export interface CodeExample {
  language: string
  code: string
}

/** 面试官追问 */
export interface FollowUp {
  question: string
  hint: string
}

/** 面试题目 */
export interface Question {
  id: string
  title: string
  category: Category
  difficulty: Difficulty
  tags: string[]
  description: string
  inspectPoints: string[]
  answer: string
  codeExamples?: CodeExample[]
  followUps?: FollowUp[]
}

/** 用户答题进度 */
export interface QuestionProgress {
  questionId: string
  completed: boolean
  notes: string
  lastReviewed: string | null
}

/** 表格列配置 */
export interface TableColumn<T = any> {
  prop: string
  label: string
  width?: number | string
  minWidth?: number | string
  sortable?: boolean | 'custom'
  fixed?: 'left' | 'right' | boolean
  formatter?: (row: T, column: TableColumn<T>, cellValue: any) => string
  render?: (row: T) => string
}

/** 表格配置 */
export interface TableConfig<T = any> {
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
}

/** 表单字段配置 */
export interface FormField {
  prop: string
  label: string
  type: 'input' | 'select' | 'date' | 'textarea' | 'number' | 'switch' | 'radio'
  placeholder?: string
  options?: { label: string; value: any }[]
  rules?: any[]
  span?: number
  disabled?: boolean
}

/** 表单配置 */
export interface FormConfig {
  fields: FormField[]
  labelWidth?: string
  cols?: number
}

/** 分页参数 */
export interface PaginationParams {
  page: number
  pageSize: number
  total: number
}