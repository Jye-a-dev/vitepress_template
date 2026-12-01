import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitepress';

const rootDir = fileURLToPath(new URL('../..', import.meta.url));
const env = loadEnv(process.env.NODE_ENV ?? 'development', rootDir, '');
const port = Number(process.env.PORT ?? env.PORT ?? 5000);

export default defineConfig({
  lang: 'vi-VN',
  title: 'VitePress Template',
  description: 'Production-ready VitePress + Vue 3 + TypeScript + Tailwind CSS v4 template',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: 'Trang chủ', link: '/' },
      { text: 'Hướng dẫn', link: '/guide/' },
    ],
    sidebar: [
      {
        text: 'Tài liệu',
        items: [{ text: 'Giới thiệu kiến trúc', link: '/guide/' }],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/vuejs/vitepress' }],
  },
  vite: {
    envDir: rootDir,
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('../../src', import.meta.url)),
      },
    },
    server: {
      port,
      host: true,
    },
    preview: {
      port,
      host: true,
    },
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.code === 'INVALID_ANNOTATION' && warning.id?.includes('node_modules')) {
            return;
          }
          warn(warning);
        },
      },
    },
  },
});
