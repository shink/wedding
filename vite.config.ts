import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages 部署基础路径：仓库 shink/wedding → https://shink.github.io/wedding/
// 本地 dev 走根路径；生产构建走 /wedding/（可用 BASE_URL=/ 覆盖）。
// server.host / allowedHosts 用于本地用 lvh.me 域名访问（高德白名单不接受 localhost）。
export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : process.env.BASE_URL || '/wedding/',
  plugins: [vue()],
  server: {
    host: true,
    allowedHosts: true,
  },
}))