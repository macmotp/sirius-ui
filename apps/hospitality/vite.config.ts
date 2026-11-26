import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: [
      { find: '@macmotp/sirius-ui-theme/tailwind.css', replacement: fileURLToPath(new URL('../../packages/theme/src/tailwind.css', import.meta.url)) },
      { find: '@macmotp/sirius-ui-theme', replacement: fileURLToPath(new URL('../../packages/theme/src/index.css', import.meta.url)) },
      { find: '@macmotp/sirius-ui-hospitality', replacement: fileURLToPath(new URL('../../packages/hospitality/src/index.ts', import.meta.url)) },
      { find: '@macmotp/sirius-ui-website', replacement: fileURLToPath(new URL('../../packages/website/src/index.ts', import.meta.url)) },
      { find: '@macmotp/sirius-ui-vue', replacement: fileURLToPath(new URL('../../packages/vue/src/index.ts', import.meta.url)) },
    ],
    dedupe: ['vue'],
  },
})
