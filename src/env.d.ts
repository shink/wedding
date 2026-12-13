/// <reference types="vite/client" />

// 高德地图 JS API 的全局变量（由页面动态加载的脚本注入）
interface Window {
  _AMapSecurityConfig?: { securityJsCode: string }
  AMap?: any
}

// 通过环境变量注入的配置（见 .env.example）
interface ImportMetaEnv {
  readonly VITE_AMAP_KEY?: string
  readonly VITE_AMAP_SECURITY_JS_CODE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}