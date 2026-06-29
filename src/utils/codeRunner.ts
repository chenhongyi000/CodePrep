// ==================== LeetCode 在线代码运行器 ====================

export interface RunResult {
  output: any
  expectedOutput?: any
  passed?: boolean
  error?: string
  executionTime: number
}

/**
 * 解析 LeetCode 格式的输入字符串
 * 例："nums = [2,7,11,15], target = 9" → { nums: [2,7,11,15], target: 9 }
 */
export function parseInput(input: string): Record<string, any> {
  const params: Record<string, any> = {}
  if (!input.trim()) return params

  // 匹配 "变量名 = 值" 模式，支持逗号分隔
  // 值可以是：数组 [1,2,3]、字符串 "abc"、数字 9、布尔值 true/false、null
  const pattern = /(\w+)\s*=\s*(\[[^\]]*\]|"[^"]*"|'[^']*'|[^,\s][^,]*?)(?=\s*,\s*\w+\s*=|$)/g

  let match: RegExpExecArray | null
  while ((match = pattern.exec(input)) !== null) {
    const key = match[1]
    const valueStr = match[2].trim()
    params[key] = parseValue(valueStr)
  }

  // 如果上面没匹配到（可能是简单格式），尝试更宽松的解析
  if (Object.keys(params).length === 0) {
    const parts = input.split(/,(?=\s*\w+\s*=)/)
    for (const part of parts) {
      const eqIdx = part.indexOf('=')
      if (eqIdx === -1) continue
      const key = part.slice(0, eqIdx).trim()
      const valueStr = part.slice(eqIdx + 1).trim()
      params[key] = parseValue(valueStr)
    }
  }

  return params
}

/**
 * 解析单个值字符串为 JS 值
 */
function parseValue(valueStr: string): any {
  if (!valueStr) return undefined

  // 数组
  if (valueStr.startsWith('[') && valueStr.endsWith(']')) {
    try {
      return JSON.parse(valueStr)
    } catch {
      return valueStr
    }
  }

  // 字符串（双引号或单引号）
  if ((valueStr.startsWith('"') && valueStr.endsWith('"')) ||
      (valueStr.startsWith("'") && valueStr.endsWith("'"))) {
    return valueStr.slice(1, -1)
  }

  // 布尔值
  if (valueStr === 'true') return true
  if (valueStr === 'false') return false

  // null / undefined
  if (valueStr === 'null' || valueStr === 'None') return null
  if (valueStr === 'undefined') return undefined

  // 数字
  const num = Number(valueStr)
  if (!isNaN(num) && valueStr !== '') return num

  return valueStr
}

/**
 * 从代码字符串中提取函数名
 */
export function extractFunctionName(code: string): string {
  // 匹配 function xxx( 或 const/let/var xxx = function 或 xxx = (
  const patterns = [
    /function\s+(\w+)\s*\(/,
    /(?:const|let|var)\s+(\w+)\s*=\s*(?:function|async\s+function|\([^)]*\)\s*=>)/,
    /(?:const|let|var)\s+(\w+)\s*=\s*\([^)]*\)\s*(?::[^=]+)?\s*=>/,
  ]

  for (const pattern of patterns) {
    const match = code.match(pattern)
    if (match) return match[1]
  }

  return ''
}

/**
 * 在沙盒中执行代码
 */
export function runCode(code: string, params: Record<string, any>): RunResult {
  const startTime = performance.now()

  try {
    // 提取函数名
    const funcName = extractFunctionName(code)
    if (!funcName) {
      return { output: null, error: '无法识别函数名，请确保代码包含 function xxx() 定义', executionTime: 0 }
    }

    // 使用 new Function 创建沙盒执行环境
    // 提供常用的类和辅助函数
    const sandbox = {
      Map,
      Set,
      Array,
      Object,
      String,
      Number,
      Boolean,
      Math,
      Date,
      JSON,
      parseInt,
      parseFloat,
      isNaN,
      Infinity,
      undefined,
      null: null,
      RegExp,
      Error,
      console: { log: (...args: any[]) => args },  // 禁用 console
    }

    // 构建可执行代码：先执行用户代码定义函数，再调用它
    const sandboxKeys = Object.keys(sandbox)
    const sandboxValues = Object.values(sandbox)

    // 将参数值按变量名排序后传入
    const paramNames = Object.keys(params)
    const paramValues = paramNames.map(k => params[k])

    const executableCode = `
      "use strict";
      ${code}
      return ${funcName}(${paramNames.join(', ')});
    `

    const fn = new Function(...sandboxKeys, executableCode)
    const output = fn(...sandboxValues)

    const executionTime = performance.now() - startTime

    return {
      output,
      executionTime: Math.round(executionTime * 100) / 100,
    }
  } catch (err: any) {
    const executionTime = performance.now() - startTime
    return {
      output: null,
      error: err.message || String(err),
      executionTime: Math.round(executionTime * 100) / 100,
    }
  }
}

/**
 * 格式化输出值，使其可读
 */
export function formatOutput(value: any): string {
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (typeof value === 'string') return `"${value}"`
  if (typeof value === 'boolean') return String(value)
  if (typeof value === 'number') return String(value)
  if (Array.isArray(value)) {
    return `[${value.map(v => formatOutput(v)).join(', ')}]`
  }
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }
  return String(value)
}

/**
 * 解析期望输出字符串为 JS 值
 */
export function parseExpectedOutput(expectedStr: string): any {
  return parseValue(expectedStr.trim())
}

/**
 * 比较两个值是否相等（支持数组深度比较）
 */
export function isEqual(a: any, b: any): boolean {
  if (a === b) return true
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false
    return a.every((v, i) => isEqual(v, b[i]))
  }
  if (typeof a === 'number' && typeof b === 'number' && isNaN(a) && isNaN(b)) return true
  return false
}