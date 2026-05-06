import qs from 'querystring'

import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'

const toast = useToast()

class HTTP {
  defaults: AxiosRequestConfig

  constructor() {
    this.defaults = {
      baseURL: import.meta.env.VITE_API_BASE_URL,
      timeout: 10000,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      transformRequest(data, headers) {
        const { 'Content-Type': contentType } = headers

        return contentType === 'application/x-www-form-urlencoded'
          ? // 将对象转化成 query string
            qs.stringify(data)
          : // Axios 的默认 transformRequest 会检查 Content-Type，如果
            // 包含 'application/json' 且 data 是对象，会自动 JSON.stringify，
            // 但是这里覆盖了 transformRequest，因此需要重新处理
            contentType === 'application/json'
            ? JSON.stringify(data)
            : data
      }
    }
  }

  request<T = any>(url: string, options: AxiosRequestConfig = {}): Promise<T> {
    const { defaults } = this
    const instance = axios.create()
    const config = {
      ...defaults,
      url,
      ...options,
      headers: {
        ...defaults.headers,
        ...(options.headers || {})
      }
    }
    this.setInterceptor(instance)
    return instance(config)
  }

  setInterceptor(instance: AxiosInstance) {
    instance.interceptors.request.use(
      config => {
        const token = localStorage.getItem('token')

        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }

        return config
      },
      error => {
        return Promise.reject(error)
      }
    )

    instance.interceptors.response.use(
      response => response.data,
      async error => {
        const { response } = error

        if (response) {
          const { code, message } = response.data

          if (code === 401) {
            localStorage.removeItem('token')
            location.href = '/login'
            return
          }

          toast.add({
            title: message,
            color: 'error',
            icon: 'lucide-annoyed'
          })
          throw Error(message)
        } else {
          // 服务器连结果都没返回，要么是用户断网，要么是服务器故障
          const { onLine } = navigator
          const message = onLine
            ? '服务器繁忙，请稍后再尝试'
            : '网络错误，请检查您的网络'

          toast.add({
            title: message,
            color: 'error',
            icon: 'lucide-annoyed'
          })
          throw Error(message)
        }
      }
    )
  }
}

export default new HTTP()
