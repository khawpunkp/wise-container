/// <reference types="vite-ssg" />
import { fileURLToPath, URL } from 'node:url';
import { writeFileSync } from 'node:fs';

import { defineConfig } from 'vite';
import { SITE_URL } from './src/@const/seo';

let prerenderedPaths: string[] = [];

function writeSitemap() {
   const urls = prerenderedPaths
      .map((path) => `   <url><loc>${SITE_URL}${path}</loc></url>`)
      .join('\n');
   const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
   writeFileSync(fileURLToPath(new URL('./dist/sitemap.xml', import.meta.url)), xml);
}
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import VueRouter from 'unplugin-vue-router/vite';
import Components from 'unplugin-vue-components/vite';
import AutoImport from 'unplugin-auto-import/vite';
import { VueRouterAutoImports } from 'unplugin-vue-router';
import MotionResolver from 'motion-v/resolver';

// https://vite.dev/config/
export default defineConfig({
   plugins: [
      VueRouter({
         dts: true,
      }),
      vue(),
      AutoImport({
         imports: ['vue', '@vueuse/core', VueRouterAutoImports],
         dirs: ['src/lang/**', 'src/utils/**', 'src/@const/**'],
         vueTemplate: true,
         dts: true,
      }),
      Components({
         dirs: ['src/components/**'],
         resolvers: [MotionResolver()],
         dts: true,
      }),
      tailwindcss(),
   ],
   resolve: {
      alias: {
         '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
   },
   ssgOptions: {
      // Cloudflare Workers serves products.html at /products; products/index.html would redirect to /products/.
      dirStyle: 'flat',
      includedRoutes(paths) {
         prerenderedPaths = paths.filter((path) => !path.includes(':') && !path.includes('*'));
         return prerenderedPaths;
      },
      onFinished: writeSitemap,
   },
});
