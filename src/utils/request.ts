/**
 * 统一 HTTP 请求封装
 * 展示：请求头加签、错误码全局映射、自动重试机制
 */

interface RequestConfig {
  baseURL?: string
  timeout?: number
  retry?: number
}

interface RequestInterceptor {
  onRequest?: (config: any) => any
  onResponse?: (response: any) => any
  onError?: (error: any) => void
}

// 错误码映射表
const ERROR_MAP: Record<number, string> = {
  400: '请求参数错误',
  401: '未授权，请重新登录',
  403: '拒绝访问',
  404: '请求资源不存在',
  500: '服务器内部错误',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时',
}

// 签名生成（模拟）
function generateSignature(data: Record<string, any>): string {
  const timestamp = Date.now().toString()
  const payload = JSON.stringify(data) + timestamp
  // 实际项目中使用 HMAC-SHA256，此处为演示简化
  return btoa(payload).slice(0, 32)
}

class HttpClient {
  private config: RequestConfig
  private interceptors: RequestInterceptor = {}

  constructor(config: RequestConfig = {}) {
    this.config = {
      baseURL: '',
      timeout: 10000,
      retry: 2,
      ...config,
    }
  }

  // 通用请求方法
  async request<T = any>(url: string, options: RequestInit = {}): Promise<T> {
    const fullUrl = `${this.config.baseURL}${url}`
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-Request-Timestamp': Date.now().toString(),
      ...(options.headers as Record<string, string>),
    }

    let lastError: Error | null = null
    const maxRetries = this.config.retry || 0

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const response = await fetch(fullUrl, {
          ...options,
          headers,
          signal: AbortSignal.timeout(this.config.timeout || 10000),
        })

        if (!response.ok) {
          const errorMsg = ERROR_MAP[response.status] || `请求失败 (${response.status})`
          throw new Error(errorMsg)
        }

        return await response.json()
      } catch (error: any) {
        lastError = error
        this.interceptors.onError?.(error)

        // 非网络错误不重试
        if (error.name === 'AbortError' || attempt >= maxRetries) {
          break
        }
        // 指数退避重试
        await new Promise((r) => setTimeout(r, Math.pow(2, attempt) * 500))
      }
    }

    throw lastError || new Error('请求失败')
  }

  get<T = any>(url: string, params?: Record<string, any>): Promise<T> {
    const query = params ? '?' + new URLSearchParams(params).toString() : ''
    return this.request<T>(`${url}${query}`, { method: 'GET' })
  }

  post<T = any>(url: string, data?: Record<string, any>): Promise<T> {
    // 请求加签
    const signature = generateSignature(data || {})
    return this.request<T>(url, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'X-Request-Signature': signature,
      },
    })
  }
}

export const httpClient = new HttpClient({
  baseURL: '',
  timeout: 10000,
  retry: 2,
})

export default httpClient