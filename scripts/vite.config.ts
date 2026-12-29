import { defineConfig } from 'vite';

export default defineConfig({
  // 同时支持 GitHub Pages 项目子路径与自定义域名根路径。
  base: './',
  server: {
    open: '/',
  },
});
