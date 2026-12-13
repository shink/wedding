import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 部署基础路径：
// 本地 dev 走根路径
// 生产构建走 /wedding/（可用 BASE_URL=/ 覆盖）
export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : process.env.BASE_URL || '/wedding/',
  plugins: [vue()],
  server: {
    host: true,
    allowedHosts: true,
  },
}))