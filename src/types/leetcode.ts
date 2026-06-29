// ==================== LeetCode 算法题库类型定义 ====================

/** 题目难度 */
export type LeetCodeDifficulty = 'easy' | 'medium' | 'hard'

/** 算法标签 */
export type LeetCodeTag =
  | 'Array'
  | 'String'
  | 'Hash Table'
  | 'Linked List'
  | 'Two Pointers'
  | 'Binary Search'
  | 'Binary Tree'
  | 'Stack'
  | 'Queue'
  | 'Heap'
  | 'Recursion'
  | 'Backtracking'
  | 'DFS'
  | 'BFS'
  | 'Dynamic Programming'
  | 'Greedy'
  | 'Sorting'
  | 'Math'
  | 'Bit Manipulation'
  | 'Union Find'
  | 'Sliding Window'
  | 'Graph'
  | 'Trie'
  | 'Divide and Conquer'
  | 'Monotonic Stack'
  | 'Matrix'
  | 'Design'
  | 'Tree'

/** 难度中文映射 */
export const LeetCodeDifficultyLabel: Record<LeetCodeDifficulty, string> = {
  easy: '🟢 简单',
  medium: '🟡 中等',
  hard: '🔴 困难',
}

/** 标签中文映射 */
export const LeetCodeTagLabel: Record<LeetCodeTag, string> = {
  'Array': '数组',
  'String': '字符串',
  'Hash Table': '哈希表',
  'Linked List': '链表',
  'Two Pointers': '双指针',
  'Binary Search': '二分查找',
  'Binary Tree': '二叉树',
  'Stack': '栈',
  'Queue': '队列',
  'Heap': '堆',
  'Recursion': '递归',
  'Backtracking': '回溯',
  'DFS': '深度优先搜索',
  'BFS': '广度优先搜索',
  'Dynamic Programming': '动态规划',
  'Greedy': '贪心',
  'Sorting': '排序',
  'Math': '数学',
  'Bit Manipulation': '位运算',
  'Union Find': '并查集',
  'Sliding Window': '滑动窗口',
  'Graph': '图',
  'Trie': '前缀树',
  'Divide and Conquer': '分治',
  'Monotonic Stack': '单调栈',
  'Matrix': '矩阵',
  'Design': '设计',
  'Tree': '树',
}

/** 输入输出示例 */
export interface LeetCodeExample {
  input: string
  output: string
  explanation?: string
}

/** 解法 */
export interface LeetCodeSolution {
  /** 解法名称（如"暴力枚举"、"哈希表"、"双指针"） */
  approach: string
  /** TypeScript 代码 */
  code: string
  /** 解法说明 */
  explanation: string
  /** 时间复杂度 */
  timeComplexity: string
  /** 空间复杂度 */
  spaceComplexity: string
}

/** LeetCode 题目 */
export interface LeetCodeProblem {
  /** 内部 ID，如 lc-001 */
  id: string
  /** LeetCode 题号 */
  leetcodeNumber: number
  /** 英文标题 */
  title: string
  /** 中文标题 */
  titleCn: string
  /** 难度 */
  difficulty: LeetCodeDifficulty
  /** 算法标签 */
  tags: LeetCodeTag[]
  /** 题目描述 */
  description: string
  /** 输入输出示例 */
  examples: LeetCodeExample[]
  /** 解法列表（从暴力到最优） */
  solutions: LeetCodeSolution[]
  /** 提示/关键点 */
  hints: string[]
  /** LeetCode 链接 */
  leetcodeUrl: string
  /** 算法可视化（可选） */
  visualization?: Visualization
}

/** 用户答题进度 */
export interface LeetCodeProgress {
  problemId: string
  completed: boolean
  notes: string
  lastReviewed: string | null
}

// ==================== 算法可视化类型 ====================

/** 可视化类型 */
export type VizType = 'array' | 'grid' | 'linked-list' | 'tree' | 'stack'

/** 可视元素（数组元素、链表节点、网格单元格） */
export interface VizElement {
  value: number | string
  highlight?: 'primary' | 'success' | 'danger' | 'warning' | 'default' | 'none'
  label?: string
}

/** 指针（如双指针的 left/right、遍历的 i/j） */
export interface VizPointer {
  name: string
  index: number
  color?: string
  side?: 'top' | 'bottom'
}

/** 单个可视化步骤 */
export interface VisualStep {
  description: string
  elements?: (number | string)[]
  highlights?: { index: number; color?: string }[]
  pointers?: VizPointer[]
  grid?: {
    cells: (number | string)[][]
    highlights?: { row: number; col: number; color?: string }[]
    path?: { row: number; col: number }[]
  }
  treeNodes?: {
    id: number
    value: number | string
    highlight?: string
    left?: number | null
    right?: number | null
  }[]
  linkedListNodes?: {
    value: number | string
    highlight?: string
    next?: number | null
  }[]
  stackItems?: (number | string)[]
}

/** 可视化定义 */
export interface Visualization {
  type: VizType
  title?: string
  initialData?: (number | string)[]
  steps: VisualStep[]
}