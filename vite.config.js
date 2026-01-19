import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    vue(),
    sitemap({
      hostname: 'https://change.p34.eu',
      routes: ['/'],
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly',
      priority: 1.0
    })
  ]
})
