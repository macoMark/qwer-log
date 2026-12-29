import { createRequire } from 'node:module'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 개발용 시험 화면(recap-dev.html)에서만 쓰는 2026 일정. 서버 파일을 그대로 읽는다
const events26 = {
  name: 'events26',
  apply: 'serve',
  resolveId: id => (id === 'virtual:events26' ? '\0events26' : null),
  load: id => (id === '\0events26'
    ? 'export default ' + JSON.stringify(createRequire(import.meta.url)('../server/data/qwer_schedule_2026.js').map((e, i) => ({ ...e, id: 1000 + i, tags: JSON.stringify(e.tags) })))
    : null),
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), events26],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/images': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      }
    },
    host: true,
  }
})
