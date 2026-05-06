/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENV: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_MOCK: string
  readonly VITE_LAST_UPDATE_AT: string
  readonly VITE_WECHAT_APPID: string
  readonly VITE_WECHAT_SECRET: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
