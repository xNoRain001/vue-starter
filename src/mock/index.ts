import { templateAPIPrefix } from '@/api/template'
import { http } from '@/utils'

const mockStore: Record<string, any> = {}

// 初始化 Mock 数据
const initMock = () => {
  // 开启 mock 时才初始化 mock 数据，优化性能
  mockStore[`${templateAPIPrefix}/mock`] = {
    code: 200,
    data: {
      id: '1',
      name: 'foo',
      age: 18
    }
  }

  // 拦截
  const originalRequest = http.request.bind(http)
  http.request = (url, options) => {
    return new Promise(resolve => {
      const keys = Object.keys(mockStore)

      for (let i = 0, l = keys.length; i < l; i++) {
        const key = keys[i]

        if (url === key) {
          return setTimeout(() => {
            resolve(mockStore[key])
          }, 300)
        }
      }

      // 如果没有 mock 数据，调用原始请求
      return originalRequest(url, options)
    })
  }
}

export default initMock
