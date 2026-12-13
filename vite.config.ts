import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : process.env.BASE_URL || './',
  plugins: [vue()],
  server: {
    host: true,
    allowedHosts: true,
  },
}))
